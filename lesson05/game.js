{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('baohufuyudamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('baohufuyudamaoxian',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#0c8599"/><stop offset=".55" stop-color="#66d9e8"/><stop offset="1" stop-color="#ffe8a3"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${ci(960,140,120,'#fff6b8','opacity=".5"')}${ci(960,140,70,'#ffe066')}
${pa('M0 330q140-120 300-40t300-60 320 20 280-50v360H0z','#3aa6a0')}${pa('M0 400q200-90 420-24t420-20 360 6v198H0z','#3f9d5a')}${pa('M0 470q240-56 500-14t700-18v122H0z','#23784a')}${[[60,360,1.3],[180,400,1],[1100,360,1.3],[1010,404,1]].map(([x,y,s])=>at(x-70*s,y-90*s,s,IC.tree)).join('')}${fl('gull',800,90,.7)}${fl('gull',1090,60,.5)}${fl('mangrove',330,450,.9)}${fl('sapling',560,490,.6)}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#ffe8a8"/>${pa('M0 110q160-60 330-16t330-20 340 10v216H0z','#f3cf74')}${pa('M0 210q180-40 360-6t340-16 300 10v102H0z','#58bcd6')}${pa('M0 244q200-26 400 0t600-8v64H0z','#38a3c9')}${[[80,120],[660,110],[930,130]].map(([x,y])=>ln(`M${x} ${y}V${y-50}`,'#8a5a3a',8)+el(x,y-58,50,15,'#7fae4a')).join('')}`,
`<rect width="1000" height="300" fill="#2f8f5b"/>${pa('M0 80q160-50 320-14t320-16 360 10v240H0z','#267a4c')}${[40,300,590,880].map(x=>pa(`M${x} 0h34q-6 150 12 300h-58q18-150 12-300z`,'#5d4a2f','opacity=".7"')).join('')}${pa('M0 262q170-22 340-4t330-6 330 6v42H0z','#14532d')}`];
const FLO=[fl('orang',560,70,.5)+fl('leather',400,262,.5)+fl('dodo',810,66,.5)+fl('dugong',800,258,.5)+fl('wshark',185,262,.5),fl('mangrove',215,262,.5)+fl('tapir',545,62,.5)+fl('hatchling',600,250,.4)+fl('tiger',800,250,.45)+fl('slipper',800,56,.5)];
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

const DECO=[svg('0 0 1000 700',`${pa('M0 700V560q130-50 270-14t250-10 240 6 240-30v188z','#99e9f2','opacity=".6"')}${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#66d9e8','opacity=".7"')}<g opacity=".2">${fl('hornbill',60,190,.8)}${fl('dugong',935,230,.9)}${fl('orang',920,520,.8)}${fl('turtle',80,500,.8)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".22">${fl('mangrove',70,190,1)}${fl('slipper',935,230,1)}${fl('rafflesia',80,540,.8)}${fl('sapling',930,540,.9)}</g>${pa('M0 700v-60q170-40 340-6t330-4 330 0v70z','#0b3d4a')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`<h2>真实照片馆</h2><button class="tool x" aria-label="关闭">${ui('x')}</button><p>点一下照片，放大看清楚！</p>${gs.map(g=>`<h3>${g}</h3><div class="pg">${Object.keys(PHOTOS).filter(k=>PHOTOS[k].g===g).map(pcard).join('')}</div>`).join('')}<details><summary>照片出处</summary><ul>${Object.values(PHOTOS).map(p=>`<li><b>${p.n}</b>：${p.by}，《${p.sp}》，<a href="${p.url}" target="_blank" rel="noopener">${p.src}</a>，${p.lic}</li>`).join('')}</ul><p>CC BY 的照片可以使用，但要注明作者（<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY 4.0 说明</a>，<a href="https://creativecommons.org/licenses/by/2.0/deed.zh-hans" target="_blank" rel="noopener">CC BY 2.0 说明</a>）。所有照片都经过裁剪和缩放，犀鸟的照片调亮了。</p></details>`;
 bindPh(b);$('#gal').classList.add('on');b.querySelector('.x').onclick=()=>$('#gal').classList.remove('on')};
function intro(cs,L){return new Promise(done=>{const T=$('#talk');let k=0;const run=RUN;
 const end=()=>{T.classList.remove('on');hush();done()};
 const draw=()=>{const c=cs[k];T.querySelector('.fit').innerHTML=c.art==='robot'?ship():ART[c.art]();const s=T.querySelector('.fit>svg');s.classList.remove('ship');photos(T.querySelector('.fit'),c.ph);
  T.querySelector('.bubble div').textContent=c.t;$('#dots').innerHTML=cs.map((_,q)=>`<i class="${q<k?'d':q===k?'n':''}"></i>`).join('');$('#dots').setAttribute('aria-label',`讲解第${k+1}页，共${cs.length}页`);$('#tkPrev').style.visibility=k?'visible':'hidden';$('#tkNext').textContent=k===cs.length-1?'开始游戏':'下一页';
  const at=k;say(c.t).then(async full=>{if(!full)return;await wait(c.ph?1800:900);while($('#pv').classList.contains('on'))await wait(300);if(run===RUN&&T.classList.contains('on')&&k===at&&k<cs.length-1&&!voEnd){k++;draw()}})};
 $('#tkNext').onclick=()=>{sfx('tap');if(k===cs.length-1)end();else{k++;draw()}};$('#tkPrev').onclick=()=>{sfx('tap');k--;draw()};$('#skip').onclick=()=>{sfx('tap');end()};
 T.classList.add('on');draw()})}
function result(L,st){sfx(st?'win':'bad');if(st)confetti();const all=nextLevel()<0,b=$('#res .box'),last=cur===LEVELS.length-1;
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'小小护林员诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
 $('#res').classList.add('on');say(st?(all&&last?FINAL:L.recap):L.lose);
 if($('#rn'))$('#rn').onclick=()=>start(cur+1);$('#ra').onclick=()=>start(cur);$('#rm').onclick=home}


// 把背景向四周延伸，铺满整个画框
const wide=(b,top,bot,y)=>{const n=b.replace(/<circle[^>]*#fff3bf[^>]*>/,'');const w=(x,f)=>`<g transform="translate(${x}) scale(${f} 1)">${n}</g>`;return `<rect x="-1900" y="-900" width="4400" height="902" fill="${top}"/>${w(-1192,1)}${w(1192,1)}${w(4,-1)}${w(1196,-1)}`+b+`<rect x="-1900" y="449" width="4400" height="900" fill="${bot}"/><path d="M-3 ${y}h6v300h-6zM597 ${y}h6v300h-6z" fill="${bot}"/>`};
/* ---------- 十种玩法 ---------- */
const pause=async(run,t)=>{const full=await alive(run,say(t));await alive(run,wait(full?700:Math.min(3600,900+t.length*70)))};
const kick=(e,c='shake')=>{e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c)};
const msg=t=>{const m=$('#msg');if(m)m.textContent=t};
const imgs={};const img=k=>imgs[k]||(imgs[k]=Object.assign(new Image(),{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280" viewBox="0 0 140 140">${IC[k]}</svg>`)}));
const oops=t=>{sfx('bad');msg(t)};
const title=t=>{const e=$('.ask span');if(e)e.textContent=t};
// 三选一：答对才继续，第一次答错算一次失误
const choose=(run,box,opts,right,cls='')=>{let first=1,miss=0;box.innerHTML=`<div class="opts ${cls}">${opts.map(o=>`<button>${o}</button>`).join('')}</div>`;const B=[...box.querySelectorAll('button')];
 return alive(run,new Promise(ok=>B.forEach((b,i)=>b.onclick=()=>{if(i===right){B.forEach(z=>z.disabled=true);b.classList.add('y');sfx('good');ok(miss)}else{if(first)miss=1;first=0;b.classList.add('off');b.disabled=true;kick(b);sfx('bad');nudge()}})))};
// 每一帧执行，离开本关就自动停止
const loop=(run,e,f)=>{let last=0;const t=n=>{if(run!==RUN||!e.isConnected)return;const dt=Math.min(.05,last?(n-last)/1000:0);last=n;if(f(dt,n/1000)!==false)requestAnimationFrame(t)};requestAnimationFrame(t)};
const keysFor=(run,m)=>{const h=e=>{if(run!==RUN){removeEventListener('keydown',h);return}if($('#pv').classList.contains('on')||$('#res').classList.contains('on'))return;const f=m[e.key];if(f){e.preventDefault();f()}};addEventListener('keydown',h)};
const ARR={u:'M12 20V5M5 12l7-7 7 7',d:'M12 4v15M5 12l7 7 7-7',l:'M20 12H5M12 5l-7 7 7 7',r:'M4 12h15M12 5l7 7-7 7'};

const G={
/* 1 泡泡拼句子 */
async bubble(L,run){let miss=0;
 for(let k=0;k<L.rounds.length;k++){const R=L.rounds[k];prog(k,L.rounds.length);const all=shuf([...R.p,...R.x]);
  stage(ask(L.goal)+`<div class="blank"><b>${R.k}</b>${R.p.map((_,i)=>`<i class="${i?'':'n'}"></i>`).join('')}</div><div class="bubs">${all.map(t=>`<button class="bub">${t}</button>`).join('')}</div><div id="msg">先听一听，再按顺序点！</div>`);bindSay(R.q);say(R.q);
  const F=$('.bubs'),sl=$$('.blank i');let n=0,first=1;const size=()=>Math.max(92,Math.min(150,Math.min(F.clientWidth/4.200,F.clientHeight/2.300)));
  const bs=$$('.bub').map((e,i)=>({e,t:all[i],x:((i%3)+.5)/3,y:i<3?.27:.73,vx:(Math.random()<.5?-1:1)*(.03+Math.random()*.025),vy:(Math.random()<.5?-1:1)*(.03+Math.random()*.03),on:1}));
  loop(run,F,dt=>{const W=F.clientWidth,H=F.clientHeight,d=size();F.style.setProperty('--d',d+'px');const a=bs.filter(b=>b.on);
   for(const b of a){b.x+=b.vx*dt;b.y+=b.vy*dt;const rx=d/2/W,ry=d/2/H;if(b.x<rx){b.x=rx;b.vx=Math.abs(b.vx)}if(b.x>1-rx){b.x=1-rx;b.vx=-Math.abs(b.vx)}if(b.y<ry){b.y=ry;b.vy=Math.abs(b.vy)}if(b.y>1-ry){b.y=1-ry;b.vy=-Math.abs(b.vy)}}
   for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j],dx=(q.x-p.x)*W,dy=(q.y-p.y)*H,l=Math.hypot(dx,dy)||1,o=d*.94-l;if(o>0){const ux=dx/l*o*.06,uy=dy/l*o*.06;p.x-=ux/W;q.x+=ux/W;p.y-=uy/H;q.y+=uy/H}}
   for(const b of a)b.e.style.transform=`translate(${b.x*W-d/2}px,${b.y*H-d/2}px)`});
  await alive(run,new Promise(ok=>bs.forEach(b=>b.e.onclick=()=>{if(!b.on)return;if(b.t===R.p[n]){b.on=0;b.e.style.visibility='hidden';sl[n].textContent=b.t;sl[n].className='f pop';n++;sfx('coin');if(n===R.p.length)return ok();sl[n].classList.add('n');msg(`对！接下来呢？`)}
    else{if(first)miss++;first=0;b.e.classList.add('no');setTimeout(()=>b.e.classList.remove('no'),600);oops(R.x.includes(b.t)?`“${b.t}”不在这个句子里哦！`:`“${b.t}”要晚一点才点哦！`);nudge()}})));
  sfx('good');msg('句子完成！一起读一读。');await pause(run,R.q)}
 title(L.ex);await pause(run,L.ex);prog(1,1);return miss},

/* 2 直升机 */
async map(L,run){let miss=0;const PT=innerHeight>innerWidth*1.2,pp=([x,y])=>PT?x>450?[x-448,y+500]:[x+90,y+10]:[x,y];// 直屏：东马画在西马下面
 const rs=[...shuf(L.rounds.filter(r=>!r.rev)),...L.rounds.filter(r=>r.rev)];
 stage(ask('')+`<div class="fit mapw">${svg(PT?'0 0 600 1000':'0 0 1040 540',mapSvg()+`<g id="pp"></g><g id="hl" transform="translate(0,0)">${at(-55,-70,.8,IC.heli)}</g>`)}</div><div id="msg">${L.goal}</div>`);const H=$('#hl');const fly=(x,y)=>H.style.transform=`translate(${x}px,${y}px)`;H.removeAttribute('transform');if(!PT)fly(520,120);
 if(PT){$('.mapw svg rect').setAttribute('height',1000);$$('.mapw .st').forEach(s=>s.setAttribute('transform',/沙巴|砂拉越/.test(s.dataset.st)?'translate(-448,500)':'translate(90,10)'));$$('.mapw svg>text').forEach(t=>t.setAttribute('transform',+t.getAttribute('x')>450?'translate(-448,500)':'translate(90,10)'));fly(500,120)}
 for(let k=0;k<rs.length;k++){const R=rs[k];prog(k,rs.length);title(R.q);bindSay(R.q);say(R.q);msg(k?'下一个任务！点一点正确的州属。':L.goal);let first=1,no=0;
  await alive(run,new Promise(ok=>$$('.states .st').forEach(s=>{const go=()=>{if(s.dataset.st===R.st){$$('.states .st').forEach(z=>z.onclick=z.onkeydown=null);$$('.gd').forEach(z=>z.classList.remove('gd'));ok()}else{if(first)miss++;first=0;s.classList.add('bd');setTimeout(()=>s.classList.remove('bd'),700);oops(`这里是${s.dataset.st}州。再找一找！`);nudge();if(++no>1)$(`.st[data-st="${R.st}"]`).classList.add('gd')}};s.onclick=go;s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}})));
  const [x,y]=pp(PINS[R.pin]);sfx('split');fly(x,y);await alive(run,wait(1150));sfx('good');const tx=PT?Math.max(190,Math.min(410,x)):Math.max(170,Math.min(870,x));$('#pp').innerHTML=pinS(x,y)+at(Math.min(PT?460:900,x+34),Math.max(6,y-60),.9,IC[R.a],0,'pop1')+tag(tx,Math.min(PT?970:515,y+62),R.n,'#2b8a3e','#fff',30);title(R.why);bindSay(R.why);msg('降落成功！');await pause(run,R.why);$('#pp').innerHTML=''}
 prog(1,1);return miss},

/* 3 挖化石 */
async dig(L,run){let miss=0;const rs=shuf(L.rounds);
 for(let k=0;k<rs.length;k++){const R=rs[k];prog(k,rs.length);
  stage(ask(R.q)+`<div class="digw"><svg viewBox="0 0 140 140" class="old">${IC[R.a]}</svg><canvas></canvas></div><div class="low"><div id="msg">${L.goal}</div></div>`);bindSay(R.q);say(R.q);
  const D=$('.digw'),c=D.querySelector('canvas'),g=c.getContext('2d'),W=c.width=480,H=c.height=360;g.fillStyle='#d9a566';g.fillRect(0,0,W,H);for(let i=0;i<260;i++){g.fillStyle=pick(['#c98f50','#e6bb80','#b98045','#efd0a0']);g.beginPath();g.arc(Math.random()*W,Math.random()*H,1+Math.random()*7,0,7);g.fill()}
  g.globalCompositeOperation='destination-out';const seen=new Set();let pt=null;
  await alive(run,new Promise(ok=>{let fin=0;const rub=(x,y)=>{if(fin)return;g.lineWidth=74;g.lineCap='round';g.beginPath();g.moveTo(...(pt||[x,y]));g.lineTo(x+.1,y);g.stroke();const p=pt||[x,y];for(let s=0;s<=1;s+=.2){const a=p[0]+(x-p[0])*s,b=p[1]+(y-p[1])*s;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const u=Math.floor(a/30)+i,v=Math.floor(b/30)+j;if(u>2&&u<13&&v>=0&&v<12)seen.add(u+','+v)}}pt=[x,y];const q=seen.size/120;if(!fin)msg(q<.3?'扫呀扫……':q<.6?'看到一点点了！':'快好了！');if(q>.78){fin=1;c.style.opacity=0;sfx('coin');ok()}};
   const ev=e=>{const r=D.getBoundingClientRect();rub((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H)};let on=0;D.onpointerdown=e=>{on=1;pt=null;ev(e)};D.onpointermove=e=>{if(on||e.pointerType==='mouse')ev(e)};D.onpointerup=D.onpointercancel=D.onpointerleave=()=>{on=0;pt=null};D._rub=rub;
   let kx=W/2,ky=H/2;const mv=(a,b)=>()=>{kx=Math.max(0,Math.min(W,kx+a));ky=Math.max(0,Math.min(H,ky+b));rub(kx,ky)};keysFor(run,{ArrowLeft:mv(-26,0),ArrowRight:mv(26,0),ArrowUp:mv(0,-26),ArrowDown:mv(0,26)})}));
  title(R.q);let o=shuf([R.n,...R.x]);miss+=await choose(run,$('.low'),o,o.indexOf(R.n),'o3');D.classList.add('up');await alive(run,wait(500));
  title(R.n+'：'+L.qc);bindSay(L.qc);say(L.qc);miss+=await choose(run,$('.low'),L.causes,R.c,'o3');title(R.why);bindSay(R.why);await pause(run,R.why)}
 prog(1,1);return miss},

/* 4 对焦 */
async focus(L,run){let miss=0;const rs=L.rounds;
 for(let k=0;k<rs.length;k++){const R=rs[k],P=PHOTOS[R.k];prog(k,rs.length);const goal=12+Math.random()*76,at0=goal>50?2:98;
  stage(ask('把照片对准焦！')+`<div class="cam"><img src="photos/${R.k}.jpg" alt="模糊的照片"><small>照片：${P.by}，${P.lic}</small></div><div class="low"><label class="sl"><span>对焦</span><input type="range" min="0" max="100" step=".5" value="${at0}" aria-label="对焦滑杆"></label></div><div id="msg">${L.goal}</div>`);$('.ask .say').style.display='none';
  const I=$('.cam img'),S=$('.sl input');const blur=()=>{const d=Math.abs(S.value-goal);I.style.filter=d<3?'none':`blur(${Math.min(26,d*.55)}px)`;I.style.transform=`scale(${1.060+Math.min(.12,d*.003)})`};blur();
  await alive(run,new Promise(ok=>{let t=0,done=0;S._goal=goal;S.oninput=()=>{if(done)return;blur();const d=Math.abs(S.value-goal);msg(d<3?'清楚了！别动……':d<14?'快好了，再慢一点点！':'继续移动滑杆！');if(d>=3){clearTimeout(t);t=0}else t=t||setTimeout(()=>{if(done)return;done=1;S.disabled=true;ok()},420)}}));
  sfx('zap');$('.cam').classList.add('shot');I.style.filter='none';I.style.transform='scale(1)';title('咔嚓！这是谁？');msg('');const o=shuf([R.n,...R.x]);miss+=await choose(run,$('.low'),o,o.indexOf(R.n),'o3');I.alt=P.n;title(R.why);$('.ask .say').style.display='';bindSay(R.why);await pause(run,R.why)}
 prog(1,1);return miss},

/* 5 海洋清洁船 */
claw(L,run){return new Promise(done=>{stage(`<canvas class="sea" tabindex="0" role="button" aria-label="海洋清洁船，点一下或按空格键放下钩子"></canvas><div id="msg">${L.goal}</div>`);
 const cv=$('.sea'),g=cv.getContext('2d'),TR=['bottle','bag','can','net','tyre'];let W,H,U,T=0,miss=0,wv=0,ang=0,st='swing',len=0,got=null,obs=[],busy=0,shakeT=0;[...TR,...L.waves.map(w=>w.a)].forEach(img);
 const size=()=>{const r=cv.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;U=Math.min(W*.2,H*.19);cv.width=W*q;cv.height=H*q;g.setTransform(q,0,0,q,0,0)};size();const onR=()=>{if(run===RUN&&cv.isConnected)size();else removeEventListener('resize',onR)};addEventListener('resize',onR);
 const O=()=>[W/2,H*.2];
 const mk=()=>{const w=L.waves[wv];obs=[];const n=2+(wv>1?1:0),slots=shuf([0,1,2,3,4].filter(i=>i!==2||n>2));for(let i=0;i<n;i++)obs.push({k:TR[(wv+i*2)%5],t:1,x:.12+slots[i]*.19,y:.56+((slots[i]+wv)%2)*.24,w:Math.random()*6});
  const fix=w.a==='coral';obs.push({k:w.a,t:0,x:fix?.5:.2,y:fix?.86:.41,v:fix?0:.05+wv*.012,w:1});msg(`${w.n}来了！把垃圾钩走，不要碰到它。`)};
 const drop=()=>{if(st==='swing'&&!busy){st='down';sfx('tap')}};cv.onpointerdown=drop;keysFor(run,{' ':drop,Enter:drop,ArrowDown:drop});
 const EW=()=>Math.min(W,H*1.7),pos=o=>[W/2+(o.x-.5)*EW(),o.y*H+Math.sin(T*1.500+o.w)*(o.v===0?0:4)];
 cv._s={get obs(){return obs},pos,O,get ang(){return ang},get st(){return st},get busy(){return busy},drop,U:()=>U};mk();
 const dr=(k,x,y,s,f=1)=>{const i=img(k);if(!i.complete||!i.naturalWidth)return;g.save();g.translate(x,y);g.scale(f,1);g.drawImage(i,-s/2,-s/2,s,s);g.restore()};
 const next=async()=>{busy=1;const w=L.waves[wv];sfx('good');prog(wv+1,L.waves.length);msg(w.why);await alive(run,pause(run,w.why));if(++wv>=L.waves.length){sfx('win');await alive(run,wait(500));return done(miss)}mk();busy=0};
 loop(run,cv,dt=>{T+=dt;const [ox,oy]=O(),sp=H*.62;
  if(st==='swing'){ang=Math.sin(T*1.250)*1.120;len=U*.35}
  if(st==='down'){len+=sp*dt;const hx=ox+Math.sin(ang)*len,hy=oy+Math.cos(ang)*len;for(const o of obs){const [x,y]=pos(o);if(Math.hypot(x-hx,y-hy)<U*(o.t?.46:.36)){if(o.t){got=o;st='up';sfx('coin')}else{miss++;shakeT=.6;st='up';sfx('bad');msg(L.hit);if(!voEnd)say(L.hit)}break}}if(hx<-9||hx>W+9||hy>H*.97)st='up'}
  if(st==='up'){len-=sp*(got?.95:1.300)*dt;if(got){got.x=.5+Math.sin(ang)*len/EW();got.y=(oy+Math.cos(ang)*len)/H}if(len<=U*.35){st='swing';T=Math.asin(Math.max(-1,Math.min(1,ang/1.120)))/1.250;if(got){obs.splice(obs.indexOf(got),1);got=null;const n=obs.filter(o=>o.t).length;if(!n)next();else msg(`钩到了！还有${n}件垃圾。`)}}}
  for(const o of obs)if(!o.t&&o.v){o.x+=o.v*dt;if(o.x>.88){o.x=.88;o.v=-Math.abs(o.v)}if(o.x<.12){o.x=.12;o.v=Math.abs(o.v)}}shakeT=Math.max(0,shakeT-dt);
  g.fillStyle='#cfefff';g.fillRect(0,0,W,H);const q=g.createLinearGradient(0,H*.2,0,H),dirty=obs.filter(o=>o.t).length;q.addColorStop(0,dirty?'#5fb8cf':'#74d4f2');q.addColorStop(1,dirty?'#2c7f9c':'#1f9fd0');g.fillStyle=q;g.beginPath();g.moveTo(0,H*.23);for(let x=0;x<=W;x+=12)g.lineTo(x,H*.23+Math.sin(x/26+T*2)*4);g.lineTo(W,H);g.lineTo(0,H);g.fill();g.fillStyle='#f2dca0';g.beginPath();g.moveTo(0,H*.94);g.quadraticCurveTo(W*.3,H*.89,W*.6,H*.94);g.quadraticCurveTo(W*.8,H*.97,W,H*.92);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.fillStyle='#fff8';for(let i=0;i<9;i++){g.beginPath();g.arc(W*((i*.37)%1),H*(1-((T*.05+i*.13)%.7)),2+i%4,0,7);g.fill()}
  // 船
  const bw=U*1.500,by=H*.23;g.fillStyle='#fff';g.fillRect(ox-bw*.62,by-U*.62,bw*.42,U*.4);g.fillStyle='#74c0fc';g.fillRect(ox-bw*.55,by-U*.54,bw*.11,U*.16);g.fillRect(ox-bw*.38,by-U*.54,bw*.11,U*.16);g.fillStyle='#ff7a3d';g.beginPath();g.moveTo(ox-bw*.8,by-U*.24);g.lineTo(ox+bw*.8,by-U*.24);g.lineTo(ox+bw*.6,by+U*.14);g.lineTo(ox-bw*.6,by+U*.14);g.fill();
  const hx=ox+Math.sin(ang)*len,hy=oy+Math.cos(ang)*len;
  if(st==='swing'&&!busy){g.setLineDash([7,9]);g.strokeStyle='#ffffffb0';g.lineWidth=3;g.beginPath();g.moveTo(hx,hy);g.lineTo(ox+Math.sin(ang)*H*.42,oy+Math.cos(ang)*H*.42);g.stroke();g.setLineDash([])}
  for(const o of obs){const [x,y]=pos(o);dr(o.k,x+(o.t?0:shakeT?Math.sin(T*50)*5:0),y,U*(o.t?.72:1.250),o.v<0?-1:1)}
  g.strokeStyle='#343a40';g.lineWidth=4;g.beginPath();g.moveTo(ox,oy);g.lineTo(hx,hy);g.stroke();g.save();g.translate(hx,hy);g.rotate(-ang);g.strokeStyle='#495057';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(0,U*.12);g.arc(-U*.08,U*.12,U*.08,0,Math.PI*.95);g.moveTo(0,U*.12);g.arc(U*.08,U*.12,U*.08,Math.PI,Math.PI*.05,true);g.stroke();g.restore()})})},

/* 6 连连看 */
async link(L,run){let miss=0,all=L.rounds.reduce((a,r)=>a+r.l.length,0),d=0;
 for(const R of L.rounds){const a=shuf(R.l),b=shuf(R.l);stage(ask(R.q)+`<div class="lk"><svg></svg><div class="L">${a.map(x=>`<button data-i="${R.l.indexOf(x)}">${icon(x[0])}<span>${x[1]}</span></button>`).join('')}</div><div class="R">${b.map(x=>`<button data-i="${R.l.indexOf(x)}">${x[2]}</button>`).join('')}</div></div><div id="msg">${L.goal}</div>`);bindSay(R.q);say(R.q);
  const K=$('.lk'),sv=K.querySelector('svg'),wrong=new Set();const joined=[];let sel=null,left=R.l.length;
  const pt=(e,r)=>{const k=K.getBoundingClientRect(),q=e.getBoundingClientRect();return [(r?q.left:q.right)-k.left,q.top+q.height/2-k.top]};
  const line=(p,q,c)=>`<path d="M${p}C${p[0]+30} ${p[1]} ${q[0]-30} ${q[1]} ${q}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
  const paint=(x)=>{sv.innerHTML=joined.map(([l,r],i)=>line(pt(l),pt(r,1),['#e8590c','#2b8a3e','#1c7ed6','#c2255c','#7048e8'][i])).join('')+(x||'')};const onR=()=>{if(K.isConnected)paint();else removeEventListener('resize',onR)};addEventListener('resize',onR);
  const pickL=b=>{$$('.lk .sel').forEach(z=>z.classList.remove('sel'));sel=b;b&&b.classList.add('sel')};
  await alive(run,new Promise(ok=>{const tryR=r=>{if(!sel||r.classList.contains('ok'))return;const l=sel;pickL(null);if(l.dataset.i===r.dataset.i){joined.push([l,r]);l.classList.add('ok');r.classList.add('ok');paint();sfx('good');prog(++d,all);const w=R.l[l.dataset.i][3];msg(w);const p=say(w);if(!--left)p.then(async()=>{await wait(save.voc?600:1500);ok()})}
    else{if(!wrong.has(l.dataset.i))miss++;wrong.add(l.dataset.i);paint();kick(r);oops('线索对不上，再想一想！');nudge()}};
   let drag=0;K.onpointerdown=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ok'))return;if(b.closest('.L')){pickL(b);sfx('tap');drag=1;K.setPointerCapture(e.pointerId)}else tryR(b)};
   K.onpointermove=e=>{if(!drag||!sel)return;const k=K.getBoundingClientRect();paint(line(pt(sel),[e.clientX-k.left,e.clientY-k.top],'#ffc93c'))};
   K.onpointerup=e=>{if(!drag)return;drag=0;const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.lk .R button');if(t)tryR(t);else paint()};K.onpointercancel=()=>{drag=0;paint()};
   K.onkeydown=e=>{if(e.key!=='Enter'&&e.key!==' ')return;const b=e.target.closest('button');if(!b)return;e.preventDefault();b.closest('.L')?!b.classList.contains('ok')&&pickL(b):tryR(b)}}));
  await alive(run,wait(300))}
 prog(1,1);return miss},

/* 7 检查站 */
async belt(L,run){let miss=0;const its=[L.items[0],...shuf(L.items.slice(1))];
 stage(ask(L.q)+`<div class="belt"><div class="bar"><i></i></div><div class="xr"></div><div class="gd">${icon('police')}</div><div class="rail"></div></div><div class="opts two"><button class="go">放行</button><button class="stp">拦下</button></div><div id="msg">${L.goal}</div>`);bindSay(L.q);const B=$('.belt'),rail=$('.rail'),bs=$$('.two button');bs.forEach(b=>b.disabled=true);await pause(run,L.q);
 const move=async(c,a,b,t)=>{rail.classList.add('go');const t0=performance.now();await alive(run,new Promise(ok=>loop(run,B,()=>{const p=Math.min(1,(performance.now()-t0)/t);c.style.transform=`translateX(${(a+(b-a)*p)*B.clientWidth-c.offsetWidth/2}px)`;if(p>=1){ok();return false}})));rail.classList.remove('go')};
 for(let k=0;k<its.length;k++){const I=its[k];prog(k,its.length);title('里面是什么？');bs.forEach(b=>{b.classList.remove('off');b.disabled=true});
  const bag=x=>`<rect x="50" y="6" width="40" height="22" rx="10" fill="none" stroke="${x?'#4a90c0':'#5c3a1e'}" stroke-width="8"/><rect x="6" y="24" width="148" height="108" rx="18" fill="${x?'#d6efff':pickC}" stroke="${x?'#4a90c0':'#5c3a1e'}" stroke-width="5"/>`,pickC=['#e8590c','#7048e8','#1c7ed6','#c2255c'][k%4];
  const c=document.createElement('div');c.className='case';c.innerHTML=svg('0 0 160 140',bag(0)+ln('M8 66h144','#0003',5));B.insertBefore(c,rail);await move(c,-.25,.5,1000);c.innerHTML=svg('0 0 160 140',bag(1)+`<g transform="translate(32,30) scale(.69)">${IC[I[0]]}</g>`);sfx('zap');msg('用野生动植物做的，要拦下！');bs.forEach(b=>b.disabled=false);
  const bar=$('.bar i');let left=1,go=1;const T=Math.max(7,11-k*.35),r=await alive(run,new Promise(ok=>{loop(run,B,dt=>{if(!go)return false;left-=dt/T;bar.style.width=Math.max(0,left)*100+'%';if(left<=0){go=0;ok(-1);return false}});bs.forEach((b,i)=>b.onclick=()=>{if(go){go=0;ok(i)}})}));bs.forEach(b=>b.disabled=true);bar.style.width='0';
  if(r===I[2]){sfx('good');title(I[1]+'：'+(I[2]?'拦下！':'放行！'))}else{miss++;sfx('bad');kick(c.firstChild);title(I[1]+'：应该'+(I[2]?'拦下！':'放行！'));const w=r<0?L.late:L.wrong;msg(w);await pause(run,w)}
  msg(I[3]);await pause(run,I[3]);if(I[2]){c.style.transition='transform .5s,opacity .5s';c.style.transform+=' translateY(-40%) scale(.4)';c.style.opacity=0;await alive(run,wait(520))}else await move(c,.5,1.250,900);c.remove()}
 prog(1,1);return miss},

/* 8 海龟 */
async turtle(L,run){let miss=0;prog(0,5);
 stage(ask(L.s1)+`<div class="sand">${svg('0 0 600 450',wide(BG.night,'#1b2a5a','#cfae7a',207)+at(20,190,1.150,IC.turtle,0,'bob')+el(300,350,120,40,'#b8925a')+at(440,220,1.050,IC.bucket)+'<g id="eg"></g><g id="bk"></g>','class="all"')}</div><div id="msg">海龟卵很脆弱，要轻轻拿。</div>`);bindSay(L.s1);say(L.s1);
 const E=[[230,346],[266,334],[304,342],[340,332],[374,348],[256,364],[298,368],[342,366]];$('#eg').innerHTML=E.map(([x,y],i)=>`<g class="part eg" role="button" tabindex="0" aria-label="海龟卵" style="transition:transform .5s">${ci(x,y,17,'#fffaf0','stroke="#d8c9a8" stroke-width="3"')}${ci(x,y,24,'#0000')}</g>`).join('');let n=0;
 const press=(e,f)=>{e.onclick=f;e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();f()}}};
 await alive(run,new Promise(ok=>$$('.eg').forEach((e,i)=>press(e,()=>{if(e.dataset.d)return;e.dataset.d=1;e.style.transform=`translate(${513-E[i][0]+(i%4-1.500)*15}px,${268-E[i][1]}px)`;setTimeout(()=>e.style.opacity=0,480);sfx('coin');msg(`收集了${++n}个！`);if(n===E.length)ok()}))));sfx('good');await alive(run,wait(900));prog(1,5);
 stage(ask(L.s2)+`<div class="sand">${svg('0 0 600 450',wide(BG.beach,'#38b6e0','#f7d08a',333)+tag(300,46,'海龟复育中心','#2b8a3e','#fff',26)+[0,1,2].map(i=>{const x=120+i*180;return `<g class="part ho" role="button" tabindex="0" aria-label="沙坑">${el(x,300,72,30,'#b98a4e')}<g class="in"></g>${ln(`M${x-80} 236v92M${x+80} 236v92M${x-80} 250h160M${x-80} 276h160`,'#2b8a3e',6)}<rect x="${x-80}" y="230" width="160" height="110" fill="#0000"/></g>`}).join('')+'<g id="hc"></g>','class="all"')}</div><div id="msg">有围栏保护，坏人和动物都偷不到。</div>`);bindSay(L.s2);say(L.s2);n=0;
 await alive(run,new Promise(ok=>$$('.ho').forEach((e,i)=>{let s=0;press(e,()=>{if(s>1)return;const x=120+i*180,q=e.querySelector('.in');if(!s++){q.innerHTML=[0,1,2,3,4].map(j=>ci(x-34+j*17,298+(j%2)*9,12,'#fffaf0','stroke="#cdb98c" stroke-width="2"')).join('');sfx('tap');msg('卵放好了，再点一下，盖上沙子。')}else{q.innerHTML=el(x,296,74,30,'#e6b978')+el(x,284,50,16,'#f0ca90');sfx('coin');msg('盖好了！');if(++n===3)ok()}})})));sfx('good');await alive(run,wait(700));
 title(L.s2b);msg('');const sp=say(L.s2b);await alive(run,wait(save.voc?2200:900));$('#hc').innerHTML=[0,1,2].map(i=>at(85+i*180,225,.5,IC.hatchling,0,'pop1')).join('');sfx('split');await alive(run,sp);await alive(run,wait(900));prog(2,5);
 stage(ask(L.s3)+`<div class="tw"><div class="grid"><div class="sw"></div><div class="fz" style="top:50%"></div><div class="fz" style="top:87.500%"></div>${[0,1,2].map(i=>`<div class="hm" style="left:${18+i*26}%"></div>`).join('')}</div><div class="pad">${['u','l','d','r'].map(k=>`<button class="${k}" aria-label="${{u:'向前',l:'向左',d:'后退',r:'向右'}[k]}">${svg('0 0 24 24',ln(ARR[k],'#32204a',3.500))}</button>`).join('')}</div></div><div id="msg">深色的沙地是安全区。</div>`);bindSay(L.s3);say(L.s3);
 const F=$('.grid'),C=7,RW=8;let x=3,y=7,hurt=0,home=0,froze=0;const mk=(k,c)=>{const e=document.createElement('div');e.className='ob '+c;e.innerHTML=icon(k);F.appendChild(e);return e};
 const put=(e,a,b,f='')=>e.style.transform=`translate(${a*100}%,${b*100}%) ${f}`;const me=mk('hatchling','tt');
 const lanes=[[1,'gull',.8,2],[2,'crab',-.65,2],[3,'gull',.95,1],[5,'crab',.6,2],[6,'crab',-.75,2]],ob=lanes.flatMap(([r,k,v,n])=>Array.from({length:n},(_,i)=>({e:mk(k,''),r,v,x:i*(C+2)/n+Math.random()})));
 F._s={get x(){return x},get y(){return y},ob,go:(a,b)=>go(a,b),get froze(){return froze}};
 const res=await alive(run,new Promise(ok=>{window.__tg=null;const go=async(a,b)=>{if(froze)return;x=Math.max(0,Math.min(C-1,x+a));y=Math.max(0,Math.min(RW-1,y+b));put(me,x,y);sfx('tap');if(y===0){froze=1;$$('.hm')[home].innerHTML=icon('hatchling','pop');sfx('good');const t=L.ok[home++];prog(2+home,5);msg(t);me.style.visibility='hidden';await alive(run,Promise.all([say(t),wait(1200)]));if(home===3)return ok(0);x=3;y=7;put(me,x,y);me.style.visibility='';froze=0}};F._go=go;
  F._s.go=go;$('.pad .u').onclick=()=>go(0,-1);$('.pad .d').onclick=()=>go(0,1);$('.pad .l').onclick=()=>go(-1,0);$('.pad .r').onclick=()=>go(1,0);keysFor(run,{ArrowUp:()=>go(0,-1),ArrowDown:()=>go(0,1),ArrowLeft:()=>go(-1,0),ArrowRight:()=>go(1,0)});
  let s0=null;F.onpointerdown=e=>s0=[e.clientX,e.clientY];F.onpointerup=e=>{if(!s0)return;const a=e.clientX-s0[0],b=e.clientY-s0[1];s0=null;if(Math.hypot(a,b)<18)return go(0,-1);Math.abs(a)>Math.abs(b)?go(Math.sign(a),0):go(0,Math.sign(b))};put(me,x,y);
  loop(run,F,(dt,t)=>{for(const o of ob){o.x+=o.v*dt;if(o.v>0&&o.x>C)o.x=-1-(o.x-C);if(o.v<0&&o.x<-1)o.x=C+(o.x+1);put(o.e,o.x,o.r,o.v<0?'scaleX(-1)':'');if(!froze&&o.r===y&&Math.abs(o.x-x)<.6){froze=1;hurt++;sfx('bad');msg(L.hit);if(!voEnd)say(L.hit);kick(me.firstChild);setTimeout(()=>{if(run!==RUN)return;x=3;y=y<4?4:7;put(me,x,y);froze=0},650)}}})}));
 miss+=Math.floor(hurt/2);prog(1,1);return miss},

/* 9 绿色走廊 */
async pipe(L,run){let miss=0;const DX=[1,0,-1,0],DY=[0,1,0,-1];
 // 每种地砖转 r 次后连通的方向：0 右 1 下 2 左 3 上
 const con=(t,r)=>t==='I'?[r%2,r%2+2]:t==='L'?[(2+r)%4,(1+r)%4]:[];
 for(let k=0;k<L.rounds.length;k++){const R=L.rounds[k],C=R.c,N=R.r;prog(k,L.rounds.length);
  let path;for(;;){let y=Math.random()*N|0;const ys=[y];path=[];let prev=2,bends=0;const st=y;for(let x=0;x<C;x++){let ty=x===C-1?y:Math.random()*N|0;const d=Math.sign(ty-y);if(!d)path.push([x,y]);else{bends+=2;for(;y!==ty;y+=d)path.push([x,y]);path.push([x,y])}}if(bends>=4||(C<5&&bends>=2)){path.s=st;path.e=y;break}}
  const cell=Array.from({length:N},()=>Array(C).fill(null));path.forEach(([x,y],i)=>{const p=i?path[i-1]:[x-1,y],q=i<path.length-1?path[i+1]:[x+1,y];const dir=(a,b)=>[0,1,2,3].find(d=>DX[d]===a-x&&DY[d]===b-y),u=dir(...p),v=dir(...q),t=(u+v)%2===0?'I':'L';let r=0;while(!con(t,r).includes(u)||!con(t,r).includes(v))r++;cell[y][x]={t,s:r}});
  for(let y=0;y<N;y++)for(let x=0;x<C;x++)if(!cell[y][x])cell[y][x]={t:pick(['I','L','L','O']),s:0};
  let need=0;cell.flat().forEach(c=>{const m=c.t==='I'?2:4;c.r=c.t==='O'?0:(c.s+1+(Math.random()*(m-1)|0))%m;c.a=c.r});path.forEach(([x,y])=>{const c=cell[y][x],m=c.t==='I'?2:4;need+=(c.s-c.r+m)%m});
  let sap=Math.round(need*1.900)+4;const PT=innerHeight>innerWidth*1.2,X0=PT?100:170,VW=X0*2+C*100,VH=N*100+20;
  const flow=()=>{let x=0,y=path.s,from=2;const seen=[];for(;;){const c=cell[y]?.[x];if(!c||!con(c.t,c.r).includes(from)||seen.some(z=>z[0]===x&&z[1]===y))return [seen,0];seen.push([x,y]);const o=con(c.t,c.r).find(d=>d!==from);x+=DX[o];y+=DY[o];if(x===C)return [seen,y===path.e];from=(o+2)%4}};
  const wood=(x,yy)=>`<rect x="${x}" y="0" width="${X0-14}" height="${VH}" rx="22" fill="#4aa657"/>${Array.from({length:N*2},(_,i)=>i>>1===yy||PT&&i%2?'':at(x+8+(i%2)*62,(i>>1)*100+14+(i%2)*14,.55,IC.tree)).join('')}<rect x="${x?x-14:0}" y="${yy*100+38}" width="${X0}" height="44" fill="#6fc36a"/>`;
  stage(ask(R.q)+`<div class="pipe">${svg(`0 0 ${VW} ${VH}`,wood(0,path.s)+wood(VW-X0+14,path.e)+cell.map((row,y)=>row.map((c,x)=>`<g class="tl" data-x="${x}" data-y="${y}" role="button" tabindex="0" aria-label="第${y+1}行第${x+1}块" transform="translate(${X0+x*100},${y*100+10})"></g>`).join('')).join('')+`<g id="an" style="transition:transform .3s linear">${at(-42,-46,.6,IC[R.a])}</g>`)}</div><div id="msg"></div>`);bindSay(R.q);say(R.q);
  const an=$('#an'),P=(x,y)=>an.style.transform=`translate(${x}px,${y}px)`;P(PT?44:74,path.s*100+60);const info=()=>msg(`还有 ${sap} 棵树苗。每转一次，用一棵。`);
  const draw=()=>{const [s]=flow();$$('.tl').forEach(e=>{const x=+e.dataset.x,y=+e.dataset.y,c=cell[y][x];if(!e.firstChild)e.innerHTML=`<g style="transform-origin:50% 50%">${tile(c.t)}</g>`;e.firstChild.style.transform=`rotate(${c.a*90}deg)`;e.classList.toggle('lit',s.some(z=>z[0]===x&&z[1]===y))})};draw();info();$('.pipe')._s={cell,path,con};
  await alive(run,new Promise(ok=>{let fin=0;$$('.tl').forEach(e=>{const t=()=>{const c=cell[e.dataset.y][e.dataset.x];if(fin)return;if(c.t==='O'){msg('这里是空地，不能转。');return}c.a++;c.r=(c.r+1)%4;if(c.t==='I')c.r%=2;sap--;sfx('tap');draw();info();if(flow()[1]){fin=1;return ok()}if(sap<=0){miss++;sap=need+4;sfx('bad');msg(L.out);if(!voEnd)say(L.out)}};e.onclick=t;e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();t()}}})}));
  sfx('good');msg('连起来了！');for(const [x,y] of flow()[0]){P(X0+x*100+50,y*100+60);await alive(run,wait(290))}P(VW-(PT?44:70),path.e*100+60);await alive(run,wait(350));sfx('win');title(R.h);bindSay(R.why);msg(R.why);await pause(run,R.why)}
 prog(1,1);return miss},

/* 10 吉普车 */
async drive(L,run){let miss=0;const qs=shuf(QUIZ).slice(0,L.n);let ln0=1;
 stage(ask('')+`<div class="road"><div class="ln"></div><div class="dash"></div><div class="gt"></div><div class="jp">${icon('jeep')}</div></div><div class="row"><button class="big alt" id="ll" aria-label="向左">向左</button><button class="big" id="sp">加速</button><button class="big alt" id="rr" aria-label="向右">向右</button></div><div id="msg">${L.goal}</div>`);
 const F=$('.road'),J=$('.jp'),gt=$('.gt');const lane=i=>{ln0=Math.max(0,Math.min(2,i));J.style.transform=`translateX(${ln0*100}%)`};lane(1);let fast=0,live=0;const L0=()=>{sfx('tap');lane(ln0-1)},R0=()=>{sfx('tap');lane(ln0+1)};const boost=()=>{if(live){fast=1;sfx('split')}};$('#ll').onclick=L0;$('#rr').onclick=R0;$('#sp').onclick=boost;keysFor(run,{ArrowLeft:L0,ArrowRight:R0,ArrowUp:boost});F.onpointerdown=e=>{const r=F.getBoundingClientRect();lane(Math.floor(((e.clientX-r.left)/r.width-.06)/.88*3))};
 for(let k=0;k<qs.length;k++){const Q=qs[k],o=shuf([Q.a,...Q.x]);prog(k,qs.length);title(Q.q);bindSay(Q.q);gt.innerHTML=o.map(t=>`<b>${t}</b>`).join('');gt.style.transform='translateY(8px)';msg('想一想，换到正确的车道！');say(Q.q);fast=0;live=1;let y=8;F._s={o,Q,lane,boost};
  await alive(run,new Promise(ok=>loop(run,F,dt=>{const H=F.clientHeight,end=H*.97-J.offsetHeight-gt.offsetHeight*.55,v=fast?H*1.100:Math.max(8,end)/(save.voc?15:12);F.style.setProperty('--v',fast?'.25s':'.8s');y+=v*dt;gt.style.transform=`translateY(${y}px)`;if(y>=end){ok();return false}})));live=0;
  const w=$$('.gt b'),good=o[ln0]===Q.a;w[ln0].classList.add(good?'y':'n');if(good){sfx('good');msg('冲过去啦！答对了！')}else{miss++;sfx('bad');kick(J.firstChild);w[o.indexOf(Q.a)].classList.add('y');msg(`正确答案是：${Q.a}`)}title(Q.why);bindSay(Q.why);await pause(run,Q.why)}
 prog(1,1);gt.innerHTML='';sfx('win');title(L.win);J.insertAdjacentHTML('afterbegin',`<span style="width:60%;margin-bottom:-14%">${icon('tiger')}</span>`);await pause(run,L.win);return miss}};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
