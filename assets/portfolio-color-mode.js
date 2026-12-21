/* Keep the user's selected color mode on this origin only. */
(()=>{
"use strict";
const key="portfolio-color-mode-v1",root=document.documentElement;
const read=()=>{try{return localStorage.getItem(key)==="dark"}catch{return false}};
const save=dark=>{try{localStorage.setItem(key,dark?"dark":"light")}catch{}};
let dark=read();root.dataset.portfolioTheme=dark?"dark":"light";
document.addEventListener("DOMContentLoaded",()=>{
const existing=document.getElementById("secToggleBtn");
if(existing&&typeof window.toggleSecureMode==="function"){
 if(dark&&!document.body.classList.contains("secure-terminal-mode"))window.toggleSecureMode();
 existing.setAttribute("aria-pressed",String(dark));
 existing.addEventListener("click",()=>{
  dark=document.body.classList.contains("secure-terminal-mode");
  root.dataset.portfolioTheme=dark?"dark":"light";save(dark);existing.setAttribute("aria-pressed",String(dark));
 });
 return;
}
const nav=document.querySelector("nav .nav-inner")||document.querySelector(".sources-home-header nav")||document.querySelector("nav[aria-label='Main navigation']");
if(!nav)return;
const btn=document.createElement("button");btn.type="button";btn.className="portfolio-theme-toggle";
function apply(){root.dataset.portfolioTheme=dark?"dark":"light";btn.textContent=dark?"☀":"☾";btn.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");btn.setAttribute("aria-pressed",String(dark));btn.title=dark?"Switch to light mode":"Switch to dark mode";}
btn.addEventListener("click",()=>{dark=!dark;save(dark);apply();});
const cta=nav.querySelector(".nav-cta");if(cta)nav.insertBefore(btn,cta);else nav.append(btn);apply();
});
})();