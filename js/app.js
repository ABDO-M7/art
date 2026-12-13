(function(){
var D=window.OW,P=document.body.dataset.page,Q=new URLSearchParams(location.search);
function $(s){return document.querySelector(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function artist(id){return D.artists.filter(function(a){return a.id===id})[0]}
function work(id){return D.works.filter(function(w){return w.id===id})[0]}
function byArtist(id){return D.works.filter(function(w){return w.artist===id})}
function tone(w){return w.tone||"#f1f0ec"}
function sub(w){return artist(w.artist).name+(w.year?", "+w.year:"")}
function card(w){return '<article class="card"><a href="artwork.html?id='+w.id+'"><div class="tile" style="background:'+tone(w)+'"><img src="'+w.thumb+'" alt="'+esc(w.title)+' by '+esc(artist(w.artist).name)+'" loading="lazy"></div><h3>'+esc(w.title)+'</h3><p>'+esc(sub(w))+'</p><p class="md">'+esc(w.medium)+'</p></a></article>'}
function cards(l){return l.map(card).join("")}
function cats(){var c=[];D.works.forEach(function(w){if(c.indexOf(w.category)<0)c.push(w.category)});return c}
/* mobile menu */
var mb=$(".menu"),nv=$("#nav");if(mb)mb.onclick=function(){var o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
/* demo forms */
document.querySelectorAll("form[data-demo]").forEach(function(f){f.onsubmit=function(e){e.preventDefault();var n=f.parentNode.querySelector(".note");if(n)n.style.display="block";f.reset()}});
/* hero */
var sl=$("#slides");
if(sl){var S=D.hero.map(work),i=0,t,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
 sl.innerHTML=S.map(function(w,k){return '<div class="slide'+(k?'':' on')+'"><img class="bg" src="'+w.img+'" alt=""><div class="hero-in"><div class="fg"><img src="'+w.img+'" alt="'+esc(w.title)+'"></div></div></div>'}).join("");
 var dots=$("#dots"),cap=$("#cap");
 dots.innerHTML=S.map(function(w){return '<button aria-label="Show '+esc(w.title)+'"></button>'}).join("");
 function go(n){i=(n+S.length)%S.length;sl.querySelectorAll(".slide").forEach(function(e,k){e.classList.toggle("on",k===i)});
  dots.querySelectorAll("button").forEach(function(b,k){b.removeAttribute("aria-current");void b.offsetWidth;if(k===i)b.setAttribute("aria-current","true")});
  cap.innerHTML='<a href="artwork.html?id='+S[i].id+'">'+esc(S[i].title)+'</a>, '+esc(artist(S[i].artist).name)}
 dots.querySelectorAll("button").forEach(function(b,k){b.onclick=function(){go(k);play()}});
 function play(){clearInterval(t);if(!rm)t=setInterval(function(){go(i+1)},6500)}go(0);play();
}
/* home */
var fe=$("#featured");
if(fe){var cn={},ord=D.works.map(function(w){cn[w.artist]=cn[w.artist]||0;return{w:w,k:cn[w.artist]++}}).sort(function(a,b){return a.k-b.k}).map(function(x){return x.w});fe.innerHTML=cards(ord.slice(0,6))}
var ac=$("#artistCards");
if(ac)ac.innerHTML=D.artists.map(function(a){var ws=byArtist(a.id),c=ws[0];return '<a href="artist.html?id='+a.id+'"><div class="tile" style="background:'+tone(c)+'"><img src="'+c.thumb+'" alt="'+esc(c.title)+'"></div><h3>'+esc(a.name)+'</h3><p>'+ws.length+(ws.length===1?' work':' works')+'</p></a>'}).join("");
var md=$("#meds");
if(md)md.innerHTML=cats().map(function(c){var n=D.works.filter(function(w){return w.category===c}).length;return '<a href="collection.html?cat='+encodeURIComponent(c)+'">'+esc(c)+'<span>'+n+(n===1?' work':' works')+'</span></a>'}).join("");
var ex=$("#exImg");if(ex){var ew=work(D.exhibition.works[3]);ex.innerHTML='<div class="tile" style="aspect-ratio:4/5;background:'+tone(ew)+'"><img src="'+ew.thumb+'" alt="'+esc(ew.title)+'" style="max-width:80%;max-height:80%"></div>'}
/* collection */
var gr=$("#grid");
if(gr){var f=Q.get("cat")||"All",ar=Q.get("artist")||"All",q="";
 var ch=$("#chips"),ach=$("#achips");
 ch.innerHTML=["All"].concat(cats()).map(function(c){return '<button data-v="'+esc(c)+'">'+esc(c)+'</button>'}).join("");
 ach.innerHTML='<button data-v="All">All</button>'+D.artists.map(function(a){return '<button data-v="'+a.id+'">'+esc(a.name)+'</button>'}).join("");
 function draw(){var l=D.works.filter(function(w){return(f==="All"||w.category===f)&&(ar==="All"||w.artist===ar)&&(w.title+" "+w.medium+" "+artist(w.artist).name).toLowerCase().indexOf(q)>-1});
  gr.innerHTML=l.length?cards(l):'<p class="muted">No works match. Try another filter or search.</p>';$("#count").textContent=l.length+(l.length===1?" work":" works");
  ch.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.v===f)});
  ach.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.v===ar)})}
 ch.onclick=function(e){if(e.target.dataset.v){f=e.target.dataset.v;draw()}};
 ach.onclick=function(e){if(e.target.dataset.v){ar=e.target.dataset.v;draw()}};
 $("#q").oninput=function(e){q=e.target.value.toLowerCase();draw()};draw()}
/* artwork */
var art=$("#art");
if(art){var w=work(Q.get("id"));
 if(!w){art.innerHTML='<div class="page-h"><h1>Not found</h1><p>This work is not in the collection. <a href="collection.html">Back to the collection</a></p></div>'}
 else{var a=artist(w.artist),k=D.works.indexOf(w),pv=D.works[(k-1+D.works.length)%D.works.length],nx=D.works[(k+1)%D.works.length];document.title=w.title+" – Open Wall";
  var rel=byArtist(w.artist).filter(function(x){return x.id!==w.id}).concat(D.works.filter(function(x){return x.artist!==w.artist})).slice(0,4);
  art.innerHTML='<div class="crumb"><a href="collection.html">Collection</a> / '+esc(w.title)+'</div><div class="art"><button class="viewer" id="vw" aria-label="Zoom image" style="background:'+tone(w)+'"><img src="'+w.img+'" alt="'+esc(w.title)+'"></button><div><h1>'+esc(w.title)+'</h1><p><a href="artist.html?id='+a.id+'">'+esc(a.name)+'</a></p><dl><dt>Year</dt><dd>'+(w.year||"Undated")+'</dd><dt>Medium</dt><dd>'+esc(w.medium)+'</dd><dt>Category</dt><dd>'+esc(w.category)+'</dd></dl><p>'+esc(w.desc)+'</p><div class="pager"><a class="btn" href="artwork.html?id='+pv.id+'">Previous</a><a class="btn solid" href="artwork.html?id='+nx.id+'">Next work</a></div></div></div><div class="sec"><div class="sec-h"><h2>More to see</h2></div><div class="cards">'+cards(rel)+'</div></div>';
  var lb=$("#lb");$("#vw").onclick=function(){lb.querySelector("img").src=w.img;lb.classList.add("on")};
  lb.onclick=function(){lb.classList.remove("on")};document.onkeydown=function(e){if(e.key==="Escape")lb.classList.remove("on")}}}
/* artists */
var rows=$("#rows");
if(rows)rows.innerHTML=D.artists.map(function(a){var ws=byArtist(a.id);return '<div class="row"><div><h2>'+esc(a.name)+'</h2><p>'+ws.length+(ws.length===1?' work':' works')+'</p><p style="margin-top:1.25rem"><a class="btn" href="artist.html?id='+a.id+'">Visit room</a></p></div><p style="margin:0">'+esc(a.bio)+'</p><div class="strip">'+ws.slice(0,3).map(function(w){return '<img src="'+w.thumb+'" alt="">'}).join("")+'</div></div>'}).join("");
/* artist */
var ap=$("#artistPage");
if(ap){var a=artist(Q.get("id"))||D.artists[0],ws=byArtist(a.id),c=ws[0];document.title=a.name+" – Open Wall";
 ap.innerHTML='<div class="ahead"><div><h1>'+esc(a.name)+'</h1><p>'+esc(a.bio)+'</p></div><div class="tile" style="background:'+tone(c)+'"><img src="'+c.thumb+'" alt="'+esc(c.title)+'"></div></div><div class="sec-h" style="margin-top:2rem"><h2>On view</h2><span class="muted">'+ws.length+(ws.length===1?' work':' works')+'</span></div><div class="cards">'+cards(ws)+'</div><div class="sec"></div>'}
/* exhibition */
var eg=$("#exGrid");if(eg)eg.innerHTML=cards(D.exhibition.works.map(work));
})();
