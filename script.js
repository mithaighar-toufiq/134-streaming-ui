
"use strict";
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* Fictional catalogue. hue drives the generated poster art. */
var CAT=[
{id:1,t:"The Last Lighthouse",g:"Drama",y:2024,r:8.7,d:118,h:210,pop:98,s:"A keeper on a shrinking island refuses to let the light go out, even as the sea takes the shore."},
{id:2,t:"Neon Monsoon",g:"Thriller",y:2025,r:8.2,d:104,h:340,pop:95,s:"A courier in a rain-drowned megacity carries one package every gang in town wants."},
{id:3,t:"Paper Rockets",g:"Family",y:2023,r:8.9,d:96,h:35,pop:91,s:"Two siblings build a cardboard rocket and accidentally inspire their whole street."},
{id:4,t:"Iron Harvest",g:"Action",y:2024,r:7.8,d:126,h:15,pop:93,s:"A retired mech pilot defends her farming colony from a corporate land grab."},
{id:5,t:"The Cartographer's Daughter",g:"Adventure",y:2022,r:8.5,d:131,h:150,pop:88,s:"She inherits a map of places that do not exist yet — and a deadline to find them."},
{id:6,t:"Static",g:"Horror",y:2025,r:7.6,d:92,h:260,pop:90,s:"Every radio in the valley picks up the same voice at 3:33 AM. It knows your name."},
{id:7,t:"Grandma's Heist",g:"Comedy",y:2024,r:8.1,d:101,h:45,pop:94,s:"Four grandmothers, one bingo hall, and the bank vault next door. What could go wrong?"},
{id:8,t:"Orbital Decay",g:"Sci-Fi",y:2023,r:8.8,d:142,h:225,pop:97,s:"The last crew of a dying station must choose what — and who — comes home."},
{id:9,t:"The Quiet Court",g:"Drama",y:2021,r:8.4,d:115,h:190,pop:76,s:"A small-town judge faces the case that will end her career either way."},
{id:10,t:"Turbo Rickshaw",g:"Comedy",y:2025,r:7.9,d:98,h:80,pop:89,s:"An auto-rickshaw driver enters a street race to save his father's garage."},
{id:11,t:"Salt and Cinder",g:"Fantasy",y:2024,r:8.6,d:138,h:20,pop:92,s:"A sea-witch and a fire-smith forge an alliance neither kingdom wants."},
{id:12,t:"Midnight Metro",g:"Thriller",y:2022,r:8.0,d:109,h:275,pop:84,s:"The last train of the night stops at a station that is not on any map."},
{id:13,t:"Bee Season",g:"Documentary",y:2023,r:9.1,d:84,h:50,pop:72,s:"One year inside a Himalayan honey hunter's life, filmed on the cliff face."},
{id:14,t:"The Ninth Guest",g:"Mystery",y:2024,r:8.3,d:112,h:300,pop:87,s:"Eight guests were invited to the haveli. Nine arrived. One will not leave."},
{id:15,t:"Velocity Zero",g:"Action",y:2025,r:7.7,d:121,h:200,pop:96,s:"A getaway driver who swore off the life takes one final job across three states."},
{id:16,t:"Little Comets",g:"Family",y:2022,r:8.8,d:90,h:240,pop:81,s:"A shy kid joins an astronomy club and finds her voice under the night sky."},
{id:17,t:"The Glass Bazaar",g:"Fantasy",y:2021,r:8.2,d:124,h:170,pop:79,s:"In a market where memories are currency, a thief steals the wrong one."},
{id:18,t:"Deep Field",g:"Sci-Fi",y:2025,r:8.9,d:136,h:230,pop:99,s:"A telescope array hears a signal that answers back — in their own voices."}];
var KEY="tousi134",watchlist=[],progress={},view="all",playTimer=null,playingId=null;
try{var d=JSON.parse(localStorage.getItem(KEY)||"{}");watchlist=d.w||[];progress=d.p||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify({w:watchlist,p:progress}))}catch(e){}}
function poster(m,big){var h=m.h;
 return '<div class="poster" style="background:linear-gradient(155deg,hsl('+h+',55%,'+(big?30:26)+'%),hsl('+((h+50)%360)+',60%,12%))">'
 +'<svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 172 210" preserveAspectRatio="none"><circle cx="'+(30+m.id*13%110)+'" cy="'+(35+m.id*17%70)+'" r="'+(26+m.id*3%30)+'" fill="hsla('+h+',80%,70%,.35)"/><polygon points="0,210 '+(60+m.id*7%80)+','+(110+m.id*5%50)+' 172,210" fill="rgba(0,0,0,.35)"/></svg>'
 +"<i>"+m.r.toFixed(1)+" <svg width='13' height='13' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' style='vertical-align:-1px'><path d='M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z'/></svg></i><b>"+esc(m.t)+"</b></div>"}
function card(m){var p=progress[m.id]||0;
 return '<button class="card" data-id="'+m.id+'">'+poster(m)+'<div class="meta"><b>'+esc(m.t)+"</b><br>"+m.g+" &middot; "+m.y+" &middot; "+m.d+" min"
 +(watchlist.indexOf(m.id)>=0?"<br>In your watchlist":"")+"</div>"
 +(p?'<div class="prog"><i style="width:'+p+'%"></i></div>':"")+"</button>"}
function filterCat(q,genre){q=(q||"").trim().toLowerCase();
 return CAT.filter(function(m){return(!genre||m.g===genre)&&(!q||m.t.toLowerCase().indexOf(q)>=0||m.g.toLowerCase().indexOf(q)>=0)})}
function sortCat(list,mode){var a=list.slice();
 if(mode==="rate")a.sort(function(x,y){return y.r-x.r});else if(mode==="year")a.sort(function(x,y){return y.y-x.y});
 else if(mode==="az")a.sort(function(x,y){return x.t<y.t?-1:1});else a.sort(function(x,y){return y.pop-x.pop});return a}
function rail(title,sub,list){if(!list.length)return"";
 return '<h3 class="rowTitle">'+title+" <small>"+sub+'</small></h3><div class="rail">'+list.map(card).join("")+"</div>"}
function render(){var q=$("q").value,genre=$("genre").value,mode=$("sort").value;
 $("wlCount").textContent=watchlist.length;
 $("navAll").classList.toggle("on",view==="all");$("navWatch").classList.toggle("on",view==="watch");
 if(view==="watch"){var wl=sortCat(CAT.filter(function(m){return watchlist.indexOf(m.id)>=0}),mode);
  $("main").innerHTML=wl.length?rail("My Watchlist",wl.length+" saved",wl)
   :'<div class="empty">Your watchlist is empty.<br>Open any title and tap “Add to Watchlist”.</div>';return}
 var list=sortCat(filterCat(q,genre),mode);
 if(!list.length){$("main").innerHTML='<div class="empty">No titles match “'+esc(q)+'”.<br>Try a different search or clear the genre filter.</div>';return}
 if(q||genre){$("main").innerHTML=rail("Results",list.length+" found",list);return}
 var cont=CAT.filter(function(m){return progress[m.id]>0&&progress[m.id]<100});
 var genres=[];CAT.forEach(function(m){if(genres.indexOf(m.g)<0)genres.push(m.g)});
 var html=rail("Continue Watching","pick up where you left off",cont)
  +rail("Trending Now","most popular this week",sortCat(CAT,"pop").slice(0,8))
  +rail("Top Rated","critics' favourites",sortCat(CAT,"rate").slice(0,8));
 genres.slice(0,4).forEach(function(g){html+=rail(g,"",CAT.filter(function(m){return m.g===g}))});
 $("main").innerHTML=html}
function openDetail(id){var m=CAT.filter(function(x){return x.id===id})[0];if(!m)return;stopPlayer();
 var inWl=watchlist.indexOf(id)>=0,p=progress[id]||0;
 $("modalBox").innerHTML=poster(m,true)+'<div class="boxBody"><h2 style="margin:0">'+esc(m.t)+"</h2>"
 +'<p>'+m.g+" &middot; "+m.y+" &middot; "+m.d+" min &middot; Rated "+m.r.toFixed(1)+"/10</p><p>"+esc(m.s)+"</p>"
 +(p?'<p>You watched '+p+'% last time.</p>':"")
 +'<div id="playerSlot"></div>'
 +'<button class="btn" id="playBtn"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="vertical-align:-1px" ><path d="M6 4l14 8-14 8z"/></svg> '+(p?"Resume":"Play")+' (demo player)</button>'
 +'<button class="btn ghost" id="wlBtn">'+(inWl?"Remove from Watchlist":"Add to Watchlist")+"</button>"
 +'<button class="btn ghost" id="closeBtn">Close</button></div>';
 $("modal").classList.add("open");
 $("closeBtn").addEventListener("click",closeModal);
 $("wlBtn").addEventListener("click",function(){toggleWatch(id);openDetail(id);render()});
 $("playBtn").addEventListener("click",function(){startPlayer(m)})}
function toggleWatch(id){var i=watchlist.indexOf(id);if(i>=0)watchlist.splice(i,1);else watchlist.push(id);save();return watchlist.slice()}
function startPlayer(m){stopPlayer();playingId=m.id;var p=progress[m.id]||0;if(p>=100)p=0;
 $("playerSlot").innerHTML='<div class="player"><span class="demo">DEMO PLAYER — NO REAL VIDEO</span>'
 +'<div class="big">'+esc(m.t)+'</div><div class="sub" id="pTime"></div>'
 +'<button class="btn ghost" id="pauseBtn">Pause</button>'
 +'<div class="pbar"><i id="pFill"></i></div></div>';
 var paused=false;
 function tick(){if(paused)return;p=Math.min(100,p+1);progress[m.id]=p;save();
  var f=$("pFill"),t=$("pTime");if(f)f.style.width=p+"%";
  if(t)t.textContent=Math.round(m.d*p/100)+" / "+m.d+" min ("+p+"%) — simulated playback";
  if(p>=100){stopPlayer();if(t)t.textContent="Finished (demo). Progress saved.";render()}}
 tick();playTimer=setInterval(tick,400);
 $("pauseBtn").addEventListener("click",function(){paused=!paused;this.textContent=paused?"Resume":"Pause"})}
function stopPlayer(){if(playTimer){clearInterval(playTimer);playTimer=null}playingId=null}
function closeModal(){stopPlayer();$("modal").classList.remove("open");render()}
var gs=[];CAT.forEach(function(m){if(gs.indexOf(m.g)<0)gs.push(m.g)});
$("genre").innerHTML='<option value="">All genres</option>'+gs.map(function(g){return'<option>'+g+"</option>"}).join("");
$("q").addEventListener("input",render);$("genre").addEventListener("change",render);$("sort").addEventListener("change",render);
$("navAll").addEventListener("click",function(){view="all";render()});
$("navWatch").addEventListener("click",function(){view="watch";render()});
$("main").addEventListener("click",function(ev){var el=ev.target&&ev.target.closest?ev.target.closest("[data-id]"):null;
 if(el)openDetail(parseInt(el.getAttribute("data-id"),10))});
$("modal").addEventListener("click",function(ev){if(ev.target===$("modal"))closeModal()});
render();
window.APP={filterCat:filterCat,sortCat:sortCat,toggleWatch:toggleWatch,CAT:CAT,
 getWatchlist:function(){return watchlist.slice()}};
