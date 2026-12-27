/* Share buttons and Bash's Bargains social links, added near the bottom of every page.
   Accounts are all @bashsbargains. Edit SOCIAL to change or add one. */
(function(){
  var SOCIAL=[
    ["TikTok","https://www.tiktok.com/@bashsbargains"],
    ["Instagram","https://www.instagram.com/bashsbargains/"],
    ["YouTube","https://www.youtube.com/@bashsbargains"],
    ["Pinterest","https://www.pinterest.com/bashsbargains/"],
    ["Facebook group","https://www.facebook.com/share/g/1HJanBf4zM/"]
  ];
  function go(){
    if(document.getElementById("bb-social"))return;
    var wrap=document.querySelector(".wrap")||document.body;
    var foot=wrap.querySelector(".foot");
    var css=document.createElement("style");
    css.textContent=
      "#bb-social{border-top:1px solid var(--line,#dde1ea);margin:28px 0 18px;padding-top:16px;font-size:.95rem;color:var(--ink,#18213a)}"+
      "#bb-social h2{font-size:1rem;margin:0 0 10px}"+
      "#bb-social .row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}"+
      "#bb-social a,#bb-social button{font:inherit;font-weight:600;font-size:.9rem;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line,#dde1ea);background:var(--card,#fff);color:var(--accent,#2848c9);text-decoration:none;cursor:pointer}"+
      "#bb-social a:focus-visible,#bb-social button:focus-visible{outline:3px solid var(--accent,#2848c9);outline-offset:2px}"+
      "#bb-social .ok{color:var(--muted,#5d6680);font-size:.85rem;align-self:center}";
    document.head.appendChild(css);

    var box=document.createElement("section");
    box.id="bb-social";box.setAttribute("aria-label","Share and follow");
    var url=location.href.split("#")[0]+(location.hash||"");
    var title=document.title||"Bash's Bargains";
    var msg="Free local deals on Bash's Bargains: "+url;
    var coarse=window.matchMedia&&matchMedia("(pointer:coarse)").matches;

    var h=document.createElement("h2");h.textContent="Share this page";box.appendChild(h);
    var share=document.createElement("div");share.className="row";box.appendChild(share);
    function btn(label,fn){var b=document.createElement("button");b.type="button";b.textContent=label;b.addEventListener("click",fn);share.appendChild(b);return b}
    function link(parent,label,href){var a=document.createElement("a");a.href=href;a.textContent=label;a.target="_blank";a.rel="noopener";parent.appendChild(a);return a}
    var status=document.createElement("span");status.className="ok";status.setAttribute("role","status");

    if(navigator.share)btn("📤 Share",function(){navigator.share({title:title,text:"Free local deals on Bash's Bargains",url:url}).catch(function(){})});
    link(share,"Facebook","https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url));
    if(coarse){var t=link(share,"💬 Text a friend","sms:?&body="+encodeURIComponent(msg));t.removeAttribute("target");t.removeAttribute("rel")}
    btn("🔗 Copy link",function(){
      function done(){status.textContent="Link copied!";setTimeout(function(){status.textContent=""},2500)}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(done,function(){prompt("Copy this link:",url)});
      else prompt("Copy this link:",url);
    });
    share.appendChild(status);

    var h2=document.createElement("h2");h2.textContent="Follow @bashsbargains";box.appendChild(h2);
    var follow=document.createElement("div");follow.className="row";box.appendChild(follow);
    SOCIAL.forEach(function(s){link(follow,s[0],s[1])});

    var visits=document.createElement("p");visits.className="ok";visits.id="bb-visits";box.appendChild(visits);
    if(window.fetch)fetch("https://abacus.jasoncameron.dev/hit/bashsbargains/visits").then(function(r){return r.json()}).then(function(d){if(d&&typeof d.value==="number")visits.textContent="\uD83D\uDC40 "+d.value.toLocaleString("en-US")+" visits and counting \u2014 thanks for stopping by!"}).catch(function(){});

    if(foot)wrap.insertBefore(box,foot);else wrap.appendChild(box);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
