{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('sududamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('sududamaoxian',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#0b7285"/><stop offset=".55" stop-color="#3bc9db"/><stop offset="1" stop-color="#e3fafc"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${ci(980,130,110,'#fff6b8','opacity=".5"')}${ci(980,130,64,'#ffe066')}
${pa('M0 340q160-110 320-40t300-50 320 10 260-40v340H0z','#63d3b6')}${pa('M0 410q200-80 420-24t420-20 360 6v188H0z','#40a97a')}<rect y="460" width="1200" height="100" fill="#4a5568"/>${ln('M0 508h1200','#fff',8,'stroke-dasharray="60 44"')}${[[60,380,1.2],[200,410,1],[1090,380,1.2]].map(([x,y,s])=>at(x-70*s,y-90*s,s,IC.tree)).join('')}${fl('carB',330,490,.9)}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#b2f2bb"/>${pa('M0 110q160-60 330-16t330-20 340 10v216H0z','#96e6a1')}${pa('M0 200q180-40 360-6t340-16 300 10v112H0z','#69c85a')}${pa('M0 250q200-26 400 0t600-8v64H0z','#e07a4c')}`,
`<rect width="1000" height="300" fill="#3b2a7a"/>${[[90,50],[300,30],[520,70],[720,34],[900,60],[200,90],[640,110]].map(([x,y])=>ci(x,y,3,'#ffe066')).join('')}${pa('M0 300V170h70v-50h70v70h60v-90h80v110h70v-60h80v80h70V90h80v110h60v-70h80v60h70v-90h80v100h60v-60h80v170z','#2a1c5c')}<rect y="262" width="1000" height="40" fill="#1f1547"/>${ln('M0 282h1000','#ffd43b',4,'stroke-dasharray="30 22"')}`];
const FLO=[fl('snail',560,80,.5)+fl('traini',400,226,.5)+fl('watch',800,80,.42)+fl('sloth',800,226,.5)+fl('rabbit',185,226,.5),fl('gem',215,226,.42)+fl('kitA',545,80,.5)+fl('carO',600,226,.5)+fl('ship',400,226,.45)+fl('bike',800,80,.5)];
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

const DECO=[svg('0 0 1000 700',`${pa('M0 700V560q130-50 270-14t250-10 240 6 240-30v188z','#8ce99a','opacity=".5"')}${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#51cf66','opacity=".45"')}<g opacity=".16">${fl('snail',60,190,.8)}${fl('jet',935,230,.9)}${fl('rabbit',920,520,.8)}${fl('carR',80,500,.8)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".2">${fl('watch',70,190,.9)}${fl('gem',935,230,.9)}${fl('ship',80,540,.8)}${fl('bike',930,540,.9)}</g>${pa('M0 700v-60q170-40 340-6t330-4 330 0v70z','#1f1547')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`<h2>真实照片馆</h2><button class="tool x" aria-label="关闭">${ui('x')}</button><p>点一下照片，放大看清楚！</p>${gs.map(g=>`<h3>${g}</h3><div class="pg">${Object.keys(PHOTOS).filter(k=>PHOTOS[k].g===g).map(pcard).join('')}</div>`).join('')}<details><summary>照片出处</summary><ul>${Object.values(PHOTOS).map(p=>`<li><b>${p.n}</b>：${p.by}，《${p.sp}》，<a href="${p.url}" target="_blank" rel="noopener">${p.src}</a>，${p.lic}</li>`).join('')}</ul><p>CC BY 的照片可以使用，但要注明作者（<a href="https://creativecommons.org/licenses/by/2.0/deed.zh-hans" target="_blank" rel="noopener">CC BY 2.0 说明</a>）。所有照片都经过裁剪和缩放。</p></details>`;
 bindPh(b);$('#gal').classList.add('on');b.querySelector('.x').onclick=()=>$('#gal').classList.remove('on')};
function intro(cs,L){return new Promise(done=>{const T=$('#talk');let k=0;const run=RUN;
 const end=()=>{T.classList.remove('on');hush();done()};
 const draw=()=>{const c=cs[k];T.querySelector('.fit').innerHTML=c.art==='robot'?ship():ART[c.art]();const s=T.querySelector('.fit>svg');s.classList.remove('ship');photos(T.querySelector('.fit'),c.ph);
  T.querySelector('.bubble div').textContent=c.t;$('#dots').innerHTML=cs.map((_,q)=>`<i class="${q<k?'d':q===k?'n':''}"></i>`).join('');$('#dots').setAttribute('aria-label',`讲解第${k+1}页，共${cs.length}页`);$('#tkPrev').style.visibility=k?'visible':'hidden';$('#tkNext').textContent=k===cs.length-1?'开始游戏':'下一页';
  const at=k;say(c.t).then(async full=>{if(!full)return;await wait(c.ph?1800:900);while($('#pv').classList.contains('on'))await wait(300);if(run===RUN&&T.classList.contains('on')&&k===at&&k<cs.length-1&&!voEnd){k++;draw()}})};
 $('#tkNext').onclick=()=>{sfx('tap');if(k===cs.length-1)end();else{k++;draw()}};$('#tkPrev').onclick=()=>{sfx('tap');k--;draw()};$('#skip').onclick=()=>{sfx('tap');end()};
 T.classList.add('on');draw()})}
function result(L,st){sfx(st?'win':'bad');if(st)confetti();const all=nextLevel()<0,b=$('#res .box'),last=cur===LEVELS.length-1;
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'速度小冠军诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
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
const G={
/* 1 左脚右脚跑：点得越快跑得越快，每秒插一支小旗 */
async step(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,300);let R=null,u=0,v=0,x=0,ft=0,held=0,fl=[],last='',okk=null,ph=0,slow=0,fin=0,all=[];const N=L.rounds.length+L.ask.length,NEED=5;
 const tap=k=>{if(!R)return;if(k===last){msg('要左、右轮流点哦！');return}last=k;u+=1.55;ph^=1;sfx('tap');if($('#msg').textContent.startsWith('要左'))msg('')};
 keysFor(run,{ArrowLeft:()=>tap('l'),ArrowRight:()=>tap('r')});
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h,px=46;box(g,0,0,w,h,0,'#c3f0ff');
  if(fin){const q=h/3;all.forEach((a,i)=>{box(g,0,i*q,w,q-4,0,'#e07a4c');const g1=Math.min(px*5.2,(w-190)/2.2)*a.gap/5.2,z=Math.min(q*.72,(w-190)/4.4);for(let n=0;n<3;n++){im(g,'flag',134+n*g1,i*q+q*.44,z);if(n&&g1>34)lab(g,134+(n-.5)*g1-6,i*q+q*.84,'1 秒',null,'#fff',13)}lab(g,56,i*q+q/2,a.n,'#fff','#32204a',17)});return}
  u*=Math.exp(-dt/.9);v+=(u-v)*Math.min(1,dt*3.2);x+=v*dt;const gy=h*.56;for(let i=0;i<8;i++){const a=((i*150-x*px*.4)%1200+1200)%1200-100;im(g,'tree',a,gy-54,110)}box(g,0,gy,w,h-gy,0,'#e07a4c');box(g,0,gy,w,7,0,'#fff');box(g,0,h-10,w,5,0,'#fff');
  const cx=w*.42,S=m=>cx+(m-x)*px;if(R){ft+=dt;if(ft>=1){ft-=1;fl.push(x);if(fl.length>14)fl.shift();if(v>.3)sfx('coin')}}
  for(let i=0;i<fl.length;i++){const a=S(fl[i]);if(a>-40&&a<w+40){im(g,'flag',a+10,gy+36,64);if(i&&S(fl[i])-S(fl[i-1])>34)lab(g,(S(fl[i])+S(fl[i-1]))/2,gy+82,'1 秒',null,'#fff',14)}}
  im(g,v<.25?'runB':ph?'runA':'runB',cx,gy+6,124);
  // 速度表
  const bx=w/2-150,bw=300,V=q=>bx+Math.min(1,q/8)*bw;box(g,bx-14,10,bw+28,56,18,'#ffffffee');box(g,bx,40,bw,16,8,'#0002');if(R)box(g,V(R.lo),36,V(Math.min(8,R.hi))-V(R.lo),24,6,'#51cf66');box(g,V(Math.min(v,8))-4,32,8,32,4,'#e5484d');lab(g,w/2,24,`速度：${v.toFixed(1)} 米/秒`,null,'#32204a',17);
  if(R){const inn=v>=R.lo&&v<=R.hi;if(inn){held+=dt;slow=0}else{slow+=dt;if(slow>2.2){slow=0;msg(v<R.lo?'点快一点！':'太快了，慢一点！')}}for(let i=0;i<NEED;i++)dot(g,w-24-i*24,86,8,held>NEED-1-i?'#12a594':'#fff');if(held>=NEED){const r=R;R=null;okk(r)}}});
 for(let i=0;i<L.rounds.length;i++){const r=L.rounds[i];setQ(r.q);u=v=0;last='';fl=[x];ft=0;held=0;slow=0;low.innerHTML='<div class="opts two feet"><button id="fl">左脚</button><button id="fr">右脚</button></div>';for(const [d,k] of[['#fl','l'],['#fr','r']]){const b=$(d);b.onpointerdown=e=>{e.preventDefault();tap(k)};b.onclick=e=>{if(!e.detail)tap(k)}}
  const [p,ok]=signal();okk=ok;R=r;pl._s={tap,get R(){return R},get v(){return v}};await alive(run,p);pl._s=null;sfx('good');low.innerHTML='';msg(r.n+'，完成！');all.push(r);await pause(run,pick(PRAISE));prog(i+1,N)}
 fin=1;for(let i=0;i<L.ask.length;i++){const A=L.ask[i];setQ(A.q);miss+=await quiz3(run,low,A);prog(L.rounds.length+i+1,N)}return miss},

/* 2 单位小火车：换轨道 */
async rail(L,run){let miss=0;const [pl]=lay(L.q);bindSay(L.q);say(L.q);pl.classList.add('cvw');const C=canvas(pl,420,340);let sw=1,t=0,mv=0,cur=null,okk=null,fl=null,sp=.11,wob=0;const COL=['#2b8a3e','#e8590c','#1c7ed6'];
 const Y=(h,i)=>h*(.27+i*.29),jx=w=>w*.36,ex=w=>w-150;
 const pos=(w,h,u)=>{const J=jx(w),E=ex(w),a=J/(E);if(u<a)return[u*E,Y(h,1)];const k=(u-a)/(1-a),e=k*k*(3-2*k);return[J+(E-J)*k,Y(h,1)+(Y(h,sw)-Y(h,1))*e]};
 const set=i=>{if(!mv||t>.36*C.w/ex(C.w)-.02)return;if(i!==sw){sw=clamp(i,0,2);sfx('tap')}};
 pl.onpointerdown=e=>{const [,y]=C.at(e);set(y<C.h*.415?0:y<C.h*.705?1:2)};
 keysFor(run,{ArrowUp:()=>set(sw-1),ArrowDown:()=>set(sw+1)});
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h,J=jx(w),E=ex(w);box(g,0,0,w,h,0,'#c8efa0');for(const [a,b] of[[.1,.86],[.25,.9],[.2,.16]])im(g,'tree',a*w,b*h,70);
  const tr=(i,c,z)=>{g.strokeStyle=c;g.lineWidth=z;g.beginPath();g.moveTo(J,Y(h,1));g.bezierCurveTo(J+(E-J)*.34,Y(h,1),J+(E-J)*.66,Y(h,i),E+6,Y(h,i));g.stroke()};g.lineCap='round';
  for(let i=0;i<3;i++)if(i!==sw)tr(i,'#9aa5ad',13);g.strokeStyle='#ffc93c';g.lineWidth=15;g.beginPath();g.moveTo(0,Y(h,1));g.lineTo(J,Y(h,1));g.stroke();tr(sw,'#ffc93c',15);
  for(let i=0;i<3;i++){const y=Y(h,i),f=fl&&fl[0]===i;box(g,E+4,y-h*.125,140,h*.25,16,f?(fl[1]?'#12a594':'#e03131'):COL[i]);if(i===sw){g.strokeStyle='#ffc93c';g.lineWidth=7;g.beginPath();g.roundRect(E+4,y-h*.125,140,h*.25,16);g.stroke()}lab(g,E+74,y-13,US[i],null,'#fff',30);lab(g,E+74,y+20,UN[i],null,'#fff',18)}
  if(cur){if(mv){t+=dt*sp*(t>J/E+.03?2.6:1);if(t>=1){t=1;mv=0;okk(sw)}}const [x,y]=pos(w,h,t);im(g,'traini',x+14,y-36,96);box(g,x-104,y-74,78,64,12,'#fff');g.strokeStyle='#e8590c';g.lineWidth=5;g.beginPath();g.roundRect(x-104,y-74,78,64,12);g.stroke();im(g,cur[0],x-65,y-42,62);dot(g,x-88,y-6,8,'#343a40');dot(g,x-42,y-6,8,'#343a40');box(g,x-28,y-18,16,6,2,'#495057')}
  const cw=Math.min(250,w*.56);box(g,8,8,cw,58,14,'#fffffff2');if(cur){lab(g,8+cw/2,25,cur[1],null,'#32204a',20);lab(g,8+cw/2,50,cur[2],null,'#7048e8',17)}});
 const RS=shuf(L.rounds);
 for(let i=0;i<RS.length;i++){cur=RS[i];sw=(cur[3]+1+(Math.random()*2|0))%3;sp=.11+i*.004;let bad=0;
  for(;;){t=.02;fl=null;mv=1;const [p,ok]=signal();okk=ok;msg('点一下正确的车站，换好轨道！');pl._s={get cur(){return cur},get sw(){return sw},get mv(){return mv},set};const s=await alive(run,p);if(s===cur[3]){fl=[s,1];sfx('good');msg(cur[4]);await pause(run,cur[4]);break}
   fl=[s,0];if(!bad)miss++;bad=1;sfx('bad');msg(`不是 ${US[s]} 哦！看看它移动的距离和时间。`);nudge();await alive(run,wait(1900))}
  prog(i+1,RS.length)}return miss},

/* 3 斜面实验：放书、放手、量距离、记录 */
async ramp(L,run){let miss=0;const [pl,low]=lay('','<div class="pi cvw"></div><table class="rec"></table>');pl.classList.add('lab5');const pi=pl.querySelector('.pi'),tb=pl.querySelector('.rec');const C=canvas(pi,560,330);let R=L.rounds[0],bk=0,st='book',ct=0,cx=0,tp=0,done=0,okk=null,tm=0;const N=L.rounds.length+L.vq.length;
 const tab=()=>tb.innerHTML=`<caption>实验记录</caption><tr><th>书本</th><th>5 秒内的距离</th></tr>${L.rounds.map((r,i)=>`<tr class="${i===done?'now':''}"><td>${r.n} 本</td><td><b>${i<done?r.d+' 厘米':'?'}</b></td></tr>`).join('')}`;
 const G0=()=>({f:170,k:(C.w-170-60)/130,y:C.h*.62});// f 斜面底部，k 每厘米多宽
 const setT=v=>{if(st!=='tape')return;tp=clamp(v,0,128);if(Math.abs(tp-R.d)<3.5){tp=R.d;st='ok';sfx('good');okk()}};
 drag(run,pi,e=>{const o=G0();setT((C.at(e)[0]-o.f)/o.k)},e=>{const o=G0();setT((C.at(e)[0]-o.f)/o.k)});
 keysFor(run,{ArrowRight:()=>setT(tp+4),ArrowLeft:()=>setT(tp-4)});
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h,o=G0(),y=o.y;box(g,0,0,w,h,0,'#fff3d6');box(g,0,y,w,h-y,0,'#e0b27a');box(g,0,y,w,6,0,'#c98f50');
  for(let i=0;i<3;i++){const c=['#e5484d','#1c7ed6','#12b886'][i],q=y-28-i*28;if(i<bk){box(g,24,q,92,26,5,c);box(g,31,q+6,85,14,0,'#fff')}else if(i<R.n&&st==='book'){g.strokeStyle='#c98f50';g.lineWidth=3;g.setLineDash([7,6]);g.strokeRect(24,q,92,24);g.setLineDash([])}}
  const top=y-Math.max(.25,bk)*28-6,an=Math.atan2(y-top,o.f-34);g.strokeStyle='#a8703a';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(34,top);g.lineTo(o.f-4,y-5);g.stroke();
  if(st==='run'){tm+=dt;if(tm<.8)ct=(tm/.8)**2;else{const u=Math.min(1,(tm-.8)/4.2);ct=1;cx=R.d*u;if(tm>=5){st='tape';okk()}}}
  const sx=54+(o.f-64)*ct,sy=top+(y-top)*((sx-34)/(o.f-38));if(ct<1){g.save();g.translate(sx,sy-20);g.rotate(an);im(g,'carR',0,-2,66);g.restore()}else im(g,'carR',o.f+cx*o.k-34+(cx<1?20:0),y-20,66);
  if(st==='tape'||st==='ok'){const X=o.f+cx*o.k;g.strokeStyle='#e5484d';g.lineWidth=4;g.setLineDash([7,6]);g.beginPath();g.moveTo(o.f,y-40);g.lineTo(o.f,y+66);g.moveTo(X,y-56);g.lineTo(X,y+66);g.stroke();g.setLineDash([]);const e=o.f+tp*o.k;box(g,o.f,y+20,Math.max(4,tp*o.k),26,2,'#ffe066');g.fillStyle='#343a40';for(let c=0;c<=tp;c+=5)g.fillRect(o.f+c*o.k-1,y+20,2,c%10?7:13);for(let c=30;c<=tp;c+=30)lab(g,o.f+c*o.k-(c+8>tp?16:0),y+38,c+'',null,'#32204a',13);im(g,'tapeI',e+20,y+30,56);if(st==='tape'&&tp<8)arw(g,e+56,y+32,e+130,y+32,'#e8590c',10);lab(g,clamp(o.f+tp*o.k/2,o.f+60,w-70),y+72,`${Math.round(tp)} 厘米`,'#fff','#e8590c',22)}
  im(g,'watch',w-52,50,84);lab(g,w-52,106,`${Math.min(5,tm).toFixed(1)} 秒`,'#fff','#32204a',20);if(st==='run')lab(g,w*.52,40,'计时中……','#7048e8','#fff',22);if(st==='tape')lab(g,w*.5,40,'时间到！停！','#e5484d','#fff',22)});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];bk=0;st='book';ct=0;cx=0;tp=0;tm=0;tab();low.innerHTML='';
  if(R.pq){setQ(R.pq);await choose(run,low,R.po,R.pa,'o3');msg('好，这就是你的假设。动手验证吧！');await alive(run,wait(900))}
  setQ(R.q);let [p,ok]=signal();const btn=(t,f)=>{low.innerHTML=`<button class="big act1">${t}</button>`;low.firstChild.onclick=f};msg(`要放 ${R.n} 本书`);
  btn('放一本书',()=>{if(bk>=R.n)return;bk++;sfx('tap');msg(`${bk} / ${R.n} 本`);if(bk===R.n)btn('放手！',()=>{low.innerHTML='';msg('');st='run';sfx('zap');okk=ok})});
  await alive(run,p);sfx('split');msg('按住卷尺，拉到车头的位置，量一量！');[p,ok]=signal();okk=ok;pl._s={setT,get R(){return R},get st(){return st}};await alive(run,p);pl._s=null;done=i+1;tab();msg(R.why);await pause(run,R.why);prog(i+1,N)}
 for(let i=0;i<L.vq.length;i++){setQ(L.vq[i].q);miss+=await quiz3(run,low,L.vq[i]);prog(L.rounds.length+i+1,N)}return miss},

/* 4 秒表：亲手计时 */
async watch(L,run){let miss=0;const [pl,low]=lay('','<div class="pi cvw"></div><table class="rec"></table>');pl.classList.add('lab5');const pi=pl.querySelector('.pi'),tb=pl.querySelector('.rec'),C=canvas(pi,520,320);let R=L.rounds[0],st='wait',t=0,sw=0,on=0,cd=0,okk=null,rec=[];const N=L.rounds.length+L.vq.length;
 const tab=i=>tb.innerHTML=`<caption>计时记录</caption><tr><th>车子</th><th>时间</th></tr>${L.rounds.map((r,j)=>`<tr class="${i===j?'now':''}"><td>${r.n}</td><td><b>${rec[j]?rec[j].toFixed(1)+' 秒':'?'}</b></td></tr>`).join('')}`;
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h,y=h*.72;box(g,0,0,w,h,0,'#c3f0ff');for(let i=0;i<5;i++)im(g,'tree',w*(.1+i*.22),y-96,90);box(g,0,y-50,w,h,0,'#5c6470');for(let i=0;i<w/60;i++)box(g,i*60+10,y+44,34,6,2,'#fff');
  if(st==='ready'){cd-=dt;if(cd<=0){st='go';t=0;sfx('good')}}if(st==='go')t+=dt;if(on)sw+=dt;const s0=70,s1=w-54;box(g,s0+38,y-50,6,86,0,'#fff');for(let i=0;i<10;i++)for(let k=0;k<2;k++)box(g,s1+k*9,y-50+i*8.6,9,8.6,0,(i+k)%2?'#fff':'#212529');lab(g,s0+40,y+60,'起点',null,'#fff',17);lab(g,s1,y+60,'终点',null,'#fff',17);
  const u=st==='go'||st==='end'?t/R.s:0,x=s0+u*(s1-s0-40);if(x<w+80)im(g,R.k,x,y-14,78);
  box(g,14,12,48,96,16,'#343a40');dot(g,38,38,16,st==='ready'?'#ff6b6b':'#5c2a2a');dot(g,38,82,16,st==='go'?'#51cf66':'#1f4a2a');if(st==='ready')lab(g,110,40,cd>0?Math.ceil(cd)+'':'','#fff','#e5484d',34);
  im(g,'watch',w/2+20,64,110);box(g,w/2-26,58,92,34,10,'#212529');lab(g,w/2+20,75,sw.toFixed(1)+' 秒',null,'#8ce99a',22);if(st==='go'&&t>R.s+2.2){st='late';okk(0)}});
 const press=()=>{if(st==='ready'){msg('太早了！等绿灯亮才按。');sfx('bad');return}if(st!=='go')return;if(!on){on=1;sw=0;sfx('tap');low.firstChild.textContent='停止';low.firstChild.classList.add('stop')}else{on=0;st='end';sfx('tap');okk(1)}};keysFor(run,{' ':press,Enter:press});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];tab(i);setQ(R.q);let bad=0;for(;;){st='ready';cd=i||bad?2.4:3;t=sw=on=0;low.innerHTML='<button class="big act1">开始</button>';const b=low.firstChild;b.onpointerdown=e=>{e.preventDefault();press()};b.onclick=e=>{if(!e.detail)press()};const [p,ok]=signal();okk=ok;pl._s={press,get st(){return st},get t(){return t},get on(){return on},get R(){return R}};const got=await alive(run,p);on=0;pl._s=null;low.innerHTML='';
   if(got&&Math.abs(sw-R.s)<=.8){rec[i]=sw;tab(i);sfx('good');msg(`${R.n}用了 ${sw.toFixed(1)} 秒`);break}
   bad++;if(bad===2)miss++;sfx('bad');msg(got&&sw<R.s?'按得不够准，车头碰到终点线才停止。再来一次！':'按得太迟了，再来一次！');await alive(run,wait(2200))}
  await pause(run,L.ok);prog(i+1,N)}
 for(let i=0;i<L.vq.length;i++){tab(-1);setQ(L.vq[i].q);miss+=await quiz3(run,low,L.vq[i]);prog(L.rounds.length+i+1,N)}return miss},

/* 5 帮树懒：把卡片拖进公式 */
async sloth(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('frm');const N=L.rounds.length+1,res={};
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i];const cs=shuf([['d',R.d],['t',R.t],...(R.x?[['x',R.x]]:[])]);
  pl.innerHTML=`<div class="who">${icon(R.k)}<b>${R.n}</b></div><div class="eq"><b>速度 =</b><div class="fr2"><div class="slot sd" data-s="d"><em>距离</em></div><i></i><div class="slot st2" data-s="t"><em>时间</em></div></div><b class="ans">= ?</b></div><div class="cards">${cs.map(c=>`<button class="cd" data-c="${c[0]}">${c[1]}</button>`).join('')}</div>`;low.innerHTML='';setQ(R.q);msg('拖动卡片，或点一下卡片，再点格子');let left=2,sel=null,first=1;const [p,ok]=signal();const slots=[...pl.querySelectorAll('.slot')];
  const put=(c,s)=>{if(!c||s.classList.contains('full'))return;const k=c.dataset.c;if(k===s.dataset.s){s.textContent=c.textContent;s.classList.add('full');c.classList.add('used');c.disabled=true;sfx('coin');msg('');if(!--left)ok()}else{if(first)miss++;first=0;sfx('bad');kick(s);msg(k==='x'?L.no:k==='d'?L.up:L.dn);nudge()}pick1(null)};
  const pick1=c=>{sel=c;pl.querySelectorAll('.cd').forEach(z=>z.classList.toggle('sel',z===c))};
  slots.forEach(s=>s.onclick=()=>put(sel,s));
  pl.querySelectorAll('.cd').forEach(c=>{let sx,sy,mv=0;drag(run,c,e=>{sx=e.clientX;sy=e.clientY;mv=0;c.classList.add('drag')},e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.hypot(dx,dy)>8)mv=1;if(mv)c.style.transform=`translate(${dx}px,${dy}px)`},e=>{c.classList.remove('drag');c.style.transform='';if(mv){const s=slots.find(z=>{const r=z.getBoundingClientRect();return e.clientX>r.left-14&&e.clientX<r.right+14&&e.clientY>r.top-10&&e.clientY<r.bottom+10});if(s)put(c,s);mv=2}});c.onclick=()=>{if(mv===2){mv=0;return}pick1(sel===c?null:c)}});
  pl._s={put};await alive(run,p);await alive(run,wait(400));setQ(L.calc);const o=shuf(R.o);miss+=await choose(run,low,o,o.indexOf(R.o[0]),'o3');pl.querySelector('.ans').textContent='= '+R.o[0];pl.querySelector('.ans').classList.add('ok');msg(R.why);await pause(run,R.why);prog(i+1+(i>1),N);
  if(i===1){const K=L.pick;pl.innerHTML=svg('0 0 600 300',`${pa('M0 0h600v300H0z','#d8f5a2')}${ln('M20 150h560M20 285h560','#8bcf5f',6)}<g class="rc r1">${at(10,20,.95,IC.rhino)}</g><g class="rc r2">${at(10,150,.95,IC.horse)}</g>${tag(520,40,'50 km/j')}${tag(520,180,'80 km/j')}`,'class="scene"');low.innerHTML='';setQ(K.q);miss+=await choose(run,low,K.o,K.a,'two2');pl.classList.add('race');msg(K.why);await pause(run,K.why);pl.classList.remove('race');prog(3,N)}}
 return miss},

/* 6 密码保险箱 */
async safe(L,run){let miss=0,gm=0;const [pl,low]=lay('');pl.classList.add('sf');
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i],cs=[...R.c],dg=cs.map(c=>c==='.'?'.':String((+c+3+(Math.random()*5|0))%10));low.innerHTML='';
  pl.innerHTML=`<div class="info">${icon(R.k)}<div><b>步骤一：已知信息</b>${R.i.map(z=>`<span>${z}</span>`).join('')}<b class="s2">步骤二：选公式</b><span class="f2">?</span></div></div><div class="vault"><div class="gms">${L.rounds.map((_,k)=>`<i class="${k<gm?'on':''}">${icon('gem')}</i>`).join('')}</div><div class="dg">${cs.map((c,k)=>c==='.'?'<em>.</em>':`<span><button class="up" data-k="${k}" aria-label="加一">▲</button><b>${dg[k]}</b><button class="dn" data-k="${k}" aria-label="减一">▼</button></span>`).join('')}<strong>${R.u}</strong></div></div>`;
  const V=pl.querySelector('.vault');setQ(R.q);await alive(run,Promise.race([wait(16000),(async()=>{while(voEnd)await wait(200)})(),new Promise(r=>pl.querySelector('.info').onclick=r)]));setQ(L.fq);miss+=await choose(run,low,L.fs,R.f);pl.querySelector('.f2').innerHTML=`${L.fs[R.f]}<br>= ${R.h}`;V.classList.add('live');setQ(L.dq);
  const bs=[...pl.querySelectorAll('.dg span')];const sh=()=>{let q=0;cs.forEach((c,k)=>{if(c!=='.')bs[q++].querySelector('b').textContent=dg[k]})};const tn=(k,d)=>{if(!V.classList.contains('live'))return;dg[k]=String((+dg[k]+d+10)%10);sfx('tap');sh()};
  pl.querySelectorAll('.up').forEach(b=>b.onclick=()=>tn(+b.dataset.k,1));pl.querySelectorAll('.dn').forEach(b=>b.onclick=()=>tn(+b.dataset.k,-1));
  low.innerHTML='<button class="big act1">开锁！</button>';let tr=0;const [p,ok]=signal();low.firstChild.onclick=()=>{if(dg.join('')===R.c)return ok();tr++;if(tr===2)miss++;kick(V);sfx('bad');msg(tr>2?`再算一次：${R.h.replace('?',R.c)}`:`打不开！再算一算：${R.h}`);nudge()};
  await alive(run,p);V.classList.remove('live');V.classList.add('open');gm++;V.querySelectorAll('.gms i')[i].classList.add('on','pop');low.innerHTML='';sfx('win');msg(R.why);await pause(run,R.why);prog(i+1,L.rounds.length)}
 return miss},

/* 7 小猫走图表：用动作画出折线 */
async walk(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,440,360);const SP=[0,.2,.4],NM=['停下','慢走','快跑'],TT=25,RATE=1.7;let R=L.rounds[0],t=0,d=0,g_=0,tr=[[0,0]],go=0,okk=null,old=null,hl=-1,e1=0,en=0;
 const tg=x=>{const p=R.p;for(let i=1;i<p.length;i++)if(x<=p[i][0])return p[i-1][1]+(p[i][1]-p[i-1][1])*(x-p[i-1][0])/(p[i][0]-p[i-1][0]);return p[p.length-1][1]};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;box(g,0,0,w,h,0,'#e7f5ff');const ry=h*.2;box(g,0,0,w,ry+10,0,'#c3f0ff');box(g,0,ry-6,w,18,0,'#8bcf5f');
  if(go){const q=dt*RATE;t=Math.min(TT,t+q);d=Math.min(5.6,d+SP[g_]*q);tr.push([t,d]);en++;if(Math.abs(d-tg(t))>.5)e1++;if(t>=TT){go=0;okk(e1/en)}}
  const X0=46,X1=w-30,kx=v=>X0+v/5*(X1-X0-40);for(let m=0;m<=5;m++){box(g,kx(m)-1,ry-6,3,12,0,'#32204a');lab(g,kx(m)+14,ry+2,m+' 米',null,'#32204a',12)}im(g,go&&g_?(Math.floor(n*(g_>1?9:4.5))%2?'kitA':'kitB'):'kitS',kx(d),ry-34,66);
  const gx=48,gy=ry+34,gw=w-gx-18,gh=h-gy-42,X=v=>gx+v/TT*gw,Y=v=>gy+gh*(1-v/5.6);box(g,gx,gy,gw,gh,0,'#fff');g.strokeStyle='#dee2e6';g.lineWidth=1.5;for(let i=0;i<=25;i+=5){g.beginPath();g.moveTo(X(i),gy);g.lineTo(X(i),gy+gh);g.stroke();lab(g,X(i),gy+gh+14,i+'',null,'#32204a',14)}for(let i=1;i<=5;i++){g.beginPath();g.moveTo(gx,Y(i));g.lineTo(gx+gw,Y(i));g.stroke();lab(g,gx-14,Y(i),i+'',null,'#32204a',14)}
  g.strokeStyle='#343a40';g.lineWidth=4;g.beginPath();g.moveTo(gx,gy-4);g.lineTo(gx,gy+gh);g.lineTo(gx+gw,gy+gh);g.stroke();lab(g,gx+34,gy-13,'距离（米）',null,'#32204a',14);lab(g,gx+gw-36,gy+gh+31,'时间（秒）',null,'#32204a',14);
  const pl_=(p,c,z,ds)=>{g.strokeStyle=c;g.lineWidth=z;g.lineJoin=g.lineCap='round';g.setLineDash(ds||[]);g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.stroke();g.setLineDash([])};
  if(go||hl<0)pl_(R.p,'#74c0fc55',26);pl_(R.p,'#1c7ed6',5,[3,12]);if(old)pl_(old,'#ffa8a8',4);if(tr.length>1)pl_(tr,'#e8590c',6);if(hl>=0){pl_(R.p.slice(hl,hl+2),'#e5484d',11)}
  if(hl<0)R.p.slice(1).forEach((q,i)=>{const p=R.p[i],s=(q[1]-p[1])/(q[0]-p[0]);lab(g,X((p[0]+q[0])/2)+(s?22:0),Y((p[1]+q[1])/2)+(s?20:-20),s<.05?'停下':s<.3?'慢走':'快跑','#d0ebff','#1864ab',14)});dot(g,X(t),Y(d),8,'#e8590c')});
 const gear=k=>{g_=k;[...low.querySelectorAll('.gr button')].forEach((b,i)=>b.classList.toggle('y',i===k));if(!go&&okk&&t===0&&k){go=1;msg('')}};
 keysFor(run,{ArrowLeft:()=>okk&&gear(Math.max(0,g_-1)),ArrowRight:()=>okk&&gear(Math.min(2,g_+1)),1:()=>okk&&gear(0),2:()=>okk&&gear(1),3:()=>okk&&gear(2)});
 const N=L.rounds.length;
 for(let i=0;i<N;i++){R=L.rounds[i];hl=-1;old=null;setQ(R.q);let bad=0;for(;;){t=d=0;tr=[[0,0]];go=0;e1=en=0;g_=0;low.innerHTML=`<div class="opts o3 gr">${NM.map(z=>`<button>${z}</button>`).join('')}</div>`;[...low.querySelectorAll('button')].forEach((b,k)=>b.onclick=()=>{sfx('tap');gear(k)});msg('点“慢走”或“快跑”，小猫就出发！');const [p,ok]=signal();okk=ok;pl._s={gear,tg,get t(){return t},get d(){return d},get R(){return R},get g(){return g_}};const er=await alive(run,p);okk=null;pl._s=null;low.innerHTML='';
   if(er<.3){sfx('good');msg(L.ok);await pause(run,L.ok);break}bad++;if(bad===2)miss++;old=tr;sfx('bad');msg(L.bad);await pause(run,L.bad)}
  if(R.hl!==undefined)hl=R.hl;prog(i+.5,N);setQ(R.aq);miss+=await quiz3(run,low,{o:R.o,a:R.a,why:R.why});prog(i+1,N)}
 return miss},

/* 8 时光小侦探：拖动时间线读图表 */
async scrub(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,440,370);let g0=L.g[0],t=0,sh=0,can=0,mark=null;const at_=(p,x)=>{for(let i=1;i<p.length;i++)if(x<=p[i][0])return p[i-1][1]+(p[i][1]-p[i-1][1])*(x-p[i-1][0])/(p[i][0]-p[i-1][0]);return p[p.length-1][1]};const M=()=>{const ry=C.h*.3;return{gx:58,gy:ry+34,gw:C.w-58-24,gh:C.h-ry-34-44}};
 const mv=e=>{if(!can)return;const o=M();t=clamp(Math.round((C.at(e)[0]-o.gx)/o.gw*g0.n*10)/10,0,g0.n)};drag(run,pl,mv,mv);keysFor(run,{ArrowLeft:()=>{if(can)t=clamp(+(t-.1).toFixed(1),0,g0.n)},ArrowRight:()=>{if(can)t=clamp(+(t+.1).toFixed(1),0,g0.n)}});
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h,ry=h*.3;sh+=(t-sh)*Math.min(1,dt*14);box(g,0,0,w,h,0,'#e7f5ff');box(g,0,0,w,ry,0,'#c3f0ff');const n=g0.c.length,lh=Math.min(48,(ry-10)/n);box(g,0,ry-lh*n-4,w,lh*n+4,0,'#5c6470');for(let i=0;i<w/50;i++)box(g,i*50+8,ry-lh*n/2-4,26,4,2,'#ffffffa0');box(g,w-40,ry-lh*n-4,7,lh*n+4,0,'#fff');
  g0.c.forEach(([k,nm,c,p],i)=>{const D=at_(p,sh),X=34+D/200*(w-98);im(g,k,X,ry-lh*n+lh*(i+.5)-6,lh*1.25);lab(g,X>w/2?X-lh-34:X+lh+34,ry-lh*n+lh*(i+.5)-2,Math.round(D)+' 公里','#fff',c,15)});
  const {gx,gy,gw,gh}=M(),X=v=>gx+v/g0.n*gw,Y=v=>gy+gh*(1-v/g0.max);box(g,gx,gy,gw,gh,0,'#fff');g.strokeStyle='#dee2e6';g.lineWidth=1.5;for(let i=0;i<=g0.n;i++){g.beginPath();g.moveTo(X(i),gy);g.lineTo(X(i),gy+gh);g.stroke();lab(g,X(i),gy+gh+15,i+'',null,'#32204a',16)}for(let v=g0.st;v<=g0.max;v+=g0.st){g.beginPath();g.moveTo(gx,Y(v));g.lineTo(gx+gw,Y(v));g.stroke();lab(g,gx-20,Y(v),v+'',null,'#32204a',14)}g.strokeStyle='#343a40';g.lineWidth=4;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx,gy+gh);g.lineTo(gx+gw,gy+gh);g.stroke();lab(g,gx+44,gy-13,'距离（公里）',null,'#32204a',14);lab(g,gx+gw-40,gy+gh+34,'时间（小时）',null,'#32204a',14);
  for(const [,nm,c,p] of g0.c){g.strokeStyle=c;g.lineWidth=6;g.lineJoin=g.lineCap='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.stroke();const D=at_(p,sh);g.setLineDash([6,6]);g.lineWidth=2.5;g.beginPath();g.moveTo(X(Math.min(sh,p[p.length-1][0])),Y(D));g.lineTo(gx,Y(D));g.stroke();g.setLineDash([]);dot(g,X(Math.min(sh,p[p.length-1][0])),Y(D),9,c)}
  g.fillStyle='#7048e8';g.fillRect(X(sh)-3,gy-6,6,gh+10);const by=gy+gh*.93;dot(g,X(sh),by,19,'#7048e8');g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.moveTo(X(sh)+s*13,by);g.lineTo(X(sh)+s*5,by-7);g.lineTo(X(sh)+s*5,by+7);g.fill()}lab(g,clamp(X(sh),gx+50,w-54),gy-13+(sh<1.6?gh*.22:0),sh.toFixed(1)+' 小时','#7048e8','#fff',17)});
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i];if(g0!==L.g[R.g]||!i){g0=L.g[R.g];t=sh=0}setQ(R.q);if(R.o){can=1;miss+=await quiz3(run,low,R)}
  else{can=1;msg('左右拖动紫色的时间线');low.innerHTML='<button class="big act1">就是这一刻！</button>';let f=1;const [p,ok]=signal();pl._s={set:v=>t=v,R};low.firstChild.onclick=()=>{if(Math.abs(t-R.t)<=.15){t=R.t;ok()}else{if(f)miss++;f=0;sfx('bad');msg(t<R.t?'还没到！时间线再往右一点。':'过头了！时间线再往左一点。');nudge()}};await alive(run,p);can=0;pl._s=null;low.innerHTML='';sfx('good');msg(R.why);await pause(run,R.why)}prog(i+1,L.rounds.length)}
 return miss},

/* 9 准时抵达：调速度 */
async arrive(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,320);let R=L.rounds[0],v=0,st='set',h_=0,x=0,okk=null,hist=[];const N=L.rounds.length+1,fm=q=>{const H=Math.floor(q+1e-6),m=Math.round((q-H)*60);return `${H}:${String(m).padStart(2,'0')}`};
 const face=(g,x,y,r,q,c)=>{dot(g,x,y,r,c);dot(g,x,y,r*.84,'#fff');g.strokeStyle='#343a40';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=2;g.beginPath();g.moveTo(x+Math.cos(a)*r*.66,y+Math.sin(a)*r*.66);g.lineTo(x+Math.cos(a)*r*.77,y+Math.sin(a)*r*.77);g.stroke()}g.lineCap='round';const hd=(a,l,z,cc)=>{g.strokeStyle=cc;g.lineWidth=z;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a)*l,y-Math.cos(a)*l);g.stroke()};hd(q/12*2*Math.PI,r*.42,5,'#343a40');hd((q%1)*2*Math.PI,r*.64,3.5,'#1c7ed6')};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,y=h*.7;box(g,0,0,w,h,0,'#c3f0ff');const bg=R.bg;if(bg==='sea'){box(g,0,y-8,w,h,0,'#339af0');for(let i=0;i<w/70+1;i++){g.fillStyle='#1c7ed6';g.beginPath();g.ellipse(i*70+Math.sin(n)*8,h-14,40,24,0,0,7);g.fill()}for(const X of[0,w]){g.fillStyle='#69c85a';g.beginPath();g.ellipse(X,y,66,44,0,Math.PI,0);g.fill()}}else{box(g,0,y-60,w,h,0,'#8bcf5f');box(g,0,y-16,w,56,0,bg==='rail'?'#c9b08a':'#5c6470');if(bg==='rail'){for(let i=0;i<w/24;i++)box(g,i*24,y+16,10,16,0,'#8a5a3a');box(g,0,y+16,w,5,0,'#495057')}else for(let i=0;i<w/56;i++)box(g,i*56+10,y+10,30,5,2,'#fff')}
  const s0=54,s1=w-54;im(g,'flag',s1+16,y-34,76);if(st==='go'){h_+=dt*1.25;x=Math.min(1,h_*v/R.d);if(x>=1){st='end';h_=R.d/v;okk(h_)}}hist.forEach(q=>{g.globalAlpha=.9;lab(g,w/2,y+58+q.i*22,`${q.v} km/j：${fm(R.s+R.d/q.v)} 到`,'#ffffffd0','#e03131',14);g.globalAlpha=1});im(g,R.k,s0+x*(s1-s0-30),y-24+(bg==='sea'?Math.sin(n*2)*3:0),92);
  const r=Math.min(48,h*.15);face(g,r+16,r+12,r,R.s+h_,'#e5484d');lab(g,r+16,r*2+30,'现在 '+fm(R.s+h_),'#fff','#32204a',16);face(g,w-r-16,r+12,r,R.e,'#2b8a3e');lab(g,w-r-16,r*2+30,'目标 '+fm(R.e),'#2b8a3e','#fff',16);
  lab(g,w/2,26,`距离 ${R.d} 公里`,'#fff','#32204a',20);lab(g,w/2,64,`${v} km/j`,null,'#7048e8',34)});
 const setV=q=>{if(st!=='set')return;v=clamp(q,R.min,R.max);const s=low.querySelector('input');if(s&&+s.value!==v)s.value=v};
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];hist=[];x=h_=0;v=Math.random()<.5?R.min:R.max;setQ(R.q);let bad=0;for(;;){st='set';x=h_=0;low.innerHTML=`<div class="thr"><button class="tool mn" aria-label="慢一点">−</button><input type="range" min="${R.min}" max="${R.max}" step="${R.st}" value="${v}" aria-label="速度"><button class="tool pn" aria-label="快一点">＋</button><button class="big act1">出发！</button></div>`;low.querySelector('input').oninput=e=>setV(+e.target.value);low.querySelector('.mn').onclick=()=>{sfx('tap');setV(v-R.st)};low.querySelector('.pn').onclick=()=>{sfx('tap');setV(v+R.st)};if(!bad)msg('先算一算要走几小时，再调速度');
   const [p,ok]=signal();okk=ok;low.querySelector('.act1').onclick=()=>{low.innerHTML='';msg('');st='go';sfx('zap')};pl._s={setV,R,get st(){return st}};const H=await alive(run,p);pl._s=null;const df=R.s+H-R.e;if(Math.abs(df)<.01){sfx('good');msg('准时！'+R.why.replace(/^[^！]*！/,''));await pause(run,R.why);break}
   bad++;if(bad===3)miss++;hist.push({v,i:hist.length});if(hist.length>1){hist.shift();hist[0].i=0}sfx('bad');msg(`${fm(R.s+H)} 才到，`.replace('才到',df<0?'就到了':'才到')+(df<0?'早到了！速度慢一点。':'迟到了！速度快一点。'));await pause(run,df<0?L.early:L.late)}
  prog(i+1,N)}
 setQ(L.ask.q);miss+=await quiz3(run,low,L.ask);prog(N,N);return miss},

/* 10 铁人三项：答题加速 */
async tri(L,run){let miss=0,qi=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,250);const P=[{x:0,to:0,n:'你',c:'#e8590c'},{x:0,to:0,n:'蓝队',c:'#1c7ed6'},{x:0,to:0,n:'紫队',c:'#9c36b5'}];let off=0,bo=0;const NN=L.n;
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,top=54,lh=(h-top)/3;for(const p of P){const q=(p.to-p.x)*Math.min(1,dt*1.6);p.x+=q;p.s=q/dt}bo=Math.max(0,bo-dt);const me=P[0].x,sg=Math.min(2,Math.floor(me/3+1e-6));off+=dt*(40+(P[0].s||0)*260);
  box(g,0,0,w,h,0,['#4dabf7','#8bcf5f','#e07a4c'][sg]);for(let i=0;i<3;i++){const y=top+i*lh;if(sg===0){g.strokeStyle='#ffffff66';g.lineWidth=4;g.beginPath();for(let x=-20;x<=w+20;x+=10)g.lineTo(x,y+lh-6+Math.sin((x+off)/22)*4);g.stroke()}else{if(sg===1)box(g,0,y+3,w,lh-6,0,'#5c6470');for(let x=0;x<w/70+2;x++)box(g,((x*70-off)%(w+140)+w+140)%(w+140)-70,y+lh-8,36,4,2,'#ffffffb0')}
   const p=P[i],X=clamp(w*.4+(p.x-me)*w*.13,46,w-50),z=Math.min(92,lh*1.15),k=sg===0?'swim':sg===1?'bike':(Math.floor(n*7+i)%2?'runA':'runB')+(i?i+1:'');im(g,k,X,y+lh/2-4,z);lab(g,X+(X>w*.75?-z*.85:z*.85),y+lh/2,p.n,p.c,'#fff',15);if(i===0&&bo>0)for(let j=0;j<4;j++)box(g,X-z*.6-j*16-20,y+lh*.3+j%3*12,34,5,2,'#fff')}
  box(g,0,0,w,46,0,'#32204a');const bx=20,bw=w-52,B=v=>bx+v/NN*bw;box(g,bx,26,bw,8,4,'#ffffff40');for(let i=0;i<3;i++){lab(g,B(i*3+1.5),13,L.st[i],null,i===sg?'#ffd43b':'#fff',14);if(i)box(g,B(i*3)-1,20,3,18,0,'#fff')}im(g,'flag',bx+bw+14,24,34);for(const p of[P[2],P[1],P[0]])dot(g,B(Math.min(NN,p.x)),30,p===P[0]?9:7,p.c)});
 const Qs=shuf(QUIZ).slice(0,NN),V=[NN*.8,NN*.66];
 for(let i=0;i<NN;i++){const Q=Qs[i],o=shuf([Q.a,...Q.x]);setQ(Q.q);msg('');low.innerHTML=`<div class="opts o3">${o.map(z=>`<button>${z}</button>`).join('')}</div>`;const B=[...low.querySelectorAll('button')],k=await alive(run,new Promise(ok=>B.forEach((b,j)=>b.onclick=()=>{B.forEach(z=>z.disabled=true);ok(j)})));const good=o[k]===Q.a;hush();B[o.indexOf(Q.a)].classList.add('y');P[1].to=V[0]*(i+1)/NN+rnd(-.2,.2);P[2].to=V[1]*(i+1)/NN+rnd(-.2,.2);if(good){P[0].to+=1;bo=1.4;sfx('split');msg('加速！'+Q.why);await pause(run,pick(PRAISE))}else{miss++;P[0].to+=.55;B[k].classList.add('n');sfx('bad');msg('慢了一点！'+Q.why)}await pause(run,Q.why);prog(i+1,NN)}
 const rk=1+P.slice(1).filter(p=>p.to>P[0].to).length;P.forEach((p,i)=>{if(!i)p.to=NN});msg(rk===1?'冠军！你第一个冲过终点！':`第 ${rk} 名！你完成了铁人三项！`);low.innerHTML='';confetti();await pause(run,L.win);return miss}
};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
