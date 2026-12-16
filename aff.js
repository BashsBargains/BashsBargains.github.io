/* Bash's Bargains money settings.
   BB_AMAZON_TAG: Amazon Associates tracking ID (like "name-20"). Empty = Amazon links unchanged.
   BB_LINK_PROGRAM: true once an all-stores link program (like Sovrn) is live.
   The disclosure line shows only when one of these is on. */
window.BB_AMAZON_TAG="";
window.BB_LINK_PROGRAM=false;
window.bbAff=function(u){
  try{var x=new URL(u);if(window.BB_AMAZON_TAG&&/(^|\.)amazon\.com$/.test(x.hostname)){x.searchParams.set("tag",window.BB_AMAZON_TAG);return x.toString()}}catch(e){}
  return u;
};
window.bbIsAff=function(u){return !!window.BB_AMAZON_TAG&&/^https:\/\/([a-z0-9-]+\.)*amazon\.com\//.test(String(u||""))};
(function(){
  function note(){
    if(!window.BB_AMAZON_TAG&&!window.BB_LINK_PROGRAM)return;
    var f=document.querySelector(".foot");if(!f||f.querySelector(".aff-note"))return;
    var t=" Some links may earn me a small commission, at no extra cost to you.";
    if(window.BB_AMAZON_TAG)t+=" As an Amazon Associate I earn from qualifying purchases.";
    var s=document.createElement("span");s.className="aff-note";s.textContent=t;f.appendChild(s);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",note);else note();
})();
