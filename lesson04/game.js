{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('shengwuguanxidamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('shengwuguanxidamaoxian',JSON.stringify(save))}catch(e){}};
// 等待后若玩家已离开本关，就永远停在这里
const alive=async(run,p)=>{const v=await p;if(run!==RUN)await new Promise(()=>{});return v};

/* ---------- 声音 ---------- */
let ac,mg,sg,step=0,nextT=0;const vo=new Audio();vo.preload='auto';let voEnd=null;
function audio(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);sg=ac.createGain();sg.gain.value=.5;sg.connect(ac.destination);nextT=ac.currentTime+.1;setInterval(music,120)}
 if(ac.state!=='running')ac.resume().catch(()=>{});unlock();duck()}
const duck=()=>{if(mg)mg.gain.setTargetAtTime(!save.mus||document.hidden?0:voEnd?.05:.15,ac.currentTime,.15)};
function tone(f,t,d,type,g,to,slide){const o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.012);e.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(e).connect(to);o.start(t);o.stop(t+d+.05)}
const N=n=>440*2**((n-69)/12);
const CH=[[45,60,64,69],[41,57,60,65],[48,64,67,72],[43,59,62,67]],MEL=[81,0,76,79,81,0,84,0,81,79,77,0,72,0,77,0,79,0,76,0,79,84,83,79,74,0,79,0,83,81,79,0];
function music(){if(!save.mus||document.hidden){nextT=ac.currentTime+.1;return}
 while(nextT<ac.currentTime+.35){const c=CH[(step>>3)%4],k=step%8,b=60/124/2,up=$('#play').classList.contains('w1')?2:0;
  if(k%4===0)tone(N(c[0]+up),nextT,.42,'triangle',.7,mg);
  if(k%2)c.slice(1).forEach(n=>tone(N(n+up),nextT,.12,'triangle',.16,mg));
  const m=MEL[step%32];if(m&&(step>>5)%4!==3)tone(N(m+up),nextT,.3,'sine',.42,mg);
  if(k%4===2)tone(2400,nextT,.03,'square',.03,mg);
  nextT+=b;step++}}
const SFX={tap:t=>tone(660,t,.07,'sine',.4,sg),good:t=>[72,76,79,84].forEach((n,i)=>tone(N(n),t+i*.06,.2,'triangle',.5,sg)),bad:t=>tone(230,t,.28,'sawtooth',.18,sg,110),coin:t=>{tone(988,t,.07,'square',.13,sg);tone(1319,t+.06,.16,'square',.13,sg)},split:t=>tone(300,t,.2,'sine',.6,sg,900),zap:t=>tone(1500,t,.16,'sawtooth',.14,sg,260),win:t=>[60,64,67,72,67,72,76,79].forEach((n,i)=>tone(N(n+7),t+i*.09,.32,'triangle',.5,sg))};
const sfx=k=>{if(ac&&ac.state==='running')SFX[k](ac.currentTime+.01)};
// 录音包开头可能带有来源标签（ID3），要先跳过，不然每句都会错位、句尾被剪掉
const untag=b=>{const h=new Uint8Array(b,0,10);return h[0]===73&&h[1]===68&&h[2]===51?b.slice(10+(h[6]<<21|h[7]<<14|h[8]<<7|h[9])):b};
const packs={};const pack=k=>packs[k]||(packs[k]=fetch('voice/'+k+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(untag).catch(e=>{delete packs[k];throw e}));
let voUrl;const unlock=()=>{if(unlock.done)return;unlock.done=1;vo.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';vo.play().catch(()=>{})};
let voT=0;
// 每次只有一句在说。say() 说完整句才回传 true；被新的一句打断、关掉配音或读不到录音时回传 false
function hush(){vo.onended=vo.onerror=null;vo.pause();if(voEnd)voEnd(false)}
function say(t){hush();if(!save.voc||!t)return Promise.resolve(false);
 return new Promise(r=>{let ready=0,pos=-1,still=0,sec=0;const fin=ok=>{if(voEnd!==fin)return;clearInterval(voT);voEnd=null;document.body.classList.remove('talking');duck();r(ok===true)};
  voEnd=fin;clearInterval(voT);
  // 只有真的停住了才放弃，网速慢或句子长都不会剪断；离开画面时暂停，回来接着说
  voT=setInterval(()=>{if(voEnd!==fin||document.hidden)return;if(!ready){if(++sec>40)fin(false);return}if(vo.currentTime!==pos){pos=vo.currentTime;still=0;return}if(++still>8)return fin(false);if(vo.paused&&!vo.ended)vo.play().catch(()=>{})},1000);
  const [k,at,n]=VOICE_AT[vid(t)];pack(k).then(b=>{if(voEnd!==fin)return;URL.revokeObjectURL(voUrl);voUrl=URL.createObjectURL(new Blob([b.slice(at,at+n)],{type:'audio/mpeg'}));vo.onended=()=>fin(true);vo.onerror=()=>fin(false);vo.src=voUrl;ready=1;document.body.classList.add('talking');duck();if(!document.hidden)return vo.play().catch(()=>{})}).catch(()=>fin(false))})}
// 答错的短提示：如果题目或讲解还没说完，就不打断它
const nudge=()=>{if(!voEnd)say(pick(OOPS))};
document.addEventListener('visibilitychange',()=>{if(document.hidden)vo.pause();else if(voEnd&&vo.src)vo.play().catch(()=>{});if(ac)duck()});

/* ---------- 小图标 ---------- */
const UI={back:ln('M15 4L7 12l8 8','#32204a',3.4),spk:pa('M3 9h4l6-5v16l-6-5H3z','#32204a')+ln('M16.5 8.5q3 3.500 7M19.500 5.500q5 6.500 13','#32204a',2.2).replace(/M16[^"]*/,'M16.5 8.5q3 3.5 0 7M19.5 5.5q5 6.5 0 13'),mus:ln('M9 18V5l11-2v13','#32204a',2.6)+el(6.5,18,3,2.500,'#32204a')+el(17.500,16,3,2.500,'#32204a'),book:pa('M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z','#d13c62')+ln('M12 6v14','#fff',1.6),x:ln('M6 6l12 12M18 6L6 18','#32204a',3.2)};
const ui=k=>svg('0 0 24 24',UI[k]);
const star=on=>svg('0 0 24 24',`<path d="M12 1.500l3.200 6.700 7.300.900-5.400 5 1.500 7.200L12 17.700l-6.600 3.600 1.500-7.200-5.400-5 7.300-.900z" fill="${on?'#ffc93c':'#d9cfe0'}" stroke="${on?'#e29a00':'#c4b8cd'}" stroke-width="1"/>`,on?'class="on"':'');
const heart=on=>svg('0 0 140 140',IC.heart,on?'':'class="no"');
$('#defs').innerHTML=DEFS;$('#back').innerHTML=ui('back');$('#bookBtn').innerHTML=ui('book');$('#tkbot').innerHTML=robot();
const paintTools=()=>{$$('.mus').forEach(b=>{b.innerHTML=ui('mus');b.classList.toggle('off',!save.mus);b.setAttribute('aria-pressed',!!save.mus)});$$('.voc').forEach(b=>{b.innerHTML=ui('spk');b.classList.toggle('off',!save.voc);b.setAttribute('aria-pressed',!!save.voc)})};
$$('.mus').forEach(b=>b.onclick=()=>{save.mus^=1;keep();audio();paintTools()});
$$('.voc').forEach(b=>b.onclick=()=>{save.voc^=1;if(!save.voc)hush();keep();paintTools()});paintTools();

/* ---------- 首页场景 ---------- */
const fl=(k,x,y,s,r=0)=>`<g transform="translate(${x},${y}) scale(${s}) rotate(${r}) translate(-70,-70)">${IC[k]}</g>`;
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#2f9e6e"/><stop offset=".6" stop-color="#8fd98a"/><stop offset="1" stop-color="#e6f3a0"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${ci(930,150,120,'#fff6b8','opacity=".55"')}${ci(930,150,74,'#ffe066')}
${pa('M0 300q150-90 330-30t330-30 290 20 250-40v340H0z','#5fb86a')}${pa('M0 0h1200v70q-120 50-230 12T740 84 520 62 300 90 120 66 0 100z','#1f7a4d')}${pa('M40 40h70q-14 220 24 420H10Q54 250 40 40zM1100 40h70q-14 210 20 420h-126q46-210 36-420z','#8a5a3a')}
${pa('M0 420q200-60 420-14t420-14 360 6v162H0z','#3f9d5a')}${pa('M0 486q240-50 500-10t700-16v100H0z','#2b7d47')}${fl('nestfern',90,250,1.1)}${fl('orchid',1130,240,1)}${fl('ivy',1135,400,1.05)}${fl('deer',520,430,.7)}${fl('eagleFly',850,110,.8)}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#ffe8a8"/>${pa('M0 110q160-60 330-16t330-20 340 10v216H0z','#f3cf74')}${pa('M0 210q180-40 360-6t340-16 300 10v102H0z','#58bcd6')}${pa('M0 244q200-26 400 0t600-8v64H0z','#38a3c9')}${[[80,120],[660,110],[930,130]].map(([x,y])=>ln(`M${x} ${y}V${y-50}`,'#8a5a3a',8)+el(x,y-58,50,15,'#7fae4a')).join('')}`,
`<rect width="1000" height="300" fill="#2f8f5b"/>${pa('M0 80q160-50 320-14t320-16 360 10v240H0z','#267a4c')}${[40,300,590,880].map(x=>pa(`M${x} 0h34q-6 150 12 300h-58q18-150 12-300z`,'#5d4a2f','opacity=".7"')).join('')}${pa('M0 262q170-22 340-4t330-6 330 6v42H0z','#14532d')}`];
const FLO=[fl('lion',560,70,.5)+fl('frog',420,262,.42)+fl('elephant',810,66,.5)+fl('clown',800,258,.45)+fl('shark',185,262,.45),fl('rafflesia',215,262,.42)+fl('nestfern',545,62,.5)+fl('deer',600,250,.45)+fl('tiger',800,250,.45)+fl('orchid',800,56,.45)];
function map(){$$('.world').forEach((w,k)=>{w.querySelectorAll('svg.land,.node').forEach(n=>n.remove());
 w.insertAdjacentHTML('afterbegin',svg('0 0 1000 300',lands[k]+ln(path,'#fff',9,'opacity=".75" stroke-dasharray="3 20"'),'class="land" preserveAspectRatio="none"')+svg('0 0 1000 300',FLO[k],'class="land" preserveAspectRatio="xMidYMid slice"'));
 const nx=LEVELS.findIndex((_,i)=>!save.s[i]);
 w.insertAdjacentHTML('beforeend',LEVELS.map((l,i)=>l.w!==k?'':`<button class="node ${save.s[i]?'done':''} ${i===nx?'next':''}" data-i="${i}" style="left:${POS[i%5][0]}%;top:${POS[i%5][1]+4}%"><i>${i+1}</i><b>${l.name}</b><span class="st">${save.s[i]?[1,2,3].map(n=>star(n<=save.s[i])).join(''):''}</span></button>`).join(''));
 w.querySelectorAll('.node').forEach(b=>b.onclick=()=>{audio();sfx('tap');start(+b.dataset.i)})});
 $('#go').textContent=Object.keys(save.s).length?(nextLevel()<0?'再玩一次':'继续冒险'):'开始冒险'}
const nextLevel=()=>LEVELS.findIndex((_,i)=>!save.s[i]);
const show=id=>{$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));$$('.pane').forEach(p=>p.classList.remove('on'))};
function home(){RUN++;hush();$('#play').classList.remove('w1');show('home');map()}
$('#back').onclick=()=>{sfx('tap');home()};
$('#go').onclick=()=>{audio();sfx('tap');start(Math.max(0,nextLevel()),!Object.keys(save.s).length)};
$('#bookBtn').onclick=()=>{audio();const b=$('#book .box');b.innerHTML=`<h2>必背知识笔记</h2><button class="tool x" aria-label="关闭">${ui('x')}</button><ol>${NOTES.map((n,i)=>`<li><button class="say" data-i="${i}" aria-label="听一听">${ui('spk')}</button><div><b>${n[0]}</b>${n[1]}</div></li>`).join('')}</ol>`;
 $('#book').classList.add('on');b.querySelector('.x').onclick=()=>{hush();$('#book').classList.remove('on')};b.querySelectorAll('.say').forEach(s=>s.onclick=()=>say(NOTES[s.dataset.i][1]))};

const DECO=[svg('0 0 1000 700',`${pa('M0 700V560q130-50 270-14t250-10 240 6 240-30v188z','#f3cf74','opacity=".6"')}${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#8bcf5f','opacity=".7"')}<g opacity=".25">${fl('hornbill',60,190,.8)}${fl('clown',935,230,.9)}${fl('lion',920,520,.8)}${fl('frog',80,500,.7)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".25">${fl('nestfern',70,190,1)}${fl('orchid',935,230,1)}${fl('rafflesia',80,540,.8)}${fl('ivy',930,540,.9)}</g>${pa('M0 700v-60q170-40 340-6t330-4 330 0v70z','#0f3f23')}`,'preserveAspectRatio="xMidYMid slice"')];
/* ---------- 关卡流程 ---------- */
const prog=(k,n)=>$('#prog i').style.width=k/n*100+'%';
const stage=h=>{$('#stage').innerHTML=h;return $('#stage')};
const ask=q=>`<div class="ask"><button class="say" aria-label="再听一次">${ui('spk')}</button><span>${q}</span></div>`;
const bindSay=q=>$('#stage .ask .say').onclick=()=>say(q);
async function start(i,first){const run=++RUN;cur=i;const L=LEVELS[i];show('play');$('#play').classList.toggle('w1',L.w===1);$('#deco').innerHTML=DECO[L.w];$('#ttl').textContent=`第${i+1}关 ${L.name}`;prog(0,1);stage('');
 if(first)await alive(run,intro([{art:'robot',t:HELLO},...L.intro],L));else await alive(run,intro(L.intro,L));
 const miss=await alive(run,G[L.type](L,run));
 if(miss<0)return result(L,0);
 const st=miss<=1?3:miss<=3?2:1;save.s[i]=Math.max(save.s[i]||0,st);keep();result(L,st)}
/* ---------- 真实照片 ---------- */
const pcard=k=>{const p=PHOTOS[k];return `<button class="ph" data-k="${k}" aria-label="放大照片：${p.n}"><img src="photos/${k}.jpg" alt="${p.n}的${p.k}" width="${p.w}" height="${p.h}"><b>${p.n}</b></button>`};
const bindPh=e=>e.querySelectorAll('.ph').forEach(b=>b.onclick=()=>{sfx('tap');bigPhoto(b.dataset.k,b)});
function photos(fit,ph){const ks=ph?ph.split(' '):[];fit.classList.toggle('ph1',!!ks.length);if(!ks.length)return;
 fit.insertAdjacentHTML('beforeend',`<div class="phs n${ks.length}"><em>真实照片，点一下放大</em>${ks.map(pcard).join('')}</div>`);bindPh(fit)}
function bigPhoto(k,from){const p=PHOTOS[k],v=$('#pv'),b=v.querySelector('.box');b.innerHTML=`<button class="tool x" aria-label="关闭">${ui('x')}</button><h2>${p.n}</h2><img src="photos/${k}.jpg" alt="${p.n}的${p.k}" width="${p.w}" height="${p.h}"><p><span class="kd">${p.k}</span>${p.d}</p><small>照片：${p.by}，<a href="${p.url}" target="_blank" rel="noopener">${p.src}</a>，${p.lic}，已裁剪</small>`;
 v.classList.add('on');const cl=()=>{v.classList.remove('on');from&&from.isConnected&&from.focus()};b.querySelector('.x').onclick=cl;v.onclick=e=>{if(e.target===v)cl()};b.querySelector('.x').focus()}
$('#phoBtn').onclick=()=>{audio();sfx('tap');const b=$('#gal .box'),gs=[...new Set(Object.values(PHOTOS).map(p=>p.g))];
 b.innerHTML=`<h2>真实照片馆</h2><button class="tool x" aria-label="关闭">${ui('x')}</button><p>点一下照片，放大看清楚！</p>${gs.map(g=>`<h3>${g}</h3><div class="pg">${Object.keys(PHOTOS).filter(k=>PHOTOS[k].g===g).map(pcard).join('')}</div>`).join('')}<details><summary>照片出处</summary><ul>${Object.values(PHOTOS).map(p=>`<li><b>${p.n}</b>：${p.by}，《${p.sp}》，<a href="${p.url}" target="_blank" rel="noopener">${p.src}</a>，${p.lic}</li>`).join('')}</ul><p>CC BY 4.0 的照片可以使用，但要注明作者（<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener">许可说明</a>）。所有照片都经过裁剪和缩放。</p></details>`;
 bindPh(b);$('#gal').classList.add('on');b.querySelector('.x').onclick=()=>$('#gal').classList.remove('on')};
function intro(cs,L){return new Promise(done=>{const T=$('#talk');let k=0;const run=RUN;
 const end=()=>{T.classList.remove('on');hush();done()};
 const draw=()=>{const c=cs[k];T.querySelector('.fit').innerHTML=c.art==='robot'?ship():ART[c.art]();const s=T.querySelector('.fit>svg');s.classList.remove('ship');photos(T.querySelector('.fit'),c.ph);
  T.querySelector('.bubble div').textContent=c.t;$('#dots').innerHTML=cs.map((_,q)=>`<i class="${q<k?'d':q===k?'n':''}"></i>`).join('');$('#dots').setAttribute('aria-label',`讲解第${k+1}页，共${cs.length}页`);$('#tkPrev').style.visibility=k?'visible':'hidden';$('#tkNext').textContent=k===cs.length-1?'开始游戏':'下一页';
  const at=k;say(c.t).then(async full=>{if(!full)return;await wait(c.ph?1800:900);while($('#pv').classList.contains('on'))await wait(300);if(run===RUN&&T.classList.contains('on')&&k===at&&k<cs.length-1&&!voEnd){k++;draw()}})};
 $('#tkNext').onclick=()=>{sfx('tap');if(k===cs.length-1)end();else{k++;draw()}};$('#tkPrev').onclick=()=>{sfx('tap');k--;draw()};$('#skip').onclick=()=>{sfx('tap');end()};
 T.classList.add('on');draw()})}
function result(L,st){sfx(st?'win':'bad');if(st)confetti();const all=nextLevel()<0,b=$('#res .box'),last=cur===LEVELS.length-1;
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'生态小博士诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
 $('#res').classList.add('on');say(st?(all&&last?FINAL:L.recap):L.lose);
 if($('#rn'))$('#rn').onclick=()=>start(cur+1);$('#ra').onclick=()=>start(cur);$('#rm').onclick=home}

/* ---------- 十种玩法 ---------- */
const pause=async(run,t)=>{const full=await alive(run,say(t));await alive(run,wait(full?700:Math.min(3600,900+t.length*70)))};
const kick=(e,c='shake')=>{e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c)};
const msg=t=>{const m=$('#msg');if(m)m.textContent=t};
const imgs={};const img=k=>imgs[k]||(imgs[k]=Object.assign(new Image(),{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280" viewBox="0 0 140 140">${IC[k]}</svg>`)}));
const RC=['#e5484d','#e67700','#2b8a3e'];
const oops=t=>{sfx('bad');msg(t)};
const G={
/* 1 望远镜 */
async scan(L,run){let miss=0;const left=new Map(L.pairs.map(p=>[p.id,p]));const N=left.size;
 stage(ask(L.goal)+`<div class="fit"><div class="scan" tabindex="0" role="application" aria-label="移动望远镜，也可以用方向键">${svg('0 0 1000 600',`<defs><mask id="mk"><rect width="1000" height="600" fill="#fff"/><g id="lit"></g><circle id="ho" cx="500" cy="300" r="112" fill="#000"/></mask><clipPath id="cp"><rect width="1000" height="600" rx="30"/></clipPath></defs><g clip-path="url(#cp)">${scanScene()}${L.pairs.map(p=>{const [x,y,f]=SCAN[p.id];return `<g transform="translate(${x},${y})">${f()}</g>`}).join('')}<rect width="1000" height="600" fill="#0a2b1c" opacity=".94" mask="url(#mk)"/><circle id="hn" r="70" fill="#ffd43b" opacity="0"/></g><g id="ln"><circle r="112" fill="none" stroke="#7048e8" stroke-width="14"/><circle r="104" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/></g><g id="tg"></g>`)}</div></div><div class="low"><div id="msg"></div></div>`);
 const s=$('.scan'),v=s.querySelector('svg');let x=500,y=300,lock=0,since=0,ok=null,idle=performance.now(),used=0;bindSay(L.goal);$('.ask .say').style.visibility='hidden';msg('还有'+N+'对生物躲在黑暗里！');
 const put=()=>{$('#ho').setAttribute('cx',x);$('#ho').setAttribute('cy',y);$('#ln').setAttribute('transform',`translate(${x},${y})`)};put();
 const mv=e=>{if(lock)return;used=1;const r=v.getBoundingClientRect(),k=Math.min(r.width/1000,r.height/600);x=Math.max(0,Math.min(1000,(e.clientX-r.left-(r.width-1000*k)/2)/k));y=Math.max(0,Math.min(600,(e.clientY-r.top-(r.height-600*k)/2)/k));put()};s.onpointermove=s.onpointerdown=mv;
 s.onkeydown=e=>{const d={ArrowLeft:[-26,0],ArrowRight:[26,0],ArrowUp:[0,-26],ArrowDown:[0,26]}[e.key];if(!d||lock)return;e.preventDefault();used=1;x=Math.max(0,Math.min(1000,x+d[0]));y=Math.max(0,Math.min(600,y+d[1]));put()};
 const near=()=>[...left.values()].find(p=>Math.hypot(SCAN[p.id][0]-x,SCAN[p.id][1]-y)<62);
 const tick=t=>{if(run!==RUN||!s.isConnected)return;if(ok&&used){const p=near();if(p){if(!since)since=t;else if(t-since>380){since=0;const f=ok;ok=null;f(p)}}else since=0;const h=$('#hn');if(t-idle>9000){const q=[...left.values()][0],[a,b]=SCAN[q.id];h.setAttribute('cx',a);h.setAttribute('cy',b);h.setAttribute('class','hint')}else h.removeAttribute('class')}requestAnimationFrame(tick)};requestAnimationFrame(tick);
 while(left.size){const p=await alive(run,new Promise(r=>{ok=r;idle=performance.now()}));lock=1;$('#hn').removeAttribute('class');sfx('coin');[x,y]=SCAN[p.id];put();
  $('.ask span').textContent=p.q;$('.ask .say').style.visibility='';bindSay(p.q);say(p.q);
  $('.low').innerHTML=`<div class="opts o3">${L.opts.map((o,i)=>`<button data-i="${i}" style="color:${RC[i]}">${o}</button>`).join('')}</div>`;let first=1;
  await alive(run,new Promise(r=>$$('.low button').forEach(b=>b.onclick=()=>{if(+b.dataset.i===p.a){$$('.low button').forEach(z=>z.disabled=true);b.classList.add('y');b.style.color='#fff';sfx('good');r()}else{if(first)miss++;first=0;sfx('bad');b.classList.add('off');b.disabled=true;kick(b);nudge()}})));
  left.delete(p.id);$('#lit').insertAdjacentHTML('beforeend',`<circle cx="${x}" cy="${y}" r="112" fill="#000"/>`);$('#tg').insertAdjacentHTML('beforeend',tag(x,Math.min(575,y+92),L.opts[p.a],RC[p.a],'#fff',28));prog(N-left.size,N);$('.ask span').textContent=p.why;await pause(run,p.why);
  $('.low').innerHTML='<div id="msg"></div>';if(left.size){msg(`还有${left.size}对，继续找！`);$('.ask span').textContent=L.goal;$('.ask .say').style.visibility='hidden'}lock=0}
 $('#ho').setAttribute('r',1400);$('#ln').remove();sfx('win');await alive(run,wait(1300));return miss},

/* 2 捕食者出击 */
async hunt(L,run){let miss=0;const bgs=['sky','field','sav','forest','field','forest'];
 for(let k=0;k<L.rounds.length;k++){const R=L.rounds[k],rev=k>3;prog(k,L.rounds.length);
  const list=shuf([...Array(R.n).fill(R.ok),...R.no,...(R.n>2?[pick(R.no)]:R.no)]);
  stage(ask(R.q)+`<div class="field">${svg('0 0 600 450',BG[bgs[k]],'class="bg" preserveAspectRatio="xMidYMid slice"')}${list.map((a,i)=>`<button class="mv" data-a="${a}" data-i="${i}" aria-label="${L.names[a]}">${icon(a)}<span>${L.names[a]}</span></button>`).join('')}<div class="me">${icon(R.me)}</div><div class="cnt">0 / ${R.n}</div></div><div id="msg">${L.goal}</div>`);bindSay(R.q);say(R.q);
  const F=$('.field'),me=$('.me'),ms=$$('.mv').map((e,i)=>({e,a:list[i],x:(i+.5)/list.length,l:i%3,v:(i%2?1:-1)*(.075+Math.random()*.05+k*.006),p:Math.random()*6,on:1}));let last=0,got=0,first=1;
  await alive(run,new Promise(ok=>{const tick=t=>{if(run!==RUN||!F.isConnected)return;const dt=Math.min(.04,last?(t-last)/1000:0);last=t;const W=F.clientWidth,H=F.clientHeight;for(const m of ms){if(!m.on)continue;const w=m.e.offsetWidth,h=m.e.offsetHeight;m.x+=m.v*dt;if(m.x>1.02)m.x=-.02-w/W*.6;if(m.x<-.02-w/W*.7)m.x=1.02;const top=(H-h*1.9)*m.l/2.4+6+Math.sin(t/500+m.p)*8;m.e.style.transform=`translate(${m.x*W}px,${Math.max(0,top)}px)`;m.e.firstElementChild.style.transform=m.v<0?'scaleX(-1)':''}requestAnimationFrame(tick)};requestAnimationFrame(tick);
   ms.forEach(m=>{const go=()=>{if(!m.on||got>=R.n)return;if(m.a===R.ok){m.on=0;got++;$('.cnt').textContent=`${got} / ${R.n}`;const a=m.e.getBoundingClientRect(),b=me.getBoundingClientRect();if(rev){m.e.style.transition='transform .5s,opacity .5s';m.e.style.transform+=' translateY(-160px)';kick(me)}else{me.style.transform=`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px)`;setTimeout(()=>me.style.transform='',330);m.e.style.transition='opacity .25s .15s'}m.e.style.opacity=0;m.e.disabled=true;sfx('coin');msg(rev?'发现捕食者，快躲开！':`抓到${L.names[m.a]}了！`);if(got===R.n)setTimeout(ok,450)}
     else{if(first)miss++;first=0;sfx('bad');m.e.classList.add('no');msg(`${L.names[m.a]}不对哦！${rev?'它不会吃你。':'它不是你的猎物。'}`);setTimeout(()=>m.e.classList.remove('no'),700)}};m.e.onpointerdown=go;m.e.onclick=go})}));
  sfx('good');$('.ask span').textContent=R.why;bindSay(R.why);msg('');await pause(run,R.why)}
 prog(1,1);return miss},

/* 3 拔河 */
async tug(L,run){let miss=0,p=0;const qs=[...shuf(L.qs.slice(0,-1)),L.qs[L.qs.length-1]];
 for(let k=0;k<qs.length;k++){const Q=qs[k];prog(k,qs.length);
  stage(ask(Q.q)+`<div class="fit ov">${svg('0 0 600 270',`${el(300,250,290,16,'#0002')}<path d="M300 40V244" stroke="#fff" stroke-width="5" stroke-dasharray="10 10"/><g id="tg" style="transition:transform .5s cubic-bezier(.3,1.4,.6,1)">${ln('M60 178H540','#b0793f',12)}${ln('M60 175H540','#d9a25f',4)}<g>${at(24,96,1.05,IC[Q.l],0,'push')}</g><g>${at(430,96,1.05,flip(IC[Q.r]),0,'push2')}</g>${pa('M300 150l22 26-22 30-22-30z','#e5484d')}</g><g transform="translate(300,62)">${ci(0,0,46,'#fff')}<g id="pz"><text y="20" text-anchor="middle" font-size="56" font-weight="900" fill="#7048e8" ${FT}>?</text></g></g>${tag(66,34,'我们','#2b8a3e','#fff',20)}${tag(534,34,'对手','#e5484d','#fff',20)}`)}</div><div class="opts o4">${L.opts.map(([n,i],j)=>`<button class="oi" data-i="${j}">${icon(i)}${n}</button>`).join('')}</div><div id="msg">${L.goal}</div>`);bindSay(Q.q);say(Q.q);
  const draw=()=>$('#tg').style.transform=`translateX(${-p*13}px)`;draw();let first=1,live=1,n=0;
  (async()=>{while(live&&run===RUN){await wait(1000);if(live&&run===RUN&&$('#tg')&&++n>6&&p>-3){p-=.12;draw()}}})();
  await alive(run,new Promise(ok=>$$('.opts button').forEach(b=>b.onclick=()=>{if(+b.dataset.i===Q.a){live=0;$$('.opts button').forEach(z=>z.disabled=true);b.classList.add('y');p=Math.min(4.500,p+(first?1.300:.5));draw();sfx('good');$('#pz').innerHTML=`<g transform="translate(-36,-36) scale(.52)">${IC[L.opts[Q.a][1]]}</g>`;ok()}else{if(first)miss++;first=0;p=Math.max(-3,p-.8);draw();b.classList.add('off');b.disabled=true;oops('哎呀，绳子被拉走了！再想一想。');nudge()}})));
  msg('嘿哟！拉过来了！');$('.ask span').textContent=Q.why;bindSay(Q.why);await pause(run,Q.why)}
 prog(1,1);p=6;$('#tg').style.transform=`translateX(${-p*13}px)`;sfx('win');msg('我们赢啦！');await alive(run,wait(1000));return miss},

/* 4 表情机 */
async faces(L,run){let miss=0;const ps=shuf(L.pairs);
 for(let k=0;k<ps.length;k++){const Q=ps[k];prog(k,ps.length);const side=(s,j)=>`<div><div class="pi">${icon(s[1])}<span class="bf"></span></div><b>${s[0]}</b><div class="fc" data-j="${j}">${[0,1,2].map(f=>`<button data-f="${f}" aria-label="${s[0]}${FN[f]}">${face(f)}${FN[f]}</button>`).join('')}</div></div>`;
  stage(ask(Q.q)+`<div class="pn">${side(Q.l,0)}${side(Q.r,1)}</div><div class="low"><div id="msg">第1步：它们各是什么表情？</div></div>`);bindSay(Q.q);say(Q.q);let first=1,done=0;
  await alive(run,new Promise(ok=>$$('.fc').forEach(c=>{const s=c.dataset.j==='0'?Q.l:Q.r;c.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(+b.dataset.f===s[2]){c.querySelectorAll('button').forEach(z=>{z.disabled=true;if(z!==b)z.classList.add('off')});b.classList.add('y');c.parentNode.querySelector('.bf').innerHTML=face(s[2],'pop');sfx('good');if(++done===2)ok();else msg('对！另一边呢？')}else{if(first)miss++;first=0;b.classList.add('off');b.disabled=true;oops(`再听一次：${s[0]}得到好处，还是受到伤害？`);if(!voEnd)say(Q.q)}})})));
  $('.low').innerHTML=`<div class="opts o3">${L.kinds.map((n,i)=>`<button data-i="${i}">${n}</button>`).join('')}</div>`;$('.ask span').textContent=`${Q.l[0]}${FN[Q.l[2]]}，${Q.r[0]}${FN[Q.r[2]]}。第2步：这叫什么？`;
  await alive(run,new Promise(ok=>$$('.low button').forEach(b=>b.onclick=()=>{if(+b.dataset.i===Q.k){$$('.low button').forEach(z=>z.disabled=true);b.classList.add('y');sfx('good');ok()}else{if(first)miss++;first=0;b.classList.add('off');b.disabled=true;sfx('bad');nudge()}})));
  $('.ask span').textContent=Q.why;bindSay(Q.why);await pause(run,Q.why)}
 prog(1,1);return miss},

/* 5 保卫战 */
defend(L,run){return new Promise(done=>{stage(`<canvas class="reef" tabindex="0" aria-label="小丑鱼保卫战"></canvas><div id="msg">${L.goal}</div>`);
 const cv=$('.reef'),g=cv.getContext('2d');let W,H,U,x,y,tx,ty,T=0,last=0,hurt=0,chased=0,flash=0,face=1,next=2,over=0,big=null,bigs=[13,29],keys={};const es=[],bub=Array.from({length:14},()=>[Math.random(),Math.random(),2+Math.random()*6]),END=42;
 ['clown','butter','big','anemone'].forEach(img);
 const size=()=>{const r=cv.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;U=Math.min(W,H*1.2)*.17;cv.width=W*q;cv.height=H*q;g.setTransform(q,0,0,q,0,0)};size();const onR=()=>{if(run===RUN)size();else removeEventListener('resize',onR)};addEventListener('resize',onR);x=tx=W/2;y=ty=H*.5;
 const A=()=>[W/2,H-U*1.15];const mv=e=>{const r=cv.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top};cv.onpointermove=cv.onpointerdown=mv;
 const kd=e=>{if(run!==RUN||over){removeEventListener('keydown',kd);removeEventListener('keyup',ku);return}if(/^Arrow/.test(e.key)){e.preventDefault();keys[e.key]=1}},ku=e=>{keys[e.key]=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 const dr=(k,px,py,s,f=1,r=0)=>{const i=img(k);if(!i.complete||!i.naturalWidth)return;g.save();g.translate(px,py);g.scale(f,1);g.rotate(r);g.drawImage(i,-s/2,-s/2,s,s);g.restore()};
 const pillT=(s,px,py,bg,z=20)=>{g.font=`900 ${z}px "Noto Sans SC",sans-serif`;const w=g.measureText(s).width+28;g.fillStyle=bg;g.beginPath();g.roundRect(px-w/2,py-z,w,z*1.9,z);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(s,px,py+z*.32);g.textAlign='left'};
 cv._s={get es(){return es},A,get big(){return big},go:(a,b)=>{tx=a;ty=b},U:()=>U};say(L.say.go);
 const f=t=>{if(run!==RUN||!cv.isConnected)return;t/=1000;const dt=Math.min(.04,last?t-last:0);last=t;T+=dt;const [ax,ay]=A();
  if(keys.ArrowLeft)tx-=W*.7*dt;if(keys.ArrowRight)tx+=W*.7*dt;if(keys.ArrowUp)ty-=W*.7*dt;if(keys.ArrowDown)ty+=W*.7*dt;tx=Math.max(0,Math.min(W,tx));ty=Math.max(0,Math.min(H,ty));
  if(Math.abs(tx-x)>3)face=tx>x?1:-1;x+=(tx-x)*Math.min(1,dt*8);y+=(ty-y)*Math.min(1,dt*8);const home=Math.hypot(x-ax,(y-ay+U*.35))<U*1.05;
  if(!over){prog(T,END);
   if(!big&&bigs.length&&T>bigs[0]){bigs.shift();big={t:0,ok:0,hit:0};es.forEach(e=>e.flee=1);say(L.say.big);msg('大鱼来了！快躲进海葵里！');sfx('bad')}
   if(big){big.t+=dt;if(big.t>3&&big.t<5.6&&!home&&!big.hit){big.hit=1;hurt++;flash=.5;sfx('bad');msg('哎呀，被大鱼吓到了！下次快躲进海葵里。')}if(big.t>6){if(!big.hit){say(L.say.safe);msg('海葵有毒的触手，挡住了大鱼！')}big=null;next=T+1.200}}
   else if(T>next&&T<END-3){next=T+Math.max(1.500,2.700-T*.03);const s=Math.random()*3|0;es.push({x:s===0?-U:s===1?W+U:Math.random()*W,y:s===2?-U:H*(.1+Math.random()*.45),v:(W*.05+H*.05)*(1+T*.012),w:Math.random()*6})}}
  for(const e of es){const d=Math.hypot(ax-e.x,ay-U*.5-e.y)||1,k=e.flee?-3.400:1;e.dx=(ax-e.x)*k;e.x+=(ax-e.x)/d*e.v*k*dt;e.y+=(ay-U*.5-e.y)/d*e.v*k*dt+Math.sin(t*3+e.w)*.6;
   if(!e.flee){if(Math.hypot(e.x-x,e.y-y)<U*.8){e.flee=1;chased++;sfx('coin');msg(`赶走了${chased}条蝴蝶鱼！`)}else if(d<U*.7){e.flee=1;hurt++;flash=.4;sfx('bad');msg('海葵被咬了一口！快去保护它！')}}}
  for(let i=es.length;i--;)if(es[i].flee&&(es[i].x<-U*2||es[i].x>W+U*2||es[i].y<-U*2))es.splice(i,1);
  const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#74d4f2');q.addColorStop(1,'#1f8fc0');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#ffffff18';for(let i=0;i<4;i++){g.beginPath();const a=W*(i*.28+.03);g.moveTo(a,0);g.lineTo(a+W*.1,0);g.lineTo(a+W*.02+Math.sin(t*.5+i)*20,H);g.lineTo(a-W*.14,H);g.fill()}
  g.fillStyle='#ffffff70';for(const b of bub){b[1]-=dt*.06;if(b[1]<-.05)b[1]=1.050;g.beginPath();g.arc(b[0]*W+Math.sin(t+b[2])*6,b[1]*H,b[2],0,7);g.fill()}
  g.fillStyle='#f2dca0';g.beginPath();g.moveTo(0,H);g.lineTo(0,H-U*.35);g.quadraticCurveTo(W/2,H-U*.75,W,H-U*.35);g.lineTo(W,H);g.fill();
  if(big&&!home&&big.t<3){g.strokeStyle='#ffd43b';g.lineWidth=6;g.setLineDash([12,10]);g.beginPath();g.arc(ax,ay-U*.35,U*1.05,0,7);g.stroke();g.setLineDash([])}
  if(home)dr('clown',x,y,U*1.1,face,Math.sin(t*9)*.05);dr('anemone',ax,ay,U*2.3+Math.sin(t*2)*4);
  for(const e of es)dr('butter',e.x,e.y,U*.95,e.dx>0?1:-1,Math.sin(t*8+e.w)*.07);
  if(!home)dr('clown',x,y,U*1.1,face,Math.sin(t*9)*.06);
  if(big&&big.t>2.600){const bx=-U*2+(big.t-2.600)/3.200*(W+U*4);dr('big',bx,H*.36+Math.sin(t*2)*10,U*2.7,1)}
  if(big&&big.t<3)pillT('躲进海葵！',W/2,H*.2,Math.sin(t*12)>0?'#e5484d':'#c92a2a',28);
  if(over){over+=dt}else{g.textAlign='left';pillT(`赶走 ${chased}`,66,34,'#2b8a3e',18);pillT(`受伤 ${hurt}`,W-66,34,hurt?'#e5484d':'#5c7590',18)}
  if(flash>0){flash-=dt;g.fillStyle=`rgba(229,72,77,${Math.max(0,flash)})`;g.fillRect(0,0,W,H)}
  if(T>=END&&!over&&!big){over=.01;es.forEach(e=>e.flee=1);sfx('win');msg('保卫成功！');say(L.win).then(async()=>{await wait(save.voc?500:1500);if(run===RUN)done(hurt<=1?0:hurt<=4?2:4)})}
  requestAnimationFrame(f)};cv.focus({preventScroll:true});requestAnimationFrame(f)})},

/* 6 农夫 */
async farm(L,run){let miss=0;
 for(let r=0;r<L.rounds.length;r++){const R=L.rounds[r],C=R.g.join('').split('');prog(r,L.rounds.length);const pos=new Set();
  const lab={'.':'空地',s:'树荫',T:'大树',w:'只有水分',n:'只有养料',b:'有水分和养料',d:'干旱的地'};
  stage(ask(R.q)+`<div class="farmw"><div class="farm">${C.map((c,i)=>`<button class="plot ${c==='.'?'':c}" data-i="${i}" aria-label="第${(i/5|0)+1}行第${i%5+1}格，${lab[c]}" ${c==='T'?'disabled':''}><span class="pl" style="display:contents">${c==='T'?icon('tree'):''}</span><small>${/[wb]/.test(c)?icon('drop'):''}${/[nb]/.test(c)?svg('0 0 40 40',ci(20,20,16,'#ffd43b')+ci(20,20,9,'#f08c00')):''}</small></button>`).join('')}</div></div><div id="msg">${r===2?'水滴代表水分，黄色圆点代表养料。':L.goal}</div><div class="row"><button class="big" id="gw" disabled>过两个星期</button></div>`);bindSay(R.q);say(R.q);
  const B=$$('.plot'),ref=()=>{$('#gw').disabled=pos.size<R.n;$('#gw').style.opacity=pos.size<R.n?.5:1;$('#gw').textContent=pos.size<R.n?`还要种 ${R.n-pos.size} 棵`:'过两个星期'};ref();let busy=0;
  B.forEach((b,i)=>b.onclick=()=>{if(busy)return;if(pos.has(i)){pos.delete(i);b.querySelector('.pl').innerHTML=''}else if(pos.size<R.n){pos.add(i);b.querySelector('.pl').innerHTML=icon('seed','pop')}else return msg('够了！点一下秧苗可以拿走它。');b.querySelector('em')?.remove();sfx('tap');ref()});
  for(;;){await alive(run,new Promise(ok=>$('#gw').onclick=ok));if(pos.size<R.n)continue;busy=1;$('#gw').disabled=true;
   for(const d of ['第3天……','第7天……','第14天！']){msg(d);sfx('tap');await alive(run,wait(520))}
   const bad=new Map();for(const i of pos){const c=C[i];if([...pos].some(j=>j!==i&&Math.abs((i/5|0)-(j/5|0))<2&&Math.abs(i%5-j%5)<2))bad.set(i,['太挤','close']);else if(c==='s')bad.set(i,['没阳光','shade']);else if(/[wnd]/.test(c))bad.set(i,[c==='w'?'缺养料':c==='n'?'缺水':'又干又瘦','dry'])}
   for(const i of pos){const b=B[i];b.querySelector('.pl').innerHTML=icon(bad.has(i)?'wilt':'crop','pop');if(bad.has(i))b.insertAdjacentHTML('beforeend',`<em>${bad.get(i)[0]}</em>`);else b.classList.add('okp')}
   if(!bad.size){sfx('win');msg('全部长得又高又壮！');await pause(run,L.good);break}
   miss++;sfx('bad');const why=L.bad[[...bad.values()][0][1]];msg(why);await pause(run,why);for(const i of bad.keys()){pos.delete(i);B[i].querySelector('.pl').innerHTML='';B[i].querySelector('em').remove()}B.forEach(b=>b.classList.remove('okp'));for(const i of pos)B[i].querySelector('.pl').innerHTML=icon('seed');busy=0;msg('把长不好的重新种过！');ref()}}
 prog(1,1);return miss},

/* 7 根须 */
async roots(L,run){let miss=0;
 for(let k=0;k<L.rounds.length;k++){const R=L.rounds[k],h=R.g.length,w=R.g[0].length,Z=60,at0=(r,c)=>R.g[r]&&R.g[r][c];prog(k,L.rounds.length);let sr,sc_;R.g.forEach((q,r)=>{if(q.includes('S')){sr=r;sc_=q.indexOf('S')}});
  const up=R.up,top=up?70:130,bot=up?100:10,VH=h*Z+top+bot,VW=w*Z+40;
  const cell=(r,c)=>[20+c*Z+Z/2,top+r*Z+Z/2],goals=[];R.g.forEach((q,r)=>[...q].forEach((z,c)=>{if(z==='G')goals.push(r+','+c)}));
  const bg=up?`<rect width="${VW}" height="${VH}" rx="24" fill="#c9f2d4"/>${pa(`M14 ${top-10}h${VW-28}v${VH-top+10}H14z`,'#a9764e')}${[1,2,3,4,5].map(i=>ln(`M${i*Z+30} ${top}q10 ${h*30} -4 ${h*Z}`,'#8f5f3b',4)).join('')}${at(VW/2-52+(R.g[0].indexOf('G')-3)*Z,-16,.75,IC.sun,0,'bob')}`:`<rect width="${VW}" height="${VH}" rx="24" fill="#ffe8b8"/><rect y="${top}" width="${VW}" height="${VH-top}" fill="#d99a52"/>${pa(`M0 ${top}h${VW}v12q-110 12-220 2T0 ${top+12}z`,'#f0bf72')}${ci(50,44,24,'#ff922b')}`;
  stage(ask(R.q)+`<div class="fit"><div class="root" tabindex="0" role="application" aria-label="让${R.name}生长，可以用方向键">${svg(`0 0 ${VW} ${VH}`,bg+R.g.map((q,r)=>[...q].map((z,c)=>{const [x,y]=cell(r,c);return z==='#'?(up?el(x,y,25,21,'#6e4429')+el(x,y,14,11,'#54321c'):pa(`M${x-26} ${y+18}q-6-30 18-40 26-8 34 14 6 20-6 28-24 8-46-2z`,'#8d99ae')+pa(`M${x-14} ${y-8}q10-12 22-8`,'#b8c2d4')):z==='W'?`<rect x="${x-Z/2-1}" y="${y-Z/2+6}" width="${Z+2}" height="${Z}" fill="#339af0"/>`+ln(`M${x-20} ${y+4}q10-8 20 0t20 0`,'#a5d8ff',4):z==='G'&&!up?`<g data-g="${r},${c}">${at(x-23,y-24,.33,IC.drop,0,'bob')}</g>`:z==='G'?`<g data-g="${r},${c}">${ci(x,y,20,'#ffd43b')}${ci(x,y,11,'#fff3bf')}</g>`:''}).join('')).join('')+`<g id="nb"></g><g id="rt"></g>`+(up?'':at(cell(sr,sc_)[0]-70,top-130,1,IC[R.k])),'style="width:100%;height:100%"')}</div></div><div class="eng"><span>生长的力气</span><div><i></i></div></div><div id="msg">${L.goal}</div>`);bindSay(R.q);say(R.q);
  const D=$('.root'),v=D.querySelector('svg');let occ,en,cur0,tried=0;
  const adj=(r,c)=>[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([a,b])=>occ.has(a+','+b));
  const draw=()=>{$('#rt').innerHTML=[...occ].map(([q,p])=>{const [x,y]=cell(...q.split(',').map(Number));if(!p)return ci(x,y,13,up?'#2b8a3e':'#ffe3b3');const [a,b]=cell(...p.split(',').map(Number));return ln(`M${a} ${b}L${x} ${y}`,up?'#2f9e44':'#ffe3b3',13)+(up?`<g transform="translate(${x},${y}) rotate(${(x*7+y*3)%80-40})">${pa('M0 16L-17 5-13-10 0-22 13-10 17 5z','#40c057')}${ln('M0 12v-26','#c3f0ca',2.500)}</g>`:ci(x,y,7,'#fff3dc'))}).join('');
   const nb=new Set();for(const q of occ.keys()){const [r,c]=q.split(',').map(Number);for(const [a,b] of [[r-1,c],[r+1,c],[r,c-1],[r,c+1]]){const z=at0(a,b);if(z&&z!=='#'&&!occ.has(a+','+b))nb.add(a+','+b)}}
   $('#nb').innerHTML=[...nb].map(q=>{const [x,y]=cell(...q.split(',').map(Number));return `<rect x="${x-26}" y="${y-26}" width="52" height="52" rx="14" fill="#fff" opacity=".28"/>`}).join('');$('.eng i').style.width=en/R.e*100+'%';$$('[data-g]').forEach(e=>e.style.opacity=occ.has(e.dataset.g)?.15:1)};
  const reset=()=>{occ=new Map([[sr+','+sc_,'']]);en=R.e;cur0=[sr,sc_];draw()};reset();
  await alive(run,new Promise(ok=>{let fin=0;const grow=(r,c)=>{const z=at0(r,c),key=r+','+c;if(fin||!z||z==='#'||occ.has(key))return occ.has(key)&&(cur0=[r,c]);const n=adj(r,c);if(!n.length)return;const pr=n.find(([a,b])=>a===cur0[0]&&b===cur0[1])||n[n.length-1];occ.set(key,pr.join());cur0=[r,c];en--;draw();if(z==='G'||z==='W')sfx('coin');else if(ac&&ac.state==='running')tone(420+occ.size*22,ac.currentTime,.07,'sine',.3,sg);
     const left=goals.filter(q=>!occ.has(q)).length;if(goals.length?!left:z==='W'){fin=1;return ok()}if(goals.length>1)msg(`还有${left}滴水！`);
     if(en<=0){fin=1;miss++;tried++;oops('力气用完了！换一条短一点的路线。');nudge();setTimeout(()=>{if(run!==RUN)return;fin=0;down=0;reset();msg('换一条路线，再试一次！')},1300)}};
    let down=0;const pt=e=>{const m=v.getScreenCTM().inverse(),x=e.clientX*m.a+m.e,y=e.clientY*m.d+m.f;return [Math.floor((y-top)/Z),Math.floor((x-20)/Z)]};
    D.onpointerdown=e=>{down=1;grow(...pt(e))};D.onpointermove=e=>{if(down&&e.buttons)grow(...pt(e))};D.onpointerup=D.onpointercancel=()=>down=0;D._grow=grow;
    D.onkeydown=e=>{const d={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e.key];if(d){e.preventDefault();grow(cur0[0]+d[0],cur0[1]+d[1])}}}));
  sfx('win');msg('成功！');$('.ask span').textContent=R.why;bindSay(R.why);await pause(run,R.why)}
 prog(1,1);return miss},

/* 8 小医生 */
async doctor(L,run){let miss=0,n=0;const N=L.waves.reduce((a,w)=>a+w.g.length,0);
 for(const W of L.waves){const bad=W.g.filter(g=>g.a).length;let cured=0;
  stage(ask(W.q)+`<div class="fit play">${svg('0 0 600 450',`<defs><clipPath id="hc"><rect width="600" height="450" rx="26"/></clipPath></defs><g clip-path="url(#hc)">${hostTree(W.host)}</g><g id="hf"></g>${W.g.map((g,i)=>`<g class="part" data-i="${i}" tabindex="0" role="button" aria-label="${g.n}">${ci(g.x,g.y,62,'#fff','fill-opacity=".35"')}${at(g.x-59,g.y-59,.84,IC[g.k])}</g>`).join('')}<g id="tg" pointer-events="none"></g>`)}</div><div id="msg">${L.goal}</div>`);
  const hf=()=>$('#hf').innerHTML=W.host==='tree'?`<g transform="translate(262,322) scale(.54)">${FACE[cured>=bad?0:2]()}</g>`:`<g transform="translate(86,372) scale(.5)">${FACE[cured>=bad?0:2]()}</g>`;hf();bindSay(W.q);say(W.q);let left=W.g.length;
  await alive(run,new Promise(ok=>$$('#stage .part').forEach(p=>{const open=()=>{const g=W.g[+p.dataset.i];if(p.dataset.ok||$('.dcard'))return;sfx('tap');const ph=PHOTOS[g.k];
    $('#stage').insertAdjacentHTML('beforeend',`<div class="dcard" role="dialog" aria-label="${g.n}"><div><h3>${g.n}</h3><img src="photos/${g.k}.jpg" alt="${g.n}的实物照片"><small>真实照片：${ph.by}，${ph.src}，${ph.lic}</small><p>${g.c}</p><div class="opts">${L.opts.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('')}</div></div></div>`);say(g.c);let first=1;const C=$('.dcard');C.querySelector('button').focus({preventScroll:true});
    C.querySelectorAll('.opts button').forEach(b=>b.onclick=async()=>{if(+b.dataset.i===g.a){C.querySelectorAll('.opts button').forEach(z=>z.disabled=true);b.classList.add('y');sfx('good');C.querySelector('p').textContent=g.why;await pause(run,g.why);C.remove();p.dataset.ok=1;p.style.cursor='default';$('#tg').insertAdjacentHTML('beforeend',tag(g.x,g.y+62,`${g.n}：${L.opts[g.a]}`,g.a?'#e5484d':'#2b8a3e','#fff',20));if(g.a)cured++;hf();prog(++n,N);if(!--left)ok();else msg(g.a?'找到小偷了！再检查其他植物。':'它是朋友！继续检查。')}
     else{if(first)miss++;first=0;sfx('bad');b.classList.add('off');b.disabled=true;kick(C.firstElementChild);if(!voEnd)say(g.c)}})};
   p.onclick=open;p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}})));
  sfx('win');msg('检查完毕，宿主可以好好休养了！');await alive(run,wait(1500))}
 return miss},

/* 9 平衡 */
async balance(L,run){let miss=0;const nm=['草','鹿','老虎'],ic=['grass','deer','tiger'];
 stage(ask('')+`<div class="twr">${nm.map((n,i)=>`<div>${icon(ic[i])}<div class="tk"><div class="zone"></div><div class="lv"></div></div><span>${n}</span></div>`).join('')}</div><div class="opts o3">${L.acts.map(([n,i],j)=>`<button class="oi" data-i="${j}">${icon(i)}${n}</button>`).join('')}</div><div id="msg">绿色的区域，就是平衡的数量。</div>`);
 const set=d=>$$('.lv').forEach((e,i)=>{e.style.height=d[i]*10+'%';e.style.background=d[i]>6?'#ff922b':d[i]<3.500?'#e5484d':'#40c057';$$('.twr span')[i].textContent=nm[i]+(d[i]>6?'：太多':d[i]<3.500?'：太少':'：适中')});set([5,5,5]);const B=$$('.opts button'),rs=[L.rounds[0],...shuf(L.rounds.slice(1))];
 for(let k=0;k<rs.length;k++){const R=rs[k];prog(k,rs.length);B.forEach(b=>{b.disabled=false;b.classList.remove('y','off')});$('.ask span').textContent=R.q;bindSay(R.q);await alive(run,wait(500));set(R.d);sfx('bad');say(R.q);let first=1;msg('选一个办法，救救森林！');
  await alive(run,new Promise(ok=>B.forEach(b=>b.onclick=async()=>{B.forEach(z=>z.disabled=true);if(+b.dataset.i===R.a){b.classList.add('y');sfx('good');set([5,5,5]);return ok()}
   if(first)miss++;first=0;b.classList.add('off');sfx('bad');set(R.bad[0]);msg(R.bad[1]);await pause(run,R.bad[1]);set(R.d);msg('再试另一个办法！');B.forEach(z=>z.disabled=z.classList.contains('off'))})));
  msg('恢复平衡啦！');$('.ask span').textContent=R.why;bindSay(R.why);await pause(run,R.why)}
 prog(1,1);return miss},

/* 10 大富翁 */
async board(L,run){let miss=0,a=0,b=0,mk=0;const N=30,SP={5:'m',9:'c',13:'p',17:'m',21:'c',25:'p'},nm={m:'互利共生',c:'共栖',p:'寄生'};let qs=shuf(QUIZ);
 const place=i=>{const r=i/6|0,c=i%6;return `grid-row:${5-r};grid-column:${r%2?6-c:c+1}`};
 const board=()=>`<div class="brd">${Array.from({length:N},(_,i)=>`<div class="sq ${i===0||i===N-1?'se':SP[i]||''}" data-i="${i}" style="${place(i)}">${i===0?'<small>起点</small>':i===N-1?icon('cup'):SP[i]?`<small>${nm[SP[i]]}</small>`:'?'}</div>`).join('')}</div>`;
 const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8]},dice=n=>`<div class="dice" aria-label="${n}点">${Array.from({length:9},(_,i)=>`<i class="${PIP[n].includes(i)?'o':''}"></i>`).join('')}</div>`;
 const tk=()=>{$$('.tok').forEach(e=>e.remove());$(`.sq[data-i="${a}"]`).insertAdjacentHTML('beforeend',svg('0 0 200 244',robotIn,'class="tok a"'));$(`.sq[data-i="${b}"]`).insertAdjacentHTML('beforeend',icon('monkey','tok b'));$$('.sq').forEach(e=>e.classList.toggle('on',+e.dataset.i===a))};
 const scene=t=>{stage(board()+`<div class="drow"><span id="dc">${dice(1)}</span><button class="big" id="rl">掷骰子</button></div><div id="msg">${t}</div>`);tk()};
 const walk=async(who,n)=>{for(let i=0;i<Math.abs(n);i++){const d=Math.sign(n);if(who)b=Math.max(0,Math.min(N-1,b+d));else a=Math.max(0,Math.min(N-1,a+d));tk();sfx('tap');await alive(run,wait(230))}};
 const roll=async m=>{const n=1+(Math.random()*m|0);$('#dc').innerHTML=dice(n);$('.dice').classList.add('rl');await alive(run,wait(600));$('.dice').classList.remove('rl');sfx('coin');return n};
 let t='轮到你！点“掷骰子”。';scene(t);
 while(a<N-1){prog(a,N-1);$('#rl').disabled=false;$('#rl').style.opacity=1;await alive(run,new Promise(ok=>$('#rl').onclick=ok));$('#rl').disabled=true;$('#rl').style.opacity=.5;
  const n=await roll(4);msg(`你掷到${n}点！`);await walk(0,n);if(a>=N-1)break;await alive(run,wait(250));
  const s=SP[a];if(s){msg(nm[s]+'！');await alive(run,say(L.cell[s]));if(!save.voc){msg(L.cell[s]);await alive(run,wait(1500))}if(s==='m'){await walk(0,2);await walk(1,2)}else await walk(0,s==='c'?2:-2)}
  else if(a>0){if(!qs.length)qs=shuf(QUIZ);const Q=qs.pop(),o=shuf([Q.a,...Q.x]);$('#stage').insertAdjacentHTML('beforeend',`<div class="dcard" role="dialog" aria-label="问题"><div>${ask(Q.q)}<div class="opts" style="grid-template-columns:1fr">${o.map(z=>`<button>${z}</button>`).join('')}</div><div id="ex"></div></div></div>`);const C=$('.dcard');bindSay(Q.q);say(Q.q);
   const right=await alive(run,new Promise(ok=>C.querySelectorAll('.opts button').forEach(z=>z.onclick=()=>{const y=z.textContent===Q.a;C.querySelectorAll('.opts button').forEach(e=>{e.disabled=true;if(e.textContent===Q.a)e.classList.add('y')});if(!y)z.classList.add('n');ok(y)})));
   if(right){sfx('good');const w=pick(PRAISE);await alive(run,say(w));await alive(run,wait(save.voc?200:800));C.remove();msg('答对了，站稳了！')}
   else{miss++;sfx('bad');C.querySelector('.ask span').textContent=Q.why;bindSay(Q.why);say(Q.why);C.querySelector('#ex').innerHTML='<button class="big" id="nx">我明白了</button>';await alive(run,new Promise(ok=>$('#nx').onclick=ok));hush();C.remove();msg('后退两步。');await walk(0,-2)}}
  if(b<N-1){await alive(run,wait(350));msg('轮到顽皮猴……');const m=await roll(3);await walk(1,m);if(b>=N-1&&!mk){mk=1;miss++;msg('猴子先到了！别放弃，走到终点！')}else msg(`猴子走了${m}步。轮到你！`)}else msg('轮到你！')}
 prog(1,1);sfx('win');msg('到终点啦！');await pause(run,L.win);return miss}};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
