{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('lidemaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('lidemaoxian',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#e8590c"/><stop offset=".55" stop-color="#ffa94d"/><stop offset="1" stop-color="#ffe8a3"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${ci(960,140,120,'#fff6b8','opacity=".5"')}${ci(960,140,70,'#ffe066')}
${pa('M0 330q140-120 300-40t300-60 320 20 280-50v360H0z','#f08c4a')}${pa('M0 400q200-90 420-24t420-20 360 6v198H0z','#7cb342')}${pa('M0 470q240-56 500-14t700-18v122H0z','#4f8f36')}${[[60,360,1.3],[180,400,1],[1100,360,1.3],[1010,404,1]].map(([x,y,s])=>at(x-70*s,y-90*s,s,IC.tree)).join('')}${fl('gull',620,170,.6)}${fl('cart',330,440,.8)}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#ffd8a8"/>${pa('M0 110q160-60 330-16t330-20 340 10v216H0z','#ffc078')}${pa('M0 190q180-40 360-6t340-16 300 10v122H0z','#a5d867')}${pa('M0 244q200-26 400 0t600-8v64H0z','#7cb342')}`,
`<rect width="1000" height="300" fill="#1971c2"/>${[[90,70],[400,40],[720,80],[930,40]].map(([x,y])=>el(x,y,64,18,'#ffffff','opacity=".35"')+el(x-16,y-12,32,18,'#ffffff','opacity=".35"')).join('')}${pa('M0 300L160 120l80 90 120-130 150 170 130-110 110 100 120-150 130 160v50z','#0f4c8a')}${pa('M0 268q200-22 400 0t600-8v40H0z','#0b3a6b')}`];
const FLO=[fl('drawer',560,80,.5)+fl('football',400,226,.42)+fl('coin',810,80,.42)+fl('block',800,226,.5)+fl('bat',185,226,.46),fl('mat',215,226,.5)+fl('hotair',545,80,.5)+fl('straw',600,226,.45)+fl('syringe',400,226,.45)+fl('balloon',800,80,.45)];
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

const DECO=[svg('0 0 1000 700',`${pa('M0 700V560q130-50 270-14t250-10 240 6 240-30v188z','#ffc078','opacity=".5"')}${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#ffa94d','opacity=".5"')}<g opacity=".18">${fl('football',60,190,.8)}${fl('coin',935,230,.9)}${fl('cart',920,520,.8)}${fl('glove',80,500,.8)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g opacity=".22">${fl('balloon',70,190,1)}${fl('hotair',935,230,1)}${fl('gauge',80,540,.8)}${fl('straw',930,540,.9)}</g>${pa('M0 700v-60q170-40 340-6t330-4 330 0v70z','#0b2a55')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'力学小高手诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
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

const G={
/* 1 拖一拖：动手做，再判断推力或拉力 */
async act(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('act');
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i],A=ACT[R.k],[dx,dy]=A.d,len=Math.hypot(dx,dy),wipe=R.k==='board';let t=0,m=0,done=0;const [p,ok]=signal();
  low.innerHTML='';setQ(R.q);msg(wipe?'按住白板擦，来回拖动':'按住发亮的地方，顺着箭头拖动');
  const draw=()=>{const x=A.h[0]+dx*t,y=A.h[1]+dy*t,gx=wipe&&t>.5?A.h[0]:A.h[0]+dx,ux=Math.sign(gx-x)||Math.sign(dx),far=wipe?1:1-t;
   pl.innerHTML=svg('0 0 600 340',`<rect width="600" height="340" fill="#fff4e0"/>${A.draw(t,m)}${done?T(300,34,L.opts[R.a],R.a===1?'#e8590c':R.a===0?'#1c7ed6':'#7048e8',34):ci(x,y,34,'#ffd43b','opacity=".55" class="glow"')+ci(x,y,34,'none','stroke="#f08c00" stroke-width="5"')+(far>.15?(dy?arrow(x+60,A.h[1]-30,x+60,A.h[1]+60,'#e8590c',12):arrow(x+ux*44,y+72>320?y-60:y+72,x+ux*44+ux*Math.max(60,90*far),y+72>320?y-60:y+72,'#e8590c',12)):'')}`,'class="scene"')};
  const go=(nt,mv)=>{if(done)return;if(wipe){m=Math.min(1,m+mv/5)}t=clamp(nt,0,1);if(wipe?m>=1:t>.95){t=wipe?t:1;done=1;sfx('good');draw();ok()}else draw()};
  let sx,sy,t0;drag(run,pl,e=>{sx=e.clientX;sy=e.clientY;t0=t},e=>{const r=pl.firstChild.getBoundingClientRect(),k=Math.min(r.width/600,r.height/340);const n=clamp(t0+((e.clientX-sx)*dx+(e.clientY-sy)*dy)/k/len/len,0,1);go(n,Math.abs(n-t))},()=>{if(!done&&!wipe&&t<.95&&t>0)msg('再拖远一点！')});
  const st=s=>()=>go(t+s*.12,.12),fw=st(1),bk=st(-1);pl._k={ArrowRight:dx>=0?fw:bk,ArrowLeft:dx>=0?bk:fw,ArrowDown:fw,ArrowUp:bk};if(!i)keysFor(run,Object.fromEntries(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].map(k=>[k,()=>pl._k[k]()])));
  pl._s={go,wipe,get t(){return t},get done(){return done}};draw();await alive(run,p);await alive(run,wait(500));
  setQ(L.qc);miss+=await choose(run,low,L.opts,R.a,'o3');msg(R.why);await pause(run,R.why);prog(i+1,L.rounds.length)}
 return miss},

/* 2 五个小挑战：每个挑战让学生亲手造成一个效应 */
async micro(L,run){let miss=0;const [pl,low]=lay(''),N=L.rounds.length+3;let act=null,cur=null;
 pl.classList.add('cvw');const C=canvas(pl,460,300),c=C.c;const inp={down:0,x:0,y:0,px:0};
 drag(run,pl,e=>{[inp.x,inp.y]=C.at(e);inp.px=inp.x;inp.down=1;act&&act.down&&act.down()},e=>{[inp.x,inp.y]=C.at(e);inp.moved=1},()=>{inp.down=0;act&&act.up&&act.up()});
 pl.onpointerdown=(f=>e=>{f(e)})(pl.onpointerdown);pl.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){[inp.x,inp.y]=C.at(e);inp.moved=1}});
 keysFor(run,{' ':()=>act&&act.key&&act.key(),Enter:()=>act&&act.key&&act.key(),ArrowUp:()=>{inp.y=clamp(inp.y-26,30,C.h-30);inp.moved=1},ArrowDown:()=>{inp.y=clamp(inp.y+26,30,C.h-30);inp.moved=1}});
 const M={
 can(ok){let n=0,k=0,d=0;return{down(){if(d)return;n++;k=1;sfx('zap');if(n>=6){d=1;sfx('good');ok()}},key(){this.down()},draw(g,w,h,dt){k=Math.max(0,k-dt*4);box(g,0,0,w,h,0,'#ffe8cc');box(g,0,h-50,w,50,0,'#c98a4a');const s=1-n*.135,y=h-50;if(n<6){g.save();g.translate(w/2,y);g.scale(1+n*.07,s);im(g,'can',0,-70,150);g.restore()}else im(g,'canflat',w/2,y-46,150);const top=y-Math.max(40,130*s);im(g,'shoe',w/2,top-34-(1-k)*42,120);for(let i=0;i<6;i++)dot(g,w/2-60+i*24,24,8,i<n?'#12a594':'#fff')}}},
 pool(ok){let v=0,x=.3,p=0,d=0,hit=0;const f=q=>{if(d||hit)return;if(q<.2){msg('再往后拉一点！');p=0;return}hit=.001;p=q};return{up(){f(p)},key(){p=.8;f(.8)},draw(g,w,h,dt){box(g,0,0,w,h,0,'#8a5a3a');box(g,18,18,w-36,h-36,14,'#2b8a3e');const X=w*.82,Y=h/2;dot(g,X,Y,34,'#0b2a16');if(inp.down&&!hit&&!d)p=clamp((inp.px-inp.x)/110,0,1);if(hit&&hit<1){hit=Math.min(1,hit+dt*9);if(hit===1){v=1;sfx('tap')}}if(v&&!d){x+=dt*.55;if(x*w>X-6){d=1;v=0;sfx('good');ok()}}const bx=x*w,cx=.3*w-26-(hit?p*(1-hit):p)*80;if(!v&&!hit){g.setLineDash([9,9]);g.strokeStyle='#ffffff90';g.lineWidth=4;g.beginPath();g.moveTo(bx+30,Y);g.lineTo(X-38,Y);g.stroke();g.setLineDash([])}if(!d){im(g,'pool3',bx,Y,64,(x-.3)*20);if(v)arw(g,bx+36,Y,bx+80,Y,'#ffd43b',8)}else im(g,'pool3',X,Y,40);box(g,cx-240,Y-6,240,12,5,'#e0a368');box(g,cx-8,Y-6,8,12,3,'#74c0fc');if(!hit&&!inp.down)arw(g,.3*w-40,Y+52,.3*w-110,Y+52,'#ffd43b',9)}}},
 dribble(ok){let sp=1,off=0,gap=1,n=0,d=0,k=0;const f=()=>{if(d)return;if(gap>.18)return msg('等球滚到脚边再踢！');n++;sp+=1;k=1;gap=.2;this_.v=1.5;sfx('tap');msg('');if(n>=4){d=1;sfx('good');ok()}};const this_={v:1.2,down:f,key:f,draw(g,w,h,dt,t){off+=dt*sp*90;this_.v-=dt*1.5;gap=Math.max(.08,gap+this_.v*dt*.7);k=Math.max(0,k-dt*3);box(g,0,0,w,h,0,'#a9e0ff');for(let i=0;i<6;i++){const x=((i*170-off*.35)%1020+1020)%1020-90;im(g,'tree',x,h-120,130)}box(g,0,h-72,w,72,0,'#7cb342');for(let i=0;i<12;i++)box(g,((i*80-off)%960+960)%960-60,h-34,44,7,3,'#ffffff90');const kx=w*.24,fx=kx+48;im(g,Math.floor(t*(4+sp*2))%2?'runA':'runB',kx,h-104,140);const bx=fx+gap*w*.42,by=h-54;g.strokeStyle='#ffd43b';g.lineWidth=5;g.beginPath();g.arc(fx+w*.05,by,34,0,7);g.stroke();im(g,'football',bx,by,52,off/26);for(let i=0;i<sp*2-1;i++)box(g,bx-60-i*20,by-16+(i%3)*14,14+sp*3,4,2,'#fff');lab(g,w/2,28,'球的速度','#fff','#32204a',17);for(let i=0;i<5;i++)box(g,w/2-85+i*35,48,30,16,5,i<sp?'#e8590c':'#ffffffa0');if(k)arw(g,bx+30,by-34,bx+30+sp*24,by-34,'#e8590c',9)}};return this_},
 pong(ok){let x=.9,y=.5,vx=-.42,vy=.12,n=0,d=0,py=.5,tr=[];inp.moved=0;return{down(){inp.moved=1},draw(g,w,h,dt){box(g,0,0,w,h,0,'#1c7ed6');box(g,14,14,w-28,h-28,8,'#228be6');g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(16,16,w-32,h-32);box(g,w/2-3,8,6,h-16,3,'#fff');window.__py=y;if(inp.moved)py=clamp(inp.y/h,.14,.86);if(!d){x+=vx*dt;y+=vy*dt;if(y<.12||y>.88){vy*=-1;y=clamp(y,.12,.88)}if(vx>0&&x>.88){vx=-.42-n*.04;vy=rnd(-.28,.28);sfx('tap')}if(vx<0&&x*w<82&&x*w>40&&Math.abs(y-py)*h<54){vx=.55;vy=(y-py)*1.2;n++;sfx('tap');tr=[x,y,1];if(n>=3){d=1;sfx('good');setTimeout(ok,500)}}if(x<-.08){x=.88;y=.5;vx=-.34;vy=rnd(-.2,.2);msg('没打到！看准球的位置，再来！')}}else{x=Math.min(.86,x+dt*.6)}im(g,'bat',52,py*h,104,-.5);im(g,'bat',w-46,(vx>0||d?y:.5)*h,84,.5);im(g,'pball',x*w,y*h,38);arw(g,x*w+(vx>0?26:-26),y*h,x*w+(vx>0?74:-74),y*h,vx>0?'#ffd43b':'#ffffffb0',8);lab(g,w/2,34,`打回 ${n} / 3`,'#fff','#32204a',17)}}},
 catch(ok){let t=-.5,d=0,f=0,sl=.5;const go=()=>{if(d||t<0)return;const z=Math.abs(t-.86);if(z<.13){d=1;t=.86;sfx('good');ok()}else{f++;msg(t<.86?'太早了！等球飞到圆圈里再接！':'太迟了，再来一次！');sfx('bad');t=-.4;if(f>1)sl=.36}};return{down:go,key:go,get t(){return t},draw(g,w,h,dt,n){box(g,0,0,w,h,0,'#a9e0ff');box(g,0,h-60,w,60,0,'#7cb342');im(g,'gull',w*.3,46,60);if(!d){t+=dt*sl;if(t>1.1){t=-.4;f++;msg('没接到，再来一次！');if(f>1)sl=.36}}const P=q=>[w*(.05+.72*q/.86),h*(.72-.95*q*(1.0-q*.72))],[gx,gy]=P(.86);im(g,'glove',gx+14,gy+18,130);if(!d){g.strokeStyle=Math.abs(t-.86)<.13?'#12a594':'#ffd43b';g.lineWidth=7;g.beginPath();g.arc(gx,gy,42,0,7);g.stroke()}if(t>=0){for(let i=1;i<5&&!d;i++){const q=t-i*.045;if(q>0){const [a,b]=P(q);dot(g,a,b,12-i*2,'#ffffff90')}}const [a,b]=P(Math.min(t,1.05));im(g,'baseball',a,b,46,t*9)}if(d)lab(g,gx-20,gy-76,'停下来了！','#12a594','#fff',22)}}}};
 loop(run,c,(dt,t)=>{C.fit();if(act)act.draw(C.g,C.w,C.h,dt,t)});
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i],[p,ok]=signal();low.innerHTML='';setQ(R.q);msg(R.how);act=M[R.k](ok);pl._s={k:R.k,inp,get act(){return act},C};await alive(run,p);pl._s=null;await alive(run,wait(600));
  setQ(L.qc);miss+=await choose(run,low,L.opts,R.e,'o5');msg(R.why);await pause(run,R.why);prog(i+1,N)}
 act=null;const ph=shuf(L.photos).slice(0,3);
 for(let i=0;i<3;i++){const [k,e,why]=ph[i],R={k},P=PHOTOS[k];pl.className='pl pho';pl.innerHTML=`<img src="photos/${R.k}.jpg" alt="真实照片" width="${P.w}" height="${P.h}"><small>照片：${P.by}，${P.lic}</small>`;low.innerHTML='';if(i){msg('')}else setQ(L.pq);
  miss+=await choose(run,low,L.opts,e,'o5');msg(why);await pause(run,why);prog(L.rounds.length+i+1,N)}
 return miss},

/* 3 弹硬币：感受不同表面的摩擦力 */
async flick(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,440,250),FR={wood:1,ice:.5,sand:1.45},ZW=.08;let R=L.rounds[0],p=0,st='aim',x=0,dist=0,T0=1,tm=0,gh=[],last=0,sx=0,end=null,fade=0;
 const X=(w,q)=>44+q*(w-88);
 const fire=q=>{if(st!=='aim'||q<.06){p=0;return}last=p=q;dist=q/FR[R.s];T0=1.5*Math.sqrt(dist/FR[R.s]);tm=0;st='go';sfx('zap');msg('')};
 drag(run,pl,e=>{sx=e.clientX},e=>{if(st==='aim')p=clamp((sx-e.clientX)/Math.min(260,pl.clientWidth*.6),0,1)},()=>fire(p));
 keysFor(run,{ArrowLeft:()=>{if(st==='aim')p=clamp(p+.05,0,1)},ArrowRight:()=>{if(st==='aim')p=clamp(p-.05,0,1)},' ':()=>fire(p),Enter:()=>fire(p)});
 loop(run,C.c,(dt)=>{C.fit();const g=C.g,w=C.w,h=C.h,y0=h*.42,th=Math.min(130,h*.44),cy=y0+th/2;box(g,0,0,w,h,0,'#fff4e0');
  const col={wood:'#e0a368',ice:'#d0f0ff',sand:'#c9b08a'}[R.s];box(g,14,y0,w-28,th,14,col);
  if(R.s==='wood'){g.strokeStyle='#c98a4a';g.lineWidth=3;for(let i=1;i<4;i++){g.beginPath();g.moveTo(20,y0+th*i/4);g.bezierCurveTo(w*.3,y0+th*i/4-8,w*.6,y0+th*i/4+8,w-20,y0+th*i/4);g.stroke()}}
  if(R.s==='ice'){g.strokeStyle='#fff';g.lineWidth=5;for(let i=0;i<8;i++){const a=40+i*(w-90)/8;g.beginPath();g.moveTo(a,y0+th*.75);g.lineTo(a+26,y0+th*.35);g.stroke()}}
  if(R.s==='sand'){for(let i=0;i<260;i++){const a=(i*73.7)%(w-44),b=(i*37.3)%(th-16);dot(g,22+a,y0+8+b,2.2,i%2?'#8d7450':'#e8d6b5')}}
  const zx=X(w,R.z-ZW),zw=X(w,R.z+ZW)-zx;box(g,zx,y0+4,zw,th-8,10,'#51cf66b0');g.strokeStyle='#2b8a3e';g.lineWidth=4;g.setLineDash([10,7]);g.strokeRect(zx,y0+4,zw,th-8);g.setLineDash([]);
  gh.forEach(q=>{g.globalAlpha=.28;im(g,'coin',X(w,Math.min(q,1.03)),cy,52);g.globalAlpha=1});
  let vel=0;if(st==='go'){tm+=dt;const u=Math.min(1,tm/T0);x=dist*(1-(1-u)*(1-u));vel=1-u;if(x>1.05||u>=1){st='stop';end(x)}}
  const cx=X(w,Math.min(x,1.06));if(st==='go'||st==='aim'||x<=1.05)im(g,'coin',cx,cy,56,0);
  if(st==='go'&&vel>.05){arw(g,cx+32,cy,cx+36+vel*80,cy,'#1c7ed6',9);const f=30+FR[R.s]*26;arw(g,cx-32,cy,cx-32-f,cy,'#e03131',9);lab(g,clamp(cx+70,60,w-50),y0-16,'移动','#1c7ed6','#fff',17);lab(g,clamp(cx-58,50,w-50),y0+th+17,'摩擦力','#e03131','#fff',17)}
  if(st==='aim'&&p>0){g.strokeStyle='#e8590c';g.lineWidth=6;g.setLineDash([4,10]);g.lineCap='round';g.beginPath();g.moveTo(cx-30,cy);g.lineTo(Math.max(6,cx-30-p*60),cy);g.stroke();g.setLineDash([]);arw(g,cx+34,cy,cx+44+p*70,cy,'#e8590c',10)}
  lab(g,w/2,24,R.n,'#32204a','#fff',20);
  const bw=Math.min(260,w-150),bx=w/2-bw/2+22;lab(g,bx-34,y0-46<44?54:y0-46,'力度',null,'#32204a',17);const by=(y0-46<44?54:y0-46)-9;if(st!=='go'){box(g,bx,by,bw,18,9,'#0002');if(p>.03)box(g,bx,by,Math.max(18,bw*p),18,9,'#e8590c');if(last&&st==='aim')box(g,bx+bw*last-2,by-5,5,28,2,'#7048e8')}
  if(st==='aim'&&!p){arw(g,cx+70,y0+th+24,cx+4,y0+th+24,'#e8590c',9);lab(g,cx+146,y0+th+24,'按住往后拉',null,'#e8590c',17)}});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];gh=[];last=0;p=0;x=0;st='aim';low.innerHTML='';setQ(R.q);let tries=0;pl._s={R,FR,fire,get st(){return st}};
  for(;;){const [w,ok]=signal();end=ok;const at=await alive(run,w);tries++;if(Math.abs(at-R.z)<=ZW){sfx('good');msg('停在格子里啦！');break}
   if(tries===3)miss++;sfx('bad');msg((at>R.z?L.far:L.near)+' 紫色线是上一次的力度。');await alive(run,wait(1300));gh.push(at);if(gh.length>3)gh.shift();x=0;p=0;st='aim'}
  await pause(run,pick(PRAISE));const A=L.ask.find(a=>a.after===i);
  if(A){pl._s=null;setQ(A.q);const o=shuf(A.o.map((t,k)=>[t,k]));miss+=await choose(run,low,o.map(z=>z[0]),o.findIndex(z=>z[1]===A.a),'o3');msg(A.why);await pause(run,A.why)}prog(i+1,L.rounds.length)}
 return miss},

/* 4 篮子接接乐：分辨好处和坏处 */
async catch(L,run){let miss=0,tot=0;const [pl]=lay('');pl.classList.add('cvw');const C=canvas(pl,400,360);let bx=.5,fz=1,its=[],need=[],pool=[],sp=0,good=1,hit=null,got=0,mv=0,lastc=-1,flash=0;const CW=118;
 const set=e=>{bx=clamp(C.at(e)[0]/C.w,.08,.92)};pl.onpointerdown=pl.onpointermove=set;
 keysFor(run,{ArrowLeft:()=>bx=clamp(bx-.09,.08,.92),ArrowRight:()=>bx=clamp(bx+.09,.08,.92)});
 const spawn=()=>{if(!pool.length)pool=shuf(L.items.filter(I=>I[2]!==good||need.includes(I)));let I=pool.shift();if(I[2]===good&&!need.includes(I))return;if(its.some(z=>z.I===I))return;const n=Math.max(3,Math.floor(C.w/(CW+14)));let c;do c=Math.random()*n|0;while(c===lastc);lastc=c;its.push({I,x:(c+.5)/n,y:-70})};
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h;const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#a9e0ff');gr.addColorStop(1,'#fff4e0');g.fillStyle=gr;g.fillRect(0,0,w,h);box(g,0,h-26,w,26,0,'#7cb342');
  if(!fz){sp-=dt;if(sp<0){spawn();sp=1.9}for(const z of its)z.y+=dt*h*.17}
  for(const z of its){const x=z.x*w;box(g,x-CW/2,z.y-52+4,CW,104,16,'#0002');box(g,x-CW/2,z.y-52,CW,104,16,'#fff');im(g,z.I[0],x,z.y-12,72);lab(g,x,z.y+37,z.I[1],null,'#32204a',z.I[1].length>6?15:18)}
  const X=bx*w,Y=h-58;for(let i=0;i<3;i++){}g.save();g.translate(X,Y);g.strokeStyle='#8a5a3a';g.lineWidth=8;g.beginPath();g.ellipse(0,-8,50,42,0,Math.PI,0);g.stroke();g.fillStyle='#d9a066';g.beginPath();g.moveTo(-64,-12);g.lineTo(64,-12);g.lineTo(46,44);g.quadraticCurveTo(0,54,-46,44);g.fill();g.strokeStyle='#a8703a';g.lineWidth=4;g.beginPath();g.moveTo(-58,6);g.lineTo(58,6);g.moveTo(-52,24);g.lineTo(52,24);g.stroke();g.restore();
  lab(g,X,Y+16,good?'好处':'坏处',good?'#2b8a3e':'#e03131','#fff',20);
  lab(g,w-60,24,`${got} / 4`,'#fff','#32204a',20);
  if(!fz)for(const z of its){if(z.y+40>Y-14&&z.y-20<Y+10&&Math.abs(z.x*w-X)<82){its.splice(its.indexOf(z),1);hit(z.I);break}if(z.y>h+70){its.splice(its.indexOf(z),1);break}}});
 for(let r=0;r<2;r++){good=r?0:1;need=L.items.filter(I=>I[2]===good);pool=[];its=[];got=0;setQ(L.qs[r]);await alive(run,wait(1500));fz=0;sp=0;
  pl._s={its:()=>its,good,set:v=>bx=v};
  while(need.length){const [p,ok]=signal();hit=ok;const I=await alive(run,p);if(I[2]===good){need=need.filter(z=>z!==I);got++;sfx('coin');fz=1;msg(I[3]);await pause(run,I[3]);prog(++tot,8);fz=0}else{miss++;sfx('bad');fz=1;msg(I[3]);await pause(run,L.bad[r]);fz=0}}
  fz=1;its=[];sfx('good')}
 return miss},

/* 5 木块实验：加弹珠、记录、找变数 */
async pail(L,run){let miss=0;const [pl,low]=lay('','<div class="pi"></div><table class="rec"></table>');pl.classList.add('lab5');const pi=pl.querySelector('.pi'),tb=pl.querySelector('.rec');let done=0;const steps=L.rounds.length+L.vq.length;
 const tab=()=>tb.innerHTML=`<caption>实验记录</caption><tr><th>木块</th><th>弹珠</th></tr>${L.rounds.map((r,i)=>`<tr class="${i===done?'now':''}"><td>${svg(`0 0 ${r.n*46} 40`,Array.from({length:r.n},(_,k)=>`<rect x="${k*46+3}" y="6" width="38" height="28" rx="5" fill="#d9a066" stroke="#a8703a" stroke-width="3"/>`).join(''))}</td><td><b>${i<done?r.n*L.per+' 颗':'?'}</b></td></tr>`).join('')}`;
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i];let m=0;const show=d=>pi.innerHTML=svg('0 0 600 450',pailArt(R.n,m,d),'class="scene"');show(0);tab();
  if(R.pq){setQ(R.pq);await choose(run,low,R.po,R.pa,'o3');msg('好，这就是你的假设。动手验证吧！');await alive(run,wait(900))}
  setQ(R.q);low.innerHTML='<button class="big" id="add">加一颗弹珠</button>';const [p,ok]=signal();
  low.firstChild.onclick=()=>{if(m>=R.n*L.per)return;m++;sfx('tap');show(0);msg(m<R.n*L.per?`已经放了 ${m} 颗，木块还没动。`:`${m} 颗！木块动了！`);if(m===R.n*L.per)ok()};
  await alive(run,p);low.innerHTML='';let d=0;sfx('split');const [q,fin]=signal();loop(run,pi,dt=>{d+=dt*90;show(Math.min(62,d));if(d>=62){fin();return false}});await alive(run,q);done=i+1;tab();sfx('good');msg(R.why);await pause(run,R.why);prog(i+1,steps)}
 for(let i=0;i<L.vq.length;i++){const Q=L.vq[i];setQ(Q.q);const o=shuf(Q.o.map((t,k)=>[t,k]));miss+=await choose(run,low,o.map(z=>z[0]),o.findIndex(z=>z[1]===Q.a),'o3');msg(Q.why);await pause(run,Q.why);prog(L.rounds.length+i+1,steps)}
 return miss},

/* 6 摩擦力快跑：遇到难题，选对工具 */
async run(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,440,270);let off=0,x=2,R=null,go=0,st='run',fx=0,tool=null,bump=null,jump=0,vis=1;
 const DUR=15;
 loop(run,C.c,(dt,t)=>{C.fit();const g=C.g,w=C.w,h=C.h,gy=h-46;box(g,0,0,w,h,0,'#8fd3ff');dot(g,w-60,50,26,'#ffe066');if(st==='run'||st==='ok')off+=dt*130;
  for(let i=0;i<7;i++){const a=((i*150-off*.3)%1050+1050)%1050-100;im(g,i%2?'tree':'tree',a,gy-52,120)}box(g,0,gy,w,60,0,'#e0a368');box(g,0,gy,w,8,0,'#7cb342');for(let i=0;i<14;i++)box(g,((i*70-off)%980+980)%980-60,gy+24,34,6,3,'#b9743c');
  const kx=w*.17,ox=kx+92+x*(w*.8-92);if(st==='run'&&R){x-=dt/DUR;if(x<=0){x=0;st='stop';bump&&bump()}}if(st==='ok'){x-=dt*.42;fx+=dt}
  if(R&&x<1.6){box(g,ox-74,gy-146,148,146,18,st==='ok'?'#d3f9d8':'#fff');im(g,st==='ok'&&R.k==='box'?'boxW':R.k==='plane'?'planeB':R.k,ox,gy-88,100);lab(g,ox,gy-20,R.p,null,'#32204a',R.p.length>6?17:19);if(st==='ok'){im(g,tool,ox+42,gy-128+Math.min(0,-60+fx*200),66)}}
  jump=Math.max(0,jump-dt);const jy=st==='ok'?-Math.abs(Math.sin(fx*5))*26:0;im(g,st==='stop'?'runB':Math.floor(t*7)%2?'runA':'runB',kx,gy-58+jy,130);if(st==='stop')lab(g,kx+6,gy-138,'怎么办？','#fff','#e03131',18);
  if(st==='ok')lab(g,w/2,30,R.up?'↑ '+L.up:'↓ '+L.dn,R.up?'#e8590c':'#1c7ed6','#fff',26)});
 const RS=shuf(L.rounds);
 for(let i=0;i<RS.length;i++){R=RS[i];x=1;st='run';fx=0;let late=0,wr=0;bump=()=>{late=1;sfx('bad');msg('撞上难题了！别急，想一想再选。')};setQ(R.q);msg('选哪一个工具？');
  const o=shuf(R.o.map((k,n)=>[k,R.n[n],n===0]));low.innerHTML=`<div class="opts o3">${o.map(z=>`<button class="oi">${svg('0 0 140 140',IC[z[0]])}${z[1]}</button>`).join('')}</div>`;
  const B=[...low.querySelectorAll('button')];await alive(run,new Promise(ok=>B.forEach((b,k)=>b.onclick=()=>{if(o[k][2]){B.forEach(z=>z.disabled=true);b.classList.add('y');ok()}else{wr=1;b.disabled=true;b.classList.add('off');kick(b);sfx('bad');msg(R.up?'这个会让表面更滑！要增加摩擦力。':'这个会让摩擦力更大！要减少摩擦力。');nudge()}})));
  if(wr||late)miss++;tool=R.o[0];st='ok';sfx('good');msg(R.why);const w=alive(run,wait(1500)).then(()=>{if(st==='ok'&&R===RS[i])st='wait'});await pause(run,R.why);await w;prog(i+1,RS.length)}
 return miss},

/* 7 空气粒子：打气、抽气，看粒子撞击 */
async air(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cvw');const C=canvas(pl,430,300);let R=L.rounds[0],n=.5,hold=0,done=1,okk=null,pop=0,shown=.5,hitF=[];const P=[],O=[];const mk=()=>{const a=rnd(0,6.28);return{x:rnd(-.5,.5),y:rnd(-.5,.5),vx:Math.cos(a),vy:Math.sin(a)}};for(let i=0;i<64;i++)P.push(mk());for(let i=0;i<34;i++){const a=rnd(0,6.28);O.push({x:Math.random(),y:Math.random(),vx:Math.cos(a)*.16,vy:Math.sin(a)*.2})}
 loop(run,C.c,dt=>{C.fit();const g=C.g,w=C.w,h=C.h;box(g,0,0,w,h,0,'#d0ebff');shown+=(n-shown)*Math.min(1,dt*7);const cx=(w-96)*.5,cy=h*.52,bal=R.k==='balloon';if(!done)n+=(.5-n)*dt*.03;
  const k=clamp((.5-shown)*2,0,1),br=Math.min(h*.45,(w-96)*.46)*(.42+shown*.62);let hw,hh;const bw=Math.min(74,h*.2),bh=h*.4;
  const wid=y=>bal?0:bw*(1-k*.62*Math.max(0,1-Math.abs(y)/bh*1.25));
  const inside=(x,y,m=0)=>bal?Math.hypot(x,y)<br+m:Math.abs(y)<bh+m&&Math.abs(x)<wid(y)+m;
  for(const o of O){o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<0||o.x>1){o.vx*=-1;o.x=clamp(o.x,0,1)}if(o.y<0||o.y>1){o.vy*=-1;o.y=clamp(o.y,0,1)}const X=o.x*(w-110)-cx+8,Y=o.y*h-cy;if(!pop&&inside(X,Y,9)){const a=Math.atan2(Y,X);o.vx=Math.cos(a)*.17;o.vy=Math.sin(a)*.2;o.x+=Math.cos(a)*.012;o.y+=Math.sin(a)*.016;if(Math.random()<.3)hitF.push([X,Y,.25,'#e03131'])}else dot(g,cx+X,cy+Y,6,'#e8590c')}
  if(!pop){if(bal){g.fillStyle='#ff6b8bcc';g.beginPath();g.ellipse(cx,cy,br,br*1.04,0,0,7);g.fill();g.strokeStyle='#e03e64';g.lineWidth=5;g.stroke();g.fillStyle='#e03e64';g.beginPath();g.moveTo(cx,cy+br);g.lineTo(cx-12,cy+br+18);g.lineTo(cx+12,cy+br+18);g.fill()}else{g.beginPath();for(let i=0;i<=20;i++){const y=-bh+i*bh/10;g.lineTo(cx-wid(y),cy+y)}for(let i=20;i>=0;i--){const y=-bh+i*bh/10;g.lineTo(cx+wid(y),cy+y)}g.closePath();g.fillStyle='#ffffffd0';g.fill();g.strokeStyle='#1c7ed6';g.lineWidth=6;g.lineJoin='round';g.stroke();box(g,cx-26,cy-bh-22,52,22,5,'#1c7ed6')}
   const cnt=Math.round(5+shown*52);for(let i=0;i<cnt;i++){const p=P[i],s=1.5;let X,Y;p.x+=p.vx*dt*s;p.y+=p.vy*dt*s;if(bal){const d=Math.hypot(p.x,p.y);if(d>.93){const a=Math.atan2(p.y,p.x);p.x=Math.cos(a)*.92;p.y=Math.sin(a)*.92;const b=a+Math.PI+rnd(-1,1);p.vx=Math.cos(b);p.vy=Math.sin(b);hitF.push([Math.cos(a)*br,Math.sin(a)*br,.25,'#ffd43b'])}X=p.x*br;Y=p.y*br}else{if(Math.abs(p.y)>.95){p.vy*=-1;p.y=clamp(p.y,-.95,.95)}Y=p.y*bh;if(Math.abs(p.x)>.9){p.vx*=-1;p.x=clamp(p.x,-.9,.9);hitF.push([Math.sign(p.x)*wid(Y),Y,.25,'#ffd43b'])}X=p.x*wid(Y)}dot(g,cx+X,cy+Y,6,'#1c7ed6')}
   if(!bal&&shown<.42)for(const s of[-1,1])arw(g,cx+s*(bw+66),cy,cx+s*(wid(0)+10),cy,'#e03131',10)}else{pop-=dt;for(let i=0;i<14;i++){const a=i*.449;box(g,cx+Math.cos(a)*(1.2-pop)*150-8,cy+Math.sin(a)*(1.2-pop)*110-5,16,10,4,'#ff6b8b')}lab(g,cx,cy,'砰！','#ffd43b','#e03131',48)}
  hitF=hitF.filter(q=>(q[2]-=dt)>0);if(hitF.length>40)hitF.length=40;if(!pop)hitF.forEach(q=>dot(g,cx+q[0],cy+q[1],3+q[2]*22,q[3]+'99'));
  const gx=w-62,gt=44,gh=h-84,Y=v=>gt+gh*(1-v);box(g,gx-34,0,96,h,0,'#0b2a55');lab(g,w-48,20,'里面气压',null,'#fff',17);box(g,gx-8,gt,30,gh,15,'#ffffff30');box(g,gx-8,Y(R.hi),30,Y(R.lo)-Y(R.hi),6,'#51cf66');g.strokeStyle='#ff922b';g.lineWidth=4;g.beginPath();g.moveTo(gx-18,Y(.5));g.lineTo(gx+30,Y(.5));g.stroke();lab(g,w-20,Y(.5)-(Math.abs(shown-.5)<.06?16:0),'外',null,'#ffa94d',16);g.fillStyle='#ffd43b';g.beginPath();const yy=Y(clamp(shown,0,1));g.moveTo(gx-10,yy);g.lineTo(gx-30,yy-12);g.lineTo(gx-30,yy+12);g.fill();box(g,gx-10,yy-3,34,6,3,'#fff');lab(g,w-48,h-20,shown>R.hi?'太高':shown<R.lo?'太低':'刚刚好',null,shown>=R.lo&&shown<=R.hi?'#8ce99a':'#ffd43b',17);
  if(!done){if(shown>=R.lo&&shown<=R.hi){hold+=dt;box(g,gx-28,h-40,84*Math.min(1,hold/1.6)*.92,6,3,'#51cf66');if(hold>1.6){done=1;okk(1)}}else hold=0;if(bal&&n>.97){done=1;okk(0)}}});
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];n=R.s;setQ(R.q);
  for(;;){hold=0;done=0;pop=0;const [p,ok]=signal();okk=ok;low.innerHTML='<div class="opts two"><button class="go" id="up">打气</button><button class="stp" id="dn">抽气</button></div>';const mv=d=>{if(done)return;n=clamp(n+d,.02,1);sfx('tap')};$('#up').onclick=()=>mv(.06);$('#dn').onclick=()=>mv(-.06);pl._s={get R(){return R},get n(){return n},mv,get done(){return done}};if(!i)keysFor(run,{ArrowUp:()=>pl._s.mv(.06),ArrowDown:()=>pl._s.mv(-.06)});
   if(await alive(run,p))break;miss++;pop=1.2;low.innerHTML='';sfx('zap');msg(L.pop);await pause(run,L.pop);n=R.s}
  sfx('good');low.innerHTML='';await alive(run,wait(500));setQ(R.pq);const o=shuf(R.o.map((t,k)=>[t,k]));miss+=await choose(run,low,o.map(z=>z[0]),o.findIndex(z=>z[1]===R.a));msg(R.why);await pause(run,R.why);prog(i+1,L.rounds.length)}
 return miss},

/* 8 热气球：飞过正确的门 */
async fly(L,run){let miss=0;const [pl]=lay('');pl.classList.add('cvw');const C=canvas(pl,400,380);let y=.5,v=0,up=0,gx=2,R=null,mv=0,off=0,okk=null,flash=null,gs=L.g;const Q=[];for(let i=0;i<90;i++)Q.push([Math.random(),1-Math.pow(Math.random(),2.2)*.98,rnd(0,6)]);
 pl.onpointerdown=e=>{up=1;try{pl.setPointerCapture(e.pointerId)}catch(_){}};pl.onpointerup=pl.onpointercancel=()=>up=0;pl.oncontextmenu=e=>e.preventDefault();
 const kd=e=>{if(run!==RUN){removeEventListener('keydown',kd);removeEventListener('keyup',ku);return}if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();up=1}},ku=e=>{if(e.key===' '||e.key==='ArrowUp')up=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 loop(run,C.c,(dt,t)=>{C.fit();const g=C.g,w=C.w,h=C.h;const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1864ab');gr.addColorStop(.6,'#74c0fc');gr.addColorStop(1,'#d0ebff');g.fillStyle=gr;g.fillRect(0,0,w,h);off+=mv*dt*70;
  for(let i=0;i<4;i++){const a=((i*330-off*.5)%1320+1320)%1320-260;g.fillStyle='#5fa85a';g.beginPath();g.moveTo(a-190,h);g.lineTo(a,h*.14);g.lineTo(a+190,h);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(a,h*.14);g.lineTo(a-32,h*.27);g.lineTo(a-10,h*.245);g.lineTo(a+10,h*.275);g.lineTo(a+32,h*.27);g.fill()}
  for(const q of Q)dot(g,((q[0]*w-off*.8+Math.sin(t+q[2])*7)%w+w)%w,q[1]*h+Math.cos(t*1.3+q[2])*6,4.5,'#ffe066');
  if(R&&mv){v+=(up?-1.15:.85)*dt;v=clamp(v,-.5,.45);y+=v*dt;if(y<.13){y=.13;v=0}if(y>.87){y=.87;v=0}gx-=dt*.115*Math.min(1.5,440/w+.5)}
  const bx=w*.2,X=bx+gx*(w-bx);if(R){for(let i=0;i<3;i++){const a=h*i/3+7,b=h/3-14,f=flash&&flash[0]===i;box(g,X-6,a,122,b,18,f?(flash[1]?'#51cf66':'#ff8787'):'#ffffffd9');g.strokeStyle='#e8590c';g.lineWidth=5;g.beginPath();g.roundRect(X-6,a,122,b,18);g.stroke();lab(g,X+55,a+b/2,gs[i],null,f&&flash[1]?'#fff':'#32204a',28)}}
  im(g,'hotair',bx,y*h,116);
  const pr=y;box(g,10,10,124,60,14,'#fffffff0');lab(g,72,26,'气压计',null,'#32204a',15);box(g,20,42,104,16,8,'#0002');box(g,20,42,104*(.15+.85*(pr-.13)/.74),16,8,pr>.66?'#e03131':pr>.33?'#f08c00':'#1c7ed6');
  if(R&&mv&&gx<.02){mv=0;okk(clamp(Math.floor(y*3),0,2))}});
 for(let i=0;i<L.rounds.length;i++){R=null;const S=L.rounds[i];gs=S.g||L.g;setQ(S.q);
  for(;;){gx=1.05;flash=null;R=S;mv=1;const [p,ok]=signal();okk=ok;pl._s={get y(){return y},a:S.a,get v(){return v},set up(q){up=q},get mv(){return mv}};const l=await alive(run,p);v=0;up=0;const good=l===S.a;flash=[l,good];if(good){sfx('good');break}miss++;sfx('bad');msg('再听一听题目，飞过正确的门！');await pause(run,L.miss);say(S.q)}
  msg(S.why);await pause(run,S.why);prog(i+1,L.rounds.length)}
 return miss},

/* 9 气压魔法屋：亲手操作五样东西 */
async tools(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('act');const sh=h=>pl.innerHTML=svg('0 0 600 450',h,'class="scene"');
 for(let i=0;i<L.rounds.length;i++){const R=L.rounds[i],[p,ok]=signal();low.innerHTML='';pl.onpointerdown=pl.onpointermove=pl.onpointerup=pl.onpointercancel=null;setQ(R.q);let done=0;const fin=()=>{if(done)return;done=1;sfx('good');ok()};const btn=(t,f)=>{low.innerHTML=`<button class="big">${t}</button>`;low.firstChild.onclick=f};
  if(R.k==='straw'||R.k==='hole'){const hole=R.k==='hole'?1:0;let t=0,on=0;sh(strawArt(0,hole));low.innerHTML=`<button class="big">${R.btn}</button>`;holdBtn(low.firstChild,()=>on=1,()=>on=0);pl._s={hold:v=>on=v};loop(run,pl.firstChild.parentNode,dt=>{if(done)return false;const o=t;t=clamp(t+(on?dt*.5:-dt*.5),0,1);if(t!==o)sh(strawArt(hole?Math.min(t,.3)+(t?0:0):t,hole));if(on&&hole&&t>.3)msg('怎么吸不上来呢？');if(t>=1)fin()})}
  if(R.k==='syringe'||R.k==='plunger'){const sy=R.k==='syringe';let t=sy?0:1,cy=0,low_=0,t0=0,y0=0;const dr=()=>sh(sy?syrArt(t)+ln('M186 226h108','#2b8a3e',6,'stroke-dasharray="10 8"')+(done?'':arrow(330,120,330,30,'#e8590c',12)):plugArt(t,cy/3)+(done?'':low_?arrow(400,210,400,120,'#e8590c',12):arrow(400,120,400,210,'#e8590c',12)));
   const go=n=>{if(done)return;t=clamp(n,0,1);if(sy){if(t>=.8){t=.8;fin()}}else{if(t<.08&&!low_){low_=1;sfx('tap')}if(t>.92&&low_){low_=0;cy++;sfx('split');msg(cy<3?`松开一点了！再来 ${3-cy} 次。`:'');if(cy===3)fin()}}dr()};
   msg(sy?'按住活塞，往上拖':'按住皮搋子，往下压，再往上拉');dr();drag(run,pl,e=>{y0=e.clientY;t0=t},e=>{const r=pl.firstChild.getBoundingClientRect(),k=Math.min(r.width/600,r.height/450);const n=t0+(y0-e.clientY)/k/(sy?120:70);go(n);if(n<0||n>1){t0=clamp(n,0,1);y0=e.clientY}});pl._s={go,get t(){return t},get low(){return low_}};if(!pl._k){pl._k=1;keysFor(run,{ArrowUp:()=>pl._s&&pl._s.go&&pl._s.go(pl._s.t+.15),ArrowDown:()=>pl._s&&pl._s.go&&pl._s.go(pl._s.t-.15)})}}
  if(R.k==='hook'){sh(hookArt(0,0));btn(R.btn,()=>{sfx('tap');sh(hookArt(1,0));msg('空气被挤出来了，紧紧贴住！');btn('挂上书包',()=>{sh(hookArt(1,1));fin()})})}
  if(R.k==='card'){sh(cardArt(0));btn(R.btn,()=>{sfx('tap');sh(cardArt(1));btn('倒过来',()=>{sfx('tap');sh(cardArt(2));msg('手先托住纸卡……');btn('放开手！',()=>{sh(cardArt(3));msg('纸卡没有掉下来！');fin()})})})}
  await alive(run,p);await alive(run,wait(900));pl._s=null;setQ(R.pq);const o=shuf(R.o.map((t,k)=>[t,k]));miss+=await choose(run,low,o.map(z=>z[0]),o.findIndex(z=>z[1]===R.a));msg(R.why);await pause(run,R.why);prog(i+1,L.rounds.length)}
 return miss},

/* 10 点球大战：知识问答 */
async kick(L,run){let miss=0,sc=0;const [pl]=lay('',`<div class="kf">${svg('0 0 600 400',`<rect width="600" height="400" fill="#8fd3ff"/>${Array.from({length:40},(_,i)=>ci(8+(i%20)*31,16+(i/20|0)*24,11,['#ffc9c9','#ffec99','#b2f2bb','#d0bfff','#ffd8a8'][i*7%5])).join('')}<rect y="66" width="600" height="334" fill="#5cb85c"/><rect y="120" width="600" height="50" fill="#69c569"/><rect y="230" width="600" height="60" fill="#69c569"/>${goalArt(60,40,480,190)}`,'class="kbg" preserveAspectRatio="none"')}<div class="gt3"></div><div class="kp">${svg('0 0 140 140',IC.keeper)}</div><div class="kb">${svg('0 0 140 140',IC.football)}</div><div class="kk">${svg('0 0 140 140',IC.kicker)}</div><div class="sb"></div></div>`);pl.classList.add('kw');
 const kp=pl.querySelector('.kp'),kb=pl.querySelector('.kb'),kk=pl.querySelector('.kk'),gt=pl.querySelector('.gt3'),sb=pl.querySelector('.sb');const board=()=>sb.textContent=`进球 ${sc} / ${L.n}`;board();
 const Qs=shuf(QUIZ).slice(0,L.n);const CX=[23,50,77];
 for(let i=0;i<Qs.length;i++){const Q=Qs[i],o=shuf([Q.a,...Q.x]);kp.style.left='50%';kp.style.setProperty('--r','0deg');kb.className='kb';kb.style.left='50%';kb.style.top='';kk.classList.remove('go');gt.innerHTML=o.map(t=>`<button>${t}</button>`).join('');setQ(Q.q);
  const B=[...gt.children],k=await alive(run,new Promise(ok=>B.forEach((b,j)=>b.onclick=()=>{B.forEach(z=>z.disabled=true);ok(j)})));const good=o[k]===Q.a;hush();kk.classList.add('go');sfx('zap');await alive(run,wait(220));
  kb.classList.add('fl');kb.style.left=CX[k]+'%';const kd=good?(k===1?pick([0,2]):k===0?2:0):k;kp.style.left=CX[kd]+'%';kp.style.setProperty('--r',kd===0?'-38deg':kd===2?'38deg':'0deg');await alive(run,wait(650));
  B[o.indexOf(Q.a)].classList.add('y');if(good){sc++;board();sfx('good')}else{miss++;B[k].classList.add('n');sfx('bad')}msg((good?'进球！':'被扑出去了！')+Q.why);if(good)await pause(run,pick(PRAISE));await pause(run,Q.why);prog(i+1,L.n)}
 msg('');confetti();await pause(run,L.win);return miss}
};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
