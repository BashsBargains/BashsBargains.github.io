/* Amazon Associates. Put the tracking ID (like "name-20") between the quotes.
   While it's empty, links stay exactly as they are and no disclosure shows. */
window.BB_AMAZON_TAG="";
window.bbAff=function(u){
  try{var x=new URL(u);if(window.BB_AMAZON_TAG&&/(^|\.)amazon\.com$/.test(x.hostname)){x.searchParams.set("tag",window.BB_AMAZON_TAG);return x.toString()}}catch(e){}
  return u;
};
window.bbIsAff=function(u){return !!window.BB_AMAZON_TAG&&/^https:\/\/([a-z0-9-]+\.)*amazon\.com\//.test(String(u||""))};
document.addEventListener("DOMContentLoaded",function(){
  if(!window.BB_AMAZON_TAG)return;
  var f=document.querySelector(".foot");if(!f)return;
  var p=document.createElement("span");p.className="aff-note";
  p.textContent=" As an Amazon Associate I earn from qualifying purchases, at no extra cost to you.";
  f.appendChild(p);
});
