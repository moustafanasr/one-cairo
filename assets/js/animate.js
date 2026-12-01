/* GSAP + ScrollTrigger for the primary motion system; Anime.js for micro interactions.
   The native Web Animations fallback keeps the preview usable without CDN access. */
(function(){'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)return;
const els=(s)=>Array.from(document.querySelectorAll(s));
function nativeAnimate(el,frames,options){if(el&&typeof el.animate==='function')el.animate(frames,options);}
const hero=els('.hero-kicker, .hero h1, .hero-description, .hero-buttons');
if(window.gsap){
 const gs=window.gsap;if(window.ScrollTrigger)gs.registerPlugin(window.ScrollTrigger);
 gs.from(hero,{y:24,opacity:0,duration:.9,stagger:.11,ease:'power3.out',clearProps:'transform,opacity'});
 if(els('.hero-image').length)gs.from('.hero-image',{opacity:.25,duration:1.3,ease:'power2.out',clearProps:'opacity'});
 if(els('.tile-inner').length)gs.from('.tile-inner',{opacity:0,duration:.75,stagger:.10,delay:.32,ease:'power2.out',clearProps:'opacity'});
 if(window.ScrollTrigger){els('.reveal').forEach(el=>{gs.from(el,{y:24,opacity:0,duration:.8,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 94%',once:true}});});}
}else{
 hero.forEach((el,i)=>nativeAnimate(el,[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,delay:i*95,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}));
 els('.tile-inner').forEach((el,i)=>nativeAnimate(el,[{opacity:0},{opacity:1}],{duration:650,delay:300+i*80,fill:'backwards'}));
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){nativeAnimate(e.target,[{opacity:.35,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'ease-out'});observer.unobserve(e.target);}}),{threshold:.06});els('.reveal').forEach(el=>observer.observe(el));}
}
document.addEventListener('oc:sector',()=>{const el=document.querySelector('#sector-description');if(window.anime){window.anime.remove(el);window.anime({targets:el,opacity:[.35,1],translateY:[6,0],duration:350,easing:'easeOutQuad'});}else nativeAnimate(el,[{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:350});});
document.addEventListener('oc:filter',()=>{if(window.ScrollTrigger)window.ScrollTrigger.refresh();const visible=els('.product-card:not([hidden])');if(window.anime){window.anime({targets:visible,opacity:[.65,1],duration:300,easing:'easeOutQuad'});}else visible.forEach(el=>nativeAnimate(el,[{opacity:.65},{opacity:1}],{duration:300}));});
document.addEventListener('oc:language',()=>{if(window.ScrollTrigger)window.ScrollTrigger.refresh();});
})();
