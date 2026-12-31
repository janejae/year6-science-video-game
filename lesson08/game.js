{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('shiwubaocun')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('shiwubaocun',JSON.stringify(save))}catch(e){}};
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
 while(nextT<ac.currentTime+.35){const c=CH[(step>>3)%4],k=step%8,b=60/124/2,up=$('#play').classList.contains('w1')?3:0;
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#c2255c"/><stop offset=".6" stop-color="#ff8787"/><stop offset="1" stop-color="#ffe3d3"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${ci(980,130,150,'#fff','opacity=".12"')}${[[640,96,520],[640,226,520]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="16" rx="6" fill="#a8703a" opacity=".55"/>`).join('')}<g opacity=".55">${[['pickle',680,56],['powder',760,56],['jam',840,56],['sard',920,56],['milk',1010,56],['noodle',1100,60],['corn',690,186],['eggs',1000,190],['durian',1100,182]].map(([k,x,y])=>fl(k,x,y,.6)).join('')}</g><rect y="430" width="1200" height="130" fill="#c98f50"/><rect y="430" width="1200" height="20" fill="#e0b27a"/>${fl('breadN',90,392,.8)}${fl('carrot',330,402,.7,60)}${fl('cakeN',210,398,.7)}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#ffe8d6"/>${Array.from({length:11},(_,i)=>ln(`M${i*100} 0V200`,'#ffd8bd',4)).join('')}${ln('M0 70h1000M0 140h1000','#ffd8bd',4)}<rect y="196" width="1000" height="104" fill="#c98f50"/><rect y="196" width="1000" height="12" fill="#e0b27a"/>`,
`<rect width="1000" height="300" fill="#4a2a7a"/>${[[90,50],[300,30],[520,70],[720,34],[900,60],[200,90],[640,110]].map(([x,y])=>ci(x,y,3,'#ffe066')).join('')}${Array.from({length:10},(_,i)=>`<rect x="${i*100}" y="70" width="100" height="34" fill="${i%2?'#f783ac':'#fff'}" opacity=".8"/>`).join('')}<rect y="240" width="1000" height="60" fill="#2f1a55"/><rect y="236" width="1000" height="8" fill="#ffd43b" opacity=".6"/>`];
const FLO=[fl('breadM',560,70,.45)+fl('g1',400,226,.45)+fl('chiliF',800,70,.45)+fl('fridge',800,226,.45)+fl('milk',185,226,.42),fl('saltI',215,226,.42)+fl('sard',545,80,.42)+fl('truck',600,226,.45)+fl('durian',400,226,.45)+fl('pine',800,80,.45)];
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

const DECO=[svg('0 0 1000 700',`${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#f5b88a','opacity=".5"')}<g opacity=".16">${fl('breadN',60,190,.8)}${fl('appleN',935,230,.9)}${fl('milk',920,520,.8)}${fl('chiliF',80,500,.8)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".2">${fl('sard',70,190,.9)}${fl('pickle',935,230,.9)}${fl('durian',80,540,.8)}${fl('jam',930,540,.9)}</g>${pa('M0 700v-60q170-40 340-6t330-4 330 0v70z','#2f1a55')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`<h2>真实照片馆</h2><button class="tool x" aria-label="关闭">${ui('x')}</button><p>点一下照片，放大看清楚！</p>${gs.map(g=>`<h3>${g}</h3><div class="pg">${Object.keys(PHOTOS).filter(k=>PHOTOS[k].g===g).map(pcard).join('')}</div>`).join('')}<details><summary>照片出处</summary><ul>${Object.values(PHOTOS).map(p=>`<li><b>${p.n}</b>：${p.by}，《${p.sp}》，<a href="${p.url}" target="_blank" rel="noopener">${p.src}</a>，${p.lic}</li>`).join('')}</ul><p>CC BY 的照片可以使用，但要注明作者（<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY 说明</a>）。所有照片都经过裁剪和缩放。</p></details>`;
 bindPh(b);$('#gal').classList.add('on');b.querySelector('.x').onclick=()=>$('#gal').classList.remove('on')};
function intro(cs,L){return new Promise(done=>{const T=$('#talk');let k=0;const run=RUN;
 const end=()=>{T.classList.remove('on');hush();done()};
 const draw=()=>{const c=cs[k];T.querySelector('.fit').innerHTML=c.art==='robot'?ship():ART[c.art]();const s=T.querySelector('.fit>svg');s.classList.remove('ship');photos(T.querySelector('.fit'),c.ph);
  T.querySelector('.bubble div').textContent=c.t;$('#dots').innerHTML=cs.map((_,q)=>`<i class="${q<k?'d':q===k?'n':''}"></i>`).join('');$('#dots').setAttribute('aria-label',`讲解第${k+1}页，共${cs.length}页`);$('#tkPrev').style.visibility=k?'visible':'hidden';$('#tkNext').textContent=k===cs.length-1?'开始游戏':'下一页';
  const at=k;say(c.t).then(async full=>{if(!full)return;await wait(c.ph?1800:900);while($('#pv').classList.contains('on'))await wait(300);if(run===RUN&&T.classList.contains('on')&&k===at&&k<cs.length-1&&!voEnd){k++;draw()}})};
 $('#tkNext').onclick=()=>{sfx('tap');if(k===cs.length-1)end();else{k++;draw()}};$('#tkPrev').onclick=()=>{sfx('tap');k--;draw()};$('#skip').onclick=()=>{sfx('tap');end()};
 T.classList.add('on');draw()})}
function result(L,st){sfx(st?'win':'bad');if(st)confetti();const all=nextLevel()<0,b=$('#res .box'),last=cur===LEVELS.length-1;
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'食物保存小专家诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
 $('#res').classList.add('on');say(st?(all&&last?FINAL:L.recap):L.lose);
 if($('#rn'))$('#rn').onclick=()=>start(cur+1);$('#ra').onclick=()=>start(cur);$('#rm').onclick=home}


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

/* ---------- 画布工具 ---------- */
const canvas=(host,W0,H0)=>{const c=document.createElement('canvas');c.className='cv';host.append(c);const g=c.getContext('2d'),o={c,g,w:W0,h:H0,s:1,
 fit(){const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(r.width<2||r.height<2)return;o.s=Math.min(r.width/W0,r.height/H0);o.w=r.width/o.s;o.h=r.height/o.s;const W=Math.round(r.width*d),H=Math.round(r.height*d);if(c.width!==W||c.height!==H){c.width=W;c.height=H}g.setTransform(o.s*d,0,0,o.s*d,0,0);g.clearRect(0,0,o.w,o.h)},
 at(e){const r=c.getBoundingClientRect();return [(e.clientX-r.left)/o.s,(e.clientY-r.top)/o.s]}};o.fit();return o};
const FF="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";
const im=(g,k,x,y,z,rot=0,sx=1,sy=1)=>{const i=img(k);if(!i.complete||!i.naturalWidth)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(sx,sy);g.drawImage(i,-z/2,-z/2,z,z);g.restore()};
const box=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const arw=(g,x,y,X,Y,c,w=9)=>{const a=Math.atan2(Y-y,X-x),L=Math.hypot(X-x,Y-y);if(L<8)return;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;const t=Math.min(w*2.6,L*.7);g.fillRect(0,-w/2,L-t+1,w);g.beginPath();g.moveTo(L,0);g.lineTo(L-t,-w*1.6);g.lineTo(L-t,w*1.6);g.fill();g.restore()};
const lab=(g,x,y,t,bg='#fff',fg='#32204a',z=18)=>{g.font=`900 ${z}px ${FF}`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width+z*.9;if(bg)box(g,x-w/2,y-z*.75,w,z*1.5,z*.75,bg);g.fillStyle=fg;g.fillText(t,x,y+1)};
// 每关的版面：题目、游戏画面、提示、按钮
const lay=(q,h='')=>{const e=stage(`${ask(q)}<div class="pl">${h}</div><div id="msg"></div><div class="low"></div>`);return [e.querySelector('.pl'),e.querySelector('.low')]};
const setQ=q=>{title(q);bindSay(q);msg('');say(q)};
const drag=(run,e,down,move,up)=>{let id=null;e.onpointerdown=v=>{if(run!==RUN||id!==null)return;id=v.pointerId;try{e.setPointerCapture(id)}catch(_){}down(v)};e.onpointermove=v=>{if(v.pointerId===id)move(v)};e.onpointerup=e.onpointercancel=v=>{if(v.pointerId===id){id=null;up&&up(v)}}};
const signal=()=>{let ok;const p=new Promise(r=>ok=r);return [p,ok]};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const holdBtn=(b,on,off)=>{b.onpointerdown=e=>{try{b.setPointerCapture(e.pointerId)}catch(_){}on()};b.onpointerup=b.onpointercancel=b.onlostpointercapture=off;b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();on()}};b.onkeyup=off;b.onblur=off;b.oncontextmenu=e=>e.preventDefault()};

// 选择题：选项打乱，答对后讲解
const quiz3=async(run,low,A)=>{const o=shuf(A.o.map((t,k)=>[t,k])),m=await choose(run,low,o.map(z=>z[0]),o.findIndex(z=>z[1]===A.a),'o3');msg(A.why);await pause(run,A.why);return m};
const askAll=async(L,run,low,n0,N)=>{let m=0;for(let i=0;i<L.ask.length;i++){setQ(L.ask[i].q);m+=await quiz3(run,low,L.ask[i]);prog(n0+i+1,N)}return m};
const ell=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const lineTo=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const btn1=(low,t,f,c='')=>{low.innerHTML=`<button class="big act1 ${c}">${t}</button>`;const b=low.firstChild;if(f)b.onclick=f;return b};
const table=(g,w,h,y=.62)=>{box(g,0,0,w,h,0,'#ffe8d6');for(let x=0;x<w;x+=80)box(g,x,0,3,h*y,0,'#ffd8bd');box(g,0,h*y,w,h,0,'#c98f50');box(g,0,h*y,w,10,0,'#e0b27a')};
const G={
/* 1 食物小侦探：看、闻、摸，再盖章 */
async sense(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,300);let R=L.rounds[0],got=[0,0,0],an=-1,at_=0,st=0,stT=0;const N=L.rounds.length+L.ask.length,TK=['see','smell','feel'],TN=['看','闻','摸'],TI=['lens','nose','glove'];
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,tl=h>w*1.05,cx=tl?w/2:w*.3,cy=tl?h*.32:h*.47,z=tl?Math.min(w*.68,h*.42):Math.min(w*.5,h*.72);table(g,w,h,tl?.48:.7);at_+=dt;stT+=dt;ell(g,cx,cy+z*.47,z*.62,z*.13,'#f1f3f5');ell(g,cx,cy+z*.45,z*.5,z*.09,'#dee2e6');
  const sq=an===2&&at_<1?1-.13*Math.abs(Math.sin(at_*9)):1;im(g,R.k,cx,cy+(1-sq)*z*.4,z,0,2-sq,sq);
  if(an===0&&at_<1.3){const a=at_*4.6,X=cx+Math.cos(a)*z*.22,Y=cy+Math.sin(a)*z*.2;g.save();g.beginPath();g.arc(X,Y,z*.2,0,7);g.clip();box(g,X-z,Y-z,z*2,z*2,0,'#fff3bf');im(g,R.k,cx-(X-cx)*.7,cy-(Y-cy)*.7,z*1.7);g.restore();g.strokeStyle='#7048e8';g.lineWidth=9;g.beginPath();g.arc(X,Y,z*.2,0,7);g.stroke();lineTo(g,[[X+z*.15,Y+z*.15],[X+z*.32,Y+z*.32]],'#7048e8',15)}
  if(an===1&&at_<1.3){for(let i=0;i<3;i++)lineTo(g,Array.from({length:9},(_,j)=>[cx-z*.2+i*z*.2+Math.sin(j*1.3+n*8)*6,cy-z*.35-j*7]),R.bad?'#8a9a3a':'#40c057',6);im(g,'nose',cx+z*.5,cy-z*.42,z*.42)}
  if(an===2&&at_<1.1)im(g,'glove',cx+Math.sin(at_*9)*8,cy-z*.32+Math.abs(Math.sin(at_*9))*z*.12,z*.5,Math.PI);
  const x=tl?14:w*.6,cw=w-x-(tl?14:12),ch=tl?Math.min(64,h*.4/3-8):Math.min(76,(h-24)/3-8);for(let i=0;i<3;i++){const y=(tl?h-3*ch-32:(h-3*ch-20)/2)+i*(ch+10);box(g,x,y,cw,ch,16,got[i]?'#fff':'#ffffff80');im(g,TI[i],x+ch*.42,y+ch/2,ch*.68);if(got[i]){const t=R[TK[i]],pz=Math.min(19,ch*.27),mx=Math.floor((cw-ch*.9)/pz),l=t.length>mx?[t.slice(0,Math.ceil(t.length/2)),t.slice(Math.ceil(t.length/2))]:[t];const cut=t.indexOf('，');if(l.length>1&&cut>1&&cut<mx+1&&t.length-cut-1<=mx){l[0]=t.slice(0,cut+1);l[1]=t.slice(cut+1)}l.forEach((s,j)=>lab(g,x+ch*.82+(cw-ch*.86)/2,y+ch/2+(j-(l.length-1)/2)*pz*1.25,s,null,'#32204a',pz))}else lab(g,x+ch*.82+(cw-ch*.86)/2,y+ch/2,'？',null,'#868e96',30)}
  lab(g,cx,22,R.n,'#fff','#32204a',22);
  if(st){const s=1+Math.max(0,.25-stT)*5;g.save();g.translate(cx+z*.06,cy);g.rotate(-.25);g.scale(s,s);const c=st===1?'#2b8a3e':'#e03131';box(g,-z*.4,-z*.17,z*.8,z*.34,16,'#fffffff0');g.strokeStyle=c;g.lineWidth=7;g.beginPath();g.roundRect(-z*.4,-z*.17,z*.8,z*.34,16);g.stroke();lab(g,0,0,st===1?'新鲜':'变质了',null,c,z*.2);g.restore()}});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];got=[0,0,0];an=-1;st=0;setQ(L.q);if(i)hush();
  const [p,ok]=signal();low.innerHTML=`<div class="opts o3 tl">${TN.map((t,k)=>`<button class="oi">${icon(TI[k])}${t}</button>`).join('')}</div>`;low.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{if(an>=0&&at_<1)return;an=k;at_=0;sfx('tap');b.classList.add('off');setTimeout(()=>{got[k]=1;sfx('coin');if(got.every(Boolean))ok()},1000)});
  await alive(run,p);await alive(run,wait(900));msg('根据线索，盖上正确的印章！');
  miss+=await choose(run,low,['新鲜','变质了'],R.bad?1:0,'two2 stm');st=R.bad?2:1;stT=0;sfx('split');
  if(R.bad){await alive(run,wait(700));setQ(L.fq);miss+=await quiz3(run,low,{o:R.o,a:0,why:R.why})}else{msg(R.why);await pause(run,R.why)}
  prog(i+1,N)}
 return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 2 微生物贪吃蛇：自己当微生物，体会温度和水分 */
async snake(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,456,304);let R=null,S=[[3,3]],d=[1,0],nd=d,tm=0,ea=0,fd=[],puf=[],okk=null,dryT=0,last=null,held=0;const N=L.rounds.length+L.ask.length,U=38,cols=()=>Math.max(6,Math.floor(C.w/U)),rows=()=>Math.max(5,Math.floor(C.h/U));
 const D={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]};const turn=k=>{if(!R)return;const v=D[k];if(S.length>1&&v[0]===-d[0]&&v[1]===-d[1])return;nd=v};
 const spawn=t=>{for(let q=0;q<200;q++){const p=[Math.random()*cols()|0,1+Math.random()*(rows()-1)|0];if(![...S,...fd].some(z=>z[0]===p[0]&&z[1]===p[1])){fd.push([...p,t]);return}}};
 keysFor(run,{ArrowLeft:()=>turn('l'),ArrowRight:()=>turn('r'),ArrowUp:()=>turn('u'),ArrowDown:()=>turn('d')});
 let sx=0,sy=0;pl.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;held=1};pl.onpointermove=e=>{if(!held)return;const a=e.clientX-sx,b=e.clientY-sy;if(Math.max(Math.abs(a),Math.abs(b))>22){turn(Math.abs(a)>Math.abs(b)?a>0?'r':'l':b>0?'d':'u');sx=e.clientX;sy=e.clientY}};pl.onpointerup=pl.onpointercancel=()=>held=0;
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,nc=cols(),nr=rows(),ox=(w-nc*U)/2,oy=(h-nr*U)/2,m=R?R.m:last,pr=R&&R.n?ea/R.n:0;box(g,0,0,w,h,0,m==='cold'?'#d0ebff':m==='dry'?'#f7d9a0':'#fff3d6');if(m==='warm'){g.globalAlpha=pr*.5;box(g,0,0,w,h,0,'#a9b84a');g.globalAlpha=1}
  g.globalAlpha=.3;im(g,'riceC',w/2,h/2,Math.min(w,h)*.95);g.globalAlpha=1;for(let i=0;i<nc;i++)for(let j=0;j<nr;j++)dot(g,ox+(i+.5)*U,oy+(j+.5)*U,2.5,'#0000001c');
  if(m==='cold')for(let i=0;i<6;i++)im(g,'snow',(i*97+n*14)%w,(i*61+n*20)%h,24);if(m==='dry')im(g,'sun',w-44,44,74);
  puf=puf.filter(p=>(p[2]+=dt)<6);for(const p of puf){g.globalAlpha=Math.min(1,(6-p[2])/2)*.85;im(g,'waste',ox+(p[0]+.5)*U,oy+(p[1]+.5)*U,32)}g.globalAlpha=1;
  for(const f of fd)im(g,f[2],ox+(f[0]+.5)*U,oy+(f[1]+.5)*U+Math.sin(n*5+f[0])*2,40);
  if(R){tm+=dt;const T=R.m==='cold'?.62:.27;if(tm>=T){tm=0;d=nd;const H=[(S[0][0]+d[0]+nc)%nc,(S[0][1]+d[1]+nr)%nr],k=fd.findIndex(f=>f[0]===H[0]&&f[1]===H[1]),b=S.findIndex((s,i)=>i&&i<S.length-1&&s[0]===H[0]&&s[1]===H[1]);if(b>0){S.length=b;msg('碰到自己的队伍啦，变短了！');sfx('bad')}
     S.unshift(H);if(k>=0){const t=fd[k][2];fd.splice(k,1);if(R.m==='dry'){msg('有养分，可是没有水分，长不大！');S.pop();spawn('nutri')}else{ea++;sfx('coin');puf.push([...S[S.length-1],0]);msg((t==='water'?'喝到水分！':'吃到养分！')+'繁殖了，还排出废物！');if(ea>=R.n){const r=R;R=null;last=r.m;okk()}else spawn(ea%2?'water':'nutri')}}else S.pop()}
    if(R&&R.m==='dry'){dryT+=dt;if(dryT>1.5){dryT=0;if(S.length>1){S.pop();sfx('bad')}else{R=null;last='dry';okk()}}}}
  const gk=['g1','g2','g3','g4'];for(let i=S.length-1;i>=0;i--)im(g,gk[i%4],ox+(S[i][0]+.5)*U,oy+(S[i][1]+.5)*U,i?35:48);
  const hh=9+Math.round(pr*10);lab(g,86,22,m==='warm'?`${hh<12?'早上':hh<18?'下午':'晚上'} ${hh>12?hh-12:hh}:00`:m==='cold'?'冷藏室 4°C':'没有水分','#32204a','#ffd43b',17);if(R&&R.n)lab(g,w-52,m==='dry'?90:22,`${ea} / ${R.n}`,'#fff','#32204a',18)});
 for(let i=0;i<L.rounds.length;i++){const r=L.rounds[i];last=r.m;ea=0;fd=[];puf=[];d=nd=[1,0];tm=0;dryT=0;S=r.m==='dry'?[[5,3],[4,3],[3,3],[2,3],[1,3],[0,3]]:[[2,3],[1,3]];spawn('nutri');if(r.m!=='dry')spawn('water');else{spawn('nutri');spawn('nutri')}
  setQ(r.q);low.innerHTML=`<div class="opts o4 pad">${[['l','左'],['u','上'],['d','下'],['r','右']].map(([k,t])=>`<button data-k="${k}" aria-label="${t}">${svg('0 0 24 24',ln(ARR[k],'#fff',4))}</button>`).join('')}</div>`;low.querySelectorAll('button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();turn(b.dataset.k);sfx('tap')};b.onclick=e=>{if(!e.detail)turn(b.dataset.k)}});
  const [p,ok]=signal();okk=ok;R=r;pl._s={turn,get R(){return R},get S(){return S},get d(){return d},get fd(){return fd},cols,rows};await alive(run,p);pl._s=null;low.innerHTML='';sfx(r.m==='dry'?'zap':'good');msg(r.why);await pause(run,r.why);prog(i+1,N)}
 return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 3 晒干大作战：晴天打开，雨天盖上，赶走小猫 */
async dry(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,320);let R=null,V=L.rounds[0],m=100,op=0,wx='sun',wt=0,cx=1.3,rn=0,wet=0,wb=0,cat=null,cn=0,okk=null,pt=[];const N=L.rounds.length+L.ask.length;
 const label=()=>{const b=low.querySelector('.act1');if(b)b.textContent=op?'盖上盖子':'打开盖子'};const tog=()=>{if(!R)return;op^=1;sfx('tap');label()};
 const shoo=()=>{if(cat&&!cat.out){cat.out=1;sfx('zap');msg('小猫离开了！')}};
 pl.onpointerdown=e=>{const [x,y]=C.at(e);if(cat&&Math.hypot(x-cat.x,y-cat.y)<62)shoo();else if(y>C.h*.5)tog()};keysFor(run,{' ':tog});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,ty=h*.74,tw=Math.min(w*.62,420),th=h*.3;const dark=wx==='rain'?1:wx==='come'?Math.min(1,wt/1.8):wx==='go'?Math.max(0,1-wt):0;box(g,0,0,w,h,0,'#c3f0ff');g.globalAlpha=dark*.55;box(g,0,0,w,h,0,'#495057');g.globalAlpha=1;ell(g,w*.2,h*.62,w*.6,h*.16,'#a9dd7c');ell(g,w*.85,h*.64,w*.6,h*.16,'#96cf66');box(g,0,h*.62,w,h,0,'#f2d8a8');
  im(g,'sun',70,62,96+Math.sin(n*3)*4);
  if(R){wt+=dt;const pr=1-m/100;if(wx==='sun'){if(rn<R.rn&&pr>=(rn+.7)/(R.rn+1)){wx='come';wt=0;rn++;msg('乌云来了！')}}else if(wx==='come'){if(wt>2){wx='rain';wt=0;wb=0}}else if(wx==='rain'){if(op){m=Math.min(100,m+dt*13);wet+=dt;msg('淋湿了！快盖上！');if(!wb&&wet>.7){wb=1;miss+=.5}}if(wt>2.6){wx='go';wt=0;msg(op?'':'雨停了，打开盖子！')}}else if(wt>1)wx='sun';
   if(wx!=='rain'&&op&&dark<.9){m=Math.max(0,m-dt*100/R.s);if(Math.random()<dt*7)pt.push([w/2+rnd(-tw*.4,tw*.4),ty,0])}
   if(R.cat&&!cat&&wx==='sun'&&cn<R.rn&&pr>(cn+.25)/(R.rn+1)){cn++;cat={x:w+40,y:ty+4};msg('小猫来了，点一下！')}
   if(cat){if(cat.out)cat.x+=dt*320;else if(cat.x>w/2+tw*.42)cat.x-=dt*95;else if(op){cat.eat=(cat.eat||0)+dt;if(cat.eat>1){m=Math.min(100,m+8);cat.out=1;sfx('bad');msg('小猫偷吃了！要再晒久一点。')}}if(cat.x>w+60)cat=null}
   if(m<=0){R=null;okk()}}
  cx=wx==='sun'?1.3:wx==='come'?1.3-Math.min(1,wt/1.8)*.8:wx==='rain'?.5:.5-wt*.9;if(cx<1.25&&cx>-.4){im(g,'cloudD',w*cx-70,64,130);im(g,wx==='rain'?'cloudR':'cloudD',w*cx+30,56,160)}
  box(g,w/2-tw/2,ty-th/2,tw,th,18,'#a8703a');box(g,w/2-tw/2+9,ty-th/2+9,tw-18,th-18,12,'#e0b27a');const f=clamp(1-m/100,0,1);for(let i=0;i<10;i++){const x=w/2-tw*.4+(i%5)*tw*.2,y=ty-th*.18+(i/5|0)*th*.38,z=Math.min(tw*.2,th*.58);g.globalAlpha=1-f;if(f<1)im(g,V.k,x,y,z);g.globalAlpha=f;if(f>0)im(g,V.d,x,y,z*(1-f*.12));g.globalAlpha=1}
  pt=pt.filter(p=>(p[2]+=dt)<1.3);for(const p of pt){g.globalAlpha=1-p[2]/1.3;im(g,'drop',p[0],p[1]-p[2]*90,24)}g.globalAlpha=1;
  if(!op){g.globalAlpha=.88;box(g,w/2-tw/2-8,ty-th/2-10,tw+16,th+16,20,'#74c0fc');g.globalAlpha=1;for(let i=1;i<6;i++)box(g,w/2-tw/2+i*tw/6,ty-th/2-6,5,th+8,3,'#a5d8ff');lab(g,w/2,ty,'盖着',null,'#1864ab',24)}
  if(wx==='rain')for(let i=0;i<46;i++){const x=(i*53+n*60)%w,y=(i*97+n*620)%h;lineTo(g,[[x,y],[x-4,y+16]],'#339af0',3)}
  if(cat)im(g,'cat',cat.x,cat.y-8+Math.abs(Math.sin(n*8))*-8,96,0,cat.out?1:-1);
  const bx=w/2-90;box(g,bx-52,8,250,34,17,'#ffffffee');lab(g,bx-18,25,'水分',null,'#1c7ed6',17);box(g,bx+12,17,130,16,8,'#0002');box(g,bx+12,17,Math.max(2,130*m/100),16,8,'#339af0');lab(g,bx+168,25,Math.round(m)+'%',null,'#32204a',16)});
 for(let i=0;i<L.rounds.length;i++){V=L.rounds[i];m=100;op=0;wx='sun';wt=0;rn=0;wet=0;cat=null;cn=0;pt=[];setQ(V.q);btn1(low,'打开盖子',tog);const [p,ok]=signal();okk=ok;R=V;pl._s={tog,shoo,get op(){return op},get wx(){return wx},get cat(){return cat},get R(){return R}};await alive(run,p);pl._s=null;op=1;wx='sun';cat=null;low.innerHTML='';sfx('good');msg(V.why);await pause(run,V.why);prog(i+1,N)}
 return Math.round(miss)+await askAll(L,run,low,L.rounds.length,N)},

/* 4 温度小厨师：按住加热，留在绿色区，再马上冷却 */
async heat(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,320);let R=null,V=L.rounds[0],t=28,v=0,on=0,hd=0,ph='heat',okk=null,bub=[],gr=[],over=0,ct=0;const N=L.rounds.length+L.ask.length,NEED=5;
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;table(g,w,h,.74);const soup=!V.cool;
  if(R){if(ph==='heat'){const tv=on?(soup?26:22):-15;v+=(tv-v)*Math.min(1,dt*3.2);t+=v*dt;if(t<28){t=28;v=0}const mx=soup?100:99;if(t>mx){t=mx;v=Math.min(v,0)}if(t>=V.lo&&t<=V.hi){hd+=dt;if(!over)msg(soup?'沸腾了，继续煮！':'温度刚刚好，留在这里！')}else if(t>V.hi+1&&!soup){msg('太热了！快放手！');if(t>93&&!over){over=1;miss++}}else if(hd>0&&t<V.lo)msg('不够热，按住加热！');if(t<V.hi)over=over&&t>80?over:0;if(hd>=NEED){R=null;okk()}}
   else if(ph==='cool'){ct+=dt;t+=(4-t)*Math.min(1,dt*2.4);if(t<6){R=null;okk()}}}
  const x=76,y=34,H=h-118,Y=q=>y+H*(1-clamp(q,0,104)/104);box(g,x-20,y-6,40,H+30,20,'#fff');box(g,x-13,Y(V.hi),26,Math.max(8,Y(V.lo)-Y(V.hi)),4,'#8ce99a');box(g,x-7,Y(t),14,H-(Y(t)-y)+18,7,t>50?'#e5484d':'#339af0');dot(g,x,y+H+30,28,t>50?'#e5484d':'#339af0');g.strokeStyle='#868e96';g.lineWidth=4;g.beginPath();g.roundRect(x-20,y-6,40,H+18,20);g.stroke();for(let q=0;q<=100;q+=20)lab(g,x-40,Y(q),q+'°',null,'#5c4a3a',14);if(V.cool){lab(g,x+46,Y(82),'82°C','#fff','#2b8a3e',15);lab(g,x+46,Y(60),'60°C','#fff','#2b8a3e',15)}else lab(g,x+50,Y(98)+2,'沸腾','#fff','#2b8a3e',15);lab(g,x,y+H+31,Math.round(t)+'',null,'#fff',20);
  const X=w*.6,z=Math.min(w*.46,h*.62),yy=h*.5;if(soup){im(g,'soup',X,yy,z)}else{ell(g,X,yy+z*.46,z*.5,z*.1,'#868e96');im(g,V.k,X,yy,z)}
  if(on&&ph==='heat')for(let i=0;i<3;i++)im(g,'fire',X-54+i*54,yy+z*.56+Math.sin(n*12+i)*3,54);if(ph==='cool')for(let i=0;i<7;i++)im(g,'snow',X+Math.sin(i*2+n)*z*.6,(i*53+n*70)%(h*.8),32);
  if(t>70&&ph==='heat'&&Math.random()<dt*(t>94?26:8))bub.push([X+rnd(-z*.28,z*.28),yy-z*.05,0]);bub=bub.filter(b=>(b[2]+=dt)<1);for(const b of bub){g.globalAlpha=1-b[2];dot(g,b[0],b[1]-b[2]*70,8,'#fff')}g.globalAlpha=1;
  const al=Math.max(soup?1:0,Math.round(gr.length*(1-hd/NEED)));gr.forEach((q,i)=>{const xx=X+Math.cos(n*.9+q)*z*(.5+.12*(i%3)),y2=yy+Math.sin(n*.9+q)*z*.42;if(i<al)im(g,'g'+(i%4+1),xx,y2,40)});
  box(g,w-176,12,160,24,12,'#ffffffcc');box(g,w-172,16,152*Math.min(1,hd/NEED),16,8,'#12a594');lab(g,w-96,52,ph==='cool'?'冷却中':'杀灭微生物',null,'#32204a',16)});
 for(let i=0;i<L.rounds.length;i++){V=L.rounds[i];t=28;v=0;on=0;hd=0;ph='heat';over=0;ct=0;gr=Array.from({length:8},(_,k)=>k*.785);setQ(V.q);const b=btn1(low,'按住加热',null,'stop');holdBtn(b,()=>on=1,()=>on=0);let [p,ok]=signal();okk=ok;R=V;pl._s={set on(q){on=q},get t(){return t},get v(){return v},get R(){return R},get ph(){return ph}};await alive(run,p);on=0;sfx('good');
  if(V.cool){setQ(V.cq);ph='wait';[p,ok]=signal();okk=ok;btn1(low,'马上冷却！',()=>{low.innerHTML='';ph='cool';R=V;ct=0;sfx('split')},'cl');await alive(run,p);sfx('good')}
  pl._s=null;low.innerHTML='';msg(V.why);await pause(run,V.why);prog(i+1,N)}
 return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 5 冰箱装箱王：把不同大小的食物排进冷冻室和冷藏室 */
async pack(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');low.style.display='none';const C=canvas(pl,460,330);let R=L.rounds[0],I=[],hold=null,okk=null,shk=0,err=null;const N=L.rounds.length+L.ask.length;const CL={fish:'#d0ebff',chick:'#ffe3d3',shrF:'#dbe4ff',dump:'#fff3bf',milk:'#e7f5ff',veg:'#d3f9d8',fruit:'#ffe3e3',eggs:'#fff0dc',yog:'#ffe0ef',tofu:'#f8f0dc'};
 const M=()=>{const w=C.w,h=C.h,rs=R.fz[1]+R.fr[1],tall=h>w*1.15,u=tall?Math.min(w*.86/4.5,h*.56/(rs+1.5)):Math.min(w*.52/4.5,(h-12)/(rs+1.5)),fw=u*4.5,fh=u*(rs+1.35),fx=tall?(w-fw)/2:8,fy=tall?4:(h-fh)/2;return{u,fx,fy,fw,fh,gx:fx+u*.25,g1:fy+u*.35,g0:fy+u*(R.fz[1]+1.05),tr:tall?{x:8,y:fy+fh+12,w:w-16,h:h-fh-20}:{x:fx+fw+14,y:6,w:w-fx-fw-22,h:h-12}}};
 const slots=()=>{const m=M(),T=m.tr;for(let s=m.u*1;s>8;s*=.94){let x=0,y=0,rh=0,ok=1;const P=[];for(const t of I){if(x+t.w*s>T.w){x=0;y+=rh+8;rh=0}P.push([T.x+x,T.y+y,s]);x+=t.w*s+8;rh=Math.max(rh,t.h*s);if(y+rh>T.h)ok=0}if(ok)return P}return I.map(()=>[T.x,T.y,10])};
 const rect=(t,i,m,P)=>t.at?[m.gx+t.at[1]*m.u,(t.at[0]?m.g1:m.g0)+t.at[2]*m.u,m.u]:P[i];
 const fits=(t,c,x,y)=>{const D=c?R.fz:R.fr;if(x<0||y<0||x+t.w>D[0]||y+t.h>D[1])return false;return !I.some(o=>o!==t&&o.at&&o.at[0]===c&&o.at[1]<x+t.w&&x<o.at[1]+o.w&&o.at[2]<y+t.h&&y<o.at[2]+o.h)};
 const place=(i,c,x,y)=>{const t=I[i];if(c!==t.c){if(!t.bad){t.bad=1;miss+=.5}sfx('bad');const s=t.c?L.no2:L.no1;msg(s);if(!voEnd)say(s);t.at=null;return false}if(!fits(t,c,x,y)){sfx('bad');msg('这里放不下，换一个位置吧！');t.at=null;return false}t.at=[c,x,y];sfx('coin');const left=I.filter(o=>!o.at).length;msg(left?`还有 ${left} 样食物`:'');if(!left)okk&&okk();return true};
 const snap=()=>{const m=M(),t=I[hold.i],x=Math.round((hold.x-m.gx)/m.u-t.w/2),cy=hold.y;if(hold.x<m.fx||hold.x>m.fx+m.fw||cy<m.fy||cy>m.fy+m.fh){t.at=null;return}const c=cy<m.g0-m.u*.3?1:0;const D=c?R.fz:R.fr;place(hold.i,c,clamp(x,0,D[0]-t.w),clamp(Math.round((cy-(c?m.g1:m.g0))/m.u-t.h/2),0,D[1]-t.h))};
 drag(run,pl,e=>{const [x,y]=C.at(e),m=M(),P=slots();hold=null;for(let i=I.length-1;i>=0;i--){const [a,b,s]=rect(I[i],i,m,P);if(x>=a-3&&x<=a+I[i].w*s+3&&y>=b-3&&y<=b+I[i].h*s+3){hold={i,x,y};I[i].at=null;sfx('tap');break}}},e=>{if(hold)[hold.x,hold.y]=C.at(e)},()=>{if(hold){snap();hold=null}});
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h,m=M(),P=slots();box(g,0,0,w,h,0,'#ffe8d6');box(g,m.fx,m.fy,m.fw,m.fh,16,'#74c0fc');
  for(const c of[1,0]){const D=c?R.fz:R.fr,y0=c?m.g1:m.g0;box(g,m.gx-4,y0-4,D[0]*m.u+8,D[1]*m.u+8,8,c?'#a5d8ff':'#fff');for(let i=0;i<D[0];i++)for(let j=0;j<D[1];j++){g.strokeStyle=c?'#74c0fc':'#d0ebff';g.lineWidth=2;g.strokeRect(m.gx+i*m.u,y0+j*m.u,m.u,m.u)}lab(g,m.fx+m.fw/2,y0-m.u*.17-1,c?'冷冻室 -18°C':'冷藏室 3°C 到 5°C',null,'#0b3d66',Math.max(12,m.u*.25))}
  const pic=(t,x,y,s,a=1)=>{g.globalAlpha=a;box(g,x+2,y+2,t.w*s-4,t.h*s-4,s*.18,CL[t.k]||'#fff');g.strokeStyle='#0002';g.lineWidth=2;g.beginPath();g.roundRect(x+2,y+2,t.w*s-4,t.h*s-4,s*.18);g.stroke();im(g,t.k,x+t.w*s/2,y+t.h*s/2,Math.min(t.w,t.h)*s*.9*(t.w===t.h?1:1.25));g.globalAlpha=1};
  I.forEach((t,i)=>{if(hold&&hold.i===i)return;pic(t,...rect(t,i,m,P))});
  if(hold){const t=I[hold.i];pic(t,hold.x-t.w*m.u/2,hold.y-t.h*m.u/2,m.u,.92)}});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];I=shuf(R.it.map(z=>({k:z[0],w:z[1],h:z[2],c:z[3],at:null})));setQ(R.q);msg('按住食物，拖进冰箱');const [p,ok]=signal();okk=ok;pl._s={place,get I(){return I},get R(){return R}};await alive(run,p);okk=null;pl._s=null;sfx('good');msg(R.why);await pause(run,R.why);prog(i+1,N)}
 low.style.display='';return Math.round(miss)+await askAll(L,run,low,L.rounds.length,N)},

/* 6 保存小厨房：五种动手做的保存法 */
async cook(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,320);let V=L.rounds[0],R=null,okk=null,cov=[],pour=0,lv=0,wet=100,sm=[],air=[],seal=0,px=null,fin=0,fanA=0,dr=[];const N=L.rounds.length,GN=11;
 const geo=()=>({x:C.w/2,y:C.h*.5,z:Math.min(C.w*.86,C.h*.94)});
 const inE=(i,j)=>{const a=(i+.5)/GN*2-1,b=(j+.5)/GN*2-1;return V.t==='salt'?(a/.8)**2+(b/.5)**2<1:(a/.68)**2+((b-.18)/.66)**2<1};
 const total=()=>{let n=0;for(let i=0;i<GN;i++)for(let j=0;j<GN;j++)if(inE(i,j))n++;return n},done=()=>{const r=R;if(!r)return;R=null;okk()};
 const rub=(x,y)=>{const o=geo(),r=o.z*.13;let c=0;for(let i=0;i<GN;i++)for(let j=0;j<GN;j++)if(inE(i,j)){const X=o.x+((i+.5)/GN-.5)*o.z,Y=o.y+((j+.5)/GN-.5)*o.z;if(Math.hypot(X-x,Y-y)<r)cov[i*GN+j]=1;if(cov[i*GN+j])c++}if(Math.random()<.12)sfx('tap');if(c>=total()*.92)done()};
 const vline=()=>{const o=geo();return{y:o.y-o.z*.4,a:o.x-o.z*.42,b:o.x+o.z*.42}};
 const mv=e=>{if(!R)return;const [x,y]=C.at(e);if(V.t==='salt'||V.t==='wax'){const p=px||[x,y],n=Math.ceil(Math.hypot(x-p[0],y-p[1])/14)||1;for(let i=1;i<=n&&R;i++)rub(p[0]+(x-p[0])*i/n,p[1]+(y-p[1])*i/n)}else if(V.t==='smoke'){if(px){const dx=Math.abs(x-px[0]);fanA=clamp((x-C.w/2)/120,-.6,.6);wave(dx)}}else if(V.t==='vac'&&!air.length){const q=vline(),u=(x-q.a)/(q.b-q.a);if(Math.abs(y-q.y)<44&&u<=seal+.16)seal=Math.max(seal,Math.min(1,u));if(seal>.96)done()}px=[x,y]};
 const wave=dx=>{wet=Math.max(0,wet-dx*.034);if(Math.random()<dx*.03&&sm.length<40){const o=geo();sm.push([o.x+rnd(-90,90),o.y+o.z*.42,0,rnd(16,34)])}if(wet<=0)done()};
 const tap=i=>{air.splice(i,1);sfx('coin');if(!air.length)msg('空气抽完了！沿着虚线，从左边划到右边！')};
 drag(run,pl,e=>{px=null;if(R&&V.t==='vac'&&air.length){const [x,y]=C.at(e);let b=-1,bd=52;air.forEach((a,i)=>{const d=Math.hypot(a.x-x,a.y-y);if(d<bd){bd=d;b=i}});if(b>=0)tap(b)}else mv(e)},mv,()=>px=null);
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo(),{x,y,z}=o;if(V.t==='smoke'){box(g,0,0,w,h,0,'#6b4f3a')}else table(g,w,h,.68);if(fin)fin+=dt;
  if(V.t==='salt'){ell(g,x,y+z*.3,z*.5,z*.1,'#dee2e6');im(g,fin?'fishD':'fish',x,y,z);const s=z/GN;for(let i=0;i<GN;i++)for(let j=0;j<GN;j++)if(cov[i*GN+j])for(let k=0;k<4;k++)dot(g,x-z/2+(i+((i*7+j*3+k*5)%10)/10)*s,y-z/2+(j+((i*3+j*7+k*3)%10)/10)*s,2.6,'#fff');if(fin)for(let i=0;i<6;i++)im(g,'drop',x-z*.3+i*z*.12,y+z*.2+((n*60+i*23)%60),22);if(R){const q=px||[x+Math.sin(n*2)*z*.25,y];im(g,'saltI',q[0]+20,q[1]-54,72,2.5)}}
  if(V.t==='wax'){im(g,'appleN',x,y,z);const s=z/GN;g.globalAlpha=.55;g.fillStyle='#ffd8a8';g.beginPath();for(let i=0;i<GN;i++)for(let j=0;j<GN;j++)if(cov[i*GN+j]){const X=x-z/2+(i+.5)*s,Y=y-z/2+(j+.5)*s;g.moveTo(X+s*.78,Y);g.arc(X,Y,s*.78,0,7)}g.fill();g.globalAlpha=1;if(fin){im(g,'appleW',x,y,z);for(let i=0;i<5;i++){const a=i*1.26+n*.7;im(g,'g'+(i%4+1),x+Math.cos(a)*z*.62,y+Math.sin(a)*z*.5,42)}}if(R){const q=px||[x+Math.sin(n*2)*z*.25,y];im(g,'brush',q[0]+26,q[1]-26,84)}}
  if(V.t==='pour'){const jw=z*.6,jh=z*.8,jx=x-jw/2,jy=y-jh*.42;box(g,jx-6,jy-6,jw+12,jh+12,26,'#a5d8ff');box(g,jx,jy,jw,jh,22,'#f8fcff');if(pour&&R){lv+=dt*.2;box(g,x-6,0,12,jy+jh*(1-lv),6,'#ffe066');im(g,'vine',x+34,-6,110,-2.2)}const ly=jy+jh*(1-Math.min(1,lv));g.globalAlpha=.8;box(g,jx+4,ly,jw-8,jh*Math.min(1,lv)-4,14,'#ffe98a');g.globalAlpha=1;for(let i=0;i<9;i++){const X=jx+jw*(.24+(i%3)*.26),Y=jy+jh*(.44+(i/3|0)*.2);dot(g,X,Y,jw*.115,'#2f9e44');dot(g,X,Y,jw*.09,'#d3ec9a')}box(g,jx-12,jy+jh*.18,jw+24,jh*.1,4,'#40c05788');lab(g,jx+jw+46>w-10?jx+jw*.5:jx+jw+44,jy+jh*.12,'绿线','#2b8a3e','#fff',15);if(fin){box(g,jx-10,jy-30,jw+20,30,10,'#2b8a3e')}}
  if(V.t==='smoke'){lineTo(g,[[x-z*.5,24],[x+z*.5,24]],'#343a40',9);for(let i=0;i<3;i++){const X=x+(i-1)*z*.32;lineTo(g,[[X,24],[X,60]],'#adb5bd',4);g.globalAlpha=1;im(g,'fish',X,60+z*.2,z*.4,Math.PI/2);g.globalAlpha=1-wet/100;im(g,'fishS',X,60+z*.2,z*.4,Math.PI/2);g.globalAlpha=1}for(let i=0;i<3;i++)im(g,'fire',x+(i-1)*60,y+z*.38+Math.sin(n*9+i)*3,60);sm=sm.filter(s=>(s[2]+=dt)<2.4);for(const s of sm){g.globalAlpha=.5*(1-s[2]/2.4);dot(g,s[0]+Math.sin(s[2]*3)*14,s[1]-s[2]*110,s[3]+s[2]*10,'#f1f3f5')}g.globalAlpha=1;im(g,'fan',x+fanA*150,y+z*.36,z*.34,fanA);box(g,12,h-30,150,20,10,'#fff8');box(g,14,h-28,146*wet/100,16,8,'#339af0');lab(g,86,h-44,'水分 '+Math.round(wet)+'%',null,'#fff',15)}
  if(V.t==='vac'){const k=.8+.2*air.length/12,bw=z*.84*k,bh=z*.72*k;box(g,x-bw/2,y-bh/2,bw,bh,26*k,'#d0ebff');g.strokeStyle='#4dabf7';g.lineWidth=4;g.beginPath();g.roundRect(x-bw/2,y-bh/2,bw,bh,26*k);g.stroke();im(g,'corn',x-z*.12,y+z*.03,z*.5,-.2);im(g,'corn',x+z*.13,y+z*.03,z*.5,.2);for(const a of air){a.x+=a.vx*dt;a.y+=a.vy*dt;if(Math.abs(a.x-x)>bw/2-20){a.vx=-Math.sign(a.x-x)*Math.abs(a.vx);a.x=clamp(a.x,x-bw/2+20,x+bw/2-20)}if(Math.abs(a.y-y)>bh/2-20){a.vy=-Math.sign(a.y-y)*Math.abs(a.vy);a.y=clamp(a.y,y-bh/2+20,y+bh/2-20)}dot(g,a.x,a.y,17,'#fff');dot(g,a.x,a.y,14,'#74c0fc');lab(g,a.x,a.y,'气',null,'#fff',15)}if(!air.length){const q=vline();g.setLineDash([12,9]);lineTo(g,[[q.a,q.y],[q.b,q.y]],'#7048e8',5);g.setLineDash([]);if(seal>0)lineTo(g,[[q.a,q.y],[q.a+(q.b-q.a)*seal,q.y]],'#7048e8',13);if(R)arw(g,q.a+(q.b-q.a)*seal+6,q.y,q.a+(q.b-q.a)*seal+60,q.y,'#e5484d',9)}}
  lab(g,V.t==='pour'?70:w-64,h<200?h-20:22,V.n,'#32204a','#ffd43b',19)});
 for(let i=0;i<L.rounds.length;i++){V=L.rounds[i];cov=[];lv=0;pour=0;wet=100;sm=[];seal=0;px=null;fin=0;fanA=0;const o=geo();air=V.t==='vac'?Array.from({length:12},()=>({x:o.x+rnd(-60,60),y:o.y+rnd(-50,50),vx:rnd(30,75)*pick([1,-1]),vy:rnd(30,75)*pick([1,-1])})):[];setQ(V.q);low.innerHTML='';const [p,ok]=signal();okk=ok;R=V;
  if(V.t==='pour'){let bad=0;const off=()=>{if(!pour||!R)return;pour=0;if(lv>=.71&&lv<=.83)done();else if(lv>.83){sfx('bad');if(!bad){bad=1;miss++}lv=0;msg('太多了，满出来啦！重新倒一次。')}else msg('还不够，继续倒！')};holdBtn(btn1(low,'按住倒醋'),()=>{if(R)pour=1},off);pl._s={V,on(){pour=1},off,get lv(){return lv},get p(){return pour}}}else{msg({salt:'来回涂抹',smoke:'左右滑动',vac:'点一点空气',wax:'来回涂抹'}[V.t]);pl._s={V,rub,wave,tap,get air(){return air},set seal(v){seal=v;if(v>.96)done()},geo}}
  await alive(run,p);pl._s=null;fin=.01;low.innerHTML='';sfx('good');msg(V.done);await pause(run,V.done);setQ(V.aq);miss+=await quiz3(run,low,{o:V.o,a:0,why:V.why});prog(i+1,N)}return miss},

/* 7 罐头工厂：看机器亮灯，记住次序 */
async can(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');low.classList.add('lwide');const C=canvas(pl,480,200);let n=2,dn=0,cur=-1,bump=0,fx=0;const N=L.rounds.length+L.ask.length;
 loop(run,C.c,(dt,t)=>{C.fit();const g=C.g,w=C.w,h=C.h,by=h*.8;bump=Math.max(0,bump-dt*3);box(g,0,0,w,h,0,'#e5dbff');box(g,0,12,w,12,0,'#d0bfff');box(g,0,by,w,24,6,'#495057');for(let i=0;i<w/36+1;i++){const x=(i*36+(cur>=0?t*40:0)%36);dot(g,x,by+12,8,'#adb5bd')}box(g,0,by+24,w,h,0,'#b197fc');
  const s=(w-20)/n,z=Math.min(s*.92,h*.62,150);for(let i=0;i<n;i++){const x=10+s*(i+.5),y=by-z*.5-2,a=i<dn||i===cur;if(a)im(g,L.st[i][0],x,y-(i===cur?Math.abs(Math.sin(t*6))*8:0),z*(i===cur?1.08:1));else{box(g,x-z*.36,y-z*.36,z*.72,z*.72,16,'#ffffff90');lab(g,x,y,i+1+'',null,'#7048e8',z*.34)}if(i<dn){dot(g,x+z*.36,y-z*.36,13,'#12a594');lineTo(g,[[x+z*.36-6,y-z*.36],[x+z*.36-1,y-z*.36+5],[x+z*.36+7,y-z*.36-5]],'#fff',4)}}});
 for(let r=0;r<L.rounds.length;r++){const R=L.rounds[r];n=R.n;dn=0;cur=-1;setQ(R.q);const od=shuf([0,1,2,3,4,5]);low.innerHTML=`<div class="cans">${od.map(k=>`<button data-k="${k}" disabled>${icon(L.st[k][0])}<b>${L.st[k][1]}</b></button>`).join('')}</div>`;const B=k=>low.querySelector(`[data-k="${k}"]`);await alive(run,wait(voEnd?600:300));while(voEnd)await alive(run,wait(200));
  const demo=async()=>{dn=0;for(let k=0;k<n;k++){cur=k;B(k).classList.add('lit');sfx('coin');msg(`${k+1}. ${L.st[k][1]}`);const f=await alive(run,say(L.st[k][2]));await alive(run,wait(f?250:900));B(k).classList.remove('lit');dn=k+1}cur=-1;await alive(run,wait(400));dn=0};
  await demo();for(;;){const [p,ok]=signal();dn=0;msg('轮到你了！第 1 步是什么？');say(L.go);low.querySelectorAll('button').forEach(b=>{b.disabled=false;b.onclick=()=>{const k=+b.dataset.k;if(k===dn){dn++;sfx('good');cur=k;b.classList.add('lit');setTimeout(()=>{b.classList.remove('lit');if(cur===k)cur=-1},450);msg(dn<n?`对！第 ${dn+1} 步是什么？`:'');if(dn===n)ok(1)}else{b.classList.add('wr');setTimeout(()=>b.classList.remove('wr'),600);ok(0)}}});pl._s={get dn(){return dn},B};const good=await alive(run,p);pl._s=null;low.querySelectorAll('button').forEach(b=>b.disabled=true);if(good)break;miss++;sfx('bad');msg(L.bad);await pause(run,L.bad);await demo()}
  await alive(run,wait(500));msg(R.why);await pause(run,R.why);prog(r+1,N)}
 low.classList.remove('lwide');n=6;dn=6;return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 8 保存法路线图：在格子上画路线 */
async route(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');low.style.display='none';const C=canvas(pl,440,330);const ST={v:['真空包装','cornP'],z:['冷冻','snow'],s:['盐腌','saltI'],d:['干藏','sun'],w:['上蜡','brush'],c:['装罐','lcan'],p:['腌渍','vine'],b:['巴氏杀菌法','therm'],r:['冷藏','fridge'],x:['熏制','fire']};let R=L.rounds[0],P=[[0,0]],bad={},okk=null,on=0,win=0,shk=null;const N=L.rounds.length+L.ask.length;
 const at_=(x,y)=>R.g[y]?.[x],M=()=>{const u=Math.min((C.w-8)/5,(C.h-52)/4);return{u,x:(C.w-5*u)/2,y:46+(C.h-46-4*u)/2}};
 const step=(x,y)=>{if(!on)return false;const [a,b]=P[P.length-1];if(Math.abs(a-x)+Math.abs(b-y)!==1)return false;const k=P.findIndex(p=>p[0]===x&&p[1]===y);if(k>=0){if(k===P.length-2){P.pop();return true}P.length=k+1;return true}const c=at_(x,y);if(!c)return false;
  if(ST[c]&&!R.need.includes(c)){shk=[x,y,.5];sfx('bad');msg(`这里不需要“${ST[c][0]}”，换一条路！`);const id=R.k+c;if(!bad[id]){bad[id]=1;miss+=.5}return false}
  if(c==='E'){const h=P.map(p=>at_(...p)),left=R.need.filter(z=>!h.includes(z));if(left.length){shk=[x,y,.5];sfx('bad');msg(`还少了 ${left.length} 种保存法！`);return false}P.push([x,y]);on=0;okk();return true}
  P.push([x,y]);if(ST[c]){sfx('coin');msg(ST[c][0]+'！')}else sfx('tap');return true};
 const go=e=>{const [X,Y]=C.at(e),m=M(),x=Math.floor((X-m.x)/m.u),y=Math.floor((Y-m.y)/m.u);if(x<0||y<0||x>4||y>3)return;for(let q=0;q<8;q++){const [a,b]=P[P.length-1],dx=x-a,dy=y-b;if(!dx&&!dy)return;if(dx&&dy&&e.type==='pointerdown')return;if(!step(a+(Math.abs(dx)>=Math.abs(dy)?Math.sign(dx):0),b+(Math.abs(dx)>=Math.abs(dy)?0:Math.sign(dy))))return}};
 let lc='';drag(run,pl,e=>{lc='';const [X,Y]=C.at(e),m=M(),x=Math.floor((X-m.x)/m.u),y=Math.floor((Y-m.y)/m.u),k=P.findIndex(p=>p[0]===x&&p[1]===y);if(k>=0&&on){P.length=k+1;return}go(e)},e=>{const [X,Y]=C.at(e),m=M(),c=Math.floor((X-m.x)/m.u)+','+Math.floor((Y-m.y)/m.u);if(c!==lc){lc=c;go(e)}});
 const kk=(x,y)=>()=>{const [a,b]=P[P.length-1];step(a+x,b+y)};keysFor(run,{ArrowLeft:kk(-1,0),ArrowRight:kk(1,0),ArrowUp:kk(0,-1),ArrowDown:kk(0,1)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,m=M(),u=m.u;if(win)win+=dt;box(g,0,0,w,h,0,'#b2f2bb');box(g,8,6,w-16,36,18,'#fffffff2');lab(g,w/2,24,`${R.n}：${R.tip}`,null,'#32204a',Math.min(17,(w-40)/(R.n.length+R.tip.length+2)));
  if(shk&&(shk[2]-=dt)<=0)shk=null;for(let y=0;y<4;y++)for(let x=0;x<5;x++){const c=at_(x,y),X=m.x+x*u,Y=m.y+y*u,o=shk&&shk[0]===x&&shk[1]===y?Math.sin(n*50)*4:0;box(g,X+3+o,Y+3,u-6,u-6,14,c==='S'?'#ffe066':c==='E'?'#ffa8a8':ST[c]?'#fff':'#8ce99a')}
  const pt=P.map(p=>[m.x+(p[0]+.5)*u,m.y+(p[1]+.5)*u]);if(pt.length>1){lineTo(g,pt,'#e8590c',u*.24);lineTo(g,pt,'#ffc93c',u*.15)}else{g.globalAlpha=.6+.4*Math.sin(n*5);arw(g,pt[0][0]+u*.42,pt[0][1],pt[0][0]+u*.95,pt[0][1],'#e8590c',9);g.globalAlpha=1}
  for(let y=0;y<4;y++)for(let x=0;x<5;x++){const c=at_(x,y),X=m.x+(x+.5)*u,Y=m.y+(y+.5)*u,s=ST[c];if(s){const vis=P.some(p=>p[0]===x&&p[1]===y);if(vis){box(g,X-u/2+7,Y-u/2+7,u-14,u-14,12,'#d3f9d8')}im(g,s[1],X,Y-u*.1,u*.56);lab(g,X,Y+u*.31,s[0],null,vis?'#2b8a3e':'#32204a',Math.min(u*.2,(u-8)/s[0].length))}else if(c==='S'){im(g,R.k==='durf'?'durian':R.k==='saltf'?'fish':'milk',X,Y-4,u*.74)}else if(c==='E'){im(g,'truck',X,Y,u*.8)}}
  if(win){const i=Math.min(pt.length-1.001,win*3.2),k=Math.floor(i),f=i-k,a=pt[k],b=pt[k+1]||a;im(g,R.k,a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,u*.8)}});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];P=[[0,0]];win=0;setQ(R.q);msg('从左上角开始，按住并拖动');const [p,ok]=signal();okk=ok;on=1;pl._s={step,get P(){return P},get R(){return R}};await alive(run,p);pl._s=null;win=.01;sfx('good');msg(R.why);await pause(run,R.why);prog(i+1,N)}
 low.style.display='';return Math.round(miss)+await askAll(L,run,low,L.rounds.length,N)},

/* 9 照片拼图馆：交换拼图块 */
async jig(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('jigw');const N=L.rounds.length;
 for(let i=0;i<N;i++){const R=L.rounds[i],p=PHOTOS[R.k];low.innerHTML='';setQ(L.q);let od=[0,1,2,3,4,5];do od=shuf(od);while(od.filter((v,k)=>v===k).length>1);let sel=-1;
  pl.innerHTML=`<div class="jig" style="--r:${p.w/p.h}">${od.map((v,k)=>`<button aria-label="拼图块 ${v+1}" data-v="${v}"><img src="photos/${R.k}.jpg" alt="" draggable="false" style="left:${-(v%3)*100}%;top:${-(v/3|0)*100}%"></button>`).join('')}</div>`;
  const J=pl.firstChild,B=[...J.children],pos=()=>B.forEach((b,k)=>{const s=od.indexOf(+b.dataset.v);b.style.left=s%3*100/3+'%';b.style.top=(s/3|0)*50+'%';b.classList.toggle('sel',sel===+b.dataset.v)});pos();const [pr,ok]=signal();
  const hit=v=>{if(sel<0||sel===v){sel=sel===v?-1:v;sfx('tap');pos();return}const a=od.indexOf(sel),b=od.indexOf(v);[od[a],od[b]]=[od[b],od[a]];sel=-1;pos();const c=od.filter((x,k)=>x===k).length;sfx('coin');msg(c===6?'':`拼对了 ${c} 块`);if(c===6)ok()};B.forEach(b=>b.onclick=()=>hit(+b.dataset.v));pl._s={hit,get od(){return od}};
  await alive(run,pr);pl._s=null;J.classList.add('done');B.forEach(b=>b.disabled=true);J.insertAdjacentHTML('beforeend',`<em>${p.n}</em><small>${p.by}，${p.lic}</small>`);sfx('good');msg('拼好了！');await alive(run,wait(900));setQ(L.aq);miss+=await quiz3(run,low,{o:R.o,a:0,why:R.why});prog(i+1,N)}
 return miss},

/* 10 夹娃娃大挑战：把夹子移到正确答案上 */
async claw(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,290);let sl=1,x=.5,ph='idle',y=0,A=[],got=[],okk=null,grab=-1,res=0,fly=null,shown=-1;const PZ=['breadN','appleN','milk','carrot','corn','durian','pine','sard','jam','fish','eggs','cakeN'],CC=['#ff8787','#ffd43b','#74c0fc'],NN=L.n;const X=(w,i)=>w*(i*2+1)/6;
 const wrap=t=>{if(t.length<=5)return[t];const c=t.indexOf('，');if(c>0)return[t.slice(0,c),t.slice(c+1)];if(t.length>9)return[t.slice(0,4),t.slice(4,8),t.slice(8)];const h=Math.ceil(t.length/2);return[t.slice(0,h),t.slice(h)]};
 const go=d=>{if(ph==='idle'){sl=clamp(sl+d,0,2);sfx('tap')}},drop=()=>{if(ph!=='idle'||!A.length)return;ph='down';grab=sl;sfx('zap')};
 pl.onpointerdown=e=>{const [a]=C.at(e);if(ph==='idle'){sl=clamp(Math.floor(a/C.w*3),0,2);sfx('tap')}};keysFor(run,{ArrowLeft:()=>go(-1),ArrowRight:()=>go(1),ArrowDown:drop,' ':drop});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,r=Math.min(w*.148,h*.24),cy=h-r-12,top=56;x+=(X(1,sl)-x)*Math.min(1,dt*7);box(g,0,0,w,h,0,'#e5dbff');for(let i=0;i<9;i++)dot(g,(i*131)%w,70+(i*67)%(h-70),14,'#d0bfff');box(g,0,h-26,w,26,0,'#b197fc');
  box(g,0,0,w,46,0,'#c2255c');const s=(w-16)/NN;for(let i=0;i<NN;i++){box(g,10+i*s,5,s-5,36,8,'#ffffff30');if(got[i])im(g,got[i],10+i*s+(s-5)/2,23,Math.min(34,s))}
  const hang=top+16,deep=cy-r*.72;if(ph==='down'){y+=dt*1.5;if(y>=1){y=1;ph='up';okk(grab)}}else if(ph==='up'){y=Math.max(0,y-dt*1.1);if(y===0&&!res)ph='hold'}
  const cx=x*w,ccy=hang+(deep-hang)*y,sw=ph==='idle'?Math.sin(n*3)*5:0;
  A.forEach((a,i)=>{let ax=X(w,i),ay=cy,al=1;if(i===grab&&(ph==='up'||ph==='hold')&&res===1){ay=ccy+r*.72;ax=cx}if(i===grab&&res===2){al=.35}g.globalAlpha=al;dot(g,ax,ay,r,CC[i]);g.save();g.beginPath();g.arc(ax,ay,r,Math.PI,0);g.clip();dot(g,ax,ay,r,'#ffffff80');g.restore();g.strokeStyle=shown===i?'#12a594':'#fff';g.lineWidth=shown===i?9:4;g.beginPath();g.arc(ax,ay,r-2,0,7);g.stroke();const L_=wrap(a),fz=Math.min(24,r*1.62/Math.max(...L_.map(q=>q.length)));L_.forEach((q,j)=>lab(g,ax,ay+(j-(L_.length-1)/2)*fz*1.2,q,null,'#32204a',fz));g.globalAlpha=1});
  lineTo(g,[[cx,46],[cx+sw,ccy]],'#495057',7);box(g,cx-34,46,68,12,6,'#343a40');const o=ph==='up'||ph==='hold'?.6:1;for(const q of[-1,1])lineTo(g,[[cx+sw,ccy],[cx+sw+q*r*.75*o,ccy+r*.3],[cx+sw+q*r*.55*o,ccy+r*.72]],'#495057',9);dot(g,cx+sw,ccy,13,'#ffc93c');
  if(fly){fly.t=Math.min(1,fly.t+dt*1.3);const t=fly.t,i=got.length,tx=10+i*s+s/2,fx=cx+(tx-cx)*t,fy=h*.5+(23-h*.5)*t;im(g,fly.k,fx,fy,130-96*t,t*6.28);if(t>=1){got.push(fly.k);fly=null}}});
 const Qs=shuf(QUIZ).slice(0,NN),pz=shuf(PZ);
 for(let i=0;i<NN;i++){const Q=Qs[i],o=shuf([Q.a,...Q.x]);A=o;ph='idle';grab=-1;res=0;y=0;shown=-1;setQ(Q.q);low.innerHTML=`<div class="opts o3 clw"><button aria-label="左">${svg('0 0 24 24',ln(ARR.l,'#32204a',4))}</button><button class="gb">抓！</button><button aria-label="右">${svg('0 0 24 24',ln(ARR.r,'#32204a',4))}</button></div>`;const B=[...low.querySelectorAll('button')];B[0].onclick=()=>go(-1);B[2].onclick=()=>go(1);B[1].onclick=drop;const [p,ok]=signal();okk=ok;pl._s={set sl(v){if(ph==='idle')sl=v},drop,get A(){return A},get ph(){return ph}};
  const k=await alive(run,p);pl._s=null;B.forEach(b=>b.disabled=true);hush();shown=o.indexOf(Q.a);if(o[k]===Q.a){res=1;sfx('good');msg('抓到了！'+Q.why);await alive(run,wait(900));A=[];fly={k:pz[i],t:0};sfx('coin');await pause(run,pick(PRAISE))}else{res=2;miss++;sfx('bad');msg('正确答案是：'+Q.a+'。'+Q.why)}await pause(run,Q.why);prog(i+1,NN)}
 A=[];ph='idle';msg(`你抓到 ${got.length} 个美食娃娃！`);low.innerHTML='';confetti();await pause(run,L.win);return miss}
};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
