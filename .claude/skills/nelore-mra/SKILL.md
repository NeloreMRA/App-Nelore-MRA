---
name: nelore-mra
description: Jeito certo de CRIAR coisa nova no App Nelore MRA — app novo, aba/sheet nova, tela nova ou relatório novo (portal, Cobertura, Agricultura, Caderneta, Estoque Gado, Contábil, Tempo, Rebanho) e o backup. Usar SÓ quando for criar algo novo assim; para ajuste pequeno em tela que já existe NÃO precisa ler.
---

# App Nelore MRA — como trabalhar aqui

Leia também o `CLAUDE.md` da raiz: ele tem o detalhe de cada tela e as decisões já tomadas pelo dono. Esta skill é o resumo do jeito de trabalhar.

## 1. Falar com o dono
- Português simples, curto, direto. Ele não é programador.
- Fazer SÓ o que foi pedido. Ideia a mais: sugerir em 1 linha, não fazer.
- Não explicar demais, não encher de opção. Dar uma recomendação.
- Nada de "letra miúda": sem textos cinza de explicação dentro das telas, nem no Excel/PDF.

## 2. Antes de publicar (sempre)
1. Branch → testar no **PC e no celular** (Playwright com stub do Firebase; nunca dados reais).
2. Mudou visual? **Mandar foto e esperar "pode publicar"**. Ajuste pequeno pedido explicitamente pode ir direto se ele já aprovou.
3. Subir a versão do `CACHE` no `sw.js`.
4. Anotar a mudança no `CLAUDE.md`.
5. PR + squash merge no `main` (GitHub Pages publica).
6. Responder: o que mudou, curto, e lembrar "feche e abra o app no celular".

## 3. Regra de ouro: mudou um campo, muda TUDO junto
Tabela da tela · filtro ▾ · cartão do celular · formulário · **Excel** · **PDF** · **Imprimir** · backup do app · **backup semanal** (`scripts/app/excel_tudo.py` no repo privado `NeloreMRA/backup-mra`, push direto no main) · resumo da semana (`scripts/app/resumo_semana.py`) · Relatório do mês da Caderneta, se for dado da Caderneta.
Ajuste pequeno nunca pode quebrar o resto: rodar a varredura das telas mexidas.

## 4. Jeito das telas (o que o dono gosta)
- **Simples e limpo.** Menos informação, nada cortado, nada sobreposto. Botões pequenos, em cima.
- **Estilo planilha/Excel** sempre que tiver números: Enter desce (não cria linha), Shift+Enter sobe, quadradinho verde arrasta valor, filtro ▾ e ordenar por coluna, linha **TOTAL** embaixo, bordas finas entre colunas e linhas.
- **Cores:** título verde = você digita; fundo cinza = fórmula; amarelo = resultado. Passar o mouse não pode apagar as cores.
- **Campos sem texto dentro** (placeholder), só "R$" quando for dinheiro.
- **Valores que valem pra tudo** (frete, funrural, NF, comissão) ficam em cima da coluna e são **rateados por cabeça** nas linhas.
- **Fórmulas iguais às planilhas do dono** (ele manda o Excel: copiar a conta, sem inventar). Números brasileiros (vírgula); valor salvo volta pro campo com vírgula.
- Nada automático que ele não pediu (ex.: rendimento 52/51 pré-preenchido saiu).
- Celular: cartões ou tabela que arrasta pro lado; campos 16px (iPhone não dá zoom); botão de lista com a aba atual quando tem muitas abas.
- Abas/telas novas: em ordem lógica e com acesso por usuário (portal → Acessos, lista `APPS[...].telas` no `index.html`; `users/{uid}.paginas.<app>`). O usuário começa sem acesso e o admin marca o que ele pode.
- Não por botão "Sair" nem "voltar" dentro dos apps (sai pelo portal; o `barra-app.js` já põe o "← App Nelore MRA").

## 5. Excel, PDF e Imprimir (toda tela tem os três)
- **Excel no padrão da Venda de Gado:** ExcelJS (cdnjs, carrega na hora), cabeçalho verde `#1F5F43` com letra branca, bordas finas, R$ formatado, datas dd/mm/aaaa, TOTAL em verde claro, resumos embaixo (ex.: por marca, por comprador). Nome do arquivo = quem/onde + data (`vdNomeArq`).
- **PDF:** `pdfDoc()` + `pdfTab()` + `gerarPdf()` (html2canvas + jsPDF, botão Enviar no WhatsApp no celular).
- **Imprimir:** mesmo HTML do PDF (`abImprimeHtml`) ou `window.print()` da tabela.

## 6. Dados (Firebase do App: Auth + Firestore)
- Cada app em `apps/<id>/...` (regras liberam por app). Ids internos NÃO mudam mesmo quando o nome muda (ex.: Agricultura = `custos`, Venda de Gado = aba `vendas`).
- **Caderneta:** `apps/caderneta/lancamentos` com campo `aba` (`nasc`, `geral`, `vendas`, `abate`, `conf`) e `mes`; grava com `novoDoc()`; Prenha/Vazia em `apps/caderneta/config/prenhez_<estação>`.
- **Toda saída de animal** (venda, abate) entra sozinha no **Lançamento Geral** (doc ligado por `geralId` ↔ `vendaId`/`abateId`; excluir um exclui o outro).
- **Offline:** Firestore com `enablePersistence`. NUNCA criar/sobrescrever documento vindo do cache (`snap.metadata.fromCache`) e NUNCA gravar mapa vazio com merge (incidente do diesel 06/10/2026). Gravar só o que mudou.
- Enquanto a pessoa digita, não redesenhar a tela (perde o cursor); redesenha ao sair da célula.
- RGD: `MRA10033` vira `MRA 10033`; ponto de milhar sai (`20.000` → `20000`); só número no lote/venda MRA ganha "MRA " na frente.

## 7. Apps do portal (resumo)
| App | Pasta / id | Observação |
|---|---|---|
| Cobertura MRA | `iatf` | IATF, FIV, Monta, Acasalamentos, Sêmen, Embriões, Dashboard. Mini-Excel próprio. |
| Agricultura | `custos` | Safras, colheita, adiantamentos, Diesel (não mexer sem pedido), Venenos. |
| Caderneta | `caderneta` | Nascimentos, Prenha/Vazia, Confinamento, Abate, Venda de Gado, Lançamento Geral, Relatório do mês. |
| Estoque Gado | `estoque` | Por mês, puxa do mês anterior, dashboard. |
| Contábil MRA | `contabil` | Em manutenção (só admin). |
| Tempo | `tempo` | Em manutenção. Open-Meteo, sem gravar no Firebase. |
| Rebanho | `rebanho` | Gado PO, em manutenção. Dados do S-Gado só leitura. |

## 8. Nunca
- Pedir ou mexer com senha/chave no chat.
- Alterar dados no S-Gado (só leitura).
- Pôr dado com CPF, CNPJ, telefone ou e-mail de pessoas em repositório público (backup vai só no `backup-mra`, privado).
- Mexer em outro app, tela ou dado que não foi pedido.
- Copiar dado real da fazenda pra dentro do repositório do app (o dono importa pelo próprio app).
