{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('xingxidamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('xingxidamaoxian',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#2b1055"/><stop offset=".6" stop-color="#7b2cbf"/><stop offset="1" stop-color="#f783ac"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${skyS(1200,420,150,5)}${fl('gal2',560,235,.8)}${fl('gell',1120,90,.7)}${fl('clus',330,430,.7)}${fl('neb',90,415,.8)}${pa('M0 520q300-60 600-14t600-20v80H0z','#5a189a')}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#3c1874"/>${skyS(1000,220,90,17)}<rect y="222" width="1000" height="78" fill="#7b2cbf"/>${[[60,250],[320,270],[620,246],[880,268]].map(([x,y])=>el(x,y,50,9,'#5a189a')).join('')}<rect y="220" width="1000" height="9" fill="#c77dff"/>`,
`<rect width="1000" height="300" fill="#0b4a57"/>${skyS(1000,220,90,29)}<rect y="222" width="1000" height="78" fill="#12806f"/>${[[90,262],[380,250],[660,272],[930,250]].map(([x,y])=>el(x,y,46,9,'#0b5a49')).join('')}<rect y="220" width="1000" height="9" fill="#3bc9a5"/>`];
const FLO=[fl('gal2',185,52,.42)+fl('gell',560,66,.42)+fl('girr',800,60,.45)+fl('tele',400,232,.42)+fl('hOn',800,240,.4),fl('gside',190,60,.55)+fl('sol',560,62,.55)+fl('alien',400,232,.42)+fl('flag',215,228,.4)+fl('rock',800,66,.42)+fl('alien3',600,236,.4)];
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

const DECO=[svg('0 0 1000 700',`${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#9d6be0','opacity=".45"')}<g opacity=".3">${fl('gal',60,190,.9)}${fl('gell',940,230,1)}${fl('girr',925,520,.9)}${fl('clus',70,510,.8)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`${skyS(1000,600,80,51)}<g opacity=".32">${fl('gal',60,190,.9)}${fl('rock',935,230,.9)}${fl('earth',80,540,.7)}${fl('sat',930,540,.8)}</g>${pa('M0 700v-50q170-40 340-6t330-4 330 0v60z','#12806f')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`<h2>真实照片馆</h2><button class="tool x" aria-label="关闭">${ui('x')}</button><p>点一下照片，放大看清楚！</p>${gs.map(g=>`<h3>${g}</h3><div class="pg">${Object.keys(PHOTOS).filter(k=>PHOTOS[k].g===g).map(pcard).join('')}</div>`).join('')}<details><summary>照片出处</summary><ul>${Object.values(PHOTOS).map(p=>`<li><b>${p.n}</b>：${p.by}，《${p.sp}》，<a href="${p.url}" target="_blank" rel="noopener">${p.src}</a>，${p.lic}</li>`).join('')}</ul><p>每张照片的授权写在后面：CC BY 和 CC BY-SA 的照片可以使用，但要注明作者（<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY 说明</a>，<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans" target="_blank" rel="noopener">CC BY-SA 说明</a>）；公有领域的照片可以自由使用。所有照片都经过裁剪和缩放。CC BY-SA 的照片，裁剪后的版本也用相同的授权。</p></details>`;
 bindPh(b);$('#gal').classList.add('on');b.querySelector('.x').onclick=()=>$('#gal').classList.remove('on')};
function intro(cs,L){return new Promise(done=>{const T=$('#talk');let k=0;const run=RUN;
 const end=()=>{T.classList.remove('on');hush();done()};
 const draw=()=>{const c=cs[k];T.querySelector('.fit').innerHTML=c.art==='robot'?ship():ART[c.art]();const s=T.querySelector('.fit>svg');s.classList.remove('ship');photos(T.querySelector('.fit'),c.ph);
  T.querySelector('.bubble div').textContent=c.t;$('#dots').innerHTML=cs.map((_,q)=>`<i class="${q<k?'d':q===k?'n':''}"></i>`).join('');$('#dots').setAttribute('aria-label',`讲解第${k+1}页，共${cs.length}页`);$('#tkPrev').style.visibility=k?'visible':'hidden';$('#tkNext').textContent=k===cs.length-1?'开始游戏':'下一页';
  const at=k;say(c.t).then(async full=>{if(!full)return;await wait(c.ph?1800:900);while($('#pv').classList.contains('on'))await wait(300);if(run===RUN&&T.classList.contains('on')&&k===at&&k<cs.length-1&&!voEnd){k++;draw()}})};
 $('#tkNext').onclick=()=>{sfx('tap');if(k===cs.length-1)end();else{k++;draw()}};$('#tkPrev').onclick=()=>{sfx('tap');k--;draw()};$('#skip').onclick=()=>{sfx('tap');end()};
 T.classList.add('on');draw()})}
function result(L,st){sfx(st?'win':'bad');if(st)confetti();const all=nextLevel()<0,b=$('#res .box'),last=cur===LEVELS.length-1;
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'小小天文学家诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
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
const askAll=async(L,run,low,n0,N,st=1)=>{let m=0;for(let i=0;i<L.ask.length;i++){const z=L.ask[i],k=z.ph;$('.qph')?.remove();if(k)$('#stage .pl').insertAdjacentHTML('beforeend',`<img class="qph" src="photos/${k}.jpg" alt="题目的照片">`);setQ(z.q);m+=await quiz3(run,low,z);prog(n0+(i+1)*st,N)}return m};
const ell=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const lineTo=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const btn1=(low,t,f,c='')=>{low.innerHTML=`<button class="big act1 ${c}">${t}</button>`;const b=low.firstChild;if(f)b.onclick=f;return b};
// 画布里用的照片，和放大的图标
const phI={};const phImg=k=>phI[k]||(phI[k]=(()=>{const d=document.createElement('div');d.innerHTML=`<img src="photos/${k}.jpg" alt="">`;return d.firstChild})());
const bigI={};const imgB=k=>bigI[k]||(bigI[k]=Object.assign(new Image(),{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 140 140">${IC[k]}</svg>`)}));
const imB=(g,k,x,y,z,rot=0,sy=1)=>{const i=imgB(k);if(!i.complete||!i.naturalWidth)return;g.save();g.translate(x,y);g.scale(1,sy);g.rotate(rot);g.drawImage(i,-z/2,-z/2,z,z);g.restore()};
const STR=(()=>{const r=rng(99);return Array.from({length:110},()=>[r(),r(),.7+r()*1.8,PAL[r()*5|0],r()*6])})();
const space=(g,w,h,n,c='#2b1055',a='#7b2cbf',b='#0c8599')=>{box(g,0,0,w,h,0,c);g.globalAlpha=.3;dot(g,w*.12,h*.88,h*.42,a);dot(g,w*.92,h*.1,h*.4,b);g.globalAlpha=1;for(const s of STR){g.globalAlpha=.45+.4*Math.sin(n*1.6+s[4]);dot(g,s[0]*w,s[1]*h,s[2],s[3])}g.globalAlpha=1};
const ringS=(g,x,y,r,c,w=6,d)=>{g.save();if(d)g.setLineDash(d);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.restore()};
const G={
/* 1 引力大漩涡：按住产生引力 */
async gravity(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,480,330),ND=L.need,cnt=[0,0,0];let O=[],P=[C.w/2,C.h/2],on=0,got=[],play=0,okk=null,fin=0,hurt=0,sp=0;const TOT=ND.reduce((a,n)=>a+n[2],0),N=TOT+L.ask.length*6;
 const add=()=>{const lack=[0,1,2].filter(i=>cnt[i]+O.filter(o=>o.t===i).length<ND[i][2]+1&&cnt[i]<ND[i][2]),ns=O.filter(o=>o.t===3).length;let t=ns<2&&Math.random()<.3?3:lack.length?pick(lack):-1;if(t<0)return;const e=Math.random()*4|0,w=C.w,h=C.h,x=e===0?-20:e===1?w+20:rnd(0,w),y=e===2?34:e===3?h+20:rnd(40,h),a=Math.atan2(h/2+rnd(-90,90)-y,w/2+rnd(-140,140)-x),v=rnd(16,34);O.push({t,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6})};
 drag(run,pl,e=>{on=1;P=C.at(e)},e=>{P=C.at(e)},()=>{on=0});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;space(g,w,h,n);if(play&&O.length<13&&(sp-=dt)<0){sp=.12;add()}if(hurt>0)hurt-=dt;
  if(on&&play)for(let i=0;i<3;i++){const r=((n*-50+i*44)%132+132)%132;g.globalAlpha=r/160;ringS(g,P[0],P[1],r+16,hurt>0?'#ff6b6b':'#ffe066',5)}g.globalAlpha=1;
  const k=got.length/TOT;if(fin<1&&got.length){g.globalAlpha=Math.min(.8,k);imB(g,'galtop',P[0],P[1],50+k*150,-n*.4);g.globalAlpha=1}
  if(!fin)for(const q of got){q.a-=dt*(2.2-q.d*.012);q.d+=(q.D-q.d)*dt*2;im(g,q.k,P[0]+Math.cos(q.a)*q.d,P[1]+Math.sin(q.a)*q.d,16)}
  for(const o of O){if(play&&on){const dx=P[0]-o.x,dy=P[1]-o.y,d=Math.hypot(dx,dy)||1,a=Math.min(620,2.1e6/(d*d+1800));o.vx+=(dx/d*a-dy/d*a*.35)*dt;o.vy+=(dy/d*a+dx/d*a*.35)*dt;const f=Math.exp(-dt*1.1);o.vx*=f;o.vy*=f;if(d<34){if(o.t===3){if(hurt<=0){miss++;hurt=1.4;sfx('bad');msg('别吸到人造卫星！');if(!voEnd)say(L.no)}o.vx=-dx/d*330;o.vy=-dy/d*330}else if(cnt[o.t]<ND[o.t][2]){o.x=-999;o.dead=1;cnt[o.t]++;got.push({k:ND[o.t][0],a:Math.atan2(-dy,-dx),d:34,D:rnd(12,26+k*60)});sfx('coin');prog(got.length,N);msg(ND.map((q,i)=>`${q[1]} ${cnt[i]}/${q[2]}`).join('　'))}else o.dead=1}}
   else{const v=Math.hypot(o.vx,o.vy);if(v>40){o.vx*=.97;o.vy*=.97}}
   o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=dt*.5;if(o.x<-50||o.x>w+50||o.y<-50||o.y>h+50)o.dead=1;const z=o.t===3?70:o.t?50:46;im(g,o.t===3?'sat':ND[o.t][0],o.x,o.y,z,o.t===3?Math.sin(o.r)*.3:Math.sin(o.r)*.2);if(o.t<3&&o.y>50)lab(g,o.x,o.y+34,ND[o.t][1],'#00000070','#fff',13)}O=O.filter(o=>!o.dead);
  if(!fin){const bw=(w-24)/3;ND.forEach((q,i)=>{const x=8+i*(bw+4);box(g,x,8,bw,30,15,'#ffffff28');if(cnt[i])box(g,x,8,Math.max(30,bw*cnt[i]/q[2]),30,15,q[3]);im(g,q[0],x+17,23,28);g.font=`900 16px ${FF}`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#2b1055';const t=`${q[1]} ${cnt[i]}/${q[2]}`;g.strokeText(t,x+bw/2+10,24);g.fillStyle='#fff';g.fillText(t,x+bw/2+10,24)});if(play&&!on&&!got.length){ringS(g,w/2,h/2+10,44+Math.sin(n*4)*7,'#ffe066',6,[12,10]);lab(g,w/2,h/2+10,'按住这里','#ffe066','#32204a',18)}}
  else{fin=Math.min(1,fin+dt*.8);P=[P[0]+(w/2-P[0])*dt*3,P[1]+(h/2-P[1])*dt*3];imB(g,'galtop',P[0],P[1],200+fin*Math.min(w,h)*.42,-n*.35)}
  if(play&&got.length>=TOT){play=0;okk()}});
 setQ(L.q);const [p,ok]=signal();okk=ok;play=1;pl._s={go(){const o=O.find(o=>o.t<3&&o.x>20&&o.x<C.w-20&&o.y>60);on=1;if(o)P=[P[0]+(o.x-P[0])*.3,P[1]+(o.y-P[1])*.3]}};await alive(run,p);pl._s=null;O=[];on=0;fin=.01;sfx('win');msg('星系组成了！');await pause(run,L.done);low.style.display='';
 return Math.min(3,Math.ceil(miss/2))+await askAll(L,run,low,TOT,N,6)},

/* 2 刮刮星系卡 */
async scratch(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('scw');const N=L.rounds.length,KS=Object.keys(KD),IK={spiral:icon('gal'),ellip:svg('0 0 140 140',[[52,30,.25],[40,22,.4],[28,15,.6],[15,9,1]].map(([a,b,o])=>`<ellipse cx="70" cy="70" rx="${a}" ry="${b}" fill="#ffe8a3" opacity="${o}" transform="rotate(-20 70 70)"/>`).join('')),irreg:svg('0 0 140 140',[[45,48,22],[78,40,14],[62,78,18],[95,86,20],[48,104,10],[104,58,8],[80,64,14]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${i%2?'#ffa8c5':'#a5d8ff'}" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r*.35}" fill="#fff"/>`).join(''))};let sum=0;
 for(let i=0;i<N;i++){const [k,ty,why]=L.rounds[i];pl.innerHTML=`<div class="sccard"><img src="photos/${k}.jpg" alt="神秘的星系照片" draggable="false"><canvas width="480" height="480"></canvas><b>${PHOTOS[k].n}</b><em>第 ${i+1} 张</em></div>`;const cd=pl.firstChild,c=cd.querySelector('canvas'),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,480,480);gr.addColorStop(0,'#ced4da');gr.addColorStop(.5,'#f1f3f5');gr.addColorStop(1,'#adb5bd');g.fillStyle=gr;g.fillRect(0,0,480,480);g.globalAlpha=.5;for(let a=0;a<25;a++){g.fillStyle='#7b2cbf';g.font=`900 44px ${FF}`;g.textAlign='center';g.fillText(a%2?'★':'?',(a%5)*96+48,(a/5|0)*96+64)}g.globalAlpha=1;g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineWidth=74;
  const cells=new Set();let l=null;const rub=(x,y)=>{if(cd.classList.contains('open'))return;g.beginPath();g.moveTo(...(l||[x-.1,y]));g.lineTo(x,y);g.stroke();const p=l||[x,y],m=Math.max(1,Math.ceil(Math.hypot(x-p[0],y-p[1])/14));for(let j=0;j<=m;j++){const X=p[0]+(x-p[0])*j/m,Y=p[1]+(y-p[1])*j/m;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const q=Math.floor(X/24)+a,r=Math.floor(Y/24)+b;if(q>=0&&q<20&&r>=0&&r<20)cells.add(r*20+q)}}l=[x,y];const pc=cells.size/4;cd.querySelector('em').textContent=`刮开 ${Math.round(pc)}%`;if(pc>=7)Bt.forEach(b=>{if(!b.classList.contains('off'))b.disabled=false})};
  const at_=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width*480,(e.clientY-r.top)/r.height*480]};drag(run,c,e=>{l=null;rub(...at_(e))},e=>rub(...at_(e)),()=>{l=null});
  low.innerHTML=`<div class="opts o3">${KS.map(t=>`<button class="oi" disabled>${IK[t]}${KD[t][0]}</button>`).join('')}</div>`;const Bt=[...low.querySelectorAll('button')];if(!i)setQ(L.q);else msg('刮一刮，看清楚再选！');pl._s={rub};let first=1;
  await alive(run,new Promise(ok=>Bt.forEach((b,j)=>b.onclick=()=>{if(KS[j]===ty){Bt.forEach(z=>z.disabled=true);b.classList.add('y');ok()}else{if(first)miss++;first=0;b.classList.add('off');b.disabled=true;kick(b);sfx('bad');msg('不对哦，再刮开多一点，看清楚！');nudge()}})));
  pl._s=null;const pc=Math.round(cells.size/4);sum+=pc;cd.classList.add('open');cd.querySelector('em').textContent=pc<30?`只刮了 ${pc}%，好眼力！`:`刮了 ${pc}%`;sfx('good');msg(why);prog(i+1,N);await pause(run,why)}
 return Math.ceil(miss*.7)},

/* 3 关灯看银河：点一间，隔壁也变 */
async lights(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,480,330),bg=phImg('band'),N=L.maps.length*2+L.ask.length;let W=1,H=1,A=[],sol=new Set(),play=0,okk=null,mv=0,dk=0,hint=0,an=[],cur_=0;
 const nb=i=>{const x=i%W,y=i/W|0;return [i,x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1].filter(j=>j>=0)};
 const geo=()=>{const top=C.h*.34,u=Math.min((C.w-16)/W,(C.h-top-6)/H,140);return {u,x:(C.w-u*W)/2,y:top+(C.h-top-6-u*H)/2}};
 const tap=i=>{if(!play||i<0||i>=W*H)return;nb(i).forEach(j=>{A[j]^=1;an[j]=.3});sol.has(i)?sol.delete(i):sol.add(i);mv++;sfx('tap');const c=A.filter(Boolean).length;msg(c?`还有 ${c} 间屋子亮着灯`:'全部关掉了！');if(!c){play=0;okk();return}if(mv>=lim&&!hint){hint=1;miss++;msg('提示：试一试点有黄圈的屋子！')}};let lim=9;
 pl.onpointerdown=e=>{const [x,y]=C.at(e),o=geo(),a=Math.floor((x-o.x)/o.u),b=Math.floor((y-o.y)/o.u);if(a>=0&&a<W&&b>=0&&b<H)tap(b*W+a)};
 keysFor(run,{ArrowLeft:()=>cur_=Math.max(0,cur_-1),ArrowRight:()=>cur_=Math.min(W*H-1,cur_+1),ArrowUp:()=>{if(cur_>=W)cur_-=W},ArrowDown:()=>{if(cur_+W<W*H)cur_+=W},' ':()=>tap(cur_)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo(),lit=A.length?A.filter(Boolean).length/A.length:1;dk+=((1-Math.min(1,lit*1.25))-dk)*Math.min(1,dt*3);box(g,0,0,w,h,0,'#5a4a78');g.save();g.globalAlpha=Math.min(1,.05+dk);if(bg.complete&&bg.naturalWidth){const s=Math.max(w/bg.naturalWidth,h*.66/(bg.naturalHeight*.66));g.drawImage(bg,(w-bg.naturalWidth*s)/2,0,bg.naturalWidth*s,bg.naturalHeight*s)}g.restore();{const q=g.createLinearGradient(0,0,0,h*.62);q.addColorStop(0,'rgba(255,192,120,0)');q.addColorStop(1,'rgba(255,192,120,1)');g.globalAlpha=.7*(1-dk);g.fillStyle=q;g.fillRect(0,0,w,h*.62);g.globalAlpha=1}box(g,0,h*.6,w,h,0,dk>.8?'#12241c':'#2f4a3a');ell(g,w*.3,h*.62,w*.5,h*.06,dk>.8?'#12241c':'#2f4a3a');ell(g,w*.85,h*.62,w*.4,h*.05,dk>.8?'#12241c':'#2f4a3a');
  const hk=hint?[...sol][0]:-1;A.forEach((v,i)=>{const x=o.x+(i%W+.5)*o.u,y=o.y+((i/W|0)+.5)*o.u;if(an[i]>0)an[i]-=dt;const z=o.u*.88*(1+Math.max(0,an[i]||0)*.4);if(v){g.globalAlpha=.3;dot(g,x,y,o.u*.5,'#ffe066');g.globalAlpha=1}im(g,v?['hOn','hOn2','hOn3'][i%3]:'hOff',x,y,z);if(i===hk&&play)ringS(g,x,y,o.u*.45+Math.sin(n*6)*3,'#ffe066',6)});
  if(dk>.85&&!A.some(Boolean))lab(g,w/2,26,'银河出现了！','#ffe066','#32204a',22)});
 for(let m=0;m<L.maps.length;m++){[W,H,mv]=[...L.maps[m].slice(0,2),0];const pr=L.maps[m][2];do{A=Array(W*H).fill(0);sol=new Set(shuf([...Array(W*H).keys()]).slice(0,pr));sol.forEach(i=>nb(i).forEach(j=>A[j]^=1))}while(A.filter(Boolean).length<2);an=[];hint=0;lim=pr*2+5;cur_=0;if(!m)setQ(L.q);msg(`第 ${m+1} 个村子：${A.filter(Boolean).length} 间屋子亮着灯`);const [p,ok]=signal();okk=ok;play=1;pl._s={tap,sol};await alive(run,p);pl._s=null;sfx('win');msg('银河出现了！');await alive(run,wait(900));await pause(run,L.ok);prog(m*2+2,N)}
 low.style.display='';return Math.min(3,miss)+await askAll(L,run,low,L.maps.length*2,N)},

/* 4 银河消消乐 */
async match3(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,460,360),S=6,K=L.kinds,NN=L.n,cnt=[0,0,0],N=NN*3+L.ask.length*5;let B=[],sel=-1,play=0,okk=null,bad=0,idle=0,sh=null,fx=[],said=[0,0,0],hv=null;
 const nw=()=>{const r=Math.random();return {k:r<.27?0:r<.54?1:r<.81?2:r<.905?3:4,o:0,s:1}};
 const runs=()=>{const M=new Set();for(let y=0;y<S;y++)for(let x=0;x<S;x++){const k=B[y*S+x]?.k;for(const [a,b] of[[1,0],[0,1]]){let l=1;while(x+a*l<S&&y+b*l<S&&B[(y+b*l)*S+x+a*l]?.k===k)l++;if(l>=3)for(let j=0;j<l;j++)M.add((y+b*j)*S+x+a*j)}}return M};
 const sw=(i,j)=>{[B[i],B[j]]=[B[j],B[i]]},adj=(i,j)=>{const a=Math.abs(i%S-j%S),b=Math.abs((i/S|0)-(j/S|0));return a+b===1};
 const move=()=>{let best=null,bs=-1;for(let i=0;i<S*S;i++)for(const j of[i+1,i+S])if(j<S*S&&adj(i,j)){sw(i,j);const m=runs();sw(i,j);if(m.size){const sc=[...m].length+([B[i].k,B[j].k].some(k=>k<3&&cnt[k]<NN)?5:0);if(sc>bs){bs=sc;best=[i,j]}}}return best};
 const init=()=>{do{B=Array.from({length:S*S},nw);let g=0;while(runs().size&&g++<200)runs().forEach(i=>B[i]=nw())}while(runs().size||!move())};init();
 const geo=()=>{const w=C.w,h=C.h,tl=h>w*1.05,u=tl?Math.min((w-16)/S,(h-84)/S):Math.min((h-16)/S,(w-150)/S);return tl?{tl,u,x:(w-u*S)/2,y:76+(h-84-u*S)/2}:{tl,u,x:w-u*S-8-(w-u*S-150)/3,y:(h-u*S)/2}};
 const go=async(i,j)=>{if(!play||!adj(i,j))return;play=0;sel=-1;idle=0;hv=null;const t=[i%S-j%S,(i/S|0)-(j/S|0)];sw(i,j);B[i].dx=-t[0];B[i].dy=-t[1];B[j].dx=t[0];B[j].dy=t[1];sfx('tap');await alive(run,wait(230));let m=runs();
  if(!m.size){sw(i,j);B[i].dx=-t[0];B[i].dy=-t[1];B[j].dx=t[0];B[j].dy=t[1];bad++;sfx('bad');msg('没有三个连成一线，换别的试一试！');await alive(run,wait(230));play=1;return}
  while(m.size){const c=[0,0,0,0,0];m.forEach(q=>{c[B[q].k]++;fx.push({k:B[q].k,i:q,t:0});B[q]=null});sfx('good');for(let k=0;k<3;k++)cnt[k]=Math.min(NN,cnt[k]+c[k]);prog(cnt[0]+cnt[1]+cnt[2],N);const nm=c.map((v,k)=>v?`${K[k][1]} ×${v}`:'').filter(Boolean).join('，');msg(c[3]+c[4]&&!(c[0]+c[1]+c[2])?`${nm}：人类做的，不算哦！`:nm);
   for(let k=0;k<3;k++)if(cnt[k]>=NN&&!said[k]){said[k]=1;if(!voEnd)say(L.col[k])}
   await alive(run,wait(260));for(let x=0;x<S;x++){let y=S-1;for(let q=S-1;q>=0;q--){const o=B[q*S+x];if(o){B[q*S+x]=null;B[y*S+x]=o;o.dy=(o.dy||0)-(y-q);y--}}for(let q=y;q>=0;q--){const o=nw();o.dy=-(y+1);B[q*S+x]=o}}await alive(run,wait(380));m=runs()}
  if(cnt.every(v=>v>=NN))return okk();if(!move()){init();msg('重新洗牌！')}play=1};
 const cell=e=>{const [x,y]=C.at(e),o=geo(),a=Math.floor((x-o.x)/o.u),b=Math.floor((y-o.y)/o.u);return a>=0&&a<S&&b>=0&&b<S?b*S+a:-1};
 drag(run,pl,e=>{const c=cell(e);if(c<0||!play)return;if(sel>=0&&adj(sel,c)){go(sel,c);sh=null}else{sel=sel===c?-1:c;sh=[c,...C.at(e)];sfx('tap')}},e=>{if(!sh||!play)return;const [x,y]=C.at(e),dx=x-sh[1],dy=y-sh[2],u=geo().u*.45;if(Math.max(Math.abs(dx),Math.abs(dy))<u)return;const i=sh[0],x0=i%S,y0=i/S|0,X=x0+(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0),Y=y0+(Math.abs(dx)>Math.abs(dy)?0:Math.sign(dy));sh=null;if(X>=0&&X<S&&Y>=0&&Y<S)go(i,Y*S+X)},()=>{sh=null});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo(),u=o.u;space(g,w,h,n);box(g,o.x-5,o.y-5,u*S+10,u*S+10,18,'#ffffff22');g.save();g.beginPath();g.rect(o.x-4,o.y-4,u*S+8,u*S+8);g.clip();if(play){idle+=dt;if(idle>7&&!hv)hv=move()}
  for(let i=0;i<S*S;i++){const x=o.x+(i%S+.5)*u,y=o.y+((i/S|0)+.5)*u;box(g,x-u/2+2,y-u/2+2,u-4,u-4,11,sel===i?'#ffe066':'#1b0b3ba0')}
  B.forEach((b,i)=>{if(!b)return;const f=Math.exp(-dt*11);b.dx=(b.dx||0)*f;b.dy=(b.dy||0)*f;const wg=hv&&hv.includes(i)?Math.sin(n*9)*.16:0;im(g,K[b.k][0],o.x+(i%S+.5+b.dx)*u,o.y+((i/S|0)+.5+b.dy)*u,u*.86,wg)});g.restore();
  fx=fx.filter(f=>(f.t+=dt)<.45);for(const f of fx){g.globalAlpha=1-f.t/.45;im(g,K[f.k][0],o.x+(f.i%S+.5)*u,o.y+((f.i/S|0)+.5)*u,u*(.86+f.t*1.4));g.globalAlpha=1}
  for(let k=0;k<3;k++){const bw=o.tl?(w-24)/3:128,x=o.tl?8+k*(bw+4):10,y=o.tl?8:h/2-105+k*72;box(g,x,y,bw,60,16,cnt[k]>=NN?'#51cf66':'#ffffffe8');im(g,K[k][0],x+28,y+30,48);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#32204a';g.font=`900 17px ${FF}`;g.fillText(K[k][1],x+54,y+19);g.fillText(cnt[k]>=NN?'完成！':`${cnt[k]} / ${NN}`,x+54,y+42)}});
 setQ(L.q);const [p,ok]=signal();okk=ok;play=1;pl._s={go,move,get on(){return play}};await alive(run,p);pl._s=null;play=0;sfx('win');await alive(run,wait(900));await alive(run,new Promise(r=>{const f=()=>voEnd?setTimeout(f,250):r();f()}));low.style.display='';
 return Math.min(2,bad>>2)+await askAll(L,run,low,NN*3,N,5)},

/* 5 旋转画银河 */
async spin(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');low.style.display='none';const C=canvas(pl,440,360);let ph='c',st=[],rot=0,on=0,P=[0,0],cur_=null,arms=0,tilt=0,ty=0,okk=null,cc=0,ac_=0,l=null;const N=7+L.ask.length;const geo=()=>({x:C.w/2,y:C.h/2+4,R:Math.min(C.w*.46,C.h*.45)});
 const put=(x,y,s,k)=>{const o=geo(),dx=(x-o.x)/o.R,dy=(y-o.y)/o.R,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx)-rot;for(let i=0;i<s;i++){const w=.05+.03*Math.random(),q=[r+(Math.random()+Math.random()-1)*w*1.6,a+(Math.random()+Math.random()-1)*w/Math.max(.14,r)];st.push({r:Math.abs(q[0]),a:q[1],z:(Math.random()+Math.random()-1)*(k?.24*Math.max(.25,1-r*2.6):.035),c:k?pick(['#fff3bf','#ffe066','#fff']):pick(PAL),s:.8+Math.random()*1.7,k:cur_})}};
 const rr=p=>{const o=geo();return Math.hypot(p[0]-o.x,p[1]-o.y)/o.R};
 const end=()=>{if(!cur_)return;const c=cur_;cur_=null;if(c.m>=.82&&c.t>=.55){arms++;sfx('good');prog(2+arms,N);msg(arms<4?`第 ${arms} 条旋臂画好了，再画一条！`:'四条旋臂都画好了！');if(arms>=4)okk()}else{st=st.filter(s=>s.k!==c);sfx('bad');msg(c.m>=.82?'太快啦！慢一点，旋臂才会弯弯的。':'要一直画到圆盘的边上哦！')}};
 drag(run,pl,e=>{P=C.at(e);on=1;l=P;ty=P[1];if(ph==='a'){if(rr(P)<.36)cur_={m:0,t:0};else msg('要从中心开始，慢慢向外画！')}},e=>{const q=C.at(e);if(ph==='t'){tilt=clamp(tilt+Math.abs(q[1]-ty)/190,0,1);ty=q[1];if(tilt>=1){ph='x';okk()}}P=q},()=>{on=0;if(ph==='a')end()});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo(),ct=Math.cos(tilt*1.52),sn=Math.sin(tilt*1.52);space(g,w,h,n,'#1b0b3b');if(ph!=='w')rot+=dt*(tilt>.2?.35:1.5);
  g.save();g.translate(o.x,o.y);g.scale(1,Math.max(.02,ct));dot(g,0,0,o.R,'#2b1055');ringS(g,0,0,o.R,'#b197fc',5);if(ph!=='x'&&tilt<.3)for(let i=0;i<3;i++){const a=rot+i*2.094;lineTo(g,[[Math.cos(a)*o.R*.9,Math.sin(a)*o.R*.9],[Math.cos(a)*o.R,Math.sin(a)*o.R]],'#b197fc',5)}g.restore();
  if(on&&ph==='c'&&rr(P)<.3){cc+=dt*46;while(cc>1){cc--;put(o.x+rnd(-1,1)*o.R*.13*Math.random(),o.y+rnd(-1,1)*o.R*.13*Math.random(),1,1)}prog(Math.min(2,st.length/45),N);if(st.length>=90){ph='w';on=0;okk()}}
  if(on&&ph==='a'&&cur_){cur_.t+=dt;const q=l||P,d=Math.hypot(P[0]-q[0],P[1]-q[1]),m=Math.max(1,Math.ceil(d/5));for(let i=1;i<=m;i++)put(q[0]+(P[0]-q[0])*i/m,q[1]+(P[1]-q[1])*i/m,d>1?3:Math.random()<.3?1:0);cur_.m=Math.max(cur_.m,rr(P));l=P;if(cur_.m>=.95){on=0;end()}}
  const gl=g.createRadialGradient(o.x,o.y,2,o.x,o.y,o.R*.34),k0=Math.min(1,st.length/90);gl.addColorStop(0,`rgba(255,236,170,${.85*k0})`);gl.addColorStop(1,'rgba(255,190,90,0)');g.save();g.translate(o.x,o.y);g.scale(1,Math.max(.5,ct));g.translate(-o.x,-o.y);g.fillStyle=gl;g.fillRect(o.x-o.R,o.y-o.R,o.R*2,o.R*2);g.restore();
  for(const s of st){const a=s.a+rot,x=Math.cos(a)*s.r,y=Math.sin(a)*s.r;if(s.r>1)continue;dot(g,o.x+x*o.R,o.y+(y*ct-s.z*sn)*o.R,s.s,s.c)}
  if(ph==='c'&&!on)ringS(g,o.x,o.y,o.R*.2+Math.sin(n*5)*4,'#ffe066',6,[10,8]);
  if(ph==='a'&&!cur_){ringS(g,o.x,o.y,o.R*.2+Math.sin(n*5)*4,'#ffe066',5,[10,8]);const t=(n*.4)%1;dot(g,o.x+Math.cos(-.5)*o.R*(.1+.85*t),o.y+Math.sin(-.5)*o.R*(.1+.85*t),9,'#ffe066')}
  if(ph==='a')lab(g,66,24,`旋臂 ${arms} / 4`,'#ffe066','#32204a',18);if(ph==='t'){arw(g,w-34,h/2-10,w-34,h/2-80,'#ffe066',9);arw(g,w-34,h/2+10,w-34,h/2+80,'#ffe066',9)}
  if(tilt>.96){lab(g,o.x,o.y-o.R*.4,'中心略厚','#e8590c','#fff',19);arw(g,o.x,o.y-o.R*.4+18,o.x,o.y-o.R*.2,'#ffe066',6);lab(g,o.x,o.y+o.R*.42,'扁扁的圆盘','#7048e8','#fff',19)}});
 setQ(L.cq);{const [p,ok]=signal();okk=ok;pl._s={ph:'c',hold(){on=1;const o=geo();P=[o.x,o.y]}};await alive(run,p)}pl._s=null;prog(2,N);sfx('good');msg('中心又亮又厚！');await alive(run,wait(1100));
 ph='a';setQ(L.aq);{const [p,ok]=signal();okk=ok;pl._s={ph:'a',draw(t){const o=geo();if(!cur_){cur_={m:0,t:0};l=[o.x,o.y];P=l;on=1}else{const r=Math.min(1,rr(P)+t);P=[o.x+r*o.R,o.y]}}};await alive(run,p)}pl._s=null;await alive(run,wait(900));
 ph='t';on=0;setQ(L.tq);msg('在画面上，上下拖动！');{const [p,ok]=signal();okk=ok;pl._s={ph:'t',tilt(){tilt=Math.min(1,tilt+.1);if(tilt>=1&&ph==='t'){ph='x';okk()}}};await alive(run,p)}pl._s=null;prog(7,N);sfx('win');msg('');await pause(run,L.done);low.style.display='';
 return miss+await askAll(L,run,low,7,N)},

/* 6 冲破尘埃云 */
async brick(L,run){let lost=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,440,360);let px=.5,B=[],Bl=[],play=0,okk=null,fx=[],T0=0,wt=0,las=null,dn=0,K0=0;const tl=C.h>C.w*1.05,cn=tl?5:7,rn=tl?5:4,N=cn*rn+L.ask.length*6;
 for(let r=0;r<rn;r++)for(let c=0;c<cn;c++)Bl.push({c,r,h:0,p:(r*cn+c)%9===4});const tot=Bl.length,pw=()=>Math.min(130,C.w*.27),py=()=>C.h-26;
 const pos=b=>{const w=C.w/cn,h=Math.min(C.h*.56/rn,w*.72);return [(b.c+.5)*w,30+(b.r+.5)*h,w,h]};const ball=(x,y,a)=>B.push({x,y,vx:Math.cos(a),vy:Math.sin(a)});
 const mvp=e=>{px=clamp(C.at(e)[0]/C.w,.06,.94)};pl.onpointerdown=mvp;pl.onpointermove=mvp;let kd=0;keysFor(run,{ArrowLeft:()=>px=clamp(px-.07,.06,.94),ArrowRight:()=>px=clamp(px+.07,.06,.94)});
 const pop=b=>{b.h=1;fx.push({b,t:0});sfx('coin');if(b.p){const [x,y]=pos(b);ball(x,y,rnd(.6,2.5));msg('多了一个光球！')}const k=Bl.filter(q=>!q.h).length;prog(tot-k,N);if(!b.p)msg(`打散了 ${tot-k} 团，还有 ${k} 团`);if(!k&&play){play=0;okk()}};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,cl=Bl.filter(q=>!q.h).length/tot;space(g,w,h,n);g.globalAlpha=.35+.65*(1-cl);imB(g,'gell2',w/2,h*.36,Math.min(w*1.1,h*.95));for(let i=0;i<26;i++){const a=i*2.4+n*.12,d=(i*37%100)/100*h*.28;im(g,'starY',w/2+Math.cos(a)*d*1.5,h*.36+Math.sin(a)*d*.8,11+(i%4)*4)}g.globalAlpha=1;
  for(const b of Bl){if(b.h)continue;const [x,y,bw,bh]=pos(b);im(g,'cloudD',x+Math.sin(n*1.5+b.c+b.r)*2,y,Math.max(bw,bh)*1.12)}for(const b of Bl)if(!b.h&&b.p){const [x,y]=pos(b);lab(g,x,y,'+1','#ffe066','#32204a',16)}
  fx=fx.filter(f=>(f.t+=dt)<.5);for(const f of fx){const [x,y,bw]=pos(f.b);g.globalAlpha=1-f.t*2;im(g,'dust',x,y,bw*(1+f.t*2));g.globalAlpha=1}
  const P=[px*w,py()],hw=pw()/2,sp=Math.min(330,h*.85)*(.82+.2*(1-cl));box(g,P[0]-hw,P[1]-8,hw*2,18,9,'#e64980');box(g,P[0]-hw*.5,P[1]-18,hw,14,7,'#ff8fab');dot(g,P[0],P[1]-16,10,'#a5d8ff');
  if(play){T0+=dt;if(!B.length&&(wt-=dt)<=0){ball(P[0],P[1]-34,-Math.PI/2+rnd(-.45,.45))}
   for(const b of B){for(let s=0;s<2;s++){b.x+=b.vx*sp*dt/2;b.y+=b.vy*sp*dt/2;if(b.x<10&&b.vx<0||b.x>w-10&&b.vx>0)b.vx=-b.vx;if(b.y<10&&b.vy<0)b.vy=-b.vy;if(b.vy>0&&b.y>P[1]-22&&b.y<P[1]+8&&Math.abs(b.x-P[0])<hw+10){const a=-Math.PI/2+clamp((b.x-P[0])/hw,-1,1)*1.05;b.vx=Math.cos(a);b.vy=Math.sin(a);sfx('tap')}
     for(const q of Bl){if(q.h)continue;const [x,y,bw,bh]=pos(q),dx=b.x-x,dy=b.y-y;if(Math.abs(dx)<bw*.5+8&&Math.abs(dy)<bh*.5+8){if(Math.abs(dx)/bw>Math.abs(dy)/bh)b.vx=Math.abs(b.vx)*Math.sign(dx||1);else b.vy=Math.abs(b.vy)*Math.sign(dy||1);pop(q);break}}}
    if(Math.abs(b.vy)<.25){b.vy=.3*Math.sign(b.vy||1);const m=Math.hypot(b.vx,b.vy);b.vx/=m;b.vy/=m}}
   const k=B.length;B=B.filter(b=>b.y<h+16);if(k&&!B.length&&play){lost++;wt=1.2;sfx('bad');msg('光球掉下去了，再来一个！');if(!voEnd&&lost<4)say(L.lose)}
   if(T0>55&&(K0-=dt)<0){K0=1.1;const q=Bl.find(q=>!q.h);if(q){las=[...pos(q),.35];sfx('zap');pop(q)}}}
  if(las&&(las[4]-=dt)>0)lineTo(g,[[P[0],P[1]-20],[las[0],las[1]]],'#ffe066',9);
  for(const b of B){g.globalAlpha=.35;dot(g,b.x,b.y,19,'#ffe066');g.globalAlpha=1;dot(g,b.x,b.y,11,'#fff3bf')}if(!B.length&&play)dot(g,P[0],P[1]-34,11,'#fff3bf');if(play&&T0<4){arw(g,P[0]-hw-14,P[1],P[0]-hw-54,P[1],'#fff',8);arw(g,P[0]+hw+14,P[1],P[0]+hw+54,P[1],'#fff',8)}});
 setQ(L.q);const [p,ok]=signal();okk=ok;play=1;wt=2.4;pl._s={auto(){const b=[...B].sort((a,b)=>b.y-a.y).find(b=>b.vy>0);if(b)px=clamp((b.x+Math.sin(T0*3)*pw()*.35)/C.w,.06,.94)}};await alive(run,p);pl._s=null;B=[];sfx('win');msg('云团散开了！');await pause(run,L.done);low.style.display='';
 return Math.min(3,lost>>1)+await askAll(L,run,low,tot,N,6)},

/* 7 礼堂里的银河 */
async hall(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');low.style.display='none';const C=canvas(pl,460,360);let ph='flag',F=null,hold=0,cov=new Set(),th=-.4,co=.12,tick=0,okk=null,mk=null,tx=null,ct=0;const N=5+L.ask.length;const geo=()=>({x:C.w/2,y:C.h/2+8,R:Math.min(C.w*.46,C.h*.43)});
 const chk=(x,y)=>{const o=geo(),dx=x-o.x,dy=y-o.y;if(ph==='gal'){const r=Math.hypot(dx,dy)/(o.R*.943),t=(r-.12)/.86,ad=[0,1,2,3].map(k=>{let a=Math.atan2(dy,dx)-(k*Math.PI/2+t*3.6);return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))}),d=Math.min(...ad)*r;mk=[dx/o.R,dy/o.R];if(r<.52)return '离中心太近了，太阳系要远一点！';if(r>.8)return '太靠近边缘了，要近一点！';if(d>.17)return '这里在旋臂和旋臂之间，点在亮亮的旋臂上！';return 0}
  const r=Math.abs(dx)/(o.R*.943);mk=[dx/o.R,dy/o.R];if(Math.abs(dy)>o.R*.17)return '太阳系在扁扁的圆盘上，不在圆盘外面！';if(r<.45)return '这里太靠近中心了！';if(r>.86)return '太靠近边缘了！';return 0};
 const tap=(x,y)=>{if(ph!=='gal'&&ph!=='side')return;const e=chk(x,y);if(e){sfx('bad');if(!ct)miss++;ct++;msg(e);nudge();return}sfx('good');okk()};
 const rope=(x,y)=>{const o=geo();th=Math.atan2(y-o.y,x-o.x);const b=Math.floor((th+Math.PI)/(Math.PI*2)*40)%40;for(let i=-1;i<=1;i++)cov.add((b+i+40)%40);msg(`画了 ${Math.round(cov.size/40*100)}%`);if(cov.size>=40&&ph==='rope'){ph='w';okk()}};
 const drop=()=>{const o=geo();if(Math.hypot(F[0]-o.x,F[1]-o.y)<32){F=null;ph='w';okk()}else{if(!ct)miss++;ct++;sfx('bad');msg('还没到正中间，再拖一拖！')}};
 const coin=()=>{if(ph!=='coin')return;if(co>.59&&co<.745){co=2/3;ph='w';okk()}else{tick=1;if(!ct)miss++;ct++;sfx('bad');msg(co<=.59?'太靠近旗子了！看，绳子分成了三段。':'太远了！看，绳子分成了三段。');nudge()}};
 drag(run,pl,e=>{const p=C.at(e);if(ph==='flag'){const f=F||[C.w*.14,C.h*.8];if(Math.hypot(p[0]-f[0],p[1]-f[1])<70){hold=1;F=p}}else if(ph==='rope'){hold=1;rope(...p)}else if(ph==='coin')hold=1;else tap(...p)},e=>{const p=C.at(e);if(!hold)return;if(ph==='flag')F=p;else if(ph==='rope')rope(...p);else if(ph==='coin'){const o=geo();co=clamp((p[0]-o.x)/o.R,0,1)}},()=>{if(hold&&ph==='flag')drop();hold=0});
 keysFor(run,{ArrowRight:()=>{if(ph==='coin')co=clamp(co+.04,0,1)},ArrowLeft:()=>{if(ph==='coin')co=clamp(co-.04,0,1)}});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo();if(ph==='gal'||ph==='side'||ph==='gw'||ph==='sw'){space(g,w,h,n);const sd=ph==='side'||ph==='sw';if(sd)imB(g,'gside',o.x,o.y,o.R*2*1.0);else imB(g,'galtop',o.x,o.y,o.R*2);
   if(sd){lab(g,o.x,o.y-o.R*.5,'从侧面看的银河系','#7048e8','#fff',18)}if(ct>1&&ph==='gal'){ringS(g,o.x,o.y,o.R*.63,'#ffe066',5,[10,10])}const M=mk&&[o.x+mk[0]*o.R,o.y+mk[1]*o.R];if(M){dot(g,...M,8,'#fff');dot(g,...M,5,ph==='gw'||ph==='sw'?'#12b886':'#e5484d')}if(ph==='gw'||ph==='sw'){ringS(g,...M,18+Math.sin(n*6)*3,'#ffe066',5);lab(g,M[0],M[1]+(sd?46:38),'太阳系','#e8590c','#fff',19);if(!sd)lineTo(g,[[o.x,o.y],M],'#ffe066',3)}return}
  box(g,0,0,w,h,0,'#e9b777');for(let y=0;y<h;y+=34)box(g,0,y,w,3,0,'#d9a066');box(g,0,0,w,20,0,'#c2255c');for(let x=0;x<w;x+=40)box(g,x,0,12,20,0,'#a61e4d');
  if(ph==='flag'||F===null&&cov.size<40){ringS(g,o.x,o.y,26+(ph==='flag'?Math.sin(n*4)*4:0),'#c2255c',5,[9,8]);if(ph==='flag')lab(g,o.x,o.y+48,'礼堂正中间','#fff','#c2255c',17)}
  if(cov.size>=40){dot(g,o.x,o.y,o.R,'#ffffff40');ringS(g,o.x,o.y,o.R,'#fff',7)}else for(const b of cov){g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.arc(o.x,o.y,o.R,-Math.PI+b*Math.PI/20-.01,-Math.PI+(b+1)*Math.PI/20+.01);g.stroke()}
  if(ph==='rope'||ph==='w'&&cov.size<40&&F===null&&cov.size){}
  if(ph==='rope'){const X=o.x+Math.cos(th)*o.R,Y=o.y+Math.sin(th)*o.R;lineTo(g,[[o.x,o.y],[X,Y]],'#7048e8',6);const mx=o.x+Math.cos(th)*o.R*.55,my=o.y+Math.sin(th)*o.R*.55;lab(g,mx,my,'25 米','#7048e8','#fff',16);im(g,'chalk',X+14,Y-20,66);if(!hold){const a=th+.35;arw(g,o.x+Math.cos(a)*o.R*1.0,o.y+Math.sin(a)*o.R,o.x+Math.cos(a+.45)*o.R,o.y+Math.sin(a+.45)*o.R,'#e8590c',8)}}
  if(ph==='coin'||cov.size>=40&&(ph==='w'||ph==='cw')){lineTo(g,[[o.x,o.y],[o.x+o.R,o.y]],'#7048e8',7);if(tick||ph==='cw')for(let i=0;i<4;i++){lineTo(g,[[o.x+o.R*i/3,o.y-12],[o.x+o.R*i/3,o.y+12]],'#32204a',5);if(i)lab(g,o.x+o.R*(i-.5)/3,o.y+30,i+'','#fff','#32204a',15)}}
  if(ph==='coin'||ph==='cw'){const X=o.x+o.R*co;im(g,'coin',X,o.y-(hold?8:0),46);if(ph==='coin'&&!hold)arw(g,X+28,o.y-34,X+66,o.y-34,'#e8590c',8);if(ph==='cw')lab(g,X,o.y-44,'太阳系','#e8590c','#fff',18)}
  if(ph!=='flag'){im(g,'flag',o.x+8,o.y-30,74);if(cov.size>=40)lab(g,o.x-o.R*.45,o.y,'银河系的中心',null,'#c2255c',15)}else{const f=F||[w*.14,h*.8];im(g,'flag',f[0]+8,f[1]-30,86);if(!hold)lab(g,f[0]+4,f[1]+24,'拖我','#ffe066','#32204a',16)}});
 const nx=async(p,q,k,s)=>{ph=p;ct=0;hold=0;setQ(q);const [pr,ok]=signal();okk=ok;pl._s=s;await alive(run,pr);pl._s=null;sfx('good');prog(k,N)};
 await nx('flag',L.fq,1,{ph:'flag',go(b){const o=geo();F=b?[o.x+80,o.y]:[o.x,o.y];drop()}});msg('旗子代表银河系的中心！');await alive(run,wait(1300));
 await nx('rope',L.rq,2,{ph:'rope',go(){const o=geo(),a=th+.13;rope(o.x+Math.cos(a)*o.R,o.y+Math.sin(a)*o.R)}});msg('这个大圆代表银河系！');await alive(run,wait(1500));
 low.style.display='';btn1(low,'放在这里',coin);await nx('coin',L.cq,3,{ph:'coin',go(b){co=b?.4:.66;coin()}});ph='cw';low.innerHTML='';msg('距离旗子三分之二，刚刚好！');await pause(run,L.cok);await alive(run,wait(700));
 low.style.display='none';mk=null;await nx('gal',L.gq,4,{ph:'gal',go(b){const o=geo();if(b)return tap(o.x+4,o.y);tap(o.x+SUNP[0]/70*o.R,o.y+SUNP[1]/70*o.R)}});ph='gw';msg('太阳系在旋臂上！');await pause(run,L.gok);
 mk=null;await nx('side',L.sq,5,{ph:'side',go(b){const o=geo();tap(o.x-(b?0:.62)*o.R,o.y)}});ph='sw';msg('太阳系在圆盘上！');await pause(run,L.sok);low.style.display='';
 return Math.ceil(miss*.7)+await askAll(L,run,low,5,N)},

/* 8 宇宙大缩放 */
async zoom(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,340);let z=0,dir=0,fl=0,okk=null,pics=[];const K=24,N=L.rounds.length+L.ask.length;const SC=L.sc,mg=[0,[-.099,-.106],[SUNP[0]/140,SUNP[1]/140],[0,0],[.06,.04]];
 const GR=[['gal2',-.33,-.26,.26],['gell',.32,-.27,.22],['girr',-.3,.27,.22],['gal2',.33,.25,.24],['gell2',0,-.4,.12],['girr',.05,.38,.12]],UN=(()=>{const r=rng(7);return Array.from({length:90},()=>[r()*2.6-1.3,r()*1.8-.9,.018+r()*.045,['gal','gal2','gell','girr','gell2'][r()*5|0],r()*6])})();
 const dr=(g,i,x,y,s,n)=>{if(i===0){imB(g,'earth',x,y,s*.72)}else if(i===1)imB(g,'sol',x,y,s*1.0);else if(i===2)imB(g,'galtop',x,y,s);else if(i===3){imB(g,'galtop',x,y,s*.2);for(const q of GR)imB(g,q[0],x+q[1]*s,y+q[2]*s,q[3]*s,q[1]*4)}else for(const q of UN)im(g,q[3],x+q[0]*s,y+q[1]*s,q[2]*s*1.3,q[4])};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,S0=Math.min(w,h)*.88;if(dir)z=clamp(z+dir*dt*.75,0,4);else z+=(Math.round(z)-z)*Math.min(1,dt*3);space(g,w,h,n,'#120626');
  const P=[];for(let i=4;i>=0;i--){const s=Math.pow(K,i-z);let c;if(i===4||s<=1&&P[i+1]){}const f=i>0&&s>1?(1-1/s)/(1-1/K):0,a=mg[i]||[0,0];if(s>=1||i===4){c=[w/2-a[0]*S0*s*f,h/2-a[1]*S0*s*f]}else{const p=P[i+1],b=mg[i+1];c=[p[0]+b[0]*S0*p[2],p[1]+b[1]*S0*p[2]]}P[i]=[...c,s]}
  for(let i=4;i>=0;i--){const [x,y,s]=P[i],al=s>1?clamp(1-Math.log(s)/Math.log(K)*1.05,0,1):clamp((s-.03)/.2,0,1);if(al<=.01)continue;g.globalAlpha=al;dr(g,i,x,y,S0*s,n);g.globalAlpha=1;if(s<.3&&s>.035&&i<4){ringS(g,x,y,Math.max(12,S0*s*.5),'#ffe066',4,[7,6])}}
  const c=Math.round(z);if(Math.abs(z-c)<.22){lab(g,w/2,h-26,SC[c][0]+'：'+SC[c][1],'#ffe066','#32204a',Math.min(19,w/24))}const bw=Math.min(w-20,420)/5;for(let i=0;i<5;i++){const x=w/2+(i-2)*bw;box(g,x-bw/2+3,8,bw-6,26,13,c===i?'#ffe066':'#ffffff30');lab(g,x,21,pics.includes(i)?SC[i][0]+'✓':SC[i][0],null,c===i?'#32204a':'#fff',Math.min(15,bw/5))}
  if(fl>0){fl-=dt*2;g.globalAlpha=Math.max(0,fl);box(g,0,0,w,h,0,'#fff');g.globalAlpha=1}});
 low.innerHTML='<div class="opts zm"><button class="zi">放大 ＋</button><button class="zc">拍照</button><button class="zo">缩小 －</button></div>';const [a,b,c]=low.querySelectorAll('button');holdBtn(a,()=>{dir=-1},()=>{dir=0});holdBtn(c,()=>{dir=1},()=>{dir=0});keysFor(run,{ArrowUp:()=>{z=Math.max(0,Math.round(z)-1)},ArrowDown:()=>{z=Math.min(4,Math.round(z)+1)}});
 setQ(L.q0);await alive(run,new Promise(r=>{let k=0;const f=()=>voEnd&&k++<30?setTimeout(f,200):r();setTimeout(f,60)}));
 for(let i=0;i<L.rounds.length;i++){const [t,q,why]=L.rounds[i];setQ(q);msg('按住“放大”或“缩小”，看到目标就拍照！');let first=1;const [p,ok]=signal();b.onclick=()=>{const k=Math.round(z);fl=.9;sfx('zap');if(k===t&&Math.abs(z-k)<.4)ok();else{if(first)miss++;first=0;msg(`这里是${SC[k][0]}。${t<k?'要放大，看小一点的地方！':'要缩小，看大一点的地方！'}`);if(!voEnd)say(L.no)}};pl._s={t,get z(){return z},set(v){dir=v},b};await alive(run,p);b.onclick=null;pl._s=null;dir=0;pics.push(t);sfx('good');msg(why);prog(i+1,N);await pause(run,why)}
 low.innerHTML='';return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 9 外星人蹦蹦跳 */
async whack(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,500,340),N=L.rounds.length*3;let H=[],R=null,fd=[],play=0,okk=null,t=0,fx=[],lw=0;const AL=['alien','alien2','alien3'];for(let i=0;i<6;i++)H.push({u:0,s:0});
 const geo=()=>{const tl=C.h>C.w*1.05,cn=tl?2:3,rn=tl?3:2,w=C.w/cn,top=46,h=(C.h-top)/rn;return {cn,w,h,top,f:i=>[(i%cn+.5)*w,top+((i/cn|0)+1)*h-h*.14]}};
 const hit=i=>{const o=H[i];if(!play||!o||o.s!==1||o.hit)return;if(R[1].includes(o.w)){if(fd.includes(o.w))return;o.hit=1;o.t=.5;fd.push(o.w);sfx('good');const [x,y]=geo().f(i);fx.push([x,y+4,0,1]);msg(`“${o.w}”正确！`);prog(done+fd.length,N);if(fd.length===3){play=0;okk()}}else{o.hit=2;o.t=.8;miss++;sfx('bad');msg(`“${o.w}”是错的，别点！`);if(!voEnd)say(L.no)}};let done=0;
 pl.onpointerdown=e=>{const [x,y]=C.at(e),o=geo();let b=-1;for(let i=0;i<6;i++){const p=o.f(i);if(H[i].u>.35&&Math.abs(x-p[0])<o.w*.48&&y>p[1]-o.h*.9&&y<p[1]+o.h*.13)b=i}if(b>=0)hit(b)};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo();box(g,0,0,w,h,0,'#103c46');for(const s of STR)dot(g,s[0]*w,s[1]*h*.4,s[2],s[3]);dot(g,w-50,70,26,'#ffc078');box(g,0,h*.34,w,h,0,'#3bc9a5');ell(g,w*.3,h*.35,w*.4,h*.07,'#3bc9a5');ell(g,w*.8,h*.35,w*.35,h*.05,'#3bc9a5');box(g,0,h*.66,w,h,0,'#20a584');
  if(play&&(t-=dt)<0){t=.62;const fr=H.map((q,i)=>i).filter(i=>H[i].s===0&&i!==lw),up=H.filter(q=>q.s).length;if(fr.length&&up<3){const cur=H.filter(q=>q.s).map(q=>q.w),a=R[1].filter(x=>!fd.includes(x)&&!cur.includes(x)),b=R[2].filter(x=>!cur.includes(x)),good=a.length&&(Math.random()<.55||!b.length),W=good?pick(a):b.length?pick(b):null;if(W){const i=pick(fr);lw=i;H[i]={u:0,s:1,w:W,t:3.1,k:pick(AL),hit:0}}}}
  H.forEach((q,i)=>{const [x,y]=o.f(i),z=Math.min(o.w*.7,o.h*.62);if(q.s===1){q.t-=dt;q.u=Math.min(1,q.u+dt*4);if(q.t<=0||!play&&!q.hit&&q.t>.3)q.s=2}else if(q.s===2){q.u-=dt*4;if(q.u<=0){q.u=0;q.s=0}}ell(g,x,y,z*.52,z*.15,'#0b5a49');if(q.u>0){g.save();g.beginPath();g.rect(x-o.w/2,0,o.w,y+z*.03);g.clip();const Y=y+z*.5-q.u*z*.92+(q.hit===1?Math.sin(n*30)*4:0);im(g,q.k,x+(q.hit===2?Math.sin(n*50)*5:0),Y,z);g.restore();const f=Math.min(23,(o.w-22)/q.w.length*.98),bw=q.w.length*f+20,by=y-z*.92*q.u-f*.55;g.globalAlpha=Math.min(1,q.u*1.4);box(g,x-bw/2-3,by-f*.9-3,bw+6,f*1.8+6,12,'#32204a');box(g,x-bw/2,by-f*.9,bw,f*1.8,10,q.hit===1?'#b2f2bb':q.hit===2?'#ffc9c9':'#fff');lab(g,x,by,q.w,null,'#32204a',f);g.globalAlpha=1}});
  fx=fx.filter(f=>(f[2]+=dt)<.9);for(const f of fx)lab(g,f[0],f[1]-f[2]*8,'答对了！','#ffe066','#32204a',22);
  if(R)for(let i=0;i<3;i++){const bw=(w-24)/3,x=8+i*(bw+4),s=fd[i];box(g,x,6,bw,32,16,s?'#ffe066':'#4b7a80');lab(g,x+bw/2,22,s||'？',null,s?'#32204a':'#fff',s?Math.min(18,(bw-12)/s.length):18)}});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];fd=[];H.forEach(q=>{q.s=0;q.u=0});t=1.2;setQ(R[0]);msg('找出三个正确的答案！');const [p,ok]=signal();okk=ok;play=1;pl._s={hit,H,R,fd};await alive(run,p);pl._s=null;done+=3;sfx('win');await alive(run,wait(700));msg('三个都找到了！');await pause(run,i%2?pick(PRAISE):L.ok)}
 return Math.ceil(miss/2)},

/* 10 星空井字棋 */
async ttt(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('tw');const Qs=shuf(QUIZ),LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];let qi=0,sc=[0,0];const N=2;
 for(let gm=0;gm<2;gm++){const B=Array(9).fill(0);pl.innerHTML=`<div class="tg">${B.map((_,i)=>`<button data-c="${i}" aria-label="格子 ${i+1}"></button>`).join('')}</div><div class="twr"><span>${icon('starY')}你 ${sc[0]}</span><span>${icon('alien')}外星人 ${sc[1]}</span></div>`;const Bt=[...pl.querySelectorAll('.tg button')];
  const dr=()=>Bt.forEach((b,i)=>{b.innerHTML=B[i]?icon(B[i]===1?'starY':'alien'):'';b.disabled=!!B[i]}),win=k=>LN.find(l=>l.every(i=>B[i]===k)),free=()=>B.map((v,i)=>v?-1:i).filter(i=>i>=0),two=k=>{const l=LN.find(l=>l.filter(i=>B[i]===k).length===2&&l.some(i=>!B[i]));return l?l.find(i=>!B[i]):-1};let res=0;
  while(!res){setQ(L.q);msg(`第 ${gm+1} 局：选一个格子`);low.innerHTML='';Bt.forEach((b,i)=>b.classList.toggle('can',!B[i]));pl._s={ph:'pick',B,two};const c=await alive(run,new Promise(r=>Bt.forEach((b,i)=>b.onclick=()=>{if(!B[i])r(i)})));pl._s=null;Bt.forEach(b=>{b.onclick=null;b.classList.remove('can')});Bt[c].classList.add('pk');sfx('tap');
   const Q=Qs[qi++%Qs.length],o=shuf([Q.a,...Q.x]);setQ(Q.q);msg('答对了，这一格就是你的！');low.innerHTML=`<div class="opts o3">${o.map(t=>`<button>${t}</button>`).join('')}</div>`;const Ob=[...low.querySelectorAll('button')],k=await alive(run,new Promise(r=>Ob.forEach((b,j)=>b.onclick=()=>r(j)))),right=o[k]===Q.a;Ob.forEach(b=>b.disabled=true);Ob[o.indexOf(Q.a)].classList.add('y');Bt[c].classList.remove('pk');hush();B[c]=right?1:2;dr();if(right)sfx('good');else{miss++;Ob[k].classList.add('n');sfx('bad')}msg((right?'答对了！':'答错了，格子给外星人。')+Q.why);await pause(run,Q.why);
   if(win(1))res=1;else if(win(2))res=2;else if(!free().length)res=3;else if(right){low.innerHTML='';msg('外星人在想……');await alive(run,wait(900));const f=free(),t=Math.random()<.45?(two(2)>=0?two(2):two(1)):-1;B[t>=0?t:pick(f)]=2;dr();sfx('split');await alive(run,wait(700));if(win(2))res=2;else if(!free().length)res=3}}
  low.innerHTML='';const l=win(1)||win(2);if(l)l.forEach(i=>Bt[i].classList.add(res===1?'wn':'ls'));if(res<3)sc[res-1]++;pl.querySelector('.twr').innerHTML=`<span>${icon('starY')}你 ${sc[0]}</span><span>${icon('alien')}外星人 ${sc[1]}</span>`;const t=res===1?L.win:res===2?L.lost:L.draw;msg(t);sfx(res===2?'bad':'win');if(res===1)confetti();prog(gm+1,N);await pause(run,t);await alive(run,wait(500))}
 msg(`最后比分：你 ${sc[0]}，外星人 ${sc[1]}`);await pause(run,L.end);return miss}
};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
