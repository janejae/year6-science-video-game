{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('riyueshidamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('riyueshidamaoxian',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#0d1240"/><stop offset=".6" stop-color="#3a2a86"/><stop offset="1" stop-color="#8a4a9a"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${STARS(90,1200,460)}<ellipse cx="830" cy="300" rx="420" ry="120" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 14" opacity=".35" transform="rotate(-12 830 300)"/>${ln('M640 60l-70 34','#fff',4,'opacity=".7"')}${ln('M260 40l-60 30','#fff',3,'opacity=".5"')}${pa('M0 470q300-70 600-16t600-24v130H0z','#2a1f66')}${pa('M0 510q400-46 1200 0v50H0z','#1d1650')}${fl('tree',60,470,.8)}${fl('tree',500,480,.7)}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#1c2358"/>${STARS(60,1000,300)}<rect y="262" width="1000" height="38" fill="#23406b"/>`,
`<rect width="1000" height="300" fill="#ffc078"/><rect width="1000" height="150" fill="#ffa94d"/><rect y="236" width="1000" height="64" fill="#e8772e"/><rect y="232" width="1000" height="8" fill="#ffd8a8"/>`];
const FLO=[fl('redZ',565,66,.45)+fl('ufo',400,226,.5)+fl('moonZ',800,66,.55)+fl('globeF',800,230,.5)+fl('milk',185,226,.42),fl('specsI',215,222,.5)+fl('corZ',560,66,.45)+fl('plane',600,226,.55)+fl('sunZ',400,226,.45)+fl('rocket',800,70,.5)];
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

const DECO=[svg('0 0 1000 700',STARS(80,1000,700),'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".16">${fl('sunP',70,190,1.2)}${fl('globe',935,230,.9)}${fl('rocket',80,540,.8)}${fl('moonP',930,540,.7)}</g>`,'preserveAspectRatio="xMidYMid slice"')];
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
const askAll=async(L,run,low,n0,N)=>{let m=0;for(let i=0;i<L.ask.length;i++){setQ(L.ask[i].q);m+=await quiz3(run,low,L.ask[i]);prog(n0+i+1,N)}return m};
const ell=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const lineTo=(g,p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const btn1=(low,t,f,c='')=>{low.innerHTML=`<button class="big act1 ${c}">${t}</button>`;const b=low.firstChild;if(f)b.onclick=f;return b};
/* ---------- 天文画布工具 ---------- */
const sil={};const shade=k=>{if(sil[k])return sil[k];const i=img(k);if(!i.complete||!i.naturalWidth)return null;const c=document.createElement('canvas');c.width=c.height=280;const g=c.getContext('2d');g.drawImage(i,0,0,280,280);g.globalCompositeOperation='source-in';g.fillStyle='#1b1430';g.fillRect(0,0,280,280);return sil[k]=c};
const poly=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()};
const space=(g,w,h,n=0)=>{box(g,0,0,w,h,0,'#12174a');ell(g,w*.8,h*.1,w*.4,h*.35,'#2a2468');ell(g,w*.1,h,w*.5,h*.4,'#17306e');for(let i=0;i<60;i++){g.globalAlpha=.45+.4*Math.sin(n*2+i);dot(g,(i*97.3)%w,(i*i*31.7+i*53)%h,1+i%3*.7,'#fff')}g.globalAlpha=1};
const coneC=(g,sx,y,R,bx,r,X)=>{const c=CONE(sx,y,R,bx,r,X);poly(g,[[sx,y-R],[bx,y-r],[bx,y+r],[sx,y+R]],'#ffe06640');poly(g,c.p,'#8fa8e866');poly(g,c.u,'#050a22d8');return c};
const half=(g,x,y,r,a)=>{g.fillStyle='#071233a8';g.beginPath();g.arc(x,y,r,a-Math.PI/2,a+Math.PI/2);g.fill()};
const sunC=(g,x,y,r)=>im(g,'sunP',x,y,r*140/42);
const earthC=(g,x,y,r)=>im(g,'earthP',x,y,r*140/68);
const moonC=(g,x,y,r)=>im(g,'moonP',x,y,r*140/66);
const mix=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t)).join()+')';
// 天空中看到的太阳：(ox,oy) 是遮挡物的偏移，ob 是遮挡物的半径
const sunView=(g,x,y,r,ox,oy,ob,sky)=>{const tot=ob>=r+Math.hypot(ox,oy)-.01;g.save();if(tot){const q=g.createRadialGradient(x,y,r*.9,x,y,r*2);q.addColorStop(0,'#ffffff');q.addColorStop(.25,'#ffffffa0');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.beginPath();g.arc(x,y,r*2,0,7);g.fill();dot(g,x+ox,y+oy,Math.min(ob,r*1.04),'#0a0d22')}else{dot(g,x,y,r*1.22,'#ffb3004d');dot(g,x,y,r,'#ffc21a');dot(g,x-r*.15,y-r*.15,r*.72,'#ffd84d');g.beginPath();g.arc(x,y,r,0,7);g.clip();dot(g,x+ox,y+oy,ob,sky)}g.restore();return tot};
const win=(g,x,y,r,t,bg,f)=>{g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=bg;g.fill();g.clip();f();g.restore();g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(x,y,r,0,7);g.stroke();lab(g,x,y-r-7,t,'#ffd43b','#32204a',15)};
const bar=(g,x,y,w,v,c)=>{box(g,x,y,w,16,8,'#ffffff40');if(v>.02)box(g,x+2,y+2,Math.max(12,(w-4)*v),12,6,c)};
const G={
/* 1 影子剧场：移动道具，影子变大变小 */
async puppet(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,320),N=L.rounds.length+L.ask.length;let R=L.rounds[0],p=[170,120],on=0,t=0,okk=null,ft=0,hint=0;const S0=48,Lx=74;
 const geo=()=>{const w=C.w,h=C.h,wx=w-182,k=(wx-Lx)/(p[0]-Lx),Ly=h/2;return {w,h,wx,k,Ly,S:S0*k,Y:Ly+(p[1]-Ly)*k,TS:R[2]*105,TY:Ly+R[3]*h}};
 const put=(x,y)=>{const q=geo();p=[clamp(x,Lx+52,q.wx-46),clamp(y,34,q.h-34)]};let o=[0,0];
 drag(run,pl,e=>{const c=C.at(e);if(Math.hypot(c[0]-p[0],c[1]-p[1])>60)put(...c);o=[p[0]-c[0],p[1]-c[1]]},e=>{if(!on)return;const c=C.at(e);put(c[0]+o[0],c[1]+o[1])});
 keysFor(run,{ArrowLeft:()=>on&&put(p[0]-5,p[1]),ArrowRight:()=>on&&put(p[0]+5,p[1]),ArrowUp:()=>on&&put(p[0],p[1]-4),ArrowDown:()=>on&&put(p[0],p[1]+4)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,q=geo(),{w,h,wx,Ly}=q;box(g,0,0,w,h,0,'#231a4a');box(g,0,h*.86,w,h,0,'#4a2c3a');box(g,wx,14,170,h-28,14,'#fff3bf');poly(g,[[Lx,Ly],[wx,16],[wx,h-16]],'#ffe06659');
  const hs=S0*.42,hS=q.S*.42;poly(g,[[p[0],p[1]-hs],[wx,q.Y-hS],[wx,q.Y+hS],[p[0],p[1]+hs]],'#231a4ab0');
  g.save();g.beginPath();g.roundRect(wx,14,170,h-28,14);g.clip();const s=shade(R[0]);if(s){g.globalAlpha=.16;g.drawImage(s,wx+85-q.TS/2,q.TY-q.TS/2,q.TS,q.TS);g.globalAlpha=.86;g.drawImage(s,wx+85-q.S/2,q.Y-q.S/2,q.S,q.S);g.globalAlpha=1}const hit=Math.abs(q.S/q.TS-1)<.09&&Math.abs(q.Y-q.TY)<11;g.setLineDash([11,8]);g.lineWidth=5;g.strokeStyle=hit||!on&&ft?'#2b8a3e':'#e5484d';const z=q.TS*.94;g.beginPath();g.roundRect(wx+85-z/2,q.TY-z/2,z,z,12);g.stroke();g.restore();g.setLineDash([]);
  im(g,'lamp',Lx-42,Ly+3,104);lineTo(g,[[p[0],p[1]+20],[p[0],h*.9]],'#d9a066',6);im(g,R[0],p[0],p[1],S0*1.25);if(on&&!ft&&t<4){t+=dt;const a=Math.sin(n*4)*6;arw(g,p[0]-34,p[1],p[0]-66-a,p[1],'#ff922b',7);arw(g,p[0]+34,p[1],p[0]+66+a,p[1],'#ff922b',7)}
  lab(g,wx+85,h-30,'墙上的影子','#7048e8','#fff',15);if(on){if(hit){ft+=dt;if(ft>.55){on=0;okk()}}else{ft=0;hint+=dt;if(hint>1){hint=0;msg(Math.abs(q.S/q.TS-1)>=.09?(q.S<q.TS?'影子太小了，把道具移近灯。':'影子太大了，把道具移远一点。'):'大小刚好！再上下移动一点。')}}}});
 setQ(L.q);for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];put(i%2?C.w-240:130,C.h*(i%2?.3:.68));ft=0;t=0;hint=-2;on=1;const [w,ok]=signal();okk=ok;pl._s={geo,put,Lx,get on(){return on}};msg('这个道具是'+R[1]+'，让影子填满虚线框！');await alive(run,w);sfx('good');msg(R[4]);prog(i+1,N);await pause(run,R[4])}
 pl._s=null;ft=1;return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 2 影区飞船：看窗口里的太阳，找出影区 */
async zone(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,520,350),N=L.rounds.length+L.ask.length;let p=[330,60],to=[330,60],show_=-1,fx=0,on=0,face=1;const SX=26,SR=58,ER_=40,ex=()=>C.w*.4,cy=()=>C.h*.46;
 const see=()=>{const d1=[SX-p[0],cy()-p[1]],d2=[ex()-p[0],cy()-p[1]],s=Math.hypot(...d1),e=Math.hypot(...d2),as=Math.asin(Math.min(1,SR/s)),ae=Math.asin(Math.min(1,ER_/e));if(p[0]<ex())return {z:0,ob:0,off:9};const th=Math.abs(Math.atan2(d1[1],-d1[0])-Math.atan2(d2[1],-d2[0]));return {z:ae>=as+th?2:th<ae+as?1:0,ob:ae/as,off:th/as*(p[1]<cy()?1:-1)}};
 const go=(x,y)=>{to=[clamp(x,SX+SR+40,C.w-32),clamp(y,30,C.h-30)]};
 drag(run,pl,e=>go(...C.at(e)),e=>go(...C.at(e)));keysFor(run,{ArrowLeft:()=>go(to[0]-14,to[1]),ArrowRight:()=>go(to[0]+14,to[1]),ArrowUp:()=>go(to[0],to[1]-14),ArrowDown:()=>go(to[0],to[1]+14)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,x=ex(),y=cy();let nx=p[0]+(to[0]-p[0])*Math.min(1,dt*5),ny=p[1]+(to[1]-p[1])*Math.min(1,dt*5);if(Math.abs(nx-p[0])>.3)face=nx<p[0]?-1:1;const q=Math.hypot(nx-x,ny-y);if(q<ER_+26){nx=x+(nx-x)/q*(ER_+26);ny=y+(ny-y)/q*(ER_+26);if(Math.abs(ny-y)<4)ny+=2}p=[nx,ny];
  space(g,w,h,n);const c=coneC(g,SX,y,SR,x,ER_,w);sunC(g,SX,y,SR);earthC(g,x,y,ER_);half(g,x,y,ER_,0);lab(g,x,y+ER_+16,'地球','#fff','#32204a',15);
  if(show_>=1){lab(g,w-60,y,'本影区','#32204a','#fff',18);const a=(c.e+c.f)/2;lab(g,w-60,Math.max(24,y-a),'半影区','#1c7ed6','#fff',18);lab(g,w-60,Math.min(h-20,y+a),'半影区','#1c7ed6','#fff',18)}
  im(g,'ufo',p[0],p[1]+Math.sin(n*4)*3,62,0,face);const v=see();if(fx>0){fx-=dt;lab(g,p[0],p[1]<60?p[1]+46:p[1]-44,'找到了！','#ffd43b','#32204a',20)}
  win(g,64,h-58,46,'从飞船看太阳',v.z===2?'#04061a':v.z?'#131a4a':'#1d2766',()=>{sunView(g,64,h-58,24,0,v.z?v.off*24:200,v.z?v.ob*24:1,v.z===1?'#0a0f30':'#04061a')&&dot(g,64,h-58,62,'#04061af0')})});
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i];show_=i>=3?1:show_;setQ(R[1]);msg(i?'看看窗口里的太阳，再按报告！':'用手指拖动飞船');let first=1;
  for(;;){on=1;await alive(run,new Promise(r=>{btn1(low,'报告！',r);pl._s={R,go,ex:ex(),cy:cy(),w:C.w,h:C.h,see}}));const z=see().z;if(z===R[0])break;if(first)miss++;first=0;sfx('bad');kick(pl);msg('这里是'+L.zn[z]+'。'+L.no);if(!voEnd)say(L.no)}
  on=0;pl._s=null;low.innerHTML='';fx=2;show_=1;sfx('good');msg(R[2]);prog(i+1,N);await pause(run,R[2])}
 return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 3 转转月球：带月球绕地球一圈，再找出月食和日食的位置 */
async orbit(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,520,350),N=8+4*L.rounds.length+4*L.ask.length;let a=-1.1,ph='go',got=Array(8).fill(0),okk=null,snap=null,lit=0;const SX=30,SR=50,er=30,mr=15,cx=()=>C.w*.62,cy=()=>C.h*.48,ro=()=>Math.min(C.h*.39,C.w*.33);
 const norm=v=>Math.atan2(Math.sin(v),Math.cos(v)),stA=i=>-.7+i*Math.PI/4;
 const turn=v=>{if(ph==='off')return;const d=norm(v-a);a=norm(a+clamp(d,-.35,.35));if(ph==='go')got.forEach((z,i)=>{if(!z&&Math.abs(norm(stA(i)-a))<.17){got[i]=1;sfx('coin');const c=got.reduce((x,y)=>x+y);prog(c,N);msg(`收集了 ${c} 颗星星`);if(c===8){ph='off';okk()}}})};
 const from=e=>{const [x,y]=C.at(e);return Math.atan2(cy()-y,x-cx())};drag(run,pl,e=>turn(from(e)),e=>{const t=from(e);for(let i=0;i<9;i++)turn(t)});keysFor(run,{ArrowLeft:()=>turn(a+.09),ArrowRight:()=>turn(a-.09)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,X=cx(),Y=cy(),r=ro();if(snap!==null)a=norm(a+norm(snap-a)*Math.min(1,dt*6));const mx=X+Math.cos(a)*r,my=Y-Math.sin(a)*r;space(g,w,h,n);
  const c=coneC(g,SX,Y,SR,X,er,w);g.setLineDash([12,10]);g.strokeStyle='#ffffffb0';g.lineWidth=3;g.beginPath();g.arc(X,Y,r,0,7);g.stroke();g.setLineDash([]);
  if(ph==='go')got.forEach((z,i)=>{if(!z)im(g,'star',X+Math.cos(stA(i))*r,Y-Math.sin(stA(i))*r,30+Math.sin(n*5+i)*3)});
  const D=Math.hypot(mx-SX,my-Y),A=Math.atan2(my-Y,mx-SX),sun_=Math.abs(norm(a-Math.PI))<.16;if(Math.cos(a)<0){g.save();g.translate(SX,Y);g.rotate(A);const k=CONE(0,0,SR,D,mr,D+(sun_?r-er+6:70));poly(g,k.p,'#8fa8e84d');poly(g,k.u,'#050a22c0');g.restore()}
  sunC(g,SX,Y,SR);earthC(g,X,Y,er);half(g,X,Y,er,0);if(sun_)ell(g,X-er+4,Y+Math.sin(a)*-r*.2,4,9,'#050a22');
  const ed=c.e+(w-mx)*.05,inU=Math.cos(a)>0&&Math.abs(my-Y)<er*.8,full=Math.cos(a)>0&&Math.abs(my-Y)<er*.45;moonC(g,mx,my,mr);if(inU){g.globalAlpha=full?.78:.6;dot(g,mx,my,mr,full?'#c23b1e':'#1a1020');g.globalAlpha=1}else half(g,mx,my,mr,Math.atan2(my-Y,mx-SX));
  if(ph!=='off'){g.strokeStyle='#ffd43b';g.lineWidth=3;g.globalAlpha=.5+.5*Math.sin(n*5);g.beginPath();g.arc(mx,my,mr+8,0,7);g.stroke();g.globalAlpha=1;if(ph==='go'&&got.every(z=>!z)){const b=a+.35;arw(g,X+Math.cos(b)*(r+22),Y-Math.sin(b)*(r+22),X+Math.cos(b+.3)*(r+22),Y-Math.sin(b+.3)*(r+22),'#ff922b',7)}}
  lab(g,SX+16,Y+SR+34,'太阳','#fff','#32204a',15);lab(g,X,Y+er+15,'地球','#fff','#32204a',15);lab(g,mx,my+(my>h-50?-1:1)*(mr+14),'月球','#fff','#32204a',14);
  win(g,60,h-54,40,'从地球看月球','#0a0f30',()=>{const e=((a-Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI),x=60,y=h-54,R=28,ce=Math.cos(e),rt=e<Math.PI;g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();moonC(g,x,y,R);const dk='#161c48';g.fillStyle=dk;g.beginPath();g.arc(x,y,R+1,rt?Math.PI/2:-Math.PI/2,rt?Math.PI*1.5:Math.PI/2);g.fill();if(ce>0)ell(g,x,y,Math.abs(ce)*R,R+1,dk);else{g.save();g.beginPath();g.ellipse(x,y,Math.abs(ce)*R,R+1,0,0,7);g.clip();moonC(g,x,y,R);g.restore()}if(inU){g.globalAlpha=.8;dot(g,x,y,R,full?'#c23b1e':'#120a14');g.globalAlpha=1}g.restore()});
  lab(g,142,h-24,full?'暗红色的月球':inU?'月球变暗了':Math.cos(a)>.94?'满月':Math.cos(a)<-.94?'新月，看不见':'','','#fff',15);if(lit)lab(g,w/2,26,lit,'#e8590c','#fff',20)});
 setQ(L.q);{const [w,ok]=signal();okk=ok;pl._s={turn,ph:'go',get a(){return a}};await alive(run,w);pl._s=null}sfx('win');msg(L.done);await pause(run,L.done);
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i],T_=R[0]==='L'?0:Math.PI;setQ(R[1]);ph='set';let first=1;for(;;){await alive(run,new Promise(r=>{btn1(low,'确定',r);pl._s={turn,ph:'set',T:T_,R,get a(){return a}}}));if(Math.abs(norm(a-T_))<.17)break;if(first)miss++;first=0;sfx('bad');kick(pl);msg(L.no);if(!voEnd)say(L.no)}
  ph='off';pl._s=null;snap=T_;low.innerHTML='';lit=R[0]==='L'?'月食：太阳、地球、月球':'日食：太阳、月球、地球';sfx('good');msg(R[2]);prog(8+4*(i+1),N);await pause(run,R[2]);snap=null;lit=0}
 for(let i=0;i<L.ask.length;i++){setQ(L.ask[i].q);miss+=await quiz3(run,low,L.ask[i]);prog(8+4*(L.rounds.length+i+1),N)}return miss},

/* 4 月食调轨台：移动轨道，做出不同的月食 */
async track(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,340),N=L.rounds.length+L.ask.length;let y0=-138,x=null,on=0,okk=null,st=null;const U=58,P=104,r=22,cy=()=>C.h/2,cx=()=>C.w/2,ty=X=>cy()+y0-(X-cx())*.05;
 const set=y=>{if(on)y0=clamp(y,-144,144)};let s=0;drag(run,pl,e=>{s=C.at(e)[1]-y0},e=>set(C.at(e)[1]-s));keysFor(run,{ArrowUp:()=>set(y0-6),ArrowDown:()=>set(y0+6)});
 const kind=()=>{const d=Math.abs(y0);return d+r<=U?'total':d-r<U?'part':d-r<P?'pen':'none'};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,X=cx(),Y=cy();space(g,w,h,n);dot(g,X,Y,P,'#5a6690');dot(g,X,Y,U,'#070b24');lab(g,X,Y,'本影区','','#aeb9e8',17);lab(g,X,Y-P+20,'半影区','','#fff',16);
  g.setLineDash([14,11]);lineTo(g,[[0,ty(0)],[w,ty(w)]],'#ffd43b',5);g.setLineDash([]);const mx=x??w-34,my=ty(mx),d=Math.hypot(mx-X,my-Y);moonC(g,mx,my,r);g.save();g.beginPath();g.arc(mx,my,r,0,7);g.clip();dot(g,X,Y,P,'#32301a5c');const t=clamp((U+r-d)/(2*r),0,1);g.globalAlpha=.86;dot(g,X,Y,U,mix('#1a0a10','#c23b1e',t**5));g.globalAlpha=1;g.restore();
  if(on){for(const q of[60]){const z=ty(q),k=Math.sin(n*4)*4;arw(g,q,z-14,q,z-44-k,'#ff922b',9);arw(g,q,z+14,q,z+44+k,'#ff922b',9)}}
  if(x!==null){x-=dt*(w-68)/3.4;if(x<=34){x=34;const f=okk;okk=null;f&&f()}}if(st)lab(g,X,h-24,st[0],st[1],'#fff',24)});
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i];y0=[-138,100,8,-30][i];x=null;st=null;setQ(R[1]);msg('上下拖动轨道，再按出发！');let first=1;
  for(;;){on=1;await alive(run,new Promise(ok=>{btn1(low,'出发！',ok);pl._s={R,set}}));pl._s=null;on=0;low.innerHTML='';msg('看，月球正在移动……');sfx('zap');x=C.w-34;st=null;const [w,ok]=signal();okk=ok;await alive(run,w);const k=kind();st=[L.rn[k],k===R[0]?'#2b8a3e':'#e5484d'];if(k===R[0])break;if(first)miss++;first=0;sfx('bad');msg(`做出来的是“${L.rn[k]}”，再调一调轨道！`);nudge();await alive(run,wait(1600));x=null}
  sfx('good');msg(R[2]);prog(i+1,N);await pause(run,R[2])}
 st=null;x=null;return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 5 红月亮实验室：加奶粉或加水，调出一样的颜色 */
async milk(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,320),N=L.rounds.length+L.ask.length;let c=0,add=0,R=L.rounds[0],pt=[],okk=null,ok_=0,on=0;
 const KS=[[0,'#fffbe6'],[.3,'#ffe27a'],[.58,'#ff9a3c'],[.85,'#b8341a'],[1,'#3a0d08']],col=v=>{for(let i=1;i<KS.length;i++)if(v<=KS[i][0]){const a=KS[i-1],b=KS[i];return mix(a[1],b[1],(v-a[0])/(b[0]-a[0]))}return KS[4][1]};
 const disc=(g,x,y,r,k)=>{dot(g,x,y,r*1.25,k.replace('rgb','rgba').replace(')',',.22)'));dot(g,x,y,r,k);g.globalAlpha=.13;for(const [a,b,z] of[[-.4,-.36,.24],[.44,-.5,.14],[.5,.24,.22],[-.24,.56,.18]])dot(g,x+a*r,y+b*r,z*r,'#000');g.globalAlpha=1};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,by=h*.7,jx=w*.42,jh=Math.min(h*.5,190),jw=100,mx=w-72;if(on&&add){c=clamp(c+add*dt*.2,0,1);if(pt.length<26)pt.push([jx+rnd(-22,22),by-jh*.62-20,add])}
  box(g,0,0,w,h,0,'#1c2358');box(g,0,by+jh*.38,w,h,0,'#6b4423');box(g,0,by+jh*.38,w,8,0,'#8a5a3a');const k=col(c);
  g.globalAlpha=.4;poly(g,[[96,by-16],[jx-jw/2,by-24],[jx-jw/2,by+24],[96,by+16]],'#fff6d8');g.globalAlpha=.22+.3*(1-c);poly(g,[[jx+jw/2,by-24],[mx,by-38],[mx,by+38],[jx+jw/2,by+24]],k);g.globalAlpha=1;
  box(g,10,by-15,62,30,8,'#e5484d');poly(g,[[68,by-15],[92,by-26],[92,by+26],[68,by+15]],'#c92a2a');box(g,90,by-28,11,56,5,'#ffd43b');
  const t=by-jh*.62;box(g,jx-jw/2,t,jw,jh,16,'#e7f5ff33');box(g,jx-jw/2+4,t+jh*.2,jw-8,jh*.78,12,'#bfe3ff66');g.globalAlpha=.2+.75*c;box(g,jx-jw/2+4,t+jh*.2,jw-8,jh*.78,12,'#fff6e8');g.globalAlpha=.16+.3*c;poly(g,[[jx-jw/2+4,by-22],[jx+jw/2-4,by-24],[jx+jw/2-4,by+24],[jx-jw/2+4,by+22]],k);g.globalAlpha=1;g.strokeStyle='#a5d8ff';g.lineWidth=5;g.beginPath();g.roundRect(jx-jw/2,t,jw,jh,16);g.stroke();
  pt=pt.filter(p=>(p[1]+=dt*170)<by+jh*.2);for(const p of pt)dot(g,p[0],p[1],p[2]>0?3.5:5,p[2]>0?'#fff':'#4dabf7');if(on&&add)im(g,add>0?'milk':'jug',jx+(add>0?-34:34),Math.max(34,t-26),66,add>0?2.2:-1);
  disc(g,mx,by,38,k);lab(g,mx,by+58,'你的月亮','#7048e8','#fff',15);const sy=76;box(g,mx-62,8,124,112,16,'#ffffff1f');disc(g,mx,sy,31,col(R[0]));lab(g,mx,22,'样本','#e8590c','#fff',15);if(ok_>0){ok_-=dt;lab(g,jx,34,'一模一样！','#ffd43b','#32204a',24)}});
 setQ(L.q);for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];c=i===1?1:c*.2;msg('请调出'+R[1]);let first=1;low.innerHTML=`<div class="opts o3 mlk"><button class="mk">${icon('milk')}加奶粉</button><button class="wt">${icon('jug')}加水</button><button class="cmp">比一比</button></div>`;const [m,j,k]=low.querySelectorAll('button');const h=(b,v)=>holdBtn(b,()=>{add=v;sfx('tap')},()=>{if(add===v)add=0});h(m,1);h(j,-1);on=1;
  for(;;){await alive(run,new Promise(r=>{k.onclick=r;pl._s={R,k,get c(){return c},set c(v){c=v}}}));const d=c-R[0];if(Math.abs(d)<=.075)break;if(first)miss++;first=0;sfx('bad');msg(d<0?L.lo:L.hi);say(d<0?L.lo:L.hi)}
  on=add=0;pl._s=null;low.innerHTML='';ok_=2;sfx('good');msg(R[2]);prog(i+1,N);await pause(run,R[2])}
 return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 6 追影大飞行：驾驶飞机，留在月球的影子里 */
async chase(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,520,350),N=2*L.qs.length+L.ask.length;let p=[90,250],to=[90,250],an=0,t=0,m=0,md=0,on=0,okk=null,tot=0;const RU=40,RP=118;
 const sh=()=>{const T=md?7.5:9.5,u=(t%T)/T,w=C.w;return [-RP*.6+u*(w+RP*1.2),C.h*.37+Math.sin(u*Math.PI*2+Math.floor(t/T)*2)*C.h*.13]};const go=(x,y)=>to=[clamp(x,20,C.w-20),clamp(y,20,C.h-20)];
 drag(run,pl,e=>go(...C.at(e)),e=>go(...C.at(e)));keysFor(run,{ArrowLeft:()=>go(to[0]-24,to[1]),ArrowRight:()=>go(to[0]+24,to[1]),ArrowUp:()=>go(to[0],to[1]-24),ArrowDown:()=>go(to[0],to[1]+24)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;t+=dt;const dx=to[0]-p[0],dy=to[1]-p[1],D=Math.hypot(dx,dy);if(D>2){const v=Math.min(D,300*dt);p=[p[0]+dx/D*v,p[1]+dy/D*v];const a=Math.atan2(dy,dx);an+=Math.atan2(Math.sin(a-an),Math.cos(a-an))*Math.min(1,dt*9)}
  box(g,0,0,w,h,0,'#4dabf7');for(let i=0;i<14;i++)lineTo(g,[[(i*83)%w,(i*61+20)%h],[(i*83)%w+22,(i*61+20)%h]],'#74c0fc',4);for(const [x,y,a,b,c] of[[.14,.24,80,46,'#69db7c'],[.2,.34,50,40,'#51cf66'],[.55,.16,66,34,'#69db7c'],[.52,.62,92,50,'#69db7c'],[.62,.7,56,40,'#51cf66'],[.9,.42,60,70,'#69db7c'],[.12,.8,60,34,'#69db7c']])ell(g,w*x,h*y,a,b,c);
  const [x,y]=sh(),d=Math.hypot(p[0]-x,p[1]-y);const q=g.createRadialGradient(x,y,RU,x,y,RP);q.addColorStop(0,'#050a2299');q.addColorStop(1,'#050a2233');g.fillStyle=q;g.beginPath();g.arc(x,y,RP,0,7);g.fill();dot(g,x,y,RU,'#050a22e0');g.strokeStyle='#ffffff90';g.lineWidth=2;g.setLineDash([7,6]);g.beginPath();g.arc(x,y,RP,0,7);g.stroke();g.setLineDash([]);lab(g,x,y+RU+14,'本影区','','#fff',14);lab(g,x,y-RP+18,'半影区','','#fff',14);
  const z=d<RU?2:d<RP?1:0;im(g,'plane',p[0],p[1],66,an,1,Math.cos(an)<0?-1:1);if(on){if(z===(md?2:1))m+=dt/4.5;msg(z===2?(md?'看见日全食了，跟紧它！':'这里太黑了，是本影区。飞到外面一圈！'):z===1?(md?'这里是半影区，再飞进中间！':'看见日偏食了，留在这里！'):'不在影子里，看不见日食。快追！');prog(2*md+2*Math.min(1,m),N);if(m>=1){on=0;okk()}}
  const wx=w-64,wy=h-56,off=d<RU?d/RU*1.2:d<RP?1.2+(d-RU)/(RP-RU)*52:200;tot=z===2;win(g,wx,wy,44,'从飞机看太阳',z===2?'#1a1d4a':z?mix('#2b4a8a','#6fb4f0',(d-RU)/(RP-RU)):'#6fb4f0',()=>{if(z===2)for(let i=0;i<9;i++)dot(g,wx-36+(i*29)%74,wy-34+(i*41)%70,1.8,'#fff');sunView(g,wx,wy,24,-off*(p[0]<x?-1:1)*.9,off*.43*(p[1]<y?1:-1),25.3,z?mix('#2b4a8a','#6fb4f0',clamp((d-RU)/(RP-RU),0,1)):'#6fb4f0')});
  lab(g,wx-110,h-26,['看不见日食','日偏食','日全食'][z],['#868e96','#1c7ed6','#e8590c'][z],'#fff',19);bar(g,16,14,Math.min(220,w*.4),Math.min(1,m),'#ffd43b');lab(g,54,46,md?'日全食':'日偏食','#fff','#32204a',15)});
 for(let i=0;i<L.qs.length;i++){md=i;m=0;t=0;setQ(L.qs[i]);on=1;const [w,ok]=signal();okk=ok;pl._s={go,sh,RP,md};await alive(run,w);pl._s=null;sfx('good');msg(L.ok[i]);prog(2*(i+1),N);await pause(run,L.ok[i])}
 low.style.display='';return miss+await askAll(L,run,low,2*L.qs.length,N)},

/* 7 天空摄影师：移动月球，拍出和照片一样的日食 */
async snap(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,340),N=L.rounds.length+L.ask.length;const F=document.createElement('div');F.className='tgt';pl.append(F);let o=[-150,-40],f=.6,fl=0,on=0;const SR=70,mr=()=>SR*(1.12-.32*f),X=()=>C.w*.38,Y=()=>C.h*.42;
 const kind=()=>{const d=Math.hypot(...o),m=mr();return m>=SR+d?'total':SR>=m+d?'ring':d<(SR+m)*.93?'part':'none'};const put=(x,y)=>{o=[clamp(x,-X()+20,C.w-X()-30),clamp(y,-Y()+20,C.h*.4)];if(Math.hypot(...o)<8)o=[0,0]};let s=[0,0];
 drag(run,pl,e=>{const c=C.at(e);if(Math.hypot(c[0]-X()-o[0],c[1]-Y()-o[1])>90)put(c[0]-X(),c[1]-Y());s=[c[0]-o[0],c[1]-o[1]]},e=>{if(!on)return;const c=C.at(e);put(c[0]-s[0],c[1]-s[1])});keysFor(run,{ArrowLeft:()=>put(o[0]-6,o[1]),ArrowRight:()=>put(o[0]+6,o[1]),ArrowUp:()=>put(o[0],o[1]-6),ArrowDown:()=>put(o[0],o[1]+6)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,x=X(),y=Y(),m=mr(),d=Math.hypot(...o),k=kind(),cv=clamp((SR+m-d)/(2*SR),0,1),sky=k==='total'?'#1a1d4a':mix('#5f9fe0','#22386e',cv**2);box(g,0,0,w,h,0,sky);if(k==='total')for(let i=0;i<22;i++)dot(g,(i*97)%w,(i*61)%(h*.75),2,'#fff');sunView(g,x,y,SR,o[0],o[1],m,sky);g.setLineDash([9,8]);g.strokeStyle='#ffffffb0';g.lineWidth=3;if(k!=='total'){g.beginPath();g.arc(x+o[0],y+o[1],m,0,7);g.stroke()}g.setLineDash([]);if(k!=='total')lab(g,x+o[0],y+o[1],'月球','#ffffff30','#fff',17);
  const by=h-36;box(g,10,h-68,w-20,60,18,'#0b1036b0');const e=44,sx=w-46,qx=e+44+f*(w*.3);earthC(g,e,by-2,17);moonC(g,qx,by-2,8);sunC(g,sx,by-2,17);lineTo(g,[[e+20,by+16],[qx,by+16]],'#ffd43b',4);lab(g,(e+20+qx)/2+4,by+16,f<.4?'近':'远','#ffd43b','#32204a',13);lab(g,qx+34,by-2,'月球','','#fff',14);lab(g,e,by+20,'地球','','#fff',12);lab(g,sx,by+20,'太阳','','#fff',12);
  if(fl>0){fl-=dt*2.4;g.globalAlpha=clamp(fl,0,1);box(g,0,0,w,h,0,'#fff');g.globalAlpha=1}});
 for(let i=0;i<L.rounds.length;i++){const q=L.rounds[i],R={k:q[0]};o=[-SR*1.7,-30];f=[.5,.95,.1][i];setQ(q[2]);msg('拖动月球，再用滑杆调整远近');F.innerHTML=`<b>要拍的照片</b><img src="photos/${R.k}.jpg" alt="${PHOTOS[R.k].n}的照片" draggable="false"><b>${PHOTOS[R.k].n}</b>`;
  low.innerHTML=`<div class="thr snp"><b>近</b><input type="range" min="0" max="100" value="${f*100}" aria-label="月球离地球的远近"><b>远</b><button class="big">拍照！</button></div>`;const I=low.querySelector('input'),B=low.querySelector('button');I.oninput=()=>f=I.value/100;on=1;let first=1;
  for(;;){await alive(run,new Promise(r=>{B.onclick=r;pl._s={q,put,B,f(v){f=v;I.value=v*100},SR}}));fl=1;sfx('zap');const k=kind(),d=Math.hypot(...o),good=k===q[1]&&(k!=='part'||d>SR*.2&&d<SR*1.7);if(good)break;if(first)miss++;first=0;sfx('bad');msg(k===q[1]?'月球再多挡住太阳一点，或者少一点！':k===q[1]?'':`你拍到的是“${L.rn[k]}”。${q[1]==='total'?'让月球近一点，对准太阳中间！':q[1]==='ring'?'让月球远一点，对准太阳中间！':'让月球只挡住一部分！'}`);if(!voEnd)say(L.no)}
  on=0;pl._s=null;low.innerHTML='';sfx('good');msg(q[3]);prog(i+1,N);await pause(run,q[3])}
 F.remove();return miss+await askAll(L,run,low,L.rounds.length,N)},

/* 8 护眼小卫士：把日食眼镜丢给需要的小朋友 */
async guard(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,480,340),N=L.n+L.ask.length*4,K=Object.fromEntries(L.kinds.map(k=>[k[0],k]));let S=Array(6).fill(null),fly=[],cnt=0,t=.3,on=0,okk=null,el_=0,last=-1;
 const pos=i=>{const w=C.w,h=C.h,top=h*.27;return [w*(i%3+.5)/3,top+(h-top)*((i/3|0)+.42)/2]},z=()=>Math.min(C.w/3-22,(C.h*.73)/2-34,150);
 const tap=(x,y)=>{if(!on)return;let b=-1,bd=1e9;S.forEach((s,i)=>{if(!s||s.out||s.done)return;const q=pos(i),d=Math.hypot(q[0]-x,q[1]-y);if(d<z()*.68&&d<bd){bd=d;b=i}});if(b<0)return;const s=S[b];if(!K[s.k][2]){miss++;s.shk=.5;sfx('bad');msg(K[s.k][1]+'是安全的方法，不用丢眼镜！');if(!voEnd)say(L.no);return}s.done=1;sfx('zap');fly.push({i:b,t:0})};
 pl.onpointerdown=e=>tap(...C.at(e));keysFor(run,Object.fromEntries([1,2,3,4,5,6].map(i=>[i+'',()=>tap(...pos(i-1))])));
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,Z=z();el_+=dt;box(g,0,0,w,h,0,'#8ec5f0');ell(g,w*.2,h*.5,w*.6,h*.22,'#a9dd7c');box(g,0,h*.46,w,h,0,'#a9dd7c');box(g,0,h*.74,w,h,0,'#8bcf5f');const u=Math.min(1,cnt/L.n);sunView(g,w/2,h*.115,h*.075+4,(1-u)*-70+6,-6,h*.075+3,'#8ec5f0');
  if(on&&(t-=dt)<=0){const e=S.map((s,i)=>s?-1:i).filter(i=>i>=0&&i!==last),un=S.filter(s=>s&&K[s.k][2]&&!s.done).length;if(e.length&&S.filter(Boolean).length<4){const i=pick(e),bad=un<1||un<3&&Math.random()<.62;last=i;S[i]={k:pick(L.kinds.filter(k=>!!k[2]===bad))[0],t:0,up:0,life:bad?7:3.4}}t=rnd(.7,1.15)}
  S.forEach((s,i)=>{if(!s)return;const [x,y]=pos(i);s.t+=dt;s.up=clamp(s.up+(s.out?-dt*3.4:dt*4),0,1);if(s.shk>0)s.shk-=dt;if(s.out&&s.up<=0){S[i]=null;return}const q=x+(s.shk>0?Math.sin(n*55)*6:0),k=s.up*(2-s.up);g.save();g.beginPath();g.rect(x-Z,y-Z*.75,Z*2,Z*1.25);g.clip();im(g,s.safe?'ecl':s.k,q,y+(1-k)*Z,Z);g.restore();if(s.up>.9){lab(g,x,y+Z*.5+13,s.safe?'安全了！':K[s.k][1],s.safe?'#2b8a3e':'#fff',s.safe?'#fff':'#32204a',Math.min(17,Z*.15+3));if(K[s.k][2]&&!s.done){const r=1-s.t/s.life;g.strokeStyle=r>.4?'#ff922b':'#e5484d';g.lineWidth=6;g.beginPath();g.arc(x,y-4,Z*.52,-Math.PI/2,-Math.PI/2+r*Math.PI*2);g.stroke()}}
   if(!s.out&&s.t>s.life&&!s.done){s.out=1;if(K[s.k][2]&&on){miss++;sfx('bad');msg('哎呀，来不及了！快一点丢眼镜！')}}if(s.safe&&(s.w-=dt)<0)s.out=1});
  fly=fly.filter(o=>{o.t+=dt*3;const [x,y]=pos(o.i),k=Math.min(1,o.t);im(g,'specsI',w/3+(x-w/3)*k,h+(y-8-h)*k-Math.sin(k*3)*60,54+20*k,k*6.28);if(o.t>=1){const s=S[o.i];if(s){s.safe=1;s.w=.9}cnt++;sfx('coin');msg(`保护了 ${cnt} 位小朋友！`);prog(cnt,N);if(cnt>=L.n&&on){on=0;okk()}return false}return true});
  im(g,'specsI',w/3,h-14,58);im(g,'specsI',w*2/3,h-14,58);lab(g,70,22,`已保护 ${cnt} / ${L.n}`,'#fff','#32204a',17)});
 setQ(L.q);const [p,ok]=signal();okk=ok;on=1;pl._s={tap,pos,K,get S(){return S}};await alive(run,p);pl._s=null;S.forEach(s=>s&&(s.out=1));sfx('win');msg(L.ok);await pause(run,L.ok);low.style.display='';
 miss=Math.ceil(miss/2);for(let i=0;i<L.ask.length;i++){setQ(L.ask[i].q);miss+=await quiz3(run,low,L.ask[i]);prog(L.n+(i+1)*4,N)}return miss},

/* 9 日月滑滑卡：左、右、上滑动卡片 */
async swipe(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('swp');const cs=shuf(L.cards),N=cs.length+L.ask.length;const nm={L:'月食',S:'日食',B:'两个都对'};
 pl.innerHTML=`<i class="sL">月食</i><i class="sS">日食</i><i class="sB">两个都对</i><div class="cdk"></div>`;const K=pl.querySelector('.cdk');
 low.innerHTML=`<div class="opts o3 swb"><button data-k="L">${svg('0 0 24 24',ln(ARR.l,'#fff',4))}月食</button><button data-k="B">${svg('0 0 24 24',ln(ARR.u,'#fff',4))}两个都对</button><button data-k="S">日食${svg('0 0 24 24',ln(ARR.r,'#fff',4))}</button></div>`;let act=null;low.querySelectorAll('button').forEach(b=>b.onclick=()=>act&&act(b.dataset.k));keysFor(run,{ArrowLeft:()=>act&&act('L'),ArrowRight:()=>act&&act('S'),ArrowUp:()=>act&&act('B')});
 let s=null,c=null,d=[0,0];const mv=()=>{if(!c)return;c.style.transform=`translate(${d[0]}px,${d[1]}px) rotate(${d[0]*.06}deg)`;const k=dir(50);pl.dataset.h=k||''},dir=m=>d[1]<-m&&-d[1]>Math.abs(d[0])?'B':d[0]<-m?'L':d[0]>m?'S':'';
 drag(run,pl,e=>{s=act?[e.clientX,e.clientY]:null;if(c)c.style.transition='none'},e=>{if(!s)return;d=[e.clientX-s[0],Math.min(30,e.clientY-s[1])];mv()},()=>{if(!s)return;s=null;const k=dir(56);if(c)c.style.transition='';if(k&&act)act(k);else{d=[0,0];mv()}});
 title('月食、日食，还是两个都对？');
 for(let i=0;i<cs.length;i++){const R=cs[i];bindSay(R[1]);K.innerHTML=`${i<cs.length-1?'<div class="cdx"></div>':''}<div class="cdc">${icon(R[2])}<b>${R[1].replace('。','')}</b></div>`;c=K.querySelector('.cdc');d=[0,0];pl.dataset.h='';msg('');say(R[1]);let first=1;
  for(;;){const k=await alive(run,new Promise(r=>{act=r;pl._s={R,act:r}}));act=null;pl._s=null;if(k===R[0]){d=k==='L'?[-900,0]:k==='S'?[900,0]:[0,-900];mv();break}if(first)miss++;first=0;d=[0,0];mv();pl.dataset.h='';sfx('bad');kick(K);msg('不是“'+nm[k]+'”哦，再想一想！');nudge();await alive(run,wait(500))}
  sfx('good');msg(L.why[R[0]]);prog(i+1,N);await alive(run,wait(950))}
 pl.innerHTML='';pl.dataset.h='';pl.insertAdjacentHTML('beforeend',sv(SPACE+lineup('L',120,0)+lineup('S',330,0)+T(300,30,'月食：地球在中间',PUR,24)+T(300,424,'日食：月球在中间',ORG,24)));return Math.floor(miss/2)+await askAll(L,run,low,cs.length,N)},

/* 10 叠火箭上月球 */
async stack(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,320),N=L.n,BH=36,BW=104,CO=['#ff8787','#ffd43b','#74c0fc','#63e6be','#b197fc','#ffa94d','#f783ac','#a9e34b'];let B=[],mvg=null,fall=null,cam=0,sn=0,okk=null,pop=null,ph='idle',fly=0,pf=0;
 const drop=()=>{if(ph!=='aim'||!mvg)return;ph='fall';fall={x:mvg.x,y:mvg.y,vy:0,r:0};mvg=null;sfx('tap')};pl.onpointerdown=drop;keysFor(run,{' ':drop});const topX=()=>B.length?B[B.length-1]:0;
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,bx=w/2,gy=h-34,ch=Math.max(0,B.length*BH+150-(h-60));cam+=(ch-cam)*Math.min(1,dt*2.5);const al=clamp(B.length/7+(fly>0?.4:0),0,1),Y=v=>v+cam+fly;
  box(g,0,0,w,h,0,mix('#8ec5f0','#12174a',al));if(al>.25){g.globalAlpha=al;for(let i=0;i<50;i++)dot(g,(i*97.3)%w,((i*i*31.7+i*53)+cam*.4+fly*.5)%h,1.8,'#fff');g.globalAlpha=1}for(const [x,y] of[[.14,70],[.8,20],[.3,-120],[.86,-160]])if(al<.9){g.globalAlpha=1-al;ell(g,w*x,Y(y),52,15,'#fff');ell(g,w*x+10,Y(y)-12,28,16,'#fff');g.globalAlpha=1}
  moonC(g,w-64,60+(fly>0?0:(1-al)*20),34+al*16);ell(g,bx,Y(gy)+44,w*.8,56,'#69db7c');box(g,bx-90,Y(gy),180,60,8,'#868e96');box(g,bx-90,Y(gy),180,8,4,'#ced4da');
  const blk=(x,y,i)=>{box(g,x-BW/2,y,BW,BH,7,CO[i%8]);box(g,x-BW/2,y,BW,7,4,'#ffffff70');dot(g,x-26,y+20,8,'#ffffffd0');dot(g,x,y+20,8,'#ffffffd0');dot(g,x+26,y+20,8,'#ffffffd0')};
  if(ph==='fly'){fly+=dt*(30+fly*1.1)}
  const lift=ph==='fly'?fly:0;const RY=v=>v+cam+(ph==='fly'?-Math.min(lift*.25,60):0);if(ph==='fly'||ph==='done'){const fy=RY(gy);if(B.length)for(const s of[-26,0,26])poly(g,[[bx+B[0]+s-13,fy],[bx+B[0]+s+13,fy],[bx+B[0]+s,fy+44+Math.sin(n*40+s)*12]],s?'#ffa94d':'#ffe066')}
  B.forEach((x,i)=>blk(bx+x,RY(gy-(i+1)*BH),i));if((ph==='fly'||ph==='nose')&&B.length){const x=bx+topX(),y=RY(gy-B.length*BH);poly(g,[[x-BW/2,y],[x-BW*.3,y-34],[x,y-60],[x+BW*.3,y-34],[x+BW/2,y]],'#e5484d');im(g,'globeF',x,y-22,34);const z=bx+B[0],b=RY(gy);poly(g,[[z-BW/2,b-BH],[z-BW/2-30,b],[z-BW/2,b]],'#e5484d');poly(g,[[z+BW/2,b-BH],[z+BW/2+30,b],[z+BW/2,b]],'#e5484d')}
  if(ph==='aim'){sn+=dt;const A=Math.min(w*.34,150),x=Math.sin(sn*1.75)*A,y=54;mvg={x,y:y-cam};lineTo(g,[[bx+x,10],[bx+x,y]],'#adb5bd',5);box(g,bx-A-60,4,A*2+120,10,5,'#ffd43b');blk(bx+x,y,B.length);const tx=bx+topX(),tp=Y(gy-B.length*BH);g.setLineDash([8,8]);g.strokeStyle='#ffffffb0';g.lineWidth=3;g.strokeRect(tx-BW/2,tp-BH,BW,BH);g.setLineDash([])}
  if(fall){fall.vy+=900*dt;fall.y+=fall.vy*dt;const ty=gy-(B.length+1)*BH,d=fall.x-topX();if(!fall.out&&fall.y>=ty){if(Math.abs(d)<BW*.62){B.push(Math.abs(d)<9?topX():clamp(fall.x,-90,90));const pe=Math.abs(d)<9;pop=[pe?'完美！':Math.abs(d)<30?'叠好了！':'有点歪哦！',0,pe];fall=null;sfx(pe?'win':'coin');pf+=pe;okk(1)}else{fall.out=1;sfx('bad');pop=['掉下去了，再来一次！',0,0];okk(0)}}if(fall){if(fall.out)fall.r+=dt*5;const y=fall.y+cam;g.save();g.translate(bx+fall.x,y+BH/2);g.rotate(fall.r);g.translate(-bx-fall.x,-y-BH/2);blk(bx+fall.x,y,B.length);g.restore();if(y>h+80)fall=null}}
  if(pop&&(pop[1]+=dt)<1.6)lab(g,w/2,h*.46,pop[0],pop[2]?'#ffd43b':'#fff','#32204a',26);lab(g,62,34,`火箭 ${B.length} 节`,'#fff','#32204a',16)});
 const Qs=shuf(QUIZ).slice(0,N);
 for(let i=0;i<N;i++){const Q=Qs[i],o=shuf([Q.a,...Q.x]);ph='idle';setQ(Q.q);low.innerHTML=`<div class="opts o3">${o.map(t=>`<button>${t}</button>`).join('')}</div>`;const Bt=[...low.querySelectorAll('button')],k=await alive(run,new Promise(r=>Bt.forEach((b,j)=>b.onclick=()=>r(j)))),right=o[k]===Q.a;Bt.forEach(b=>b.disabled=true);Bt[o.indexOf(Q.a)].classList.add('y');hush();
  if(right){sfx('good');msg('答对了！看准位置，放开火箭！');await alive(run,wait(800));for(;;){sn=Math.random()*4;const [p,ok]=signal();okk=ok;ph='aim';btn1(low,'放开！',drop,'stop');pl._s={drop,get off(){return mvg?mvg.x-topX():99},get ph(){return ph}};const r=await alive(run,p);pl._s=null;ph='idle';if(r)break;await alive(run,wait(900))}low.innerHTML=''}
  else{miss++;Bt[k].classList.add('n');sfx('bad');msg('正确答案是：'+Q.a);await alive(run,wait(900))}
  msg(Q.why);await alive(run,wait(500));await pause(run,Q.why);prog(i+1,N)}
 low.innerHTML='';if(!B.length)B.push(0);ph='nose';msg(`你叠了 ${B.length} 节火箭，有 ${pf} 节是完美的！`);await alive(run,wait(900));const w_=say(L.win);await alive(run,wait(2600));ph='fly';sfx('win');confetti();await alive(run,w_);await alive(run,wait(2200));return miss}
};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
