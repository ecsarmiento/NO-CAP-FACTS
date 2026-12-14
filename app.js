const $=s=>document.querySelector(s);
const KEY="nocap_v1";
const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const def={pid:"p"+Math.random().toString(36).slice(2,9)+Date.now().toString(36),named:false,seen:[],nick:"",avatar:"😎",xp:25,dayStreak:0,lastDay:"",hot:0,bestHot:0,stash:[],react:{},userFacts:[],owned:["neon"],theme:"neon",badge:"",sound:true,polls:{},wyr:{},blitzBest:0,capBest:0,played:0};
let S;
try{S=Object.assign({},def,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S={...def}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};save();
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};

// daily streak
(()=>{const t=today();if(S.lastDay===t)return;const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();
S.dayStreak=S.lastDay===ys?S.dayStreak+1:1;S.lastDay=t;if(S.dayStreak>1)S.xp+=5;save()})();

// ---------- sound ----------
let AC;
function tone(f,d,type="square",at=0,g=.08){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
const o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,AC.currentTime+at);v.gain.setValueAtTime(g,AC.currentTime+at);v.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+at+d);o.connect(v).connect(AC.destination);o.start(AC.currentTime+at);o.stop(AC.currentTime+at+d+.02)}catch(e){}}
const sfx={click:()=>tone(660,.07),win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.14,"square",i*.08)),fail:()=>{tone(220,.25,"sawtooth",0,.09);tone(147,.35,"sawtooth",.15,.09)},unlock:()=>[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,.16,"triangle",i*.07,.12)),chaos:()=>{tone(90,.4,"sawtooth",0,.12);tone(180,.3,"square",.05)}};
const sndIcon=()=>S.sound?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6m0-6 6 6"/></svg>';

// ---------- helpers ----------
let toastT;
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2200)}
function addXp(n,msg){S.xp+=n;save();head();bump();schedule();if(msg)toast("+"+n+" XP  "+msg)}
function bump(){const c=document.querySelector(".chip.xp");if(!c)return;c.classList.remove("bump");c.offsetHeight;c.classList.add("bump")}
function head(){$("#hXp").textContent=S.xp;$("#hStreak").textContent=S.dayStreak;$("#sndBtn").innerHTML=sndIcon();document.body.dataset.theme=S.theme}
const IC={rank:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',feed:'<path d="M13 2 3 14h8l-1 8 10-12h-8z"/>',arcade:'<rect x="2" y="7" width="20" height="12" rx="4"/><path d="M7 10v6M4 13h6M16 11h.01M19 14h.01"/>',create:'<path d="M12 5v14M5 12h14"/>',shop:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'};
const TABS=[["feed","Feed"],["arcade","Arcade"],["rank","Ranking"],["me","Me"]];
let tab="feed",filter="all",timers=[],meTab="profile",obs=null,more=null;
function nav(){$("#tabs").innerHTML=TABS.map(([k,l])=>`<button class="tab ${tab===k?"on":""}" data-act="tab" data-id="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>${l}</button>`).join("")}
function render(){timers.forEach(clearInterval);timers=[];obs&&obs.disconnect();more&&more.disconnect();nav();head();const v=$("#view");v.innerHTML=({feed:vFeed,arcade:vArcade,rank:vRank,me:vMe})[tab]();v.style.animation="none";v.offsetHeight;v.style.animation="";window.scrollTo(0,0);if(tab==="arcade")arcadeHome();if(tab==="feed")initFeed();if(tab==="rank")renderRank()}
const FS=shuffle(FACTS);
const allFacts=()=>[...S.userFacts.map(f=>({...f,user:1})),...FS];
const catCls=c=>"c-"+c.split(" ")[0];

// ---------- feed ----------
const EM=["🤯","💀","🔥","🧢"];
function count(f,e){const base=f.user?0:hash(f.id+e)%90+5;return base+((S.react[f.id]||[]).includes(e)?1:0)}
function factCard(f,i=0){const saved=S.stash.includes(f.id),mine=S.react[f.id]||[];
return `<article class="card" data-fid="${f.id}" style="animation-delay:${Math.min(i%6,6)*40}ms"><span class="cat ${catCls(f.cat)}">${f.cat}</span>${f.user?`<span class="user">User Submitted${f.by?" · "+esc(f.by):""}</span>`:""}
<p class="fact">${fmt(f.text)}</p>
<div class="reacts">${EM.map(e=>`<button class="rx ${mine.includes(e)?"on":""}" data-act="react" data-id="${f.id}" data-e="${e}" aria-label="React ${e}">${e} <span>${count(f,e)}</span></button>`).join("")}</div>
<div class="acts"><button class="btn ghost save ${saved?"on":""}" data-act="stash" data-id="${f.id}">${saved?"Saved":"Save to Stash"}</button><button class="btn purple" data-act="meme" data-id="${f.id}">Meme Maker</button></div></article>`}
function pollCard(){const p=POLLS[pollIdx()],v=S.polls[today()];
const bars=()=>{const tot=1200,y=Math.round((p[3]/100*tot+(v===0?1:0))/(tot+1)*100),pc=[y,100-y];return [1,2].map((k,i)=>`<div class="pbar ${v===i?"mine":""}"><i style="width:${pc[i]}%"></i><span><span>${esc(p[k])}${v===i?" (you)":""}</span><span>${pc[i]}%</span></span></div>`).join("")};
return `<div class="card pollc"><span class="cat">Daily Weird Poll</span><p class="fact">${esc(p[0])}</p>${v===undefined?`<div class="pair"><button class="btn" data-act="poll" data-id="0">${esc(p[1])}</button><button class="btn pink" data-act="poll" data-id="1">${esc(p[2])}</button></div><p class="sub" style="margin:10px 0 0;font-size:14px">Answer for +5 XP</p>`:bars()+`<p class="sub" style="margin:0;font-size:14px">Simulated results. New poll tomorrow.</p>`}</div>`}
const pollIdx=()=>{const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)%POLLS.length};
function feedList(){let list=allFacts();if(filter==="user")list=list.filter(f=>f.user);else if(filter==="stash")list=list.filter(f=>S.stash.includes(f.id));else if(filter!=="all")list=list.filter(f=>f.cat===filter);return list}
function vFeed(){const chips=[["all","All"],...CATS.map(c=>[c,c]),["user","User Submitted"],["stash","My Stash"]];
const left=FACTS.filter(f=>!S.seen.includes(f.id)).length;
return `<h2>Scroll. Learn. Rank up.</h2><p class="sub">Every new fact you scroll to is +1 XP, with +5 bonus every 5. ${left?left+" fresh facts left.":"You've seen them all!"}</p>
<button class="btn chaos" data-act="chaos">RANDOM CHAOS</button>
${filter==="all"?pollCard():""}
<div class="filters">${chips.map(([k,l])=>`<button class="fchip ${filter===k?"on":""}" data-act="filter" data-id="${k}">${l}</button>`).join("")}<button class="fchip" data-act="share" style="background:var(--a1);color:var(--on1)">+ Share a fact</button></div>
<div class="feed" id="feed"></div><div id="more" style="min-height:40px"></div>`}
let FL=[],shown=0;
function initFeed(){FL=feedList();shown=0;if(!FL.length){$("#feed").innerHTML=`<div class="empty card" style="grid-column:1/-1">${filter==="stash"?"Your stash is empty. Hit Save to Stash on any fact.":"Nothing here yet. Tap + Share a fact and be the first."}</div>`;return}
obs=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const id=en.target.dataset.fid;obs.unobserve(en.target);if(S.seen.includes(id)||String(id)[0]==="u")return;S.seen.push(id);S.newSeen=(S.newSeen||0)+1;let x=1;if(S.seen.length%5===0){x=6;toast("+5 bonus! Scroll streak")}addXp(x)}),{threshold:.7});
more=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))loadMore()},{rootMargin:"300px"});loadMore()}
function loadMore(){const feed=$("#feed");if(!feed)return;const part=FL.slice(shown,shown+6);feed.insertAdjacentHTML("beforeend",part.map((f,i)=>factCard(f,i)).join(""));
feed.querySelectorAll(".card[data-fid]:not([data-o])").forEach(c=>{c.dataset.o=1;obs.observe(c)});shown+=part.length;const m=$("#more");
if(shown<FL.length){m.innerHTML="";more.disconnect();more.observe(m)}else{more.disconnect();m.innerHTML=`<div class="empty">That's the end of the feed.<br>Play a game to keep climbing the ranking.</div>`}}
const PAL=[["#ff3ea5","#9b5cff"],["#c6ff1a","#00c2a8"],["#ff7a18","#ff3ea5"],["#00d4ff","#7b2ff7"],["#fcee0a","#ff2a6d"]];
let palI=0;
function memeHTML(f){const p=PAL[palI%PAL.length];const dark=palI%PAL.length===1||palI%PAL.length===4;
return `<div class="pop"><div class="meme" style="background:linear-gradient(145deg,${p[0]},${p[1]});${dark?"color:#0b0a12;text-shadow:none":""}"><div><span class="mc">${f.cat}</span></div><div><div class="big">${{ "Weird Animals":"🦦","History Fails":"🗿","Shower Thoughts":"🚿","Gaming Lore":"🕹️"}[f.cat]}</div><div class="mt">${fmt(f.text).replace(/<b>/g,"<u>").replace(/<\/b>/g,"</u>")}</div></div><div class="mf"><span>NO CAP FACTS</span><span>${S.avatar} ${esc(S.nick)}</span></div></div>
<div class="row"><button class="btn pink" data-act="remix" data-id="${f.id}">Remix colours</button><button class="btn ghost" data-act="close">Close</button></div><p style="text-align:center;color:var(--mute);margin-top:10px;font-size:14px">Screenshot it and send it to the group chat.</p></div>`}
function openModal(h){window.scrollTo(0,0);const m=$("#modal");m.innerHTML=h;m.hidden=false}
function closeModal(){$("#modal").hidden=true;$("#modal").innerHTML=""}
function chaos(){sfx.chaos();const els=[$("main"),$(".top")];els.forEach(e=>{e.classList.remove("shake");e.offsetHeight;e.classList.add("shake")});
const f=shuffle(allFacts())[0];setTimeout(()=>{els.forEach(e=>e.classList.remove("shake"));sfx.win();openModal(`<div class="pop"><div class="card" style="border:2px solid var(--a3);box-shadow:0 0 50px color-mix(in srgb,var(--a3) 50%,transparent)"><p class="big" style="font-size:28px;color:var(--a3)">CHAOS FACT UNLOCKED</p>${factCard(f).replace(/<article class="card"[^>]*>/,"<div>").replace("</article>","</div>")}<div class="row"><button class="btn" data-act="chaos2">Again</button><button class="btn ghost" data-act="close">Close</button></div></div></div>`);addXp(1)},520)}

// ---------- arcade ----------
let G=null;
function vArcade(){return `<div id="arena"></div>`}
function arcadeHome(){G=null;$("#arena").innerHTML=`<h2>The Arcade</h2><p class="sub">Every win pays XP and moves you up the world ranking. You're <b style="color:var(--a1)">#${myRank()||"-"}</b> right now.</p><div class="grid3 two" style="display:grid;gap:14px">
<button class="game" data-act="game" data-id="cap"><span class="em">🧢</span><span class="big">No Cap or Cap?</span><p>Real fact or total fabrication? Hot streaks multiply your XP. Best: ${S.capBest}</p></button>
<button class="game" data-act="game" data-id="blitz"><span class="em">⏱️</span><span class="big">60-Second Speed Blitz</span><p>True or False, as fast as your thumbs go. Best: ${S.blitzBest}</p></button>
<button class="game" data-act="game" data-id="wyr" style="grid-column:1/-1"><span class="em">🤔</span><span class="big">Would You Rather: Weird Facts</span><p>Pick a side and see how the rest of the teens voted.</p></button></div>`}
const back=`<button class="btn ghost back" data-act="arcade">Back to Arcade</button>`;
function startCap(){G={g:"cap",q:shuffle(CAPQ),i:0,score:0,answered:false};capRound()}
function capRound(){const a=$("#arena"),q=G.q[G.i%G.q.length];
a.innerHTML=`${back}<div class="arena"><div class="stats"><span>Hot streak <b>${S.hot}</b></span><span>Round <b>${G.i+1}</b></span><span>Won <b>+${G.score}</b></span></div><div class="q">${esc(q[0])}</div>
<div class="pair"><button class="btn" data-act="cap" data-id="1">No Cap</button><button class="btn pink" data-act="cap" data-id="0">Cap</button></div><div id="res"></div></div>`}
function capAnswer(v){if(G.answered)return;G.answered=true;const q=G.q[G.i%G.q.length],ok=(+v===q[1]);G.played=1;S.played++;
let msg;if(ok){S.hot++;S.bestHot=Math.max(S.bestHot,S.hot);const x=10+Math.min(S.hot,10)*2;G.score+=x;S.capBest=Math.max(S.capBest,G.score);addXp(x);sfx.win();msg=`<div class="res ok"><b>${q[1]?"No cap!":"Caught the cap!"} +${x} XP</b><br>${esc(q[2])}</div>`}
else{S.hot=0;save();sfx.fail();msg=`<div class="res bad"><b>L take. Streak reset.</b><br>${esc(q[2])}</div>`}
$("#res").innerHTML=msg+`<button class="btn" style="width:100%;margin-top:12px" data-act="capnext">Next one</button>`;
document.querySelectorAll(".pair .btn").forEach(b=>b.disabled=true);save()}
function startBlitz(){G={g:"blitz",q:shuffle(BLITZ),i:0,ok:0,bad:0,t:60,run:true};const a=$("#arena");
a.innerHTML=`${back}<div class="arena"><div class="stats"><span>Time <b id="bt">60</b>s</span><span>Right <b id="bo">0</b></span><span>Wrong <b id="bw">0</b></span></div><div class="timer"><i id="bb"></i></div><div class="q" id="bq"></div><div class="pair"><button class="btn" data-act="bl" data-id="1">True</button><button class="btn pink" data-act="bl" data-id="0">False</button></div></div>`;blitzQ();
const end=Date.now()+60000;const iv=setInterval(()=>{const left=Math.max(0,(end-Date.now())/1000);G.t=left;const t=$("#bt");if(!t){clearInterval(iv);return}t.textContent=Math.ceil(left);$("#bb").style.width=left/60*100+"%";if(left<=0){clearInterval(iv);blitzEnd()}},200);timers.push(iv)}
function blitzQ(){$("#bq").textContent=G.q[G.i%G.q.length][0]}
function blitzAns(v){if(!G.run)return;const ok=(+v===G.q[G.i%G.q.length][1]);if(ok){G.ok++;tone(880,.06,"square",0,.06)}else{G.bad++;tone(150,.15,"sawtooth",0,.08)}
$("#bo").textContent=G.ok;$("#bw").textContent=G.bad;G.i++;blitzQ()}
function blitzEnd(){G.run=false;const x=Math.max(0,G.ok*4-G.bad*2);const nb=G.ok>S.blitzBest;S.blitzBest=Math.max(S.blitzBest,G.ok);S.played++;addXp(x);x>0?sfx.win():sfx.fail();
$("#arena").innerHTML=`<div class="arena"><h2>Time's up!</h2><div class="big" style="font-size:96px;color:var(--a1)">${G.ok}</div><p class="sub">correct answers, ${G.bad} wrong${nb&&G.ok?"<br><b style='color:var(--a3)'>NEW PERSONAL BEST</b>":""}<br>You earned <b>+${x} XP</b></p><div class="pair"><button class="btn" data-act="game" data-id="blitz">Run it back</button><button class="btn ghost" data-act="arcade">Arcade</button></div></div>`}
function startWyr(){const un=WYR.map((w,i)=>i).filter(i=>S.wyr[i]===undefined);G={g:"wyr",i:un.length?un[0]:(Math.random()*WYR.length|0)};wyrShow()}
function wyrShow(sel){const w=WYR[G.i],ch=sel!==undefined?sel:S.wyr[G.i],done=ch!==undefined;
const pa=w[2],pb=100-pa;const o=(k,t,p)=>`<button class="opt ${done&&ch===k?"mine":""}" data-act="wv" data-id="${k}" ${done?"disabled":""}><div class="bar" style="width:${done?p:0}%"></div><span>${done?`<span class="pc">${p}%</span>`:""}${esc(t)}</span></button>`;
$("#arena").innerHTML=`${back}<div class="arena" style="text-align:left"><div class="stats"><span>Dilemma <b>${G.i+1}/${WYR.length}</b></span><span>${done?"Teens have spoken":"Pick one"}</span></div><h3 style="margin:14px 0">Would you rather...</h3><div class="wyr">${o(0,w[0],pa)}<div class="or">OR</div>${o(1,w[1],pb)}</div>${done?`<button class="btn" style="width:100%;margin-top:16px" data-act="wnext">Next dilemma</button>`:""}</div>`;
if(done&&sel!==undefined){document.querySelectorAll(".opt .bar").forEach(b=>{const w=b.style.width;b.style.width="0";requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.width=w))})}}

// ---------- shop & me ----------
const THEMES={neon:{name:"Neon (default)",sw:["#0b0a12","#c6ff1a","#9b5cff","#ff3ea5"]}};
function vShop(){const rows=[`<div class="item"><div class="sw">${THEMES.neon.sw.map(c=>`<i style="background:${c}"></i>`).join("")}</div><div class="tx"><b>Neon</b><p>The OG. Lime, purple, pink.</p></div>${S.theme==="neon"?`<button class="btn ghost" disabled>Equipped</button>`:`<button class="btn" data-act="equip" data-id="neon">Equip</button>`}</div>`];
SHOP.forEach(s=>{const own=S.owned.includes(s.id),on=s.type==="theme"?S.theme===s.id:S.badge===s.id;
const btn=own?(on?`<button class="btn ghost" data-act="equip" data-id="${s.id}">${s.type==="badge"?"Unequip":"Equipped"}</button>`:`<button class="btn" data-act="equip" data-id="${s.id}">Equip</button>`):`<button class="btn pink" data-act="buy" data-id="${s.id}" ${S.xp<s.price?"disabled":""}>${s.price} XP</button>`;
rows.push(`<div class="item">${s.type==="theme"?`<div class="sw">${s.sw.map(c=>`<i style="background:${c}"></i>`).join("")}</div>`:`<div class="ic">${s.icon}</div>`}<div class="tx"><b>${s.name}</b><p>${s.desc}${!own&&S.xp<s.price?` Need ${s.price-S.xp} more XP.`:""}</p></div>${btn}</div>`)});
return `<h2>Vibe Shop</h2><p class="sub">You have <b style="color:var(--a1)">${S.xp} XP</b>. Spend it on drip.</p><h3>Themes</h3><div class="shop">${rows.slice(0,4).join("")}</div><h3 class="sec">Badges</h3><div class="shop">${rows.slice(4).join("")}</div>`}
let wipe=0;
function vMe(){const seg=`<div class="seg">${[["profile","Profile"],["stash","Stash"],["shop","Shop"]].map(([k,l])=>`<button class="${meTab===k?"on":""}" data-act="metab" data-id="${k}">${l}</button>`).join("")}</div>`;
if(meTab==="shop")return seg+vShop();
if(meTab==="stash"){const st=allFacts().filter(f=>S.stash.includes(f.id));return seg+`<h2>Saved Stash</h2><p class="sub">${st.length} saved</p><div class="feed">${st.map(factCard).join("")||`<div class="empty card" style="grid-column:1/-1">Nothing saved yet. Hit Save to Stash in the feed.</div>`}</div>`}
const bd=SHOP.find(s=>s.id===S.badge);
return seg+`<div class="card"><div class="me"><div class="avbig">${S.avatar}</div><div style="flex:1;min-width:0"><label>Nickname<input id="nick" maxlength="14" value="${esc(S.nick)}"></label>${bd?`<span class="bdg">${bd.icon} ${bd.name}</span>`:""}</div></div>
<div class="statgrid"><div class="stat"><b>${S.xp}</b><small>XP</small></div><div class="stat"><b>${S.dayStreak}</b><small>Day streak</small></div><div class="stat"><b>${myRank()||"-"}</b><small>World rank</small></div></div>
<h3 class="sec">Pick your avatar</h3><div class="avs">${AVATARS.map(a=>`<button class="av ${a===S.avatar?"on":""}" data-act="avatar" data-id="${a}">${a}</button>`).join("")}</div>
<h3 class="sec">Sound effects</h3><button class="btn ${S.sound?"":"ghost"}" data-act="sound">${S.sound?"Sound is ON":"Sound is OFF"}</button></div>
<div class="sec" style="text-align:center"><button class="btn ghost" data-act="wipe">${wipe?"Tap again to wipe everything":"Reset my progress"}</button></div>`}

// ---------- online ranking ----------
let rows=[],myRow=null,sdkOk=false,syncT,lastSync=0,syncing=false,created=false,lastSig="";
async function initSdk(){if(!window.dataSdk)return;try{const r=await window.dataSdk.init({onDataChanged(d){rows=d;myRow=d.find(x=>x.pid===S.pid)||null;if(tab==="rank")renderRank();else if(tab==="me"&&meTab==="profile"){const el=document.querySelector(".stat:nth-child(3) b");if(el)el.textContent=myRank()||"-"}}});sdkOk=r.isOk;if(sdkOk&&S.named)schedule(400)}catch(e){sdkOk=false}}
function schedule(ms=2500){if(!S.named)return;clearTimeout(syncT);syncT=setTimeout(doSync,ms)}
async function doSync(){if(!sdkOk||!S.named||syncing)return;if(Date.now()-lastSync<800)return schedule(900);
const sig=[S.nick,S.avatar,S.xp].join("|");if(sig===lastSig&&myRow)return;
if(created&&!myRow)return schedule(2500);
if(!myRow&&rows.length>=990){toast("Ranking is full right now");return}
syncing=true;lastSync=Date.now();const rec={pid:S.pid,name:S.nick,avatar:S.avatar,xp:S.xp,updated_at:new Date().toISOString()};let r;
try{r=myRow?await window.dataSdk.update({...myRow,...rec}):await window.dataSdk.create(rec)}catch(e){r={isOk:false}}
syncing=false;if(r.isOk){lastSig=sig;if(!myRow)created=true;if([S.nick,S.avatar,S.xp].join("|")!==sig)schedule(900)}else{schedule(8000)}if(tab==="rank")renderRank()}
function board(){const m=new Map();rows.forEach(r=>{const o=m.get(r.pid);if(!o||r.xp>o.xp)m.set(r.pid,{pid:r.pid,name:r.name,avatar:r.avatar,xp:+r.xp||0})});
if(S.named)m.set(S.pid,{pid:S.pid,name:S.nick,avatar:S.avatar,xp:S.xp});return [...m.values()].sort((a,b)=>b.xp-a.xp)}
function myRank(){if(!S.named)return 0;const b=board();return b.findIndex(r=>r.pid===S.pid)+1}
function vRank(){return `<h2>Global Ranking</h2><p class="sub">Everyone playing this page, ranked by XP. Scroll facts and win games to climb.</p><div id="rankbox"></div>`}
function renderRank(){const box=$("#rankbox");if(!box)return;const b=board(),i=b.findIndex(r=>r.pid===S.pid),top=b.slice(0,25);
const row=(r,k)=>`<div class="lb ${r.pid===S.pid?"you":""} ${k<3?"p"+k:""}"><span class="rk">${k+1}</span><span style="font-size:24px">${esc(r.avatar)}</span><span class="n">${esc(r.name)}${r.pid===S.pid?" (you)":""}</span><span class="x">${r.xp} XP</span></div>`;
const synced=sdkOk&&myRow&&lastSig===[S.nick,S.avatar,S.xp].join("|");
box.innerHTML=`<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px"><div><small style="color:var(--mute);font-weight:700">YOUR RANK</small><div class="big" style="font-size:40px;color:var(--a1)">#${i+1}<span style="font-size:16px;color:var(--mute)"> of ${b.length}</span></div></div><div style="text-align:right"><span class="live ${sdkOk?"on":""}">${sdkOk?(synced?"Live, synced":"Syncing..."):"Offline"}</span><div style="color:var(--mute);font-size:14px;margin-top:4px">${S.xp} XP</div></div></div>
${top.map(row).join("")}${i>=25?`<div class="or" style="margin:8px 0">...</div>${row(b[i],i)}`:""}${b.length<3?`<p class="empty">Early days! Share this page with friends to fill the board.</p>`:""}`}

// ---------- welcome ----------
let tmpAv=S.avatar;
function welcome(){window.scrollTo(0,0);const m=$("#modal");m.hidden=false;m.innerHTML=`<div class="pop"><form id="onbf" class="card" style="border:2px solid var(--a1);gap:14px"><div class="logo" style="font-size:34px">NO CAP<span style="font-size:34px">FACTS</span></div><p style="font-weight:700;font-size:19px">Weird facts. Real XP. Global bragging rights.</p>
<label>What should we call you?<input id="onn" maxlength="14" autocomplete="off" placeholder="Nickname (not your real name)" required></label>
<div class="avs" id="onav">${AVATARS.slice(0,12).map(a=>`<button type="button" class="av ${a===tmpAv?"on":""}" data-act="onav" data-id="${a}">${a}</button>`).join("")}</div>
<p style="color:var(--mute);font-size:13px">Your nickname and XP show on the public ranking. Keep it a nickname.</p><button class="btn" type="submit" id="ongo" disabled>Let's go</button></form></div>`;setTimeout(()=>$("#onn").focus(),100)}

// ---------- events ----------
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,id=b.dataset.id;if(a!=="sound")sfx.click();
const F=()=>allFacts().find(f=>f.id===id);
switch(a){
case"tab":tab=id;render();break;
case"filter":filter=id;render();break;
case"react":{const r=S.react[id]=S.react[id]||[],i=r.indexOf(b.dataset.e);if(i<0){r.push(b.dataset.e);S.xp+=1;schedule()}else r.splice(i,1);save();head();const f=F();b.classList.toggle("on",i<0);b.querySelector("span").textContent=count(f,b.dataset.e);break}
case"stash":{const i=S.stash.indexOf(id);if(i<0){S.stash.push(id);addXp(2,"Stashed");}else S.stash.splice(i,1);save();if(filter==="stash"||tab==="me")render();else{b.classList.toggle("on",i<0);b.textContent=i<0?"Saved":"Save to Stash"}break}
case"meme":palI=hash(id)%PAL.length;openModal(memeHTML(F()));break;
case"remix":palI++;openModal(memeHTML(F()));break;
case"close":closeModal();break;
case"chaos":chaos();break;
case"chaos2":closeModal();chaos();break;
case"arcade":arcadeHome();break;
case"game":({cap:startCap,blitz:startBlitz,wyr:startWyr})[id]();break;
case"cap":capAnswer(id);break;
case"capnext":G.i++;G.answered=false;capRound();break;
case"bl":blitzAns(id);break;
case"wv":{S.wyr[G.i]=+id;addXp(5,"Vote locked");save();wyrShow(+id);break}
case"wnext":{const un=WYR.map((w,i)=>i).filter(i=>S.wyr[i]===undefined);G.i=un.length?un[0]:(G.i+1)%WYR.length;wyrShow();break}
case"poll":S.polls[today()]=+id;addXp(5,"Poll answered");render();break;
case"avatar":S.avatar=id;save();schedule(900);render();break;
case"metab":meTab=id;render();break;
case"share":openModal(`<div class="pop"><form id="subf" class="card"><h3>Share your own fact</h3><label>Category<select id="sc">${CATS.map(c=>`<option>${c}</option>`).join("")}</select></label><label>Your fact<textarea id="st" maxlength="200" placeholder="Did you know that..." required></textarea></label><div class="cnt"><span id="sn">0</span>/200</div><button class="btn" type="submit">Publish (+20 XP)</button><button class="btn ghost" type="button" data-act="close">Cancel</button></form></div>`);break;
case"onav":tmpAv=id;S.avatar=id;document.querySelectorAll("#onav .av").forEach(x=>x.classList.toggle("on",x.dataset.id===id));break;
case"sound":S.sound=!S.sound;save();head();if(tab==="me")render();sfx.click();break;
case"buy":{const s=SHOP.find(x=>x.id===id);if(S.xp>=s.price){S.xp-=s.price;S.owned.push(id);if(s.type==="theme")S.theme=id;else S.badge=id;save();sfx.unlock();toast("Unlocked "+s.name+"!");render()}break}
case"equip":{const s=SHOP.find(x=>x.id===id);if(id==="neon")S.theme="neon";else if(s.type==="theme")S.theme=id;else S.badge=S.badge===id?"":id;save();render();break}
case"wipe":if(wipe){(async()=>{try{if(myRow)await window.dataSdk.delete(myRow)}catch(e){}localStorage.removeItem(KEY);location.reload()})()}else{wipe=1;b.textContent="Tap again to wipe everything"}break;
}});
$("#sndBtn").addEventListener("click",()=>{S.sound=!S.sound;save();head();sfx.click()});
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal"&&S.named)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&S.named)closeModal()});
document.addEventListener("input",e=>{if(e.target.id==="nick"){S.nick=e.target.value.trim()||"Anon Goblin";save();schedule(1800)}if(e.target.id==="onn")$("#ongo").disabled=e.target.value.trim().length<2;if(e.target.id==="st")$("#sn").textContent=e.target.value.length});
document.addEventListener("submit",e=>{if(e.target.id==="onbf"){e.preventDefault();const n=$("#onn").value.trim();if(n.length<2)return;S.nick=n.slice(0,14);S.avatar=tmpAv;S.named=true;S.xp+=0;save();closeModal();sfx.unlock();toast("Welcome, "+S.nick+"!");render();schedule(300);return}if(e.target.id!=="subf")return;e.preventDefault();const t=$("#st").value.trim();if(t.length<10){toast("Add a bit more detail (10+ characters)");return}
S.userFacts.unshift({id:"u"+Date.now(),cat:$("#sc").value,text:t,by:S.nick});addXp(20);sfx.win();toast("Published! +20 XP");closeModal();filter="user";tab="feed";render()});
render();if(!S.named)welcome();initSdk();
