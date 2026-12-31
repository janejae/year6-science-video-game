{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('wenduqiangdu')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('wenduqiangdu',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#1971c2"/><stop offset=".7" stop-color="#4dabf7"/><stop offset="1" stop-color="#a5d8ff"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/><g opacity=".5"><g transform="translate(0,190) scale(2.02,1)">${skyline(340,'#74c0fc')}</g></g>${fl('crane',560,400,1.5)}${fl('twinI',1120,415,1.35)}${pa('M0 512q300-24 600-4t600-10v80H0z','#e9b45f')}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#4dabf7"/><rect y="150" width="1000" height="80" fill="#74c0fc"/><rect y="222" width="1000" height="78" fill="#51cf66"/>${[[60,250],[320,270],[620,246],[880,268]].map(([x,y])=>el(x,y,50,9,'#40a34a')).join('')}<rect y="220" width="1000" height="9" fill="#8ce99a"/>`,
`<rect width="1000" height="300" fill="#e8814a"/><rect y="150" width="1000" height="80" fill="#f4a261"/><rect y="222" width="1000" height="78" fill="#c98f4b"/>${[[90,262],[380,250],[660,272],[930,250]].map(([x,y])=>el(x,y,46,9,'#a8741f')).join('')}<rect y="220" width="1000" height="9" fill="#ffd8a8"/>`];
const FLO=[fl("pyrM",250,40,.46)+fl('domeB',560,60,.46)+fl('coneB',800,56,.42)+fl('chairB',400,226,.42)+fl('burjI',600,228,.42)+fl('kidA',205,232,.42),fl("house1",250,56,.5)+fl('bridge1',560,60,.5)+fl('truck',400,236,.42)+fl('bricks',215,234,.42)+fl('tower1',800,60,.46)+fl('kidB',600,232,.42)];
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

const DECO=[svg('0 0 1000 700',`<g opacity=".45">${cloudS(90,150,1.2)}${cloudS(910,130,1.3)}</g>${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#51cf66','opacity=".45"')}<g opacity=".3">${fl('pyrM',60,590,1)}${fl('domeB',940,585,1)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".32">${fl('crane',70,540,1.1)}${fl('bricks',935,590,.9)}</g>${pa('M0 700v-50q170-40 340-6t330-4 330 0v60z','#c98f4b','opacity=".6"')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'小小建筑师诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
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
const ringS=(g,x,y,r,c,w=6,d)=>{g.save();if(d)g.setLineDash(d);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.restore()};
// 户外背景
const outd=(g,w,h,gy,k=0)=>{box(g,0,0,w,h,0,['#cdeffd','#bfe6ff','#1b2a5e','#fff3d6','#d0ebff'][k]);if(k===3){for(let x=30;x<w;x+=90)box(g,x,0,8,gy,0,'#ffe8b8');box(g,0,gy,w,h-gy,0,'#d9a066');box(g,0,gy,w,8,0,'#b98046');return}
 if(k!==2)for(const [x,y,s] of[[.18,.12,1],[.78,.18,.8]]){const X=w*x,Y=h*y+10;ell(g,X,Y,34*s,12*s,'#fff');dot(g,X-10*s,Y-8*s,13*s,'#fff');dot(g,X+9*s,Y-10*s,16*s,'#fff')}
 if(k===1)for(let i=0;i*56<w;i++){const H=40+(i*37%5)*17;box(g,i*56,gy-H,46,H,2,'#9ccdf0')}
 box(g,0,gy,w,h-gy,0,['#51cf66','#f2cf94','#3b2f5c','','#f1fbff'][k]);box(g,0,gy,w,7,0,['#40a34a','#e0b46c','#5a4a78','','#a5d8ff'][k])};
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const cogD=(g,x,y,c='#e5484d',t)=>{dot(g,x,y,10,'#fff');dot(g,x,y,7,c);if(t)lab(g,x+46,y,t,c,'#fff',15)};
const wind=(g,w,h,n,a=1)=>{g.globalAlpha=.75*a;for(let i=0;i<7;i++){const x=((n*420+i*170)%(w+260))-160,y=h*(.16+.09*i);lineTo(g,[[x,y],[x+60,y-6],[x+120,y]],i%2?'#74c0fc':'#fff',5)}g.globalAlpha=1};
const G={
/* 1 推一推，压一压 */
async testlab(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,320),N=L.items.length*2+L.ask.length,TB={chairB:[.38,.82],rack:[.33,.72],boxT:[.44,.32],pole:[.06,.88],pyrM:[.46,.64]};let I=L.items[0],act='',t=0,done={},okk=null;
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,gy=h*.84,z=Math.min(w*.62,h*.66),[k,,st,sg]=I,[hb,top]=TB[k],cx=w/2;outd(g,w,h,gy,3);box(g,cx-w*.36,gy-4,w*.72,18,6,'#8a5a3a');const by=gy-4;let ang=0,sy=1,hx=null,wy=null;
  if(act){t+=dt;const back=t>2.1?ease((t-2.1)/.4):0;if(act==='push'){const a=ease(t/.45);hx=cx-hb*z-z*.34-(1-a)*w*.4-back*w*.4;if(t>.45){const q=t-.45;if(st)ang=Math.sin(q*13)*.09*Math.exp(-q*3);else ang=Math.min(1,q*q*3.2)*1.5*(1-back);hx+=st?0:Math.min(20,q*60)}}
   else{const a=ease(t/.5),ty=by-top*z;if(!sg&&t>.5)sy=1-.62*ease((t-.5)/.25)*(1-back);wy=by-top*z*sy-(1-a)*h*.5-back*h*.5+(sg&&t>.5?Math.sin((t-.5)*18)*2*Math.exp(-(t-.5)*4):0)}
   if(t>.5&&!done['s'+act]){done['s'+act]=1;const bad=act==='push'?!st:!sg;sfx(bad?'bad':'tap');msg(act==='push'?(st?'推不倒！':'一推就倒了！'):(sg?'压不坏！':'变形了！'))}
   if(t>2.5){done[act]=1;act='';okk&&okk()}}
  g.save();g.translate(cx+(ang>.1?hb*z:0),by);g.rotate(ang);g.translate(ang>.1?-hb*z:0,0);g.scale(1+(1-sy)*.3,sy);const i=imgB(k);if(i.complete&&i.naturalWidth)g.drawImage(i,-z/2,-z*131/140,z,z);g.restore();
  if(hx!==null)imB(g,'hand',hx,by-top*z*.72,z*.5);if(wy!==null)imB(g,'wgt',cx,wy-z*.18,z*.42);lab(g,cx,26,I[1],'#1971c2','#fff',21)});
 for(let r=0;r<L.items.length;r++){I=L.items[r];act='';done={};if(!r)setQ(L.q);else{title(L.q);bindSay(L.q)}msg(`第 ${r+1} 件：两个测试都要做！`);
  low.innerHTML='<div class="opts two2"><button class="act2">推一推</button><button class="act2">压一压</button></div>';const B=[...low.querySelectorAll('button')];const [p,ok]=signal();okk=()=>{B.forEach((b,j)=>{b.disabled=false;if(done[['push','press'][j]])b.classList.add('y')});if(done.push&&done.press)ok()};B.forEach((b,j)=>b.onclick=()=>{if(act)return;act=['push','press'][j];t=0;done['s'+act]=0;B.forEach(z=>z.disabled=true)});pl._s={ph:'t',B};await alive(run,p);okk=null;prog(r*2+1,N);
  setQ(L.q2);msg('选一个稳度，再选一个强度！');low.innerHTML='<div class="opts o4 tog">'+['稳度高','稳度低','强度大','强度小'].map(x=>`<button>${x}</button>`).join('')+'</div>';const R=[I[2]?0:1,I[3]?2:3],T=[...low.querySelectorAll('button')],got=new Set();let f=1;pl._s={ph:'r',R,T,got};
  await alive(run,new Promise(ok=>T.forEach((b,j)=>b.onclick=()=>{if(R.includes(j)){b.classList.add('y');b.disabled=true;T[j^1].disabled=true;T[j^1].classList.add('off');got.add(j);sfx('good');if(got.size===2)ok()}else{if(f)miss++;f=0;b.classList.add('off');b.disabled=true;kick(b);sfx('bad');msg(j<2?'想一想，刚才推的时候倒了吗？':'想一想，刚才压的时候变形了吗？');nudge()}})));pl._s=null;hush();msg(I[4]);prog(r*2+2,N);await pause(run,I[4])}
 return miss+await askAll(L,run,low,L.items.length*2,N)},

/* 2 描出稳固的形状：在真实照片上描线 */
async trace(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('tcw');const N=L.rounds.length*2+L.ask.length;const arc=(cx,cy,rx,ry)=>Array.from({length:19},(_,i)=>[cx-Math.cos(Math.PI*i/18)*rx,cy-Math.sin(Math.PI*i/18)*ry]);const SH={dome:arc(.443,.47,.092,.22),arch:arc(.462,.8,.262,.36)};
 for(let r=0;r<L.rounds.length;r++){const [k,ni,sh,why]=L.rounds[r],P=PHOTOS[k],W=720,H=Math.round(720*P.h/P.w),raw=(typeof sh==='string'?SH[sh]:sh).map(([x,y])=>[x*W,y*H]);
  let tot=0;const sg=raw.slice(1).map((q,i)=>{const d=Math.hypot(q[0]-raw[i][0],q[1]-raw[i][1]);tot+=d;return d}),M=34,pt=[];for(let i=0;i<=M;i++){let d=tot*i/M,j=0;while(j<sg.length-1&&d>sg[j]){d-=sg[j];j++}const f=Math.min(1,d/sg[j]);pt.push([raw[j][0]+(raw[j+1][0]-raw[j][0])*f,raw[j][1]+(raw[j+1][1]-raw[j][1])*f])}
  pl.innerHTML=`<div class="trc" style="--r:${P.w/P.h}"><img src="photos/${k}.jpg" alt="${P.n}" draggable="false"><canvas width="${W}" height="${H}"></canvas><b>${P.n}</b></div>`;const cd=pl.firstChild,c=cd.querySelector('canvas'),g=c.getContext('2d'),hit=new Set();let fin=0,okk,last=null;
  const [p,ok]=signal();okk=ok;loop(run,c,(dt,n)=>{if(!c.isConnected)return false;g.clearRect(0,0,W,H);if(fin){g.fillStyle='rgba(255,224,102,.42)';g.beginPath();pt.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()}pt.forEach((q,i)=>{if(!hit.has(i)){dot(g,...q,11,'#0b3c5d');dot(g,...q,7,'#ffe066')}});for(let i=0;i<M;i++)if(hit.has(i)&&hit.has(i+1)){lineTo(g,[pt[i],pt[i+1]],'#fff',20)}for(let i=0;i<M;i++)if(hit.has(i)&&hit.has(i+1))lineTo(g,[pt[i],pt[i+1]],'#e64980',12);if(!hit.size){const q=pt[Math.floor(n*12)%(M+1)];ringS(g,...q,24,'#fff',7)}if(last&&!fin)dot(g,...last,13,'#e64980')});
  const rub=(x,y)=>{if(fin)return;last=[x,y];const R=Math.max(40,W/c.getBoundingClientRect().width*24);pt.forEach((q,i)=>{if(Math.hypot(q[0]-x,q[1]-y)<R)hit.add(i)});msg(`描了 ${Math.round(hit.size/(M+1)*100)}%`);if(hit.size>=M-1){fin=1;for(let i=0;i<=M;i++)hit.add(i);ok()}};
  const xy=e=>{const b=c.getBoundingClientRect();return [(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]};let pr=null;drag(run,c,e=>{pr=xy(e);rub(...pr)},e=>{const q=xy(e),m=Math.max(1,Math.ceil(Math.hypot(q[0]-pr[0],q[1]-pr[1])/20));for(let i=1;i<=m;i++)rub(pr[0]+(q[0]-pr[0])*i/m,pr[1]+(q[1]-pr[1])*i/m);pr=q},()=>{last=null});
  low.innerHTML='';if(!r)setQ(L.q);else{title(L.q);bindSay(L.q)}msg('从一头描到另一头！');pl._s={rub,pt};await alive(run,p);pl._s=null;sfx('good');prog(r*2+1,N);msg('描好了！这是什么形状？');const o=shuf([ni,...shuf([0,1,2,3,4].filter(i=>i!==ni)).slice(0,2)]);pl._r=L.names[ni];miss+=await choose(run,low,o.map(i=>L.names[i]),o.indexOf(ni),'o3');pl._r=0;cd.classList.add('open');msg(why);prog(r*2+2,N);await pause(run,why)}
 pl.innerHTML='';return miss+await askAll(L,run,low,L.rounds.length*2,N)},

/* 3 倾斜实验台 */
async tilt(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,320),N=L.exp.length*2+1+L.ask.length,CL=[['#ffd43b','#f08c00'],['#69db7c','#2b8a3e'],['#ff8787','#c92a2a']],LT='ABC';let O=[],A=0,up=0,okk=null,ph='',cap='';
 const load=b=>{A=0;up=0;O=b.map(([w,h],i)=>({w,h,i,f:0,v:0,a:0}))};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,gy=h*.9;outd(g,w,h,gy,3);const s=Math.min(.66*h/320,.95),hy=gy-10,len=Math.min(w*.74,(gy-72*s-20)/.58),hx=(w+len)/2+10;if(up&&ph==='go')A=Math.min(.62,A+dt*.105);
  const gap=len/3;let nf=0;for(const o of O){o.u=len-gap*(o.i+.5);if(!o.f&&Math.tan(A)>o.w/o.h){o.f=1;sfx('bad');msg(`${LT[o.i]} 倒了！`);o.a=Math.round(A*57.3)}if(o.f){o.v=Math.min(1,o.v+dt*1.9);if(o.v<1)nf=1}}
  g.save();g.translate(hx,hy);g.rotate(A);box(g,-len-14,0,len+26,12,5,'#8a5a3a');
  for(const o of [...O].sort((a,b)=>a.f-b.f)){const W=o.w*s,H=o.h*s;g.save();const sl=o.v>.6?(o.v-.6)*60:0;g.globalAlpha=o.f?Math.max(.0,1-Math.max(0,o.v-.55)*2.2):1;g.translate(-o.u+W/2+sl,0);g.rotate(o.f?Math.min(1,o.v*1.7)**2*1.57:0);const [c1,c2]=CL[o.i];box(g,-W,-H,W,H,4,c1);g.globalAlpha*=.4;box(g,-W*.32,-H,W*.32,H,4,c2);g.globalAlpha/=.4;ell(g,-W/2,-H,W/2,W*.13,c2);if(!o.f)lab(g,-W/2,-H-W*.13-13,LT[o.i],c2,'#fff',18);g.restore()}g.restore();g.globalAlpha=1;
  dot(g,hx,hy+4,9,'#495057');
  if(ph==='go')for(const o of O)if(!o.f){const H=o.h*s/2,X=hx-o.u*Math.cos(A)+H*Math.sin(A),Y=hy-o.u*Math.sin(A)-H*Math.cos(A),yb=hy-(hx-X)*Math.tan(A),r=Math.tan(A)/(o.w/o.h),c=r>.82?'#e5484d':'#2b8a3e';g.save();g.setLineDash([5,6]);lineTo(g,[[X,Y],[X,yb]],c,4);g.restore();cogD(g,X,Y,c)}
  lab(g,54,28,`${Math.round(A*57.3)}°`,'#1971c2','#fff',22);if(cap)lab(g,w/2+40,28,cap,'#fff','#32204a',Math.min(17,w/28));
  if(ph==='go'){const fl=O.filter(o=>o.f).length;if(okk&&!nf)okk(fl)}});
 const lift=()=>{const b=btn1(low,'按住：抬高木板');b.style.touchAction='none';holdBtn(b,()=>{up=1},()=>{up=0});return b};
 for(let r=0;r<L.exp.length;r++){const E=L.exp[r];load(E.b);ph='';cap=E.t;setQ(E.pq);msg('先猜一猜！');low.innerHTML=`<div class="opts o3">${[...LT].map(t=>`<button>${t}</button>`).join('')}</div>`;const B=[...low.querySelectorAll('button')];pl._s={ph:'g',B,a:E.a};const gs=await alive(run,new Promise(ok=>B.forEach((b,i)=>b.onclick=()=>ok(i))));sfx('tap');prog(r*2+1,N);
  setQ(L.hq);msg(`你猜 ${LT[gs]} 最先倒下，看看对不对！`);lift();ph='go';const [p,ok]=signal();okk=k=>{if(k===3){okk=null;ok()}};pl._s={ph:'l',up(v){up=v}};await alive(run,p);pl._s=null;up=0;low.innerHTML='';const od=[...O].sort((a,b)=>a.a-b.a).map(o=>LT[o.i]);if(gs!==E.a)miss++;sfx(gs===E.a?'win':'tap');msg(`${gs===E.a?'猜对了！':'这次没猜中。'}倒下的次序：${od.join('、')}`);ph='';load(E.b);prog(r*2+2,N);await pause(run,E.why)}
 let f=1;for(;;){load(L.cb);cap='只让最高的 B 倒下！';ph='';if(f)setQ(L.cq);else{title(L.cq);bindSay(L.cq)}lift();ph='go';const [p,ok]=signal();let hold=0;okk=k=>{if(k>1){okk=null;ok(0)}else if(k===1&&!up){okk=null;ok(1)}};pl._s={ph:'c',up(v){up=v},k(){return O.filter(o=>o.f).length}};const w=await alive(run,p);pl._s=null;up=0;ph='';low.innerHTML='';if(w){sfx('win');msg('太准了！');await pause(run,L.cok);break}if(f)miss++;f=0;msg('太高了，再来一次！');await pause(run,L.cno)}
 cap='';prog(5,N);return miss+await askAll(L,run,low,5,N)},

/* 4 稳度改造工厂 */
async fixit(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,460,320),N=L.st.length*2;for(const s of L.st)for(let i=0;i<=10;i++)imgB(s.k+i);let S=L.st[0],v=0,wt=-1,ok_=0,okk=null,lock=1,fall=0,st0=null;
 const CG={bottle:v=>[70,78+v*24],cork:v=>[70,60],skater:v=>[70,66+v*22],grandpa:v=>[60,72],phone:v=>[70,44+v*46]},BS={bottle:v=>[48,92],cork:v=>[53-v*42,87+v*42],skater:v=>[38,104],grandpa:v=>[38,96+v*34],phone:v=>[40,100]},BG_={skater:4,phone:3,cork:3,bottle:0,grandpa:0};
 const need=()=>S.k==='bottle'?.75:.6;drag(run,pl,e=>{if(lock)return;const p=C.at(e);if(S.k==='bottle'){if(v<.99){v=Math.min(1,v+.2);sfx('coin');msg(v>=.75?'石头够多了，按起风测试！':`放了 ${Math.round(v*5)} 块石头`)}}else st0=[...p,v]},e=>{if(!st0||lock)return;const p=C.at(e),d=S.m?(p[0]-st0[0])*(S.k==='cork'&&st0[0]<C.w/2?-1:1):p[1]-st0[1];v=clamp(st0[2]+d/(S.m?120:110),0,1)},()=>{st0=null});
 keysFor(run,{ArrowDown:()=>{if(!lock)v=Math.min(1,v+.1)},ArrowRight:()=>{if(!lock)v=Math.min(1,v+.1)},ArrowUp:()=>{if(!lock)v=Math.max(0,v-.1)},ArrowLeft:()=>{if(!lock)v=Math.max(0,v-.1)}});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,gy=h*.86,z=Math.min(w*.62,h*.74),u=z/140,cx=w/2;outd(g,w,h,gy,BG_[S.k]);let a=0;if(wt>=0){wt+=dt;wind(g,w,h,n);if(ok_)a=Math.sin(wt*9)*.035;else a=Math.min(1,Math.max(0,wt-.5)**2*2.4)*1.45;if(wt>2.2){wt=-1;okk&&okk()}}
  const [b0,b1]=BS[S.k](v),[gx,gy2]=CG[S.k](v);g.save();g.translate(cx+(b1-70)*u,gy);g.rotate(a);const i=imgB(S.k+Math.round(v*10));if(i.complete&&i.naturalWidth)g.drawImage(i,-b1*u,-131*u,z,z);g.restore();
  if(wt<0){const Y=gy+14;lineTo(g,[[cx+(b0-70)*u,Y],[cx+(b1-70)*u,Y]],'#e8590c',6);for(const b of[b0,b1])lineTo(g,[[cx+(b-70)*u,Y-7],[cx+(b-70)*u,Y+7]],'#e8590c',6);lab(g,cx+((b0+b1)/2-70)*u,Y+19,'底部面积',null,S.k==='skater'||S.k==='grandpa'||S.k==='bottle'?'#7f2d00':'#fff',14);cogD(g,cx+(gx-70)*u,gy-(131-gy2)*u,'#e5484d','重心');
   if(!lock&&v<.12){const k=Math.sin(n*4)*7;if(S.k==='bottle'){for(let q=0;q<4;q++)im(g,'stone',w*.13+q%2*34,gy-22-(q>>1)*24,54);arw(g,w*.24,gy-90+k,w*.38,gy-120+k,'#e8590c',9)}else if(S.m){if(S.k==='cork')arw(g,cx-z*.28+k,gy-26,cx-z*.28-56+k,gy-26,'#e8590c',10);arw(g,cx+z*.34+k,gy-26,cx+z*.34+56+k,gy-26,'#e8590c',10)}else arw(g,cx+z*.5,h*.3+k,cx+z*.5,h*.3+76+k,'#e8590c',11)}}
  lab(g,cx,24,S.n,'#1971c2','#fff',20)});
 for(let r=0;r<L.st.length;r++){S=L.st[r];v=0;lock=0;setQ(S.q);msg(S.tip);let f=1;for(;;){lock=0;const b=btn1(low,'起风测试！');const [p,ok]=signal();b.onclick=()=>{b.onclick=null;lock=1;ok_=v>=need();okk=ok;wt=0;sfx('split');low.innerHTML=''};pl._s={ph:'v',b,set(x){v=x}};await alive(run,p);okk=null;pl._s=null;if(ok_)break;sfx('bad');if(f)miss++;f=0;msg('还不够稳，再改一改！');await pause(run,L.fall)}
  sfx('good');prog(r*2+1,N);setQ(L.mq);msg('稳住了！');pl._r=['降低重心','增加底部面积'][S.m];miss+=await choose(run,low,['降低重心','增加底部面积'],S.m,'two2');pl._r=0;msg(S.why);prog(r*2+2,N);await pause(run,S.why)}
 return Math.ceil(miss*.7)},

/* 5 不倒的高塔 */
async sculpt(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,460,340),N=1+L.rounds.length*2+L.ask.length;let ph='pile',P=[0,0,0],W=[],bud=0,okk=null,sel=-1,q=-1,bad=-1,why='',hit=0,hint=0,pu=[0,0,0];
 const geo=()=>{const gy=C.h*.8,n=W.length||5,rh=Math.min(54,(gy-54)/n),u=Math.min(38,(C.w-30)/8.4);return {gy,rh,u,cx:C.w/2}};const left=()=>bud-W.reduce((a,b)=>a+b,0);
 const setW=(i,x)=>{if(i<0||i>=W.length)return;const m=clamp(Math.round(x),1,8),v=Math.min(m,W[i]+left());if(v!==W[i]){W[i]=v;sfx('tap')}msg(`还剩 ${left()} 块砖`)};
 const pile=i=>{if(ph!=='pile'||P[i]>=4)return;P[i]++;pu[i]=.25;sfx('split');const k=P.filter(p=>p>=4).length;msg(`打好了 ${k} 根桩`);if(k===3){ph='';okk()}};
 drag(run,pl,e=>{const [x,y]=C.at(e),o=geo();if(ph==='pile'){pile(clamp(Math.floor((x-o.cx)/80+1.5),0,2));return}if(ph==='b'){sel=Math.floor((o.gy-y)/o.rh);if(sel>=W.length||sel<0)sel=-1;else setW(sel,Math.abs(x-o.cx)*2/o.u)}},e=>{if(ph==='b'&&sel>=0){const [x]=C.at(e),o=geo();setW(sel,Math.abs(x-o.cx)*2/o.u)}},()=>{});
 keysFor(run,{ArrowUp:()=>sel=Math.min(W.length-1,sel+1),ArrowDown:()=>sel=Math.max(0,sel-1),ArrowLeft:()=>ph==='b'&&setW(sel,W[sel]-1),ArrowRight:()=>ph==='b'&&setW(sel,W[sel]+1)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;if(q>=0){q+=dt;if(q>2.6){q=-1;okk&&okk()}}const sh=q>=0?Math.sin(n*42)*5*Math.min(1,(2.6-q)*2):0,o=geo();g.save();g.translate(sh,0);outd(g,w+20,h,o.gy,1);
  for(let i=0;i<3;i++){const X=o.cx+(i-1)*80,d=P[i]/4*(h-o.gy-8),H=60;if(pu[i]>0)pu[i]-=dt;box(g,X-9,o.gy+d-(ph==='pile'?H:Math.min(H,d)),18,ph==='pile'?H:Math.min(H,d),3,'#868e96');if(ph==='pile'){const Y=o.gy+d-H-26-(pu[i]>0?0:P[i]>=4?0:26+Math.sin(n*4+i)*5);if(P[i]<4)box(g,X-24,Y,48,24,5,'#e8590c');else lab(g,X,o.gy-20,'✓','#12b886','#fff',20)}}
  if(ph==='pile'){box(g,0,o.gy+7,w+20,h-o.gy-7,0,'#d9a066');g.globalAlpha=.6;for(let i=0;i<3;i++){const X=o.cx+(i-1)*80,d=P[i]/4*(h-o.gy-8);box(g,X-9,o.gy+7,18,Math.max(0,d-7),3,'#868e96')}g.globalAlpha=1;lab(g,o.cx,28,'点一点，打地基！','#ffe066','#32204a',20)}
  else W.forEach((v,i)=>{let X=o.cx,Y=o.gy-(i+1)*o.rh,a=0;if(q>=0){X+=Math.sin(n*30+i)*i*.8;if(bad>=0&&q>.8){const t=q-.8;if(why==='thin'){a=Math.min(1.5,t*t*1.3);const R=(i+.5)*o.rh,bx=o.cx+W[0]*o.u/2;const lx=o.cx-bx,ly=-R;X=bx+lx*Math.cos(a)-ly*Math.sin(a);Y=o.gy+lx*Math.sin(a)+ly*Math.cos(a)-o.rh/2}else if(i>=bad){X+=t*90;Y=Math.min(o.gy-o.rh,Y+t*t*190);a=t*(.6+i*.1)}}}
   g.save();g.translate(X,Y+o.rh/2);g.rotate(a);const bw=v*o.u;if(hint&&ph==='b'){const t=clamp(W.length+1-i,1,8)*o.u;g.setLineDash([7,6]);g.strokeStyle='#e64980';g.lineWidth=3;g.strokeRect(-t/2,-o.rh/2+2,t,o.rh-5);g.setLineDash([])}box(g,-bw/2,-o.rh/2+1,bw,o.rh-3,5,sel===i&&ph==='b'?'#ffd43b':i%2?'#4dabf7':'#339af0');for(let k=0;k<v;k++)box(g,-bw/2+k*o.u+o.u*.28,-o.rh*.24,o.u*.44,o.rh*.46,2,'#e7f5ff');g.restore()});
  if(ph==='b'){lab(g,w-70,26,`剩 ${left()} 块砖`,'#fff','#e8590c',18);if(sel<0){const k=Math.sin(n*4)*8,Y=o.gy-o.rh/2;arw(g,o.cx+2.1*o.u+k,Y,o.cx+3.6*o.u+k,Y,'#e8590c',10);arw(g,o.cx-2.1*o.u-k,Y,o.cx-3.6*o.u-k,Y,'#e8590c',10)}}g.restore();if(q>=0)lab(g,w/2,26,'地震啦！','#e5484d','#fff',26)});
 setQ(L.pq);{const [p,ok]=signal();okk=ok;pl._s={ph:'pile',go(){pile(P.findIndex(p=>p<4))}};await alive(run,p)}pl._s=null;okk=null;sfx('good');prog(1,N);await pause(run,L.okp);
 for(let r=0;r<L.rounds.length;r++){const R=L.rounds[r];W=Array(R.n).fill(4);bud=R.b;sel=-1;hint=0;let f=0;setQ(L.q);msg(`${R.t}，一共有 ${R.b} 块砖`);for(;;){ph='b';low.style.display='';const b=btn1(low,'地震测试！');const [p,ok]=signal();b.onclick=()=>{b.onclick=null;bad=W.findIndex((v,i)=>i&&v>W[i-1]);why='top';if(bad<0&&W[0]<6){bad=0;why='thin'}ph='q';okk=ok;q=0;low.innerHTML='';sfx('zap')};pl._s={ph:'b',b,W,setW,n:R.n};await alive(run,p);okk=null;pl._s=null;if(bad<0)break;if(!f)miss++;f++;if(f>1)hint=1;ph='x';sfx('bad');msg(why==='top'?'上面太宽，头重脚轻！':'底部太窄！');await pause(run,L[why])}
  ph='x';sfx('win');confetti();msg('高塔稳稳地站着！');prog(1+(r+1)*2,N);await pause(run,L.ok[r])}
 return miss+await askAll(L,run,low,1+L.rounds.length*2,N)},

/* 6 弹珠大力士 */
async marble(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,470,310),N=3+L.orders.length*2+L.ask.length,R=L.rods.map(r=>({n:r[0],c:r[1],cap:r[2],k:0,b:0,t:0}));let ph='t',one=null,dr=[];const MX=16;
 const rod=(g,x,w,gy,o,n,tg)=>{const y=gy*.42,hw=w*.36,s=(o.n==='塑料棒'?46:o.n==='竹签'?26:9)*Math.min(1,o.k/Math.min(o.cap,MX));for(const q of[-1,1]){const X=x+q*w*.41;box(g,X-w*.09,y+7,w*.18,gy-y-7,4,'#b98046');box(g,X-w*.09,y+7,w*.18,8,3,'#8a5a3a')}
  let my=y+s*.5;if(o.b){o.t+=dt_;const t=o.t;if(o.n==='塑料棒'){const d=Math.min(gy*.3,46+t*200);g.strokeStyle=o.c;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(x-hw*.8,y+20);g.quadraticCurveTo(x,y+d*2,x+hw*.8,y+20);g.stroke()}else for(const q of[-1,1]){g.save();g.translate(x+q*hw,y);g.rotate(-q*Math.min(1.1,t*4));lineTo(g,[[0,0],[-q*hw*.92,0]],o.c,11);g.restore()}my=Math.min(gy-78,y+t*t*500)}else{g.strokeStyle=o.c;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(x-hw,y);g.quadraticCurveTo(x,y+s,x+hw,y);g.stroke()}
  const cw=Math.min(62,w*.42),cy=o.b?my+20:my+26;if(!o.b)lineTo(g,[[x-cw*.4,cy],[x,my],[x+cw*.4,cy]],'#495057',3);g.fillStyle='#d0ebffd0';g.beginPath();g.moveTo(x-cw/2,cy);g.lineTo(x+cw/2,cy);g.lineTo(x+cw*.36,cy+58);g.lineTo(x-cw*.36,cy+58);g.fill();for(let i=0;i<o.k;i++)dot(g,x+((i%4)-1.5)*cw*.17+((i>>2)%2?2:-2),cy+51-(i>>2)*12,cw*.1,['#38d9a9','#ff8787','#ffd43b','#9775fa'][i%4]);
  lab(g,x,Math.max(gy*.2,20),o.n,tg&&'#1971c2'||'#fff',tg?'#fff':'#32204a',Math.min(19,w/6));lab(g,x,gy+16,o.b?`${o.k} 颗，撑不住！`:`${o.k} 颗`,o.b?'#e5484d':'#fff',o.b?'#fff':'#32204a',Math.min(17,w/9))};let dt_=0;
 loop(run,C.c,(dt,n)=>{dt_=dt;C.fit();const g=C.g,w=C.w,h=C.h,gy=h*.84;outd(g,w,h,gy,3);if(ph==='o'){rod(g,w/2,Math.min(w*.8,300),gy,one||{n:'',c:'#0000',k:0,cap:9},n);const x=w*.13;im(g,'kidB',x,gy-46,96);lab(g,w/2,gy*.08+8,tx,'#ffe066','#32204a',20)}else R.forEach((o,i)=>rod(g,w*(i+.5)/3,w/3,gy,o,n,1));dr=dr.filter(d=>(d.t+=dt)<.3);for(const d of dr)dot(g,d.x*w,gy*.15+d.t*gy*1.1,8,'#38d9a9')});let tx='';
 setQ(L.gq);msg('先猜一猜！');low.innerHTML=`<div class="opts o3 rodb">${R.map(o=>`<button><i style="background:${o.c}"></i>${o.n}</button>`).join('')}</div>`;let B=[...low.querySelectorAll('button')];pl._s={ph:'g',B};const gs=await alive(run,new Promise(ok=>B.forEach((b,i)=>b.onclick=()=>ok(i))));sfx('tap');if(gs!==2)miss++;prog(1,N);
 setQ(L.tq);msg(`你猜：${R[gs].n}`);{const b=btn1(low,'各放一颗');const [p,ok]=signal();let busy=0;const add=async()=>{if(busy)return;busy=1;R.forEach((o,i)=>{if(!o.b){o.k++;dr.push({x:(i+.5)/3,t:0})}});sfx('coin');const m=R[2].k;msg(`每个杯子 ${m} 颗`);const i=R.findIndex(o=>!o.b&&o.k>=o.cap);if(i>=0){R[i].b=1;R[i].t=0;sfx('zap');msg(`${R[i].n}撑不住了！`);b.disabled=true;prog(2+i,N);await pause(run,L.brk[i]);b.disabled=false}busy=0;if(m>=MX)ok()};b.onclick=add;pl.onpointerdown=add;pl._s={ph:'a',b};await alive(run,p);pl._s=null;pl.onpointerdown=null;low.innerHTML=''}
 sfx('win');msg(gs===2?'猜对了！铁枝是大力士！':'原来铁枝才是大力士！');await pause(run,L.win);prog(3,N);
 const bear=[6,11,99],use=[];ph='o';for(let r=0;r<3;r++){const od=L.orders[r];one=null;tx=`客人 ${r+1}：要挂 ${od} 颗弹珠`;if(!r)setQ(L.oq);else{title(L.oq);bindSay(L.oq)}msg('看看最多能承受几颗！');let f=1;for(;;){low.innerHTML=`<div class="opts o3 rodb">${R.map((o,i)=>`<button ${use.includes(i)?'disabled class="off"':''}><i style="background:${o.c}"></i>${o.n}<em>${use.includes(i)?'用过了':i===2?'16 颗也没问题':`最多 ${bear[i]} 颗`}</em></button>`).join('')}</div>`;B=[...low.querySelectorAll('button')];pl._s={ph:'o',B,a:r};const i=await alive(run,new Promise(ok=>B.forEach((b,i)=>b.onclick=()=>ok(i))));pl._s=null;B.forEach(b=>b.disabled=true);one={n:R[i].n,c:R[i].c,cap:R[i].cap,k:0,b:0,t:0};for(let k=0;k<Math.min(od,R[i].cap);k++){one.k++;sfx('coin');await alive(run,wait(110))}if(one.k>=one.cap){one.b=1;sfx('zap');if(f)miss++;f=0;msg('撑不住了！换一根！');await pause(run,L.ono);one=null;continue}if(i!==r){if(f)miss++;f=0;sfx('bad');msg('强度大的，留给后面的客人！');await pause(run,L.owaste);one=null;continue}use.push(i);break}
  sfx('good');msg(`${R[r].n}能承受 ${od} 颗，刚刚好！`);prog(3+(r+1)*2,N);if(r===2||!r)await pause(run,L.ook);else await alive(run,wait(1300))}
 return miss+await askAll(L,run,low,9,N)},

/* 7 神奇折纸桥 */
async fold(L,run){const [pl,low]=lay('');low.style.display='none';pl.classList.add('cvw');const C=canvas(pl,470,320),N=8+L.ask.length*2;let ph='flat',co=[],k=0,F=[0,0,0,0,0,0,0],fall=0,okk=null,g0=null,rl=0,an=null,bk=0,show=0,MXC=10;
 const geo=()=>({gy:C.h*.86,L:C.w/2-105,R:C.w/2+105,ty:C.h*.86-118,cx:C.w/2});
 const coin=()=>{if(co.length>=MXC||fall)return;co.push(-90);sfx('coin');msg(`${co.length} 枚硬币`);if(ph==='flat'&&co.length===2){fall=.01;setTimeout(()=>okk&&okk(),900)}else if(ph!=='flat'&&co.length===MXC){show=1;setTimeout(()=>okk&&okk(),900)}};
 const foldAt=i=>{if(F[i])return;F[i]=1;sfx('tap');const m=F.filter(Boolean).length;msg(`折了 ${m} 条线`);if(m===7)okk()};
 const turn=a=>{rl+=Math.abs(a);const r=Math.min(3,rl/6.283);msg(`卷好了 ${Math.floor(r)} 个纸筒`);if(r>=3&&ph==='roll'){ph='rolled';okk()}};
 drag(run,pl,e=>{const p=C.at(e),o=geo();if(ph==='flat'||ph==='archc'||ph==='corrc')coin();else if(ph==='arch')g0=[p[0],k,p[0]<o.cx?1:-1];else if(ph==='corr'){let b=0,d=99;for(let i=0;i<7;i++){const X=o.L+(i+1)*210/8,q=Math.abs(X-p[0]);if(q<d&&!F[i]){d=q;b=i}}if(d<30)foldAt(b)}else if(ph==='roll')an=Math.atan2(p[1]-(o.gy-90),p[0]-o.cx);else if(ph==='cyl'&&bk<6){bk++;co.push(-90);sfx('split');msg(`${bk} 本书`);if(bk===6)setTimeout(()=>okk&&okk(),900)}},e=>{const p=C.at(e),o=geo();if(ph==='arch'&&g0){k=clamp(g0[1]+(p[0]-g0[0])*g0[2]/90,0,1);if(k>=1){ph='archd';okk()}}else if(ph==='roll'&&an!==null){const a=Math.atan2(p[1]-(o.gy-90),p[0]-o.cx);let d=a-an;if(d>3.14)d-=6.283;if(d<-3.14)d+=6.283;if(Math.abs(d)<1.4)turn(d);an=a}},()=>{g0=null;an=null});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo();outd(g,w,h,o.gy,3);const rolls=ph==='roll'||ph==='rolled'||ph==='cyl';
  if(!rolls){for(const [x,s] of[[o.L-112,0],[o.R,1]])for(let i=0;i<5;i++){box(g,x,o.ty+i*23.6,112,22,4,i%2?'#82c91e':'#40c057');box(g,x+(s?0:0),o.ty+i*23.6+6,112,10,1,'#fff')}
   let top=o.ty-6;if(fall)fall=Math.min(1,fall+dt*3);const P=[];
   if(ph==='flat'){const s=(co.length?co.length*16:3)+fall*62;for(let i=0;i<=20;i++){const t=i/20;P.push([o.L-24*(1-fall)+(210+48*(1-fall))*t,o.ty-3+Math.sin(t*3.14159)*s])}top=o.ty-3+s-6}
   else if(ph.startsWith('arch')){const H=108*k,xl=o.L+(ph==='arch'?-20*(1-k):0),xr=o.R+(ph==='arch'?20*(1-k):0);for(let i=0;i<=24;i++){const a=Math.PI*i/24;P.push([(xl+xr)/2-Math.cos(a)*(xr-xl)/2,o.gy-6-(k<.02?0:Math.sin(a)*H)])}}
   else{const f=F.filter(Boolean).length;const pts=[[o.L,0]];for(let i=0;i<7;i++)pts.push([o.L+(i+1)*210/8,F[i]?(i%2?0:1):.0]);pts.push([o.R,0]);const b=ph==='corr'?70:108;pts.forEach(([x,u])=>P.push([x,o.gy-6-u*b]))}
   const cv=ph==='archc'||ph==='corrc';if(cv)box(g,o.L-16,o.ty-8,242,8,3,'#ffd43b');lineTo(g,P,'#adb5bd',11);lineTo(g,P,'#fff',7);
   if(ph==='corr')for(let i=0;i<7;i++)if(!F[i]){const X=o.L+(i+1)*210/8;g.save();g.setLineDash([5,5]);lineTo(g,[[X,o.gy-52],[X,o.gy-10]],'#e64980',4);g.restore();dot(g,X,o.gy-60+Math.sin(n*5+i)*3,9,'#e64980')}
   if(ph==='arch'&&!g0){const d=Math.sin(n*4)*8;arw(g,o.R+50+d,o.gy-30,o.R-20+d,o.gy-30,'#e64980',11);arw(g,o.L-50-d,o.gy-30,o.L+20-d,o.gy-30,'#e64980',11)}
   co=co.map(y=>Math.min(0,y+dt*420));co.forEach((y,i)=>{const cl=i%5,rw=i/5|0;const X=ph==='flat'?o.cx+(i-.5)*34:o.cx+(cl-2)*36,Y=(cv?o.ty-8:top)-17-rw*31+y;im(g,'coin',X,Y,36)});
   if(show&&ph==='archc'){const t=(n*1.5)%1*8;arw(g,o.cx,o.gy-94+t,o.cx,o.gy-50+t,'#e5484d',9);arw(g,o.cx-46-t*.5,o.gy-78+t,o.cx-80-t*.5,o.gy-34+t,'#e5484d',9);arw(g,o.cx+46+t*.5,o.gy-78+t,o.cx+80+t*.5,o.gy-34+t,'#e5484d',9)}}
  else{const r=ph==='roll'?Math.min(3,rl/6.283):3,H=92;for(let i=0;i<3;i++){const p=clamp(r-i,0,1),X=o.cx+(i-1)*88;if(p>=1){box(g,X-28,o.gy-4-H,56,H,3,'#fff');box(g,X+8,o.gy-4-H,20,H,3,'#dee2e6');ell(g,X,o.gy-4-H,28,8,'#ced4da');ell(g,X,o.gy-4-H,21,5,'#868e96')}else if(p>0||i===Math.floor(r)){const W=56+(1-p)*30;box(g,X-W/2,o.gy-4-H,W,H,3,'#ffffffc0');ringS(g,X,o.gy-4-H,Math.max(4,28*p),'#adb5bd',5)}}
   if(ph==='roll'){const a=n*3;ringS(g,o.cx,o.gy-90,82,'#e64980',5,[10,12]);dot(g,o.cx+Math.cos(a)*82,o.gy-90+Math.sin(a)*82,12,'#e64980')}
   co=co.map(y=>Math.min(0,y+dt*420));co.forEach((y,i)=>{const Y=o.gy-4-H-25-i*24+y;box(g,o.cx-125,Y,250,22,5,['#e64980','#1c7ed6','#f59f00'][i%3]);box(g,o.cx-125,Y+6,242,10,1,'#fff')})}
  if((ph==='flat'||ph==='archc'||ph==='corrc')&&!co.length)lab(g,o.cx,28,'点一点，放硬币','#ffe066','#32204a',20);if(ph==='cyl'&&!bk)lab(g,o.cx,28,'点一点，放书本','#ffe066','#32204a',20)});
 const step=async(q,p_,s,n)=>{ph=p_;co=[];show=0;setQ(q);const [p,ok]=signal();okk=ok;pl._s=s;await alive(run,p);okk=null;pl._s=null;sfx('good');prog(n,N)};
 await step(L.fq,'flat',{go:coin},1);sfx('bad');msg('塌了！');await pause(run,L.fno);fall=0;k=0;
 await step(L.aq,'arch',{go(){k=Math.min(1,k+.1);if(k>=1&&ph==='arch'){ph='archd';okk()}}},2);msg('弯成拱形了！');await alive(run,wait(800));await step(L.co,'archc',{go:coin},3);msg('拱形纸桥：10 枚硬币！');await pause(run,L.aok);
 await step(L.cq,'corr',{go(){foldAt(F.indexOf(0))}},4);msg('折成瓦楞形了！');await alive(run,wait(800));await step(L.co,'corrc',{go:coin},5);msg('瓦楞形纸桥：10 枚硬币！');await pause(run,L.cok);
 await step(L.yq,'roll',{go(){turn(.8)}},6);msg('三个圆柱体纸筒！');await alive(run,wait(700));await step(L.yo,'cyl',{go(){if(bk<6){bk++;co.push(-90);if(bk===6)setTimeout(()=>okk&&okk(),900)}}},8);msg('6 本书，稳稳的！');await pause(run,L.yok);
 low.style.display='';return await askAll(L,run,low,8,N,2)},

/* 8 三角形搭桥师 */
async truss(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,310),N=L.rounds.length*2+L.ask.length;let n_=2,V=0,D=[],s0=null,cur_=null,tr=-1,bad=-1,bt=0,okk=null,play=0;
 const geo=()=>{const w=C.w,h=C.h;if(V){const u=Math.min((h-46)/n_,w*.3);return {u,x:w/2-u/2,y:h*.93,V:1}}const u=Math.min((w-70)/n_,h*.44,150);return {u,x:(w-u*n_)/2,y:h*.68}};
 const node=(o,a,b)=>V?[o.x+b*o.u,o.y-a*o.u]:[o.x+a*o.u,o.y-b*o.u];
 const near=p=>{const o=geo();let r=null,d=Math.max(34,o.u*.3);for(let a=0;a<=n_;a++)for(let b=0;b<2;b++){const q=node(o,a,b),e=Math.hypot(p[0]-q[0],p[1]-q[1]);if(e<d){d=e;r=[a,b]}}return r};
 const link=(a,b)=>{if(Math.abs(a[0]-b[0])===1&&a[1]!==b[1]){const i=Math.min(a[0],b[0]);if(D[i]){msg('这一格已经有斜木条了！');return}D[i]=(a[0]===i?a[1]:b[1])?2:1;sfx('good');msg(`加好了 ${D.filter(Boolean).length} 根斜木条`)}else{sfx('bad');msg('要连到斜对面的圆点哦！')}};
 let sel=null;drag(run,pl,e=>{if(!play)return;const p=C.at(e),k=near(p);if(k){if(sel&&(sel[0]!==k[0]||sel[1]!==k[1])){link(sel,k);sel=null;s0=null}else{s0=k;cur_=p}}},e=>{if(s0)cur_=C.at(e)},()=>{if(s0){const k=near(cur_);if(k&&(k[0]!==s0[0]||k[1]!==s0[1])){link(s0,k);sel=null}else if(k)sel=k;s0=null}});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo();if(V)outd(g,w,h,o.y,1);else{outd(g,w,h,h*.8,0);box(g,0,h*.8,w,h*.2,0,'#4dabf7');for(let x=0;x<w;x+=60)ell(g,x+30+Math.sin(n*2+x)*8,h*.86,18,3,'#a5d8ff');box(g,0,o.y+6,o.x+8,h,4,'#c98f4b');box(g,o.x+o.u*n_-8,o.y+6,w,h,4,'#c98f4b');box(g,0,o.y+6,o.x+8,9,3,'#51cf66');box(g,o.x+o.u*n_-8,o.y+6,w,9,3,'#51cf66')}
  let sk=0;if(tr>=0){tr+=dt;if(V){wind(g,w,h,n);if(bad>=0)sk=ease((tr-.6)/.6);if(tr>2.4){tr=-1;okk()}}else if(bad>=0&&tr>(bad+1)*.75+.2){bt+=dt;sk=ease(bt/.5);if(bt>1.3){tr=-1;okk()}}else if(tr>(n_+1.6)*.75){tr=-1;okk()}}
  const Q=(a,b)=>{const q=node(o,a,b);if(sk&&bad>=0){if(V&&a>bad)q[0]+=sk*o.u*.6,q[1]+=sk*o.u*.18;else if(!V){if(b)q[0]+=sk*o.u*.45,q[1]+=sk*o.u*.12;if(a>0&&a<n_)q[1]+=sk*16}}return q};
  for(let i=0;i<n_;i++)if(!D[i]&&play){const a=Q(i,0),c=Q(i+1,1);g.globalAlpha=.25+.15*Math.sin(n*4);box(g,Math.min(a[0],c[0]),Math.min(a[1],c[1]),o.u,o.u,4,'#ffe066');g.globalAlpha=1}
  for(let i=0;i<=n_;i++)lineTo(g,[Q(i,0),Q(i,1)],'#a47148',11);for(const b of[0,1])for(let i=0;i<n_;i++)lineTo(g,[Q(i,b),Q(i+1,b)],'#c98f4b',12);D.forEach((d,i)=>{if(d)lineTo(g,d===1?[Q(i,0),Q(i+1,1)]:[Q(i,1),Q(i+1,0)],'#e8590c',11)});
  if(V){const a=Q(n_,0),c=Q(n_,1);lineTo(g,[[a[0]-o.u*.5,a[1]],[c[0]+o.u*.5,c[1]]],'#495057',9);for(const x of[a[0]-o.u*.45,c[0]+o.u*.45])dot(g,x,a[1]+10,6,'#1c7ed6')}
  else{const z=Math.min(96,o.u*.8);let x=o.x-z*.55,y=o.y-z*.36+4,r=0;if(tr>=0){x+=tr/.75*o.u;x=Math.min(x,o.x+o.u*n_+z*.6);if(bad>=0&&bt>0){x=o.x+(bad+.55)*o.u;y+=ease(bt)*h*.24;r=Math.min(.6,bt)}}else if(done_)x=o.x+o.u*n_+z*.3;im(g,'truck',x,y,z,r)}
  if(s0&&cur_)lineTo(g,[Q(...s0),cur_],'#e64980',7);for(let i=0;i<=n_;i++)for(const b of[0,1]){const q=Q(i,b),on=sel&&sel[0]===i&&sel[1]===b||s0&&s0[0]===i&&s0[1]===b;dot(g,...q,on?15:12,on?'#e64980':'#fff');dot(g,...q,7,'#32204a')}
  if(play&&!D.some(Boolean)&&!s0){const a=Q(0,0),c=Q(1,1),t=(n*.7)%1;dot(g,a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t,11,'#e64980')}});let done_=0;
 for(let r=0;r<L.rounds.length;r++){n_=L.rounds[r].n;V=L.rounds[r].v||0;D=Array(n_).fill(0);done_=0;setQ(L.q[r]);msg('从圆点拖到斜对面的圆点！');let f=1;for(;;){play=1;const b=btn1(low,V?'起风测试！':'卡车，出发！');const [p,ok]=signal();b.onclick=()=>{b.onclick=null;play=0;sel=null;s0=null;bad=D.findIndex(d=>!d);bt=0;tr=0;okk=ok;low.innerHTML='';sfx('split')};pl._s={b,D,link};await alive(run,p);pl._s=null;if(bad<0)break;sfx('bad');if(f)miss++;f=0;msg('四方形歪掉了！');await pause(run,L.no);bad=-1}
  done_=1;sfx('win');msg('真稳固！');prog((r+1)*2,N);await pause(run,L.ok[r])}
 play=0;return miss+await askAll(L,run,low,L.rounds.length*2,N)},

/* 9 三十年小镇 */
async town(L,run){const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,480,300),N=4+3+L.ask.length;let M=L.money,B=[-1,-1,-1,-1],run_=0,y=0,Y=30,rep=0,cost=0,okk=null,br=[0,0,0,0],hurt=0,ev='',cn=[],ne=0;const E=[];
 const geo=()=>{const tl=C.h>C.w*1.05,cn_=tl?2:4;return i=>{const cw=C.w/cn_,rn=tl?2:1,rh=(C.h-54)/rn;return [(i%cn_+.5)*cw,54+((i/cn_|0)+.93)*rh,Math.min(cw*.96,rh*.8)]}};
 const fix=i=>{if(!br[i])return;br[i]=0;M-=8;rep+=8;const f=geo()(i);cn.push([f[0],f[1]-f[2]*.7,0,'-8']);sfx('coin');msg(`修好了${L.pj[i].n}，花了 8 个金币`)};
 pl.onpointerdown=e=>{const p=C.at(e),f=geo();for(let i=0;i<4;i++){const q=f(i);if(Math.abs(p[0]-q[0])<q[2]*.55&&p[1]>q[1]-q[2]*1.1&&p[1]<q[1]+20)fix(i)}};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,f=geo();outd(g,w,h,h>w*1.05?h*.34:h*.62,0);if(run_){const st=/风|雨|浪/.test(ev);y+=dt*Y;if(st)wind(g,w,h,n,.7);while(E.length&&E[0][0]<=y){const e=E.shift();ev=e[1];if(e[2]>=0){br[e[2]]=.01;sfx('zap');msg(`${ev}${L.pj[e[2]].n}坏了！点一点，修好它！`)}else msg(ev)}
   if(y>=30&&!br.some(Boolean)){run_=0;y=30;okk()}y=Math.min(30,y)}
  for(let i=0;i<4;i++){const [x,Y0,z]=f(i);ell(g,x,Y0-2,z*.48,z*.09,'#40a34a');if(i===0||i===2){ell(g,x,Y0-4,z*.5,z*.1,'#4dabf7')}if(B[i]<0){g.save();g.setLineDash([9,8]);g.strokeStyle='#ffffffd0';g.lineWidth=4;g.strokeRect(x-z*.36,Y0-z*.72,z*.72,z*.66);g.restore();lab(g,x,Y0-z*.38,L.pj[i].n,'#fff','#32204a',Math.min(17,z*.15))}
   else{let r=0,s=0;if(br[i]){br[i]+=dt;r=.16;s=Math.sin(n*30)*2;if(br[i]>5&&!hurt)hurt=1}im(g,L.pj[i].k+B[i],x+s,Y0-z*.46,z,r);if(br[i]){lab(g,x,Y0-z*.98+Math.sin(n*8)*4,'坏了！点我','#e5484d','#fff',Math.min(17,z*.16));ringS(g,x,Y0-z*.4,z*.5,'#e5484d',5,[10,8])}}}
  if(run_&&B[0]>=0){const [x,Y0,z]=f(0),t=(n*.35)%1;if(!br[0])im(g,'truck',x-z*.6+t*z*1.2,Y0-z*.62,z*.34)}
  cn=cn.filter(c=>(c[2]+=dt)<1);for(const c of cn)lab(g,c[0],c[1]-c[2]*30,c[3],'#ffe066','#c92a2a',20);im(g,'coin',28,28,38);lab(g,86,28,`${M}`,'#fff',M<0?'#e5484d':'#32204a',20);if(run_||y){box(g,w-196,17,180,22,11,'#ffffffb0');box(g,w-196,17,Math.max(22,180*y/30),22,11,'#ffd43b');lab(g,w-106,28,`第 ${Math.floor(y)} 年`,null,'#32204a',16)}});
 for(let i=0;i<4;i++){const P=L.pj[i];setQ(P.q);msg(`你有 ${M} 个金币`);const o=shuf([0,1]);low.innerHTML=`<div class="opts two2 pjc">${o.map(k=>`<button>${icon(P.k+k)}<span>${P.o[k][0]}<em>${P.o[k][1]} 金币</em></span></button>`).join('')}</div>`;const Bt=[...low.querySelectorAll('button')];pl._s={ph:'c',Bt,o};const c=o[await alive(run,new Promise(ok=>Bt.forEach((b,j)=>b.onclick=()=>ok(j))))];pl._s=null;B[i]=c;M-=P.o[c][1];cost+=P.o[c][1];sfx(c?'good':'tap');low.innerHTML='';prog(i+1,N);if(c){msg(P.why);await pause(run,P.why)}else{msg('便宜是便宜，能撑多久呢？');await alive(run,wait(900))}}
 const weak=B.filter(b=>!b).length;Y=weak?1.35:2.6;const EV=['大卡车经过，','暴风雨来了，','海浪拍打，','大风吹来，'];for(let i=0;i<4;i++)if(!B[i])for(const t of[4,13,22])E.push([t+i*2.1,EV[i],i]);for(const [t,m] of[[3,'暴风雨来了！大家都安全！'],[9,'大卡车开过大桥！'],[15,'大风吹来，小镇很平稳！'],[21,'海浪拍打海堤！'],[27,'快三十年了！']])if(!weak)E.push([t,m,-1]);E.sort((a,b)=>a[0]-b[0]);
 setQ(L.rq);await alive(run,wait(1500));{const [p,ok]=signal();okk=ok;run_=1;pl._s={ph:'r',br,fix};await alive(run,p)}pl._s=null;prog(7,N);const gd=weak===0;
 pl.insertAdjacentHTML('beforeend',`<div class="bill"><h3>三十年的账单</h3><p><span>建造费</span><b>${cost} 金币</b></p><p><span>维修费</span><b>${rep} 金币</b></p><p><span>坏了几次</span><b>${rep/8} 次</b></p><p><span>${M<0?'欠下':'剩下'}</span><b>${Math.abs(M)} 金币</b></p></div>`);sfx(gd?'win':'bad');if(gd)confetti();msg(gd?'又稳又坚固的小镇！':'便宜的，不一定省钱！');await pause(run,gd?L.good:L.bad);await alive(run,wait(1800));pl.querySelector('.bill').remove();
 return Math.min(3,weak)+await askAll(L,run,low,7,N)},

/* 10 骨牌大连锁 */
async domino(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,520,250),K=10,N=K+1,Qs=shuf(QUIZ);let D=[],ph='q',okk=null,fw=[],go=0;
 const geo=()=>{const h=Math.min(C.h*.46,C.w*.17);return {gy:C.h*.8,s:(C.w-90)/K,h,b:h*.3}};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo();outd(g,w,h,o.gy,2);for(let i=0;i<30;i++)dot(g,(i*.618%1)*w,(i*.7549%1)*h*.6,1.2+(i%3)*.5,'#fff');const X=i=>30+i*o.s,th=Math.asin(Math.min(.98,(o.s-o.b)/o.h)),mx=Math.min(1.5,Math.acos(Math.min(.95,o.b/o.s)));
  if(ph==='go'){go+=dt;D.forEach((d,i)=>{if(i===0||D[i-1].a>=th){d.v=(d.v||.6)+dt*9;d.a=Math.min(i===K-1?1.5:mx,d.a+d.v*dt)}});if(D[K-1].a>.7&&!fw.length){sfx('win');confetti();for(let i=0;i<7;i++)fw.push({x:rnd(.12,.88),y:rnd(.12,.5),t:-i*.28,c:pick(['#ff8787','#ffe066','#66d9e8','#b197fc','#8ce99a'])});setTimeout(()=>okk&&okk(),2600)}}
  for(let i=0;i<K;i++)if(!D[i]){g.save();g.setLineDash([5,5]);g.strokeStyle='#ffffff80';g.lineWidth=2.5;g.strokeRect(X(i),o.gy-o.h,o.b,o.h);g.restore()}
  D.forEach((d,i)=>{d.y=Math.min(0,(d.y??-120)+dt*380);g.save();g.translate(X(i)+o.b,o.gy+d.y);g.rotate(d.a);const b=o.b,H=o.h;box(g,-b,-H,b,H,4,['#ff8787','#ffd43b','#69db7c','#4dabf7','#b197fc'][i%5]);box(g,-b*.35,-H,b*.35,H,4,'#0002');lineTo(g,[[-b*.9,-H/2],[-b*.1,-H/2]],'#fff',2);dot(g,-b/2,-H*.75,b*.13,'#fff');dot(g,-b/2,-H*.32,b*.13,'#fff');dot(g,-b/2,-H*.17,b*.13,'#fff');g.restore()});
  im(g,'rocketF',w-26,o.gy-o.h*.46,o.h*.95);for(const f of fw){f.t+=dt;if(f.t<0||f.t>1.8)continue;const r=ease(f.t/.7)*Math.min(w,h)*.2;g.globalAlpha=Math.max(0,1-f.t/1.8);for(let i=0;i<14;i++){const a=i*Math.PI/7;lineTo(g,[[f.x*w+Math.cos(a)*r*.5,f.y*h+Math.sin(a)*r*.5],[f.x*w+Math.cos(a)*r,f.y*h+Math.sin(a)*r]],f.c,4)}g.globalAlpha=1}
  if(ph==='push'){arw(g,4+Math.sin(n*6)*5,o.gy-o.h*1.16,34+Math.sin(n*6)*5,o.gy-o.h*.95,'#ffe066',9);lab(g,w/2,30,'点一点，推倒第一块！','#ffe066','#32204a',22)}else if(ph==='q')lab(g,w/2,24,`骨牌 ${D.length} / ${K}`,'#ffe066','#32204a',18)});
 for(let i=0;D.length<K;i++){const Q=Qs[i%Qs.length];title(Q.t);bindSay(Q.q);msg('答对就排一块骨牌！');say(Q.q);const o=shuf([Q.a,...Q.x]);low.innerHTML=`<div class="opts o3">${o.map(t=>`<button>${t}</button>`).join('')}</div>`;const B=[...low.querySelectorAll('button')],k=await alive(run,new Promise(r=>B.forEach((b,j)=>b.onclick=()=>r(j)))),ri=o[k]===Q.a;B.forEach(b=>b.disabled=true);B[o.indexOf(Q.a)].classList.add('y');hush();if(ri){D.push({a:0});sfx('good');prog(D.length,N)}else{miss++;B[k].classList.add('n');sfx('bad')}msg((ri?'答对了！':'再接再厉！')+Q.why);await pause(run,Q.why)}
 low.innerHTML='';low.style.display='none';ph='push';setQ(L.q);{const [p,ok]=signal();okk=ok;const f=()=>{if(ph!=='push')return;ph='go';sfx('zap');msg('倒啦！')};pl.onpointerdown=f;keysFor(run,{' ':f});pl._s={push:f};await alive(run,p)}pl._s=null;prog(N,N);msg('全部倒下，烟花亮了！');await pause(run,L.end);return miss}
};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
