/* Small compatibility helpers; no external polyfill service required. */
(function(){
  'use strict';
  if(!Element.prototype.matches) Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector;
  if(!Element.prototype.closest) Element.prototype.closest=function(s){var el=this;while(el){if(el.matches(s))return el;el=el.parentElement;}return null;};
  if(!window.requestAnimationFrame) window.requestAnimationFrame=function(fn){return setTimeout(function(){fn(Date.now());},16);};
  if(!window.cancelAnimationFrame)window.cancelAnimationFrame=clearTimeout;
  if(!window.CustomEvent){window.CustomEvent=function(type,params){var e=document.createEvent('CustomEvent');e.initCustomEvent(type,!!(params&&params.bubbles),false,params&&params.detail);return e;};}
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('dialog').forEach(function(d){
      if(typeof d.showModal==='function')return;
      d.showModal=function(){d.setAttribute('open','');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.classList.add('dialog-fallback');};
      d.close=function(){d.removeAttribute('open');d.classList.remove('dialog-fallback');d.dispatchEvent(new Event('close'));};
    });
  });
})();
