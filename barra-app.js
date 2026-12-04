/* Botão "← App Nelore MRA" igual em todos os apps, pequeno, no canto esquerdo (topo do menu lateral / cabeçalho).
   Uso: <script src="../barra-app.js" data-alvo="seletor do menu ou cabeçalho"></script> */
(function(){
  var s=document.currentScript, alvo=(s&&s.dataset.alvo)||'body';
  var css='.voltar-app{display:inline-flex;align-items:center;gap:5px;align-self:flex-start;flex:none;box-sizing:border-box;margin:0 0 12px;padding:5px 10px;'+
    'border-radius:7px;border:1px solid #d9bd5f66;background:#d9bd5f1f;color:#f1dfa0;font:600 12px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;'+
    'text-decoration:none;white-space:nowrap;cursor:pointer}'+
    '.voltar-app:hover{background:#d9bd5f40;color:#fff}'+
    '@media print{.voltar-app{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function por(){
    var c=document.querySelector(alvo);if(!c||c.querySelector('.voltar-app'))return;
    var a=document.createElement('a');a.className='voltar-app';a.href='../index.html';a.title='Voltar pro App Nelore MRA';
    a.innerHTML='<span class="va-seta">←</span><span class="va-txt">App Nelore MRA</span>';
    c.insertBefore(a,c.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',por);else por();
})();

/* Caixa de pergunta do próprio app (no lugar da caixa preta do navegador), igual em todos os apps.
   pergunta(msg,{ok,nao,perigo,campo}) → Promise: sem campo = true/false; com campo (texto inicial) = texto digitado ou null.
   nao:'' = só o botão OK (aviso). O alert() do navegador também passa a usar esta caixa. */
(function(){
  if(window.perguntaApp)return;
  var css='.pg-fundo{position:fixed;inset:0;background:#0009;display:flex;align-items:center;justify-content:center;z-index:2147483000;padding:20px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'+
    '.pg-caixa{background:#fff;width:min(400px,100%);border-radius:16px;padding:20px 20px 16px;box-shadow:0 20px 50px #0004;color:#17211c}'+
    '.pg-t{font-size:16px;font-weight:700;line-height:1.4;margin-bottom:16px;white-space:pre-line}'+
    '.pg-in{width:100%;box-sizing:border-box;border:1.5px solid #d7ded9;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px;margin-bottom:14px;outline:none}.pg-in:focus{border-color:#1f6a49}'+
    '.pg-bts{display:flex;gap:8px;justify-content:flex-end}.pg-bts button{min-width:96px;border-radius:10px;padding:10px 16px;font:inherit;font-weight:700;font-size:15px;cursor:pointer;border:1.5px solid #d7ded9;background:#fff;color:#24312a}'+
    '.pg-bts .pg-ok{background:#1f6a49;border-color:#1f6a49;color:#fff}.pg-bts .pg-perigo{background:#a33627;border-color:#a33627;color:#fff}';
  var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  var e=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  window.perguntaApp=function(msg,o){o=o||{};var ok=o.ok||'OK',nao=o.nao===undefined?'Cancelar':o.nao,campo=o.campo==null?null:o.campo;
    return new Promise(function(res){var ant=document.activeElement,m=document.createElement('div');m.className='pg-fundo';
      m.innerHTML='<div class="pg-caixa"><div class="pg-t">'+e(msg)+'</div>'+(campo!=null?'<input class="pg-in" value="'+e(campo)+'" autocomplete="off">':'')+
        '<div class="pg-bts">'+(nao?'<button data-r="0">'+e(nao)+'</button>':'')+'<button data-r="1" class="'+(o.perigo?'pg-perigo':'pg-ok')+'">'+e(ok)+'</button></div></div>';
      var val=function(s){return campo!=null?(s?m.querySelector('.pg-in').value:null):s};
      var fim=function(s){m.remove();document.removeEventListener('keydown',kd,true);if(s&&ant&&ant.isConnected&&ant.focus)try{ant.focus()}catch(x){}res(val(s))};
      var kd=function(ev){if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();fim(!nao)}else if(ev.key==='Enter'){ev.preventDefault();ev.stopPropagation();fim(true)}};
      m.onclick=function(ev){var b=ev.target.closest('[data-r]');if(b)fim(b.dataset.r==='1');else if(ev.target===m)fim(!nao)};
      (document.body||document.documentElement).appendChild(m);document.addEventListener('keydown',kd,true);
      setTimeout(function(){var i=m.querySelector('.pg-in')||m.querySelector('[data-r="1"]');if(i)i.focus()},30)})};
  if(!window.pergunta)window.pergunta=window.perguntaApp;
  window.alert=function(msg){window.perguntaApp(String(msg==null?'':msg),{nao:''})};
})();
