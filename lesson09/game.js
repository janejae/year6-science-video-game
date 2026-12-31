{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('feiwudamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('feiwudamaoxian',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#0b7285"/><stop offset=".55" stop-color="#3bc9a5"/><stop offset="1" stop-color="#d3f9d8"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${ci(1010,110,60,'#ffd43b','opacity=".9"')}<g opacity=".35">${[[560,250,90],[660,190,80],[750,270,90],[850,210,84],[944,260,90],[1044,180,80],[1130,250,90]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="260" fill="#e6fcf5"/>`).join('')}</g>${pa('M0 430q300-60 600-14t600-20v164H0z','#69db7c')}${pa('M0 480q400-40 1200 0v80H0z','#40c057')}${fl('tree',70,400,1)}${fl('tree',560,410,.9)}${fl('flower',330,440,.6)}${fl('canx',210,470,.5,30)}${fl('truck',1110,430,1)}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#c3f0ff"/>${[[0,60],[130,30],[250,80],[400,50],[540,90],[660,36],[800,70],[910,40]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="104" height="240" fill="${['#a5d8ff','#b2f2bb','#ffd8a8','#d0bfff'][i%4]}" opacity=".8"/>`).join('')}<rect y="196" width="1000" height="104" fill="#8bcf5f"/><rect y="196" width="1000" height="12" fill="#69b34c"/>`,
`<rect width="1000" height="300" fill="#1864ab"/>${[[90,50],[300,30],[520,70],[720,34],[900,60],[200,90],[640,110]].map(([x,y])=>ci(x,y,3,'#ffe066')).join('')}${[[40,120],[300,90],[560,130],[800,96]].map(([x,y])=>`<rect x="${x}" y="${y}" width="150" height="180" fill="#2b6cb0"/><rect x="${x+110}" y="${y-50}" width="22" height="60" fill="#2b6cb0"/>`).join('')}<rect y="236" width="1000" height="64" fill="#2b8a3e"/><rect y="232" width="1000" height="9" fill="#51cf66"/>`];
const FLO=[fl('pbot',565,66,.42)+fl('leaf',400,226,.45)+fl('turtleR',800,66,.5)+fl('scraps',800,230,.45)+fl('tin',185,226,.42),fl('planter',215,222,.45)+fl('ncan',560,66,.42)+fl('truck',600,226,.45)+fl('bins',400,226,.45)+fl('pin',800,70,.45)];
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

const DECO=[svg('0 0 1000 700',`${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#69b34c','opacity=".5"')}<g opacity=".16">${fl('leaf',60,190,.8)}${fl('pbot',935,230,.9)}${fl('news',920,520,.8)}${fl('tin',80,500,.8)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".2">${fl('bins',70,190,.9)}${fl('planter',935,230,.9)}${fl('ncan',80,540,.8)}${fl('nbot',930,540,.9)}</g>${pa('M0 700v-60q170-40 340-6t330-4 330 0v70z','#2b8a3e')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'环保小英雄诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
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
/* 1 弹弓投垃圾：拉开弹弓，投进正确的桶 */
async sling(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,480,330);let R=L.rounds[0],A=[],a=[0,0],f=null,st=[],okk=null,shk=[-1,0],fly=0,ready=0;const N=L.rounds.length,KS=Object.keys(KIND);
 const bx=i=>C.w*(i*2+1)/8,bz=()=>Math.min(C.w/4-4,C.h*.36,150),org=()=>[C.w/2,C.h-88],line=()=>bz()*.55;
 const path=v=>{const [x0,y0]=org(),l=Math.hypot(...v);let x=x0,y=y0,vx=-v[0]/l,vy=-v[1]/l;const p=[];for(let i=0;i<400&&y>line();i++){x+=vx*8;y+=vy*8;if(x<22||x>C.w-22){vx=-vx;x=clamp(x,22,C.w-22)}p.push([x,y])}return p};
 const ok_=v=>Math.hypot(...v)>24&&v[1]>Math.hypot(...v)*.2;
 const go=v=>{if(!ready||f)return;if(!ok_(v)){a=[0,0];msg('往下拉多一点，再放手！');return}f=path(v);fly=0;a=[0,0];ready=0;sfx('zap');msg('')};
 let s=null;drag(run,pl,e=>{if(ready)s=C.at(e)},e=>{if(!s)return;const [x,y]=C.at(e);let v=[x-s[0],y-s[1]];const l=Math.hypot(...v);if(l>66)v=v.map(q=>q*66/l);a=v},()=>{if(s&&Math.hypot(...a)>6)go(a);s=null});
 let ka=0;const aim=d=>{ka=clamp(ka+d,-1.25,1.25);a=[-Math.sin(ka)*60,Math.cos(ka)*60]};keysFor(run,{ArrowLeft:()=>aim(-.06),ArrowRight:()=>aim(.06),' ':()=>go(a)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,z=bz();box(g,0,0,w,h,0,'#c3f0ff');for(let i=0;i<8;i++)box(g,i*w/8+4,h*.3+(i*37%60),w/8-8,h,0,['#a5d8ff','#b2f2bb','#ffd8a8','#d0bfff'][i%4]);box(g,0,h*.72,w,h,0,'#adb5bd');box(g,0,h*.72,w,9,0,'#dee2e6');
  if(shk[1]>0)shk[1]-=dt;A.forEach((k,i)=>{const o=shk[0]===i&&shk[1]>0?Math.sin(n*50)*6:0;im(g,'b_'+k,bx(i)+o,z*.5+2,z);lab(g,bx(i)+o,z*1.06+8,KIND[k][0],KIND[k][1],'#fff',Math.min(20,z*.2))});
  const [x,y]=org();if(ready&&ok_(a)){const p=path(a);for(let i=3;i<p.length;i+=4)dot(g,...p[i],5,'#e8590c')}
  lineTo(g,[[x,h+10],[x,y+30],[x-46,y-22]],'#8a5a3a',20);lineTo(g,[[x,y+30],[x+46,y-22]],'#8a5a3a',20);
  const px=x+a[0],py=y+a[1];if(!f){lineTo(g,[[x-46,y-20],[px,py+8]],'#e5484d',7);if(R&&ready)im(g,R[0],px,py,82);lineTo(g,[[x+46,y-20],[px,py+8]],'#e5484d',7);if(ready&&Math.hypot(...a)<8){lab(g,x+(w>420?128:112),y+16,R[1],'#fff','#32204a',22);g.globalAlpha=.55+.45*Math.sin(n*5);arw(g,x-86,y-6,x-86,y+56,'#e8590c',9);g.globalAlpha=1}}
  if(f){fly+=dt*76;const i=Math.min(f.length-1,Math.floor(fly)),q=f[i];im(g,R[0],q[0],q[1],82-26*i/f.length,fly*.05);if(i===f.length-1){f=null;const k=clamp(Math.floor(q[0]/w*4),0,3);okk(k)}}
  st=st.filter(p=>(p[2]+=dt)<.8);for(const p of st)lab(g,p[0],p[1]-p[2]*40,'投中！','#ffd43b','#32204a',22)});
 setQ(L.q);for(let i=0;i<N;i++){R=L.rounds[i];A=shuf([R[2],...shuf(KS.filter(k=>k!==R[2])).slice(0,3)]);if(i)msg('这是'+R[1]+'，它是哪一种废物？');let first=1;
  for(;;){const [p,ok]=signal();okk=ok;ready=1;a=[0,0];ka=0;pl._s={go,org,bx,get A(){return A},R,get ready(){return ready},line};const k=await alive(run,p);pl._s=null;if(A[k]===R[2]){st.push([bx(k),bz()*.8,0]);break}shk=[k,.5];sfx('bad');if(first)miss++;first=0;msg(`${R[1]}不是${KIND[A[k]][0]}，再试一次！`);nudge();await alive(run,wait(700))}
  sfx('good');msg(R[3]);prog(i+1,N);await pause(run,R[3])}
 return miss},

/* 2 微生物切切乐：划一划，切开可生物降解的废物 */
async slice(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,480,330);let its=[],hv=[],tr=[],on=0,cnt=0,t=.4,play=0,okk=null,nb=0;const N=L.n+L.ask.length*4;
 const cut=o=>{if(o.cut||!play)return;o.cut=1;if(o.bad){miss++;sfx('bad');o.shk=.5;msg(`${o.n}是${o.why}，微生物不能分解！`);if(!voEnd)say(L.no)}else{cnt++;sfx('coin');msg(`${o.n}，可生物降解！`);hv.push({k:o.k,x:o.x,y:o.y,t:0,a:Math.random()*3});its=its.filter(q=>q!==o);prog(cnt,N);if(cnt>=L.n){play=0;okk()}}};
 drag(run,pl,e=>{on=1;tr=[[...C.at(e),0]]},e=>{if(!on)return;const p=C.at(e),q=tr.length?tr[tr.length-1]:p;tr.push([...p,0]);const dx=p[0]-q[0],dy=p[1]-q[1],l=dx*dx+dy*dy;if(l<4)return;for(const o of [...its]){const u=clamp(((o.x-q[0])*dx+(o.y-q[1])*dy)/l,0,1);if(Math.hypot(q[0]+dx*u-o.x,q[1]+dy*u-o.y)<38)cut(o)}},()=>{on=0});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,gr=h*.72;box(g,0,0,w,h,0,'#c3f0ff');ell(g,w*.2,h*.95,w*.6,h*.3,'#a9dd7c');ell(g,w*.85,h,w*.6,h*.3,'#8bcf5f');box(g,0,h*.9,w,h,0,'#8a5a3a');for(let i=0;i<6;i++)im(g,i%2?'micB':'micA',w*(i+.5)/6,h*.93+Math.sin(n*4+i)*5,48);
  if(play&&(t-=dt)<=0&&its.length<(cnt>7?5:4)){t=rnd(.55,1.05);const b=nb>=2||Math.random()<.36&&cnt>0;nb=b?0:nb+1;const o=pick(b?L.bad:L.good),x=Array.from({length:8},()=>rnd(50,w-50)).map(x=>[Math.min(999,...its.map(q=>Math.abs(q.x-x))),x]).sort((p,q)=>q[0]-p[0])[0][1],H=h*rnd(.52,.72),v=Math.sqrt(2*gr*H);its.push({k:o[0],n:o[1],why:o[2],bad:b,x,y:h+30,vy:-v,vx:(w/2-x)/w*rnd(20,80),r:0,s:rnd(-.7,.7)})}
  for(const o of its){o.vy+=gr*dt*.62;o.y+=o.vy*dt*.8;o.x+=o.vx*dt;o.r+=o.s*dt;if(o.shk>0)o.shk-=dt;const z=o.shk>0?Math.sin(n*60)*6:0;im(g,o.k,o.x+z,o.y,84,o.r*.5);lab(g,o.x+z,o.y+50,o.n,o.shk>0?'#e5484d':'#ffffffe8',o.shk>0?'#fff':'#32204a',17)}its=its.filter(o=>o.y<h+60||o.vy<0);
  hv=hv.filter(p=>(p.t+=dt)<1);for(const p of hv)for(const s of[-1,1]){g.save();g.globalAlpha=1-p.t;g.translate(p.x+s*p.t*60,p.y+p.t*p.t*170-p.t*30);g.rotate(p.a+s*p.t);g.beginPath();g.rect(s<0?-50:0,-50,50,100);g.clip();g.rotate(-p.a);im(g,p.k,0,0,84);g.restore();im(g,s<0?'micA':'micB',p.x+s*30,p.y-p.t*50,38)}
  for(const p of tr)p[2]+=dt;tr=tr.filter(p=>p[2]<.18);if(tr.length>1)lineTo(g,tr,'#fff27a',12);if(on&&tr.length)im(g,'micA',tr[tr.length-1][0],tr[tr.length-1][1],50);
  lab(g,76,24,`已切开 ${cnt} / ${L.n}`,'#fff','#32204a',18)});
 setQ(L.q);const [p,ok]=signal();okk=ok;play=1;pl._s={cut,get its(){return its},get h(){return C.h},C};await alive(run,p);pl._s=null;its=[];sfx('good');await alive(run,wait(900));low.style.display='';
 miss=Math.ceil(miss/2);for(let i=0;i<L.ask.length;i++){setQ(L.ask[i].q);miss+=await quiz3(run,low,L.ask[i]);prog(L.n+(i+1)*4,N)}return miss},

/* 3 埋土大实验：倒土、猜一猜、浇水、摇筛子 */
async bury(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,320),I=L.items;let ph='fill',lv=0,on=0,cur_=-1,drop=0,gs=[-1,-1,-1,-1],rs=[0,0,0,0],wk=0,wt=9,sk=0,sx=0,okk=null,pt=[];const N=1+4+3+4+L.ask.length;
 const cards=(g,w)=>{const cw=(w-20)/4;I.forEach((o,i)=>{const x=10+i*cw;box(g,x+3,6,cw-6,74,12,cur_===i?'#fff3bf':'#fff');lab(g,x+cw/2,20,o[2],null,'#32204a',17);lab(g,x+cw/2,42,gs[i]<0?'猜：？':'猜：'+(gs[i]?'会':'不会'),null,'#7048e8',15);lab(g,x+cw/2,64,rs[i]?(o[3]?'被分解了':'没被分解'):'结果：？',rs[i]?(o[3]?'#2b8a3e':'#e03131'):null,rs[i]?'#fff':'#868e96',14)})};
 const pot=(g,x,y,pw,phh,f,k)=>{box(g,x-pw/2,y,pw,phh,8,'#49505740');if(f>0)box(g,x-pw/2+4,y+phh*(1-f),pw-8,phh*f-4,6,'#6b4423');if(k)im(g,k,x,y+phh*.62,pw*.56);lineTo(g,[[x-pw/2,y],[x-pw/2,y+phh],[x+pw/2,y+phh],[x+pw/2,y]],'#343a40',5)};
 const shake=d=>{if(ph!=='sieve'||sk>=1)return;sk=Math.min(1,sk+Math.abs(d)/900);sx=clamp(sx+d*.5,-46,46);if(Math.random()<.5)pt.push([C.w/2+rnd(-90,90),C.h*.66,0]);if(sk>=1)okk()};
 let lx=0;drag(run,pl,e=>{lx=C.at(e)[0]},e=>{const x=C.at(e)[0];shake(x-lx);lx=x});keysFor(run,{ArrowLeft:()=>shake(-50),ArrowRight:()=>shake(50)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;if(ph==='sieve')table(g,w,h,.8);else{box(g,0,0,w,h,0,'#c3f0ff');ell(g,w*.2,h*.7,w*.6,h*.2,'#a9dd7c');box(g,0,h*.7,w,h,0,'#8bcf5f');im(g,'sun',w-46,ph==='fill'?46:112,72)}
  if(ph==='fill'){if(on){lv+=dt*1.7;if(lv>6.6)lv=6.6;pt.push([w/2+rnd(-14,14),30,0,1])}const pw=Math.min(210,w*.4),pt0=h*.24,phh=h*.68;pot(g,w/2,pt0,pw,phh,lv/8);const Y=pt0+phh*(1-5/8);g.setLineDash([12,8]);lineTo(g,[[w/2-pw/2-34,Y],[w/2+pw/2+20,Y]],'#e5484d',5);g.setLineDash([]);lab(g,w/2-pw/2-66,Y,'5 厘米','#e5484d','#fff',18);lab(g,w/2+pw/2+58,Y,lv.toFixed(1)+' 厘米','#fff','#32204a',18);im(g,'soil',w/2+44,28,74,on?-.7:0)}
  else if(ph!=='sieve'){cards(g,w);const pw=Math.min(100,w/4-16),phh=Math.min(h*.45,150),y=h-phh-16;I.forEach((o,i)=>{const x=10+(i+.5)*(w-20)/4,bur=gs[i]>=0&&!(i===cur_&&drop<1);pot(g,x,y,pw,phh,bur?.82:.42,bur?o[0]:null);if(i===cur_){drop=Math.min(1,drop+(gs[i]>=0?dt*1.2:0));if(drop<1)im(g,o[0],x,y-26+drop*phh*.7+Math.sin(n*4)*4*(1-drop),pw*.8)}
    if(ph==='water'&&wt<1.5){im(g,'wcan',x-22,y-34,62,.5);for(let j=0;j<3;j++)dot(g,x+8+j*9,y+((n*160+j*30)%60)-8,4,'#339af0')}});if(ph==='water'){wt+=dt;lab(g,Math.min(w/2,w-90),104,wk?`过了 ${wk} 个星期`:'刚刚埋好','#32204a','#ffd43b',19)}}
  else{cards(g,w);const o=I[cur_],x=w/2+sx*(sk<1?1:0),y=h*.6,z=Math.min(h*.34,130);sx*=.9;ell(g,w/2,h*.93,130,16,'#6b4423');g.save();im(g,o[1],x,y-8,z);const s=1-sk;if(s>.02){g.globalAlpha=.94;ell(g,x,y+6,118*Math.sqrt(s)+10,z*.6*s+4,'#6b4423');g.globalAlpha=1}g.restore();const Y=y+z*.42;lineTo(g,[[x-140,Y-26],[x-112,Y+16],[x+112,Y+16],[x+140,Y-26]],'#c98f50',11);for(let i=-5;i<6;i++)lineTo(g,[[x+i*20,Y+12],[x+i*20,Y+20]],'#5c3b1f',3);lineTo(g,[[x-152,Y-28],[x+152,Y-28]],'#a8703a',11);if(sk<1){g.globalAlpha=.55+.45*Math.sin(n*5);arw(g,40,y,8,y,'#e8590c',10);arw(g,w-40,y,w-8,y,'#e8590c',10);g.globalAlpha=1;box(g,w/2-80,h-20,160,12,6,'#fff');box(g,w/2-80,h-20,Math.max(6,160*sk),12,6,'#12a594')}}
  pt=pt.filter(p=>(p[2]+=dt)<(p[3]?.7:.6));for(const p of pt)dot(g,p[0],p[1]+p[2]*(p[3]?h*.9:190),5,'#6b4423')});
 setQ(L.fq);const b=btn1(low,'按住倒土',null,'cl');let warned=0;for(;;){const [p,ok]=signal();holdBtn(b,()=>{on=1;sfx('tap')},()=>{if(on){on=0;ok()}});pl._s={ph:'fill',get lv(){return lv},b};await alive(run,p);if(lv>=4.5&&lv<=5.5)break;if(lv<4.5)msg('还不够，继续倒！');else{msg('太多了！倒掉一点，再来一次。');sfx('bad');if(!warned)miss++;warned=1;lv=2.5}}
 pl._s=null;b.disabled=true;sfx('good');msg('刚刚好，五厘米！');prog(1,N);await alive(run,wait(1300));ph='plant';
 for(let i=0;i<4;i++){cur_=i;drop=0;if(!i)setQ(L.pq);msg(`${I[i][2]}：会被分解吗？`);low.innerHTML=`<div class="opts two2"><button>会</button><button>不会</button></div>`;const [p,ok]=signal();low.querySelectorAll('button').forEach((q,k)=>q.onclick=()=>{low.querySelectorAll('button').forEach(z=>z.disabled=true);ok(1-k)});gs[i]=await alive(run,p);sfx('tap');msg('埋好了，盖上湿润的土壤。');low.innerHTML='';await alive(run,wait(1300));prog(2+i,N)}
 cur_=-1;ph='water';setQ(L.wq);for(let i=0;i<3;i++){await alive(run,new Promise(r=>btn1(low,`第 ${i+1} 个星期：浇水`,r,'cl')));low.innerHTML='';sfx('split');wt=0;await alive(run,wait(1500));wk=i+1;sfx('coin');prog(6+i,N)}
 await alive(run,wait(700));low.innerHTML='';low.style.display='none';for(let i=0;i<4;i++){cur_=i;sk=0;ph='sieve';if(!i)setQ(L.sq);msg('按住画面，左右摇一摇！');const [p,ok]=signal();okk=ok;pl._s={ph:'sieve',shake};await alive(run,p);pl._s=null;rs[i]=1;sfx('good');msg((gs[i]===I[i][3]?'你猜对了！':'原来是这样！')+I[i][4]);await pause(run,I[i][4]);prog(9+i,N)}
 low.style.display='';return miss+await askAll(L,run,low,12,N)},

/* 4 圈圈救海龟：画圈捞走塑料 */
async lasso(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,480,320);let O=[],T_=null,tr=[],on=0,ate=0,okk=null,play=0,up=[],hurt=0,flash=null;const N=L.waves.length+L.ask.length,Z=70;
 const inside=(p,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[x,y]=P[j];if(b>p[1]!==y>p[1]&&p[0]<(x-a)*(p[1]-b)/(y-b)+a)c=!c}return c};
 const ring_=P=>{if(!play)return;const len=P.reduce((s,p,i)=>i?s+Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0,0);if(P.length<4||len<120){msg('画一个大一点的圈，把塑料圈起来！');return}
  const pl_=O.filter(o=>!o.an&&inside([o.x,o.y],P)),an=O.some(o=>o.an&&inside([o.x,o.y],P))||inside([T_.x,T_.y],P);flash=[P,0,an?'#e5484d':'#ffd43b'];if(an){miss++;sfx('bad');msg('圈到动物了！');say(L.no);return}if(!pl_.length){msg('圈里没有塑料，再试一次！');return}sfx('good');msg(pl_.length>1?`一次捞走 ${pl_.length} 个，真厉害！`:'捞走了！');pl_.forEach(o=>up.push({...o,t:0}));O=O.filter(o=>!pl_.includes(o));if(!O.some(o=>!o.an)){play=0;okk()}};
 drag(run,pl,e=>{on=1;tr=[C.at(e)]},e=>{if(!on)return;const p=C.at(e),q=tr[tr.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>6)tr.push(p)},()=>{if(on)ring_(tr);on=0;tr=[]});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;box(g,0,0,w,h,0,'#1c7ed6');box(g,0,0,w,h*.35,0,'#339af0');ell(g,w*.3,h+6,w*.6,h*.12,'#e8d19a');ell(g,w*.8,h+8,w*.5,h*.15,'#e8d19a');for(let i=0;i<9;i++)dot(g,(i*113)%w,h-((i*61+n*26)%h),5,'#ffffff50');for(let i=0;i<4;i++)lineTo(g,[[w*(.1+i*.27),h],[w*(.1+i*.27)+Math.sin(n*1.5+i)*10,h-46]],'#2b8a3e',9);
  if(T_){const P=O.filter(o=>!o.an);if(play){let b=null,bd=1e9;for(const o of P){const d=Math.hypot(o.x-T_.x,o.y-T_.y);if(d<bd){bd=d;b=o}}if(hurt>0){hurt-=dt;T_.x+=T_.bx*dt*90;T_.y+=T_.by*dt*90}else if(b){const s=on?9:15;T_.x+=(b.x-T_.x)/bd*s*dt;T_.y+=(b.y-T_.y)/bd*s*dt;T_.f=b.x<T_.x;if(bd<44){hurt=1.5;T_.bx=T_.x<w/2?-.5:.5;T_.by=T_.y<h/2?-.6:.6;if(!ate){ate=1;miss++}sfx('bad');msg('海龟差点吃下塑料！');if(!voEnd)say(L.eat)}}}T_.x=clamp(T_.x,50,w-50);T_.y=clamp(T_.y,50,h-46)}
  for(const o of O){o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<44||o.x>w-44)o.vx=Math.abs(o.vx)*(o.x<w/2?1:-1);if(o.y<44||o.y>h-44)o.vy=Math.abs(o.vy)*(o.y<h/2?1:-1);for(const q of O)if(q!==o&&q.an!==o.an){const dx=o.x-q.x,dy=o.y-q.y,d=Math.hypot(dx,dy)||1;if(d<96){o.x+=dx/d*dt*26;o.y+=dy/d*dt*26}}o.x=clamp(o.x,38,w-38);o.y=clamp(o.y,40,h-40)}
  for(const o of O)im(g,o.k,o.x,o.y+Math.sin(n*2+o.s)*4,Z,o.an?0:Math.sin(n+o.s)*.3,o.k.startsWith('fish')&&o.vx>0?-1:1);if(T_){im(g,'turtleR',T_.x,T_.y+Math.sin(n*3)*3,92,0,T_.f?-1:1)}
  up=up.filter(o=>(o.t+=dt)<.9);for(const o of up){g.globalAlpha=1-o.t;g.strokeStyle='#ffd43b';g.lineWidth=6;g.beginPath();g.arc(o.x,o.y-o.t*o.t*300,42,0,7);g.stroke();im(g,o.k,o.x,o.y-o.t*o.t*300,Z*(1-o.t*.4));g.globalAlpha=1}
  if(tr.length>1){g.save();g.globalAlpha=.25;g.fillStyle='#ffd43b';g.beginPath();tr.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();g.restore();lineTo(g,tr,'#ffd43b',8)}if(flash&&(flash[1]+=dt)<.5)lineTo(g,[...flash[0],flash[0][0]],flash[2],10);
  lab(g,w-74,22,`还有 ${O.filter(o=>!o.an).length} 个塑料`,'#fff','#d6336c',17)});
 for(let i=0;i<L.waves.length;i++){const [a,b]=L.waves[i],w=C.w,h=C.h,all=shuf([...a.map(k=>[k,false]),...b.map(k=>[k,true])]);const cn=Math.max(3,Math.ceil(Math.sqrt(all.length*(w-90)/h))),rn=Math.ceil(all.length/cn);O=all.map(([k,an],j)=>({k,an,x:120+(j%cn+.5)*(w-150)/cn+rnd(-8,8),y:36+((j/cn|0)+.5)*(h-80)/rn+rnd(-8,8),vx:rnd(6,13)*(Math.random()<.5?-1:1),vy:rnd(-7,7),s:Math.random()*6}));T_={x:50,y:h/2,f:0,bx:0,by:0};ate=0;hurt=0;if(!i)setQ(L.q);msg(`第 ${i+1} 次救援：画圈捞走塑料！`);const [p,ok]=signal();okk=ok;play=1;pl._s={ring:ring_,get O(){return O},get T(){return T_}};await alive(run,p);pl._s=null;await alive(run,wait(500));msg('捞干净了！');await pause(run,L.ok);prog(i+1,N)}
 low.style.display='';return miss+await askAll(L,run,low,L.waves.length,N)},

/* 5 叠叠堆肥桶 */
async compost(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,340);let ph='hole',H=[0,0,0],La=[],fall=null,hx=0,mix=0,ang=null,sum=0,pt=[],mon=0,gw=0,okk=null,sl=0;const N=10+L.ask.length;
 const B=()=>{const bw=Math.min(C.w*.46,250),bh=C.h*.58;return{x:C.w/2,y:C.h-bh-26,w:bw,h:bh}};
 const hole=()=>{const i=H.indexOf(0);if(i>=0){H[i]=1;sfx('zap');if(H.every(Boolean))okk()}};
 const mid=()=>{const b=B();return[b.x,b.y+b.h*.6]};const stir=d=>{if(ph!=='stir')return;sum+=Math.abs(d);mix=Math.min(1,sum/(Math.PI*2*4));if(mix>=1){ph='wait';okk()}};
 drag(run,pl,e=>{const [x,y]=C.at(e),b=B();if(ph==='hole'){const i=[0,1,2].find(i=>!H[i]&&Math.hypot(x-(b.x+(i-1)*b.w*.3),y-(b.y+b.h))<42);if(i!==undefined){H[i]=1;sfx('zap');if(H.every(Boolean))okk()}}const m=mid();ang=Math.atan2(y-m[1],x-m[0])},e=>{if(ph!=='stir')return;const [x,y]=C.at(e),m=mid(),a=Math.atan2(y-m[1],x-m[0]);let d=a-ang;d=Math.atan2(Math.sin(d),Math.cos(d));ang=a;if(Math.hypot(x-m[0],y-m[1])>10)stir(d)});
 keysFor(run,{' ':()=>{if(ph==='hole')hole();else stir(.5)}});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,b=B(),lh=b.h*.8/6;box(g,0,0,w,h,0,'#c3f0ff');im(g,'sun',46,44,70);ell(g,w*.2,h*.72,w*.6,h*.2,'#a9dd7c');box(g,0,h*.72,w,h,0,'#8bcf5f');
  box(g,b.x-b.w/2,b.y,b.w,b.h,14,'#ffffff70');const sh=1-.35*mon/3;La.forEach((k,i)=>{const c=L.mat[k];box(g,b.x-b.w/2+5,b.y+b.h-(i+1)*lh*sh,b.w-10,lh*sh+1,0,c[2]);g.save();g.beginPath();g.rect(b.x-b.w/2+5,b.y+b.h-(i+1)*lh*sh,b.w-10,lh*sh);g.clip();g.globalAlpha=1-mix;for(let j=0;j<5;j++)im(g,c[0],b.x-b.w/2+(j+.5)*b.w/5,b.y+b.h-(i+.55)*lh*sh,lh*1.7);g.restore()});
  if(mix){g.globalAlpha=mix*.95;box(g,b.x-b.w/2+5,b.y+b.h-La.length*lh*sh,b.w-10,La.length*lh*sh,0,mon>=3?'#4a2e18':'#7a5230');g.globalAlpha=1;for(let j=0;j<9;j++)dot(g,b.x-b.w*.42+(j*47%(b.w*.84)),b.y+b.h-12-(j*31%(La.length*lh*sh-20)),4,'#a8703a')}
  if(ph==='stir'||ph==='wait'&&mon<3){const m=mid(),a=sum||n*0;const X=m[0]+Math.cos(a)*b.w*.26,Y=m[1]+Math.sin(a)*b.h*.16;lineTo(g,[[X+26,b.y-46],[X,Y]],'#a8703a',14);ell(g,X,Y,16,10,'#8a5a3a');if(ph==='stir'){g.strokeStyle='#ffd43b';g.lineWidth=8;g.setLineDash([18,12]);g.beginPath();g.ellipse(m[0],m[1],b.w*.33,b.h*.22,0,0,7);g.stroke();g.setLineDash([]);lab(g,w/2,26,`搅拌 ${Math.round(mix*100)}%`,'#fff','#32204a',20)}}
  lineTo(g,[[b.x-b.w/2,b.y-6],[b.x-b.w/2,b.y+b.h],[b.x+b.w/2,b.y+b.h],[b.x+b.w/2,b.y-6]],'#4dabf7',9);for(let i=0;i<3;i++){const X=b.x+(i-1)*b.w*.3,Y=b.y+b.h;if(H[i])dot(g,X,Y,8,'#fff');else{dot(g,X,Y,13+Math.sin(n*5)*3,'#e5484d');dot(g,X,Y,6,'#fff')}}
  if(ph==='seq'){const Y=b.y+b.h*.2;g.setLineDash([10,7]);lineTo(g,[[b.x+b.w/2+6,Y],[b.x+b.w/2+34,Y]],'#e5484d',4);g.setLineDash([]);if(w-b.x-b.w/2>90)lab(g,b.x+b.w/2+66,Y,'八分满','#e5484d','#fff',16);hx=Math.sin(n*1.35)*(w/2-54);const X=w/2+hx;g.fillStyle='#ffc93c';g.beginPath();g.moveTo(X-42,8);g.lineTo(X+42,8);g.lineTo(X+15,50);g.lineTo(X+15,66);g.lineTo(X-15,66);g.lineTo(X-15,50);g.fill();const ok=Math.abs(hx)<b.w*.4;dot(g,X,24,9,ok?'#12a594':'#fff')
   if(fall){fall.v+=dt*900;fall.y+=fall.v*dt;im(g,L.mat[fall.k][0],fall.x,fall.y,76);const ty=fall.in?b.y+b.h-(La.length+.5)*lh:h-30;if(fall.y>=ty){const f=fall;fall=null;if(f.in){La.push(f.k);sfx('coin')}else{sfx('bad');msg('没对准！等漏斗来到桶的上方，再放。')}okk(f.in)}}}
  if(ph==='sugar'&&sl){sl+=dt;im(g,'sugar',w/2+36,b.y-34,96,-.5);if(sl<2)pt.push([b.x+rnd(-b.w*.35,b.w*.35),b.y-10,0])}pt=pt.filter(p=>(p[2]+=dt)<.5);for(const p of pt)dot(g,p[0],p[1]+p[2]*b.h*.42,4,'#a0522d');
  if(mon){lab(g,w/2,26,`${mon} 个月后`,'#32204a','#ffd43b',22)}if(mon>=3){gw=Math.min(1,gw+dt*.8);for(const s of[-1,1])im(g,'flower',b.x+s*(b.w/2+48),h-26-52*gw,110*gw+1)}});
 setQ(L.hq);btn1(low,'钻一个小孔',hole,'cl');{const [p,ok]=signal();okk=ok;pl._s={ph:'hole',hole};await alive(run,p)}prog(1,N);msg('钻好了！多余的水可以流出去。');await alive(run,wait(1300));
 ph='seq';setQ(L.q);low.innerHTML=`<div class="opts o3">${L.mat.map(m=>`<button class="oi">${icon(m[0])}${m[1]}</button>`).join('')}</div>`;const Bt=[...low.querySelectorAll('button')];let mm=0;
 for(let i=0;i<L.seq.length;i++){const k=L.seq[i],nm=L.mat[k][1];if(i)msg(`第 ${i+1} 层：接着铺什么？`);for(;;){const [p,ok]=signal();okk=ok;Bt.forEach((q,j)=>q.onclick=()=>{if(fall)return;if(j!==k){mm++;kick(q);sfx('bad');msg(`顺序是：树枝和落叶、土壤、厨余。现在轮到${nm}！`);nudge();return}const b=B();fall={k,x:C.w/2+hx,y:70,v:60,in:Math.abs(hx)<b.w*.44}});pl._s={ph:'seq',k,Bt,get over(){return Math.abs(hx)<B().w*.36&&!fall}};if(await alive(run,p))break}pl._s=null;prog(2+i,N)}
 miss+=Math.min(2,mm);low.innerHTML='';msg('八分满啦！');await alive(run,wait(700));ph='sugar';setQ(L.sg);await alive(run,new Promise(r=>btn1(low,'撒红糖',r)));low.innerHTML='';sl=.01;sfx('split');msg('红糖提供养分，促进发酵。');await alive(run,wait(2400));prog(8,N);
 ph='stir';setQ(L.st);low.style.display='none';{const [p,ok]=signal();okk=ok;pl._s={ph:'stir',stir};await alive(run,p)}pl._s=null;low.style.display='';prog(9,N);sfx('good');msg('每个星期加水、搅拌一次。');for(let i=1;i<=3;i++){await alive(run,wait(850));mon=i;sfx('coin')}
 msg(L.done);setQ(L.done);msg('有机肥料完成！');await pause(run,'');await alive(run,new Promise(r=>{const f=()=>voEnd?setTimeout(f,300):r();f()}));await alive(run,wait(1200));prog(10,N);return miss+await askAll(L,run,low,10,N)},

/* 6 5R飞镖转盘 */
async dart(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,470,330);let rot=0,sp=1,d=null,R=L.rounds[0],okk=null,hit=-1,ready=0,ht=0;const N=L.rounds.length,CL=['#7048e8','#f08c00','#2b8a3e','#1098ad','#e03131'],S5=Math.PI*2/5;
 const seg=()=>{const a=((Math.PI/2-rot)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);return Math.floor(a/S5)};const go=()=>{if(!ready||d)return;d={t:0};sfx('zap')};
 pl.onpointerdown=go;keysFor(run,{' ':go});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,tl=h>w*1.05,r=tl?Math.min(w*.4,h*.29):Math.min(h*.4,w*.3),cx=tl?w/2:w*.35,cy=tl?h*.55:r+10,by=tl?h-40:h-36;box(g,0,0,w,h,0,'#3b1a55');for(let i=0;i<14;i++)dot(g,(i*97)%w,(i*59)%h,3,'#ffe06680');rot+=dt*.6*sp;ht+=dt;
  dot(g,cx,cy,r+9,'#ffc93c');for(let i=0;i<5;i++){g.fillStyle=CL[i];g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,rot+i*S5,rot+(i+1)*S5);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();if(hit===i){g.globalAlpha=.35+.3*Math.sin(n*10);g.fillStyle='#fff';g.fill();g.globalAlpha=1}}for(let i=0;i<5;i++){const a=rot+(i+.5)*S5;lab(g,cx+Math.cos(a)*r*.62,cy+Math.sin(a)*r*.62,RN[i],null,'#fff',r*.185)}dot(g,cx,cy,r*.2,'#fff');lab(g,cx,cy,'5R',null,'#7048e8',r*.2);
  let y=by;if(d&&!d.s){d.t+=dt*5;y=by-(by-(cy+r*.8))*Math.min(1,d.t);if(d.t>=1){d.s=1;sp=0;okk(seg())}}else if(d)y=cy+r*.8;if(!d&&ready){g.globalAlpha=.5;g.setLineDash([8,10]);lineTo(g,[[cx,by-36],[cx,cy+r+12]],'#fff',4);g.setLineDash([]);g.globalAlpha=1}im(g,'dart',cx,y,d?62:74);
  const X=tl?w/2:w*.82,Y=tl?h*.12:h*.42,z=tl?Math.min(h*.19,130):Math.min(w*.27,h*.5,170);box(g,X-z*.62,Y-z*.62,z*1.24,z*1.24,22,'#fff');im(g,R[0],X,Y,z);if(hit>=0){if(tl)lab(g,X,Y+z*.62,RN[hit]+' '+RE[hit],CL[hit],'#fff',20);else{lab(g,X,Y+z*.62+20,RN[hit],CL[hit],'#fff',22);lab(g,X,Y+z*.62+52,RE[hit],CL[hit],'#fff',19)}}});
 for(let i=0;i<N;i++){R=L.rounds[i];setQ(R[2]);let first=1;btn1(low,'发射！',go,'stop');for(;;){d=null;sp=1;hit=-1;ready=1;const [p,ok]=signal();okk=ok;pl._s={go,seg,get rot(){return rot},R,get busy(){return !!d}};const k=await alive(run,p);ready=0;pl._s=null;if(k===R[1]){hit=k;break}if(first)miss++;first=0;sfx('bad');msg(`射中了“${RN[k]}”，不对哦。再想一想！`);nudge();await alive(run,wait(1200))}
  low.firstChild.disabled=true;sfx('good');msg(R[3]);prog(i+1,N);await pause(run,R[3])}
 return Math.ceil(miss*.7)},

/* 7 合成再造厂：相同的拖在一起 */
async merge(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,480,330);const M=L.m,KS=Object.keys(M);let G_=Array(16).fill(null),sel=-1,dr=null,done={},fx=[],okk=null,play=0,vq=Promise.resolve(),mm=0;const N=8+L.bad.length+2+L.ask.length,tot=()=>prog(cnt,N);let cnt=0;
 const Q=[...shuf([...KS.flatMap(k=>Array(4).fill(0).map(()=>({k,t:0}))),...L.bad.map(b=>({bad:b}))])];
 // 开局一定有一对相同的废物
 const geo=()=>{const w=C.w,h=C.h,tl=h>w*1.02,u=tl?Math.min((w-16)/4,(h*.72)/4):Math.min((h-16)/4,(w*.62)/4);return tl?{u,x:(w-4*u)/2,y:8,bx:[8,8+4*u+10,w*.36,h-4*u-26],sh:[w*.4,8+4*u+10,w*.6-8,h-4*u-26]}:{u,x:8,y:(h-4*u)/2,bx:[4*u+24,h*.6,w-4*u-34,h*.4-10],sh:[4*u+24,8,w-4*u-34,h*.6-18]}};
 const ic=o=>o.bad?o.bad[0]:M[o.k][o.t][0],nm=o=>o.bad?o.bad[1]:M[o.k][o.t][1],same=(a,b)=>a&&b&&!a.bad&&!b.bad&&a.k===b.k&&a.t===b.t;
 const spawn=()=>{const e=G_.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!Q.length||!e.length)return;G_[pick(e)]={...Q.shift(),b:0}},pair=()=>G_.some((a,i)=>G_.some((b,j)=>j>i&&same(a,b)));const fill=()=>{let k=0;while(Q.length&&k++<16&&(!pair()||G_.filter(Boolean).length<9))spawn()};
 const speak=t=>{vq=vq.then(()=>alive(run,say(t)))};
 const act=(i,j)=>{sel=-1;const a=G_[i];if(!play||!a||i===j)return;if(j==='box'){if(a.bad){G_[i]=null;fx.push({k:ic(a),t:0,to:1});sfx('good');msg(nm(a)+'分出来了！');speak(L.out);cnt++;tot();fill()}else{mm++;sfx('bad');msg(nm(a)+'可以循环再造，不用丢！')}return chk()}
  const b=G_[j];if(!b){G_[j]=a;G_[i]=null;sfx('tap');return}if(!same(a,b)){sfx('bad');if(a.bad||b.bad){mm++;msg((a.bad?nm(a):nm(b))+'不能混进来，拖到红色箱子！')}else{if(a.k!==b.k)mm++;msg(a.k===b.k?'材料要和材料合在一起！':'不一样的废物，不能合在一起！')}return}
  G_[i]=null;const t=a.t+1;cnt++;tot();if(t===2){G_[j]=null;done[a.k]=1;fx.push({k:M[a.k][2][0],t:0,to:2,j});sfx('win');msg('做出'+M[a.k][2][1]+'了！');speak(L.t[a.k])}else{G_[j]={k:a.k,t,b:1};sfx('coin');msg(`${M[a.k][0][1]} + ${M[a.k][0][1]} = ${M[a.k][1][1]}`)}fill();chk()};
 const chk=()=>{if(play&&KS.every(k=>done[k])&&!G_.some(Boolean)&&!Q.length){play=0;okk()}};
 const cell=e=>{const [x,y]=C.at(e),o=geo(),b=o.bx;if(x>b[0]&&x<b[0]+b[2]&&y>b[1]&&y<b[1]+b[3])return'box';const c=Math.floor((x-o.x)/o.u),r=Math.floor((y-o.y)/o.u);return c>=0&&c<4&&r>=0&&r<4?r*4+c:null};
 drag(run,pl,e=>{const c=cell(e);dr={i:c,s:C.at(e),p:C.at(e),m:0}},e=>{if(!dr)return;dr.p=C.at(e);if(Math.hypot(dr.p[0]-dr.s[0],dr.p[1]-dr.s[1])>14)dr.m=1},e=>{const d=dr;dr=null;if(!d)return;const c=cell(e);if(d.m){if(typeof d.i==='number'&&G_[d.i]&&c!==null)act(d.i,c)}else if(sel>=0&&c!==null&&c!==sel)act(sel,c);else if(typeof c==='number'&&G_[c]){sel=sel===c?-1:c;sfx('tap')}});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo(),u=o.u;box(g,0,0,w,h,0,'#dbe4ff');for(let i=0;i<16;i++)box(g,o.x+(i%4)*u+3,o.y+(i/4|0)*u+3,u-6,u-6,14,sel===i?'#ffd43b':'#ffffffc0');
  const [a,b,c,d]=o.sh;box(g,a,b,c,d,16,'#fff');lab(g,a+c/2,b+16,'新物品',null,'#7048e8',17);const s=Math.min(c/2,(d-28)/2);KS.forEach((k,i)=>{const X=a+c/2+(i%2-.5)*s,Y=b+28+(d-28)/2+((i/2|0)-.5)*s;g.globalAlpha=done[k]?1:.14;im(g,M[k][2][0],X,Y,s*.86);g.globalAlpha=1;if(!done[k])lab(g,X,Y,'？',null,'#adb5bd',26)});
  const q=o.bx;box(g,...q,16,'#ffe3e3');g.strokeStyle='#e03131';g.lineWidth=6;g.beginPath();g.roundRect(q[0]+3,q[1]+3,q[2]-6,q[3]-6,14);g.stroke();lab(g,q[0]+q[2]/2,q[1]+q[3]/2-14,'不能混进来',null,'#c92a2a',Math.min(20,q[2]/6));lab(g,q[0]+q[2]/2,q[1]+q[3]/2+14,'拖到这里',null,'#c92a2a',15);
  const T=(v,x,y,z=1)=>{im(g,ic(v),x,y-u*.09,u*.68*z);lab(g,x,y+u*.36,nm(v),null,'#32204a',Math.min(u*.19,17))};G_.forEach((v,i)=>{if(!v||dr&&dr.m&&dr.i===i)return;v.b=(v.b||0)+dt;T(v,o.x+(i%4+.5)*u,o.y+((i/4|0)+.5)*u,Math.min(1,.3+v.b*4))});
  if(dr&&dr.m&&G_[dr.i]){box(g,dr.p[0]-u/2,dr.p[1]-u/2,u,u,14,'#fff3bfd0');T(G_[dr.i],...dr.p)}
  fx=fx.filter(f=>(f.t+=dt)<1.1);for(const f of fx){const t=Math.min(1,f.t*1.2),S=f.to===2?[o.x+(f.j%4+.5)*u,o.y+((f.j/4|0)+.5)*u]:[q[0]+q[2]/2,q[1]+q[3]/2],E=f.to===2?[a+c/2,b+d/2]:S;g.globalAlpha=1-t*t;im(g,f.k,S[0]+(E[0]-S[0])*t,S[1]+(E[1]-S[1])*t,f.to===2?u*(1+t):u*(1-t*.7));g.globalAlpha=1}});
 fill();setQ(L.q);vq=new Promise(r=>{const f=()=>voEnd?setTimeout(f,250):r();setTimeout(f,60)});const [p,ok]=signal();okk=ok;play=1;pl._s={act,get G(){return G_},same};await alive(run,p);pl._s=null;await alive(run,vq);await alive(run,wait(900));low.style.display='';
 return Math.min(3,Math.ceil(mm/2))+await askAll(L,run,low,N-L.ask.length,N)},

/* 8 推箱子处理厂 */
async push(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,320);let W=[],P=[1,1],B=[],F={},H=[],on=0,okk=null,fc=0,an=0,from=null,shk=null,hop=0;const N=L.maps.length+L.ask.length,DD={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]};
 const load=m=>{W=m.map(r=>[...r]);B=[];F={};H=[];W.forEach((r,y)=>r.forEach((c,x)=>{if(c==='@'){P=[x,y];r[x]=' '}else if('crbl'.includes(c)&&c!==' '){B.push({k:c,x,y});r[x]=' '}else if('CRBL'.includes(c)){F[x+','+y]=c;r[x]=' '}}));B.forEach(b=>b.d=0)};
 const move=k=>{if(!on)return;const [dx,dy]=DD[k],x=P[0]+dx,y=P[1]+dy;if(dx)fc=dx;if(W[y][x]==='#')return sfx('tap');const b=B.find(b=>!b.d&&b.x===x&&b.y===y);if(b){const X=x+dx,Y=y+dy;if(W[Y][X]==='#'||B.some(q=>!q.d&&q.x===X&&q.y===Y)){msg('推不动！换一个方向吧。');sfx('tap');return}const f=F[X+','+Y];if(f&&f!==b.k.toUpperCase()){miss++;shk=[b,.5];sfx('bad');msg(`${L.cr[b.k][1]}，不是送去${L.pl[f][1]}哦！`);say(L.no);return}
   H.push([[...P],B.map(q=>({...q}))]);b.px=b.x;b.py=b.y;b.x=X;b.y=Y;b.an=1;if(f){b.d=1;b.dt=0;sfx('good');msg(`${L.cr[b.k][1]}送到${L.pl[f][1]}了！`)}else sfx('split')}else{H.push([[...P],B.map(q=>({...q}))]);sfx('tap')}
  from=[...P];P=[x,y];an=1;if(B.every(q=>q.d)){on=0;okk()}else if(B.some(q=>!q.d&&stuck(q)))msg('箱子卡在角落了，按“后退”试一试！')};
 const stuck=q=>{const w=(x,y)=>W[y][x]==='#';return!F[q.x+','+q.y]&&(w(q.x-1,q.y)||w(q.x+1,q.y))&&(w(q.x,q.y-1)||w(q.x,q.y+1))};
 const undo=()=>{if(!on||!H.length)return;const [p,b]=H.pop();P=p;B=b;an=0;B.forEach(q=>q.an=0);sfx('tap');msg('')};
 keysFor(run,{ArrowLeft:()=>move('l'),ArrowRight:()=>move('r'),ArrowUp:()=>move('u'),ArrowDown:()=>move('d'),z:undo,Backspace:undo});
 let s=null;drag(run,pl,e=>s=[e.clientX,e.clientY],e=>{const a=e.clientX-s[0],b=e.clientY-s[1];if(Math.max(Math.abs(a),Math.abs(b))>34){move(Math.abs(a)>Math.abs(b)?a>0?'r':'l':b>0?'d':'u');s=[e.clientX,e.clientY]}});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;box(g,0,0,w,h,0,'#8bcf5f');if(!W.length)return;const c=W[0].length-2,r=W.length-2,u=Math.min((w-12)/(c+.5),(h-10)/(r+.5)),ox=(w-c*u)/2-u,oy=(h-r*u)/2-u,X=x=>ox+(x+.5)*u,Y=y=>oy+(y+.5)*u;box(g,ox+u*.75,oy+u*.75,(c+.5)*u,(r+.5)*u,14,'#7a8f5a');box(g,ox+u,oy+u,c*u,r*u,8,'#f4e3c1');an=Math.max(0,an-dt*8);
  W.forEach((q,y)=>q.forEach((c_,x)=>{if(x<1||y<1||x>c||y>r)return;if(c_==='#'){box(g,X(x)-u/2+1,Y(y)-u/2+1,u-2,u-2,10,'#5c8f3f');im(g,'tree',X(x),Y(y),u*.9)}else if((x+y)%2)box(g,X(x)-u/2,Y(y)-u/2,u,u,0,'#eed9ae')}));
  for(const k in F){const [x,y]=k.split(',').map(Number),f=L.pl[F[k]],dn=B.some(b=>b.d&&b.x===x&&b.y===y);box(g,X(x)-u/2+3,Y(y)-u/2+3,u-6,u-6,12,dn?'#d3f9d8':'#fff');im(g,f[0],X(x),Y(y)-u*.1,u*.76);lab(g,X(x),Y(y)+u*.36,f[1],f[2],'#fff',Math.min(u*.2,18));if(dn)lab(g,X(x)+u*.3,Y(y)-u*.32,'✓','#12a594','#fff',u*.24)}
  if(shk&&(shk[1]-=dt)<=0)shk=null;for(const b of B){let x=X(b.x),y=Y(b.y),z=1;if(b.an&&an>0){x=X(b.x+(b.px-b.x)*an);y=Y(b.y+(b.py-b.y)*an)}if(b.d){b.dt=(b.dt||0)+dt;z=1-b.dt*2.2;if(z<=0)continue}if(shk&&shk[0]===b)x+=Math.sin(n*50)*5;im(g,'cr'+b.k,x,y,u*.94*z);if(!b.d)lab(g,x,y+u*.4,L.cr[b.k][2],'#ffffffe8','#32204a',Math.min(u*.19,18))}
  const px=from&&an>0?X(P[0]+(from[0]-P[0])*an):X(P[0]),py=from&&an>0?Y(P[1]+(from[1]-P[1])*an):Y(P[1]);im(g,'robo',px,py-u*.06-Math.abs(Math.sin(n*3))*2,u*.98,0,fc<0?-1:1)});
 const ID={u:'上',d:'下',l:'左',r:'右'};for(let i=0;i<L.maps.length;i++){load(L.maps[i]);setQ(L.qs[i]);msg('点箭头，或在画面上滑动');low.innerHTML=`<div class="opts pad p6">${['l','u','d','r'].map(k=>`<button data-k="${k}" aria-label="${ID[k]}">${svg('0 0 24 24',ln(ARR[k],'#fff',4))}</button>`).join('')}<button class="un">后退</button><button class="rs">重来</button></div>`;low.querySelectorAll('[data-k]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();move(b.dataset.k)};b.onclick=e=>{if(!e.detail)move(b.dataset.k)}});low.querySelector('.un').onclick=undo;low.querySelector('.rs').onclick=()=>{if(on){load(L.maps[i]);an=0;sfx('tap');msg('重新开始！')}};
  const [p,ok]=signal();okk=ok;on=1;pl._s={move,map:L.maps[i],get P(){return P},get B(){return B},get on(){return on}};await alive(run,p);pl._s=null;low.innerHTML='';await alive(run,wait(700));msg('全部送到了！');sfx('win');await pause(run,pick(PRAISE));prog(i+1,N)}
 return Math.min(4,miss)+await askAll(L,run,low,L.maps.length,N)},

/* 9 后果翻翻书 */
async flip(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('fbw');const N=L.rounds.length;
 for(let i=0;i<N;i++){const R=L.rounds[i],ot=L.rounds.filter(r=>r!==R),ph=shuf([R.ph,...shuf(ot).slice(0,3).map(r=>r.ph)]),ef=shuf([R.e,...shuf(ot).slice(0,3).map(r=>r.e)]);let a=ph[0]===R.ph?1:0,b=ef[0]===R.e?1:0;setQ(R.q);
  const A=k=>`<button class="ar" data-r="${k}" data-d="-1" aria-label="上一张">${svg('0 0 24 24',ln(ARR.l,'#fff',4))}</button>`,Z=k=>`<button class="ar" data-r="${k}" data-d="1" aria-label="下一张">${svg('0 0 24 24',ln(ARR.r,'#fff',4))}</button>`;
  pl.innerHTML=`<div class="fb"><div class="f1"><em>原因</em>${icon(R.k)}<b>${R.n}</b></div><div class="f2r" data-row="0">${A(0)}<div class="pp"></div>${Z(0)}</div><div class="f3r" data-row="1">${A(1)}<div class="pp"></div>${Z(1)}</div></div>`;const V_=[...pl.querySelectorAll('.pp')];
  const draw=(k,d)=>{const e=V_[k];e.innerHTML=k?`<em>后果</em><b>${ef[b]}</b>`:`<em>照片</em><img src="photos/${ph[a]}.jpg" alt="${PHOTOS[ph[a]].n}" draggable="false"><b>${PHOTOS[ph[a]].n}</b>`;if(d)kick(e,d>0?'fr1':'fl1')};draw(0);draw(1);let on=1;const mv=(k,d)=>{if(!on)return;if(k)b=(b+d+4)%4;else a=(a+d+4)%4;sfx('tap');draw(k,d)};
  pl.querySelectorAll('.ar').forEach(q=>q.onclick=()=>mv(+q.dataset.r,+q.dataset.d));V_.forEach((e,k)=>{let x=null;e.onpointerdown=v=>x=v.clientX;e.onpointerup=e.onpointercancel=e.onpointerleave=v=>{if(x!==null&&Math.abs(v.clientX-x)>28)mv(k,v.clientX<x?1:-1);x=null}});
  let first=1;for(;;){await alive(run,new Promise(r=>{btn1(low,'配对！',r);pl._s={mv,R,get a(){return ph[a]},get b(){return ef[b]}}}));const x=ph[a]===R.ph,y=ef[b]===R.e;if(x&&y)break;if(first)miss++;first=0;sfx('bad');if(!x)kick(V_[0]);if(!y)kick(V_[1]);msg(x?'照片对了！后果还要再翻一翻。':y?'后果对了！照片还要再翻一翻。':'照片和后果都不对，继续翻！');nudge()}
  on=0;pl._s=null;low.innerHTML='';pl.firstChild.classList.add('ok');sfx('good');msg(R.why);prog(i+1,N);await pause(run,R.why)}
 return miss},

/* 10 瓶子保龄球 */
async bowl(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,300);const N=L.n,P0=[[0,1],[-.34,.55],[.34,.55],[-.68,.1],[0,.1],[.68,.1]];let ph='idle',ball=null,pins=[],aim=0,okk=null,sc=[],pop=null,sn=0;
 const set=()=>pins=P0.map(([x,y])=>({x,y,f:0,vx:0,vy:0,r:0}));set();
 const roll=()=>{if(ph!=='aim')return;ph='roll';ball={t:0,x:aim};sfx('zap')};pl.onpointerdown=roll;keysFor(run,{' ':roll});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,ty=h*.26,by=h-34,tw=Math.min(w*.32,170),bw=Math.min(w*.8,400);const pos=(x,t)=>{const k=t*t*.35+t*.65,y=ty+(by-ty)*k,ww=tw+(bw-tw)*k;return[w/2+x*ww/2,y,ww/bw]};
  box(g,0,0,w,h,0,'#4a2a7a');for(let i=0;i<10;i++)dot(g,(i*83)%w,50+(i*41)%(h*.5),4,'#ffe06690');g.fillStyle='#343a40';g.beginPath();g.moveTo(w/2-tw*.68,ty);g.lineTo(w/2+tw*.68,ty);g.lineTo(w/2+bw*.62,h);g.lineTo(w/2-bw*.62,h);g.fill();g.fillStyle='#f3c98b';g.beginPath();g.moveTo(w/2-tw/2,ty);g.lineTo(w/2+tw/2,ty);g.lineTo(w/2+bw/2,h);g.lineTo(w/2-bw/2,h);g.fill();for(const x of[-.5,0,.5]){const a=pos(x,0),b=pos(x,1);lineTo(g,[[a[0],a[1]],[b[0],b[1]]],'#e0b27a',2)}
  const s=(w-16)/N;for(let i=0;i<N;i++){box(g,8+i*s+2,6,s-4,34,8,'#ffffff30');if(sc[i]!==undefined)lab(g,8+i*s+s/2,24,sc[i]===6?'全中':sc[i]+'',null,sc[i]===6?'#ffd43b':'#fff',sc[i]===6?16:20)}
  if(ph==='aim'){sn+=dt;aim=Math.sin(sn*1.9)*.8;const a=pos(aim,1);g.globalAlpha=.9;arw(g,a[0],a[1]-34,w/2+aim*tw*.5,ty+44,'#e5484d',11);g.globalAlpha=1}
  for(const p of pins){if(p.f){p.x+=p.vx*dt;p.h=(p.h||0)+p.vy*dt;p.vy-=dt*4;p.r+=p.vr*dt;p.a=(p.a??1)-dt*.8}}const pz=tw*.52;
  const drawBall=()=>{if(!ball)return;const [x,y,k]=pos(ball.x,1-ball.t);im(g,'bowl',x,y-22*k,84*k+8,ball.t*14)};
  for(const p of[...pins].sort((a,b)=>a.y-b.y)){if((p.a??1)<=0)continue;const Y=ty+p.y*tw*.3+pz*.1;g.globalAlpha=Math.max(0,p.a??1);im(g,'pin',w/2+p.x*tw*.5,Y-pz*.35-(p.h||0)*70,pz,p.r);g.globalAlpha=1}drawBall();
  if(ball){ball.t+=dt*.85;if(ball.g)ball.x+=(ball.g*1.16-ball.x)*Math.min(1,dt*4);if(ball.t>=.94&&!ball.h){ball.h=1;let c=0;if(!ball.g){const o=Math.abs(ball.x);c=o<.17?6:o<.36?5:o<.58?4:3;const od=[...pins].sort((a,b)=>Math.abs(a.x-ball.x)-Math.abs(b.x-ball.x));od.slice(0,c).forEach(p=>{p.f=1;p.vx=rnd(-1.6,1.6)+(p.x-ball.x);p.vy=rnd(1,2.6);p.vr=rnd(-9,9)});sfx('split');sfx('coin')}pop=[c,0];okk(c)}if(ball.t>1.05)ball=null}
  if(ph==='aim'||ph==='idle'){const a=pos(ph==='aim'?aim*0:0,1);im(g,'bowl',a[0],a[1]-14,84)}
  if(pop&&(pop[1]+=dt)<1.8)lab(g,w/2,h*.56,pop[0]===6?'全中！':pop[0]?`撞倒 ${pop[0]} 个！`:'掉进沟里了','#e5484d','#fff',pop[0]===6?44:30)});
 const Qs=shuf(QUIZ).slice(0,N);let tot=0;
 for(let i=0;i<N;i++){const Q=Qs[i],o=shuf([Q.a,...Q.x]);set();ph='idle';pop=null;setQ(Q.q);low.innerHTML=`<div class="opts o3">${o.map(t=>`<button>${t}</button>`).join('')}</div>`;const Bt=[...low.querySelectorAll('button')],k=await alive(run,new Promise(r=>Bt.forEach((b,j)=>b.onclick=()=>r(j)))),right=o[k]===Q.a;Bt.forEach(b=>b.disabled=true);Bt[o.indexOf(Q.a)].classList.add('y');hush();let c=0;
  if(right){sfx('good');msg('答对了！看准中间，滚球！');await alive(run,wait(800));sn=Math.random()*3;const [p,ok]=signal();okk=ok;ph='aim';btn1(low,'滚球！',roll,'stop');pl._s={roll,get aim(){return aim},get ph(){return ph}};c=await alive(run,p);pl._s=null;low.innerHTML=''}
  else{miss++;Bt[k].classList.add('n');sfx('bad');msg('正确答案是：'+Q.a);const [p,ok]=signal();okk=ok;ph='roll';ball={t:0,x:0,g:k%2?1:-1};await alive(run,p)}
  sc[i]=c;tot+=c;msg(Q.why);if(c===6)sfx('win');await alive(run,wait(900));await pause(run,Q.why);prog(i+1,N)}
 set();ph='idle';low.innerHTML='';msg(`你一共撞倒了 ${tot} 个瓶子！`);confetti();await pause(run,L.win);return miss}
};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
