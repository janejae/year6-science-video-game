{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('kexuejinengdamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('kexuejinengdamaoxian',JSON.stringify(save))}catch(e){}};
// 等待后若玩家已离开本关，就永远停在这里
const alive=async(run,p)=>{const v=await p;if(run!==RUN)await new Promise(()=>{});return v};

/* ---------- 声音 ---------- */
let ac,mg,sg,step=0,nextT=0;const vo=new Audio();vo.preload='auto';let voEnd=null;
function audio(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);sg=ac.createGain();sg.gain.value=.5;sg.connect(ac.destination);nextT=ac.currentTime+.1;setInterval(music,120)}
 if(ac.state!=='running')ac.resume().catch(()=>{});unlock();duck()}
let quiet=0;const duck=()=>{if(mg)mg.gain.setTargetAtTime(!save.mus||quiet||document.hidden?0:voEnd?.05:.15,ac.currentTime,.15)};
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
const UI={back:ln('M15 4L7 12l8 8','#12304a',3.4),spk:pa('M3 9h4l6-5v16l-6-5H3z','#12304a')+ln('M16.5 8.5q3 3.500 7M19.500 5.500q5 6.500 13','#12304a',2.2).replace(/M16[^"]*/,'M16.5 8.5q3 3.5 0 7M19.5 5.5q5 6.5 0 13'),mus:ln('M9 18V5l11-2v13','#12304a',2.6)+el(6.5,18,3,2.500,'#12304a')+el(17.500,16,3,2.500,'#12304a'),book:pa('M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z','#d13c62')+ln('M12 6v14','#fff',1.6),x:ln('M6 6l12 12M18 6L6 18','#12304a',3.2)};
const ui=k=>svg('0 0 24 24',UI[k]);
const star=on=>svg('0 0 24 24',`<path d="M12 1.500l3.200 6.700 7.300.900-5.400 5 1.500 7.200L12 17.700l-6.600 3.600 1.500-7.200-5.400-5 7.300-.900z" fill="${on?'#ffc93c':'#d9cfe0'}" stroke="${on?'#e29a00':'#c4b8cd'}" stroke-width="1"/>`,on?'class="on"':'');
const heart=on=>svg('0 0 140 140',IC.heart,on?'':'class="no"');
$('#defs').innerHTML=DEFS;$('#back').innerHTML=ui('back');$('#bookBtn').innerHTML=ui('book');$('#tkbot').innerHTML=robot();
const paintTools=()=>{$$('.mus').forEach(b=>{b.innerHTML=ui('mus');b.classList.toggle('off',!save.mus);b.setAttribute('aria-pressed',!!save.mus)});$$('.voc').forEach(b=>{b.innerHTML=ui('spk');b.classList.toggle('off',!save.voc);b.setAttribute('aria-pressed',!!save.voc)})};
$$('.mus').forEach(b=>b.onclick=()=>{save.mus^=1;keep();audio();paintTools()});
$$('.voc').forEach(b=>b.onclick=()=>{save.voc^=1;if(!save.voc)hush();keep();paintTools()});paintTools();

/* ---------- 首页场景 ---------- */
const fl=(k,x,y,s,r=0)=>`<g transform="translate(${x},${y}) scale(${s}) rotate(${r}) translate(-70,-70)">${IC[k]}</g>`;
const bubs=(l,c='#fff')=>l.map(([x,y,r,o])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o||.14}"/>`).join('');
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#5f3dc4"/><stop offset=".7" stop-color="#9775fa"/><stop offset="1" stop-color="#e5dbff"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${starsS(1200,260,60,17)}${bubs([[120,90,70],[520,60,36],[640,210,90],[1110,120,80],[330,330,54],[60,390,80]])}${cloud(610,90,1.2)}${cloud(1090,70,1)}${pa('M0 470q200-70 420-20t420-10 360-10v130H0z','#7950f2','opacity=".6"')}${pa('M0 505q300-40 600-10t600-14v84H0z','#20c997')}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#74c0fc"/>${cloud(330,52,.9)}${cloud(860,44,.8)}${pa('M0 190q130-90 260-20t260-30 240 20 240-10v120H0z','#51cf66','opacity=".55"')}<rect y="222" width="1000" height="78" fill="#1c7ed6"/><rect y="220" width="1000" height="8" fill="#a5d8ff"/>`,
`<rect width="1000" height="300" fill="#2b1a5e"/>${starsS(1000,200,70,29)}${pa('M0 200q150-100 300-20t300-30 400 10v140H0z','#452a94','opacity=".8"')}<rect y="222" width="1000" height="78" fill="#087f5b"/><rect y="220" width="1000" height="8" fill="#38d9a9"/>`];
const FLO=[fl('lens',205,248,.5)+fl('boat',400,252,.6)+fl('clock',300,56,.42)+fl('duckc',600,250,.5)+fl('bug',800,244,.42),fl('jar',205,246,.5)+fl('note',300,60,.42)+fl('tent',600,246,.5)+fl('chart',800,240,.46)+fl('bulb',690,54,.42)+fl('glassW',400,246,.48)];
function map(){$$('.world').forEach((w,k)=>{w.querySelectorAll('svg.land,.node').forEach(n=>n.remove());
 w.insertAdjacentHTML('afterbegin',svg('0 0 1000 300',lands[k]+ln(path,'#fff',9,'opacity=".75" stroke-dasharray="3 20"'),'class="land" preserveAspectRatio="none"')+svg('0 0 1000 300',FLO[k],'class="land" preserveAspectRatio="xMidYMid slice"'));
 const nx=LEVELS.findIndex((_,i)=>!save.s[i]);
 w.insertAdjacentHTML('beforeend',LEVELS.map((l,i)=>l.w!==k?'':`<button class="node ${save.s[i]?'done':''} ${i===nx?'next':''}" data-i="${i}" style="left:${POS[i%5][0]}%;top:${POS[i%5][1]+4}%"><i>${i+1}</i><b>${l.name}</b><span class="st">${save.s[i]?[1,2,3].map(n=>star(n<=save.s[i])).join(''):''}</span></button>`).join(''));
 w.querySelectorAll('.node').forEach(b=>b.onclick=()=>{audio();sfx('tap');start(+b.dataset.i)})});
 $('#go').textContent=Object.keys(save.s).length?(nextLevel()<0?'再玩一次':'继续冒险'):'开始冒险'}
const nextLevel=()=>LEVELS.findIndex((_,i)=>!save.s[i]);
const show=id=>{$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));$$('.pane').forEach(p=>p.classList.remove('on'))};
function home(){RUN++;quiet=0;hush();$('#play').classList.remove('w1');show('home');map()}
$('#back').onclick=()=>{sfx('tap');home()};
$('#go').onclick=()=>{audio();sfx('tap');start(Math.max(0,nextLevel()),!Object.keys(save.s).length)};
$('#bookBtn').onclick=()=>{audio();const b=$('#book .box');b.innerHTML=`<h2>必背知识笔记</h2><button class="tool x" aria-label="关闭">${ui('x')}</button><ol>${NOTES.map((n,i)=>`<li><button class="say" data-i="${i}" aria-label="听一听">${ui('spk')}</button><div><b>${n[0]}</b>${n[1]}</div></li>`).join('')}</ol>`;
 $('#book').classList.add('on');b.querySelector('.x').onclick=()=>{hush();$('#book').classList.remove('on')};b.querySelectorAll('.say').forEach(s=>s.onclick=()=>say(NOTES[s.dataset.i][1]))};

const DECO=[svg('0 0 1000 700',`${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#845ef7','opacity=".4"')}<g opacity=".26">${fl('lens',70,190,.9)}${fl('bulb',935,230,.9)}${fl('clock',935,540,.8)}${fl('boat',66,520,.9)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`${starsS(1000,500,70,51)}<g opacity=".3">${fl('jar',70,190,.9)}${fl('chart',935,230,.8)}${fl('note',70,540,.8)}${fl('glassW',935,540,.9)}</g>${pa('M0 700v-50q170-40 340-6t330-4 330 0v60z','#087f5b')}`,'preserveAspectRatio="xMidYMid slice"')];
/* ---------- 关卡流程 ---------- */
const prog=(k,n)=>$('#prog i').style.width=k/n*100+'%';
const stage=h=>{$('#stage').innerHTML=h;return $('#stage')};
const ask=q=>`<div class="ask"><button class="say" aria-label="再听一次">${ui('spk')}</button><span>${q}</span></div>`;
const bindSay=q=>$('#stage .ask .say').onclick=()=>say(q);
async function start(i,first){const run=++RUN;cur=i;quiet=0;const L=LEVELS[i];show('play');$('#play').classList.toggle('w1',L.w===1);$('#deco').innerHTML=DECO[L.w];$('#ttl').textContent=`第${i+1}关 ${L.name}`;prog(0,1);stage('');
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
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'小小科学家诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
 $('#res').classList.add('on');say(st?(all&&last?FINAL:L.recap):L.lose);
 if($('#rn'))$('#rn').onclick=()=>start(cur+1);$('#ra').onclick=()=>start(cur);$('#rm').onclick=home}


/* ---------- 十种玩法 ---------- */
const pause=async(run,t)=>{const full=await alive(run,say(t));await alive(run,wait(full?700:Math.min(3600,900+t.length*70)))};
const kick=(e,c='shake')=>{e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c)};
const msg=t=>{const m=$('#msg');if(m)m.textContent=t};
const imgs={};const img=k=>imgs[k]||(imgs[k]=Object.assign(new Image(),{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280" viewBox="0 0 140 140">${k==="robo"?DEFS.replace(/^[^]*?<defs>/,"<defs>").replace(/<\/defs>[^]*$/,"</defs>"):""}${IC[k]}</svg>`)}));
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
const lab=(g,x,y,t,bg='#fff',fg='#12304a',z=18)=>{g.font=`900 ${z}px ${FF}`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width+z*.9;if(bg)box(g,x-w/2,y-z*.75,w,z*1.5,z*.75,bg);g.fillStyle=fg;g.fillText(t,x,y+1)};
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
const bigI={};const imgB=k=>bigI[k]||(bigI[k]=Object.assign(new Image(),{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 140 140">${k==="robo"?DEFS.replace(/^[^]*?<defs>/,"<defs>").replace(/<\/defs>[^]*$/,"</defs>"):""}${IC[k]}</svg>`)}));
const imB=(g,k,x,y,z,rot=0,sy=1)=>{const i=imgB(k);if(!i.complete||!i.naturalWidth)return;g.save();g.translate(x,y);g.scale(1,sy);g.rotate(rot);g.drawImage(i,-z/2,-z/2,z,z);g.restore()};
const ringS=(g,x,y,r,c,w=6,d)=>{g.save();if(d)g.setLineDash(d);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.restore()};const cvs=(W,H)=>{const [pl,low]=lay('');pl.classList.add('cvw');return [pl,low,canvas(pl,W,H)]};
const cimg=(g,k,x,y,z,r,sx)=>im(g,k,x,y,z,r||0,sx||1);
const sky2=(g,w,h,a,b)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,w,h)};
const puff=(g,x,y,s,c='#fff')=>{ell(g,x,y,48*s,15*s,c);ell(g,x-18*s,y-11*s,24*s,16*s,c);ell(g,x+16*s,y-9*s,20*s,14*s,c)};
const dA=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const G={
/* 1 观察冰球赛 */
async puck(L,run){let miss=0;const [pl,low,C]=cvs(360,330);low.style.display='none';
 const Q=shuf(shuf(L.pairs).slice(0,4).flatMap(p=>p.map(([ic,t,why],k)=>({ic,t,why,k})))),N=Q.length+L.ask.length,R=30,M=27,CO=['#1c7ed6','#e8590c'],NM=['观察','推断'];
 let cur=null,play=0,done=null,tr=[],fx=[],still=0,flash=[0,0],shot=0;const p={x:0,y:0,vx:0,vy:0},m={x:0,y:0,tx:0,ty:0,vx:0,vy:0};
 const port=()=>C.h>C.w*1.05,cen=()=>{C.fit();p.x=C.w/2;p.y=C.h/2;p.vx=p.vy=0;still=0;shot=0},far=()=>{if(port()){m.tx=m.x=C.w*.86;m.ty=m.y=C.h/2}else{m.tx=m.x=C.w/2;m.ty=m.y=C.h-M-10}};
 const rink=q=>[clamp(q[0],M+4,C.w-M-4),clamp(q[1],M+4,C.h-M-4)];
 drag(run,pl,e=>{const q=rink(C.at(e)),d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<R+M+2){const a=d<1?1.57:Math.atan2(q[1]-p.y,q[0]-p.x);q[0]=p.x+Math.cos(a)*(R+M+3);q[1]=p.y+Math.sin(a)*(R+M+3)}[m.x,m.y]=q;[m.tx,m.ty]=q},e=>{[m.tx,m.ty]=rink(C.at(e))});
 const shoot=k=>{if(!play)return;p.vx=p.vy=0;const v=(k?1:-1)*620;if(port())p.vy=v;else p.vx=v;shot=1;sfx('split')};
 keysFor(run,{ArrowLeft:()=>shoot(0),ArrowUp:()=>shoot(0),ArrowRight:()=>shoot(1),ArrowDown:()=>shoot(1)});
 cen();far();
 const hit=()=>{const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)||.01,s=R+M;if(d>=s)return;const nx=dx/d,ny=dy/d;p.x=m.x+nx*s;p.y=m.y+ny*s;const v=(p.vx-m.vx)*nx+(p.vy-m.vy)*ny;if(v<0){p.vx-=1.8*v*nx;p.vy-=1.8*v*ny;const k=Math.hypot(p.vx,p.vy);if(k>820){p.vx*=820/k;p.vy*=820/k}if(k>120)sfx('tap')}};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,v=port(),L0=v?h:w,W0=v?w:h,G2=W0*.36;
  // 物理
  {const st=6,dd=dt/st;const X=m.tx-m.x,Y=m.ty-m.y,D=Math.hypot(X,Y),mv=Math.min(D,1700*dt);m.vx=D?X/D*mv/Math.max(dt,.004):0;m.vy=D?Y/D*mv/Math.max(dt,.004):0;
   for(let i=0;i<st;i++){m.x+=m.vx*dd;m.y+=m.vy*dd;if(!play)continue;if(!shot)hit();p.x+=p.vx*dd;p.y+=p.vy*dd;const a=v?p.y:p.x,b=v?p.x:p.y,inn=Math.abs(b-W0/2)<G2;
    if(inn&&(a<R*.55||a>L0-R*.55)){const k=a<L0/2?0:1;play=0;flash[k]=1;for(let z=0;z<18;z++)fx.push([p.x,p.y,rnd(-200,200),rnd(-200,200),0,CO[k]]);done(k);break}
    const bx=(lo,hi,z,q)=>{if(p[z]<lo){p[z]=lo;if(p[q]<0)p[q]*=-.85}if(p[z]>hi){p[z]=hi;if(p[q]>0)p[q]*=-.85}};if(v){bx(R,w-R,'x','vx');if(!inn)bx(R,h-R,'y','vy')}else{bx(R,h-R,'y','vy');if(!inn)bx(R,w-R,'x','vx')}}
   if(play){const f=Math.exp(-dt*.75);p.vx*=f;p.vy*=f;const s=Math.hypot(p.vx,p.vy),e=Math.min(p.x,w-p.x,p.y,h-p.y);still=s<20&&e<R+16?still+dt:0;if(still>.8){const a=Math.atan2(h/2-p.y,w/2-p.x);p.vx=Math.cos(a)*170;p.vy=Math.sin(a)*170;still=0}if(s>60)tr.push([p.x,p.y,0])}}
  // 画面
  sky2(g,w,h,'#f1faff','#cfeaff');g.lineWidth=3;g.strokeStyle='#fff';for(let i=0;i<9;i++){g.beginPath();g.moveTo(w*((i*.137+.05)%1),h*((i*.31+.08)%1));g.lineTo(w*((i*.137+.05)%1)+40,h*((i*.31+.08)%1)+16);g.stroke()}
  lineTo(g,v?[[0,h/2],[w,h/2]]:[[w/2,0],[w/2,h]],'#ff8787',5);ringS(g,w/2,h/2,58,'#74c0fc',5);
  [0,1].forEach(k=>{flash[k]=Math.max(0,flash[k]-dt);const gw=54;g.globalAlpha=.2+flash[k]*.5;const a=W0/2-G2;v?box(g,a,k?h-gw:0,G2*2,gw,14,CO[k]):box(g,k?w-gw:0,a,gw,G2*2,14,CO[k]);g.globalAlpha=1;v?box(g,a,k?h-9:0,G2*2,9,4,CO[k]):box(g,k?w-9:0,a,9,G2*2,4,CO[k]);
   if(v)lab(g,w/2,k?h-29:29,NM[k],null,CO[k],25);else [...NM[k]].forEach((c,i)=>lab(g,k?w-31:31,h/2-17+i*34,c,null,CO[k],27))});
  tr=tr.filter(t=>{t[2]+=dt*2.5;g.globalAlpha=Math.max(0,.25-t[2]*.25);dot(g,t[0],t[1],R*(1-t[2]*.6),'#4dabf7');g.globalAlpha=1;return t[2]<1});
  if(cur&&play){ell(g,p.x+2,p.y+5,R,R,'#0003');dot(g,p.x,p.y,R,'#343a40');dot(g,p.x,p.y,R-5,'#fff');cimg(g,cur.ic,p.x,p.y,R*1.35)}
  ell(g,m.x+3,m.y+6,M,M,'#0003');dot(g,m.x,m.y,M,'#e64980');dot(g,m.x,m.y,M*.72,'#f783ac');dot(g,m.x,m.y-2,M*.42,'#fff0f6');
  fx=fx.filter(f=>{f[4]+=dt*1.6;f[0]+=f[2]*dt;f[1]+=f[3]*dt;g.globalAlpha=Math.max(0,1-f[4]);dot(g,f[0],f[1],5,f[5]);g.globalAlpha=1;return f[4]<1})});
 pl._s={shoot,get k(){return play&&cur?cur.k:-1}};
 for(let i=0;i<Q.length;i++){cur=Q[i];setQ(cur.t);msg('用球槌撞冰球，打进正确的球门！');let first=1;for(;;){cen();far();const [pr,ok]=signal();done=ok;play=1;const k=await alive(run,pr);if(k===cur.k){sfx('good');msg(cur.why);prog(i+1,N);await pause(run,cur.why);break}if(first)miss++;first=0;sfx('bad');kick(pl);msg(`这句话是“${NM[cur.k]}”`);await pause(run,L.no[k]);msg('冰球回来了，再打一次！')}}
 pl._s=null;cur=null;low.style.display='';return miss+await askAll(L,run,low,Q.length,N)},

/* 2 技能寻字图 */
async grid(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('wsw');const Z=7,N=L.words.length+L.ask.length,COL=['#1c7ed6','#2b8a3e','#e8590c','#c2255c','#7048e8','#0c8599'];
 let A,P;for(;;){A=Array(Z*Z).fill('');P={};let ok=1;for(const [w] of [...L.words].sort((a,b)=>b[0].length-a[0].length)){let put=0;for(let t=0;t<120&&!put;t++){const d=Math.random()<.5?1:Z,n=w.length,x=Math.random()*(d===1?Z-n+1:Z)|0,y=Math.random()*(d===1?Z:Z-n+1)|0,s=y*Z+x;if([...w].every((c,i)=>!A[s+i*d]||A[s+i*d]===c)&&[...w].some((c,i)=>!A[s+i*d])){[...w].forEach((c,i)=>A[s+i*d]=c);P[w]=[s,s+(n-1)*d];put=1}}if(!put){ok=0;break}}if(ok)break}
 const F=shuf([...'水火山石田鱼鸟花草船桥木竹风雨云月星光土米瓶杯尺灯伞']);A=A.map((c,i)=>c||F[i%F.length]);
 pl.innerHTML=`<div class="ws">${A.map(c=>`<b>${c}</b>`).join('')}</div>`;const W=pl.firstChild,B=[...W.children];low.innerHTML='<div class="fw"><button class="big">给我提示</button></div>';const bar=low.firstChild,hb=bar.firstChild;
 const line=(a,b)=>{const ax=a%Z,ay=a/Z|0;let bx=b%Z,by=b/Z|0;if(Math.abs(bx-ax)>=Math.abs(by-ay))by=ay;else bx=ax;const n=Math.max(Math.abs(bx-ax),Math.abs(by-ay)),sx=Math.sign(bx-ax),sy=Math.sign(by-ay);return Array.from({length:n+1},(_,i)=>(ay+sy*i)*Z+ax+sx*i)};
 const cell=e=>{const r=W.getBoundingClientRect(),x=Math.floor((e.clientX-r.left-4)/(r.width-8)*Z),y=Math.floor((e.clientY-r.top-4)/(r.height-8)*Z);return x<0||y<0||x>=Z||y>=Z?-1:y*Z+x};
 let sel=[],a=-1,moved=0,tap=-1,cur=null,done=null,first=1;const paint=()=>B.forEach((b,i)=>b.classList.toggle('on',sel.includes(i)));
 const test=(s)=>{if(!cur)return;const t=s.map(i=>A[i]).join(''),r=[...t].reverse().join(''),w=cur[0];if(t===w||r===w){cur=null;done(s);return}const o=L.words.find(z=>z[0]===t||z[0]===r);sfx('bad');kick(W);if(o){if(first)miss++;first=0;msg(`“${o[0]}”也是科学技能，可是不是这一题的答案。`);nudge()}else msg('这几个字不是技能的名称，再找一找！')};
 drag(run,W,e=>{a=cell(e);moved=0;if(a<0||!cur)return;sel=tap>=0?line(tap,a):[a];paint();sfx('tap')},e=>{if(a<0||!cur)return;const c=cell(e);if(c<0)return;if(c!==a)moved=1;if(moved){tap=-1;sel=line(a,c);paint()}},()=>{if(a<0||!cur)return;if(moved){const s=sel;sel=[];a=-1;tap=-1;paint();if(s.length>1)test(s)}else if(tap>=0&&tap!==a){const s=line(tap,a);tap=-1;sel=[];paint();if(s.length>1)test(s)}else{tap=tap===a?-1:a;sel=tap<0?[]:[a];paint()}});
 hb.onclick=()=>{if(!cur)return;const b=B[P[cur[0]][0]];b.classList.remove('hint');void b.offsetWidth;b.classList.add('hint');msg('闪亮的字，是答案的第一个字！')};
 pl._s={get w(){return cur&&cur[0]},pick:w=>{const [s,e]=P[w];test(line(s,e))}};
 const O=shuf(L.words);for(let i=0;i<O.length;i++){cur=O[i];first=1;setQ(cur[1]);msg('从第一个字拖到最后一个字！');const w=cur[0],[p,ok]=signal();done=ok;const s=await alive(run,p),c=COL[i%COL.length];s.forEach(k=>{B[k].classList.add('ok');B[k].style.setProperty('--c',c)});hb.insertAdjacentHTML('beforebegin',`<i style="background:${c}">${w}</i>`);sfx('good');msg(`找到了：${w}`);prog(i+1,N);await pause(run,PRAISE[i%4])}
 pl._s=null;hb.remove();msg('');await pause(run,L.done);return miss+await askAll(L,run,low,O.length,N)},

/* 3 造船工作坊 */
async make(L,run){let miss=0;const [pl,low,C]=cvs(420,330);low.style.display='none';const N=4+L.ask.length;let st=0,pr=0,done=null,end=0,ang=0,l=null,band=[],cur=null,hold=0,spin=0,sp=[];
 const ctr=()=>[C.w/2,C.h/2],K=()=>Math.min(C.w/420,C.h/330),add=v=>{if(end)return;pr=clamp(pr+v,0,1);if(pr>=1){end=1;sfx('good');done()}};
 const Bp=()=>{const [x,y]=ctr(),k=K();return {x,y,k,px:x-104*k,p:[[x-128*k,y-46*k],[x-104*k,y],[x-128*k,y+46*k]]}};
 drag(run,pl,e=>{l=C.at(e);hold=1;cur=l;if(st===3&&!end){const b=Bp();band=Math.hypot(l[0]-b.p[0][0],l[1]-b.p[0][1])<46*b.k?[0]:[];if(!band.length)msg('从上面的黄色圆点开始拉！')}},e=>{const q=C.at(e),[x,y]=ctr(),k=K();cur=q;if(end)return;
  if(st===0){const X=x,y0=y-90*k,h=180*k,sy=y0+h*pr;if(Math.abs(q[0]-X)<60*k){if(q[1]>sy)add(Math.min(.06,(q[1]-sy)/h))}else msg('剪刀要沿着虚线走！')}
  if(st===1){const d=dA(Math.atan2(q[1]-y,q[0]-x),Math.atan2(l[1]-y,l[0]-x));if(Math.hypot(q[0]-x,q[1]-y)>18)ang+=d;const a=((ang%Math.PI)+Math.PI)%Math.PI;pr=1-Math.min(1,Math.abs(a-Math.PI/2)/(Math.PI/2));if(Math.abs(a-Math.PI/2)<.09){ang=Math.PI/2;pr=0;add(1)}}
  if(st===2)add(Math.abs(dA(Math.atan2(q[1]-y,q[0]-x),Math.atan2(l[1]-y,l[0]-x)))/(Math.PI*2*5));
  if(st===3&&band.length){const b=Bp(),n=band.length;if(n<3&&Math.hypot(q[0]-b.p[n][0],q[1]-b.p[n][1])<34*b.k){band.push(n);sfx('tap');pr=n/2;if(n===2){pr=0;add(1)}}}
  l=q},()=>{hold=0;if(st===3&&!end){band=[];msg('手指不要放开，一直拉到下面的圆点！')}});
 const key=()=>{if(st===1){ang+=.2;if(ang>=Math.PI/2-.05){ang=Math.PI/2;pr=0;add(1)}}else if(st===3){band=[0,1,2];pr=0;add(1)}else add(.1)};keysFor(run,{ArrowRight:key,ArrowDown:key});
 const ply=(g,x,y,k,a,c,c2)=>{g.save();g.translate(x,y);g.rotate(a);box(g,-86*k,-21*k,172*k,42*k,15*k,c2);box(g,-83*k,-18*k,166*k,36*k,12*k,c);g.fillStyle='#ffffff60';g.fillRect(-70*k,-12*k,140*k,6*k);g.restore()};
 const bottle=(g,x,y,k,a)=>{ // 竹筷在瓶子两旁，从瓶底伸出去
  for(const s of [-1,1]){box(g,x-142*k,y+s*46*k-6*k,210*k,12*k,5*k,'#b07a3c');box(g,x-142*k,y+s*46*k-5*k,210*k,6*k,3*k,'#e0b27a')}
  g.fillStyle='#d0ebff';g.strokeStyle='#4dabf7';g.lineWidth=5*k;g.beginPath();g.moveTo(x-62*k,y-46*k);g.lineTo(x+54*k,y-46*k);g.quadraticCurveTo(x+96*k,y-40*k,x+104*k,y-16*k);g.lineTo(x+122*k,y-16*k);g.lineTo(x+122*k,y+16*k);g.lineTo(x+104*k,y+16*k);g.quadraticCurveTo(x+96*k,y+40*k,x+54*k,y+46*k);g.lineTo(x-62*k,y+46*k);g.quadraticCurveTo(x-72*k,y+44*k,x-72*k,y+34*k);g.lineTo(x-72*k,y-34*k);g.quadraticCurveTo(x-72*k,y-44*k,x-62*k,y-46*k);g.fill();g.stroke();box(g,x+120*k,y-21*k,22*k,42*k,6*k,'#fff');g.lineWidth=3*k;g.strokeStyle='#adb5bd';g.strokeRect(x+122*k,y-19*k,18*k,38*k);box(g,x-50*k,y-36*k,96*k,9*k,4*k,'#ffffffb0');
  const T=5;for(let i=0;i<T;i++){const q=clamp(a*T-i,0,1);if(q>0){const X=x+(i<3?-44+i*8:22+(i-3)*8)*k;g.strokeStyle='#e64980';g.lineWidth=5*k;g.lineCap='round';g.beginPath();g.moveTo(X,y-54*k);g.lineTo(X,y-54*k+108*k*q);g.stroke()}}};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,[x,y]=ctr(),k=K();box(g,0,0,w,h,0,'#f7d9ae');g.strokeStyle='#e9bf87';g.lineWidth=3;for(let i=1;i<7;i++){g.beginPath();g.moveTo(0,h*i/7);g.bezierCurveTo(w*.3,h*i/7+10,w*.6,h*i/7-10,w,h*i/7+4);g.stroke()}
  if(st===0){const s=end?Math.min(26,(sp[0]=(sp[0]||0)+dt*60)):0,W=130*k,H=180*k,y0=y-90*k;[-1,1].forEach(d=>{const X=x+(d<0?-W-s*k:s*k);box(g,X,y0,W,H,12*k,'#0f8a9d');box(g,X+3*k,y0+3*k,W-6*k,H-6*k,10*k,'#66d9e8');box(g,X+14*k,y0+14*k,W-28*k,10*k,5*k,'#ffffff70')});
   if(!end){g.save();g.setLineDash([12*k,9*k]);lineTo(g,[[x,y0],[x,y0+H]],'#0b7285',4*k);g.restore();if(pr>0)lineTo(g,[[x,y0],[x,y0+H*pr]],'#f7d9ae',7*k);const Y=y0+H*pr;arw(g,x+44*k,y0+10*k,x+44*k,y0+H-10*k+Math.sin(n*5)*5,'#ffd43b',9*k);imB(g,'scis',x,Y-14*k,84*k,Math.PI+(hold?Math.sin(n*22)*.12:0))}}
  if(st===1){ply(g,x,y,k,-Math.PI/4,'#4dabf7','#1971c2');ply(g,x,y,k,-Math.PI/4+ang,'#66d9e8','#0f8a9d');dot(g,x,y,8*k,'#1971c2');if(!end){g.save();g.setLineDash([14,10]);g.lineDashOffset=-n*40;g.strokeStyle='#ffd43b';g.lineWidth=8*k;g.beginPath();g.arc(x,y,122*k,-.6,1.6);g.stroke();g.restore();const a=1.7;g.fillStyle='#ffd43b';g.save();g.translate(x+Math.cos(a)*122*k,y+Math.sin(a)*122*k);g.rotate(a+Math.PI/2);g.beginPath();g.moveTo(20*k,0);g.lineTo(-8*k,-16*k);g.lineTo(-8*k,16*k);g.fill();g.restore()}}
  if(st>1){bottle(g,x,y,k,st===2?pr:1);
   if(st===2){if(!end){g.save();g.setLineDash([14,10]);g.lineDashOffset=-n*50;ringS(g,x,y,Math.min(w,h)*.44,'#ffd43b',7*k);g.restore();const a=n*2.4;if(!hold)imB(g,'hand',x+Math.cos(a)*Math.min(w,h)*.44,y+Math.sin(a)*Math.min(w,h)*.44,52*k);lab(g,x,y,`${Math.floor(pr*5)} / 5 圈`,'#fff','#c2255c',20*k)}if(hold&&cur)imB(g,'thread',cur[0],cur[1],48*k)}
   if(st===3){const b=Bp();spin+=dt*(end?14:0);const pts=[...band.map(i=>b.p[i])];if(end){lineTo(g,[b.p[0],b.p[2]],'#2b8a3e',9*k)}else if(pts.length){if(hold&&cur)pts.push(cur);lineTo(g,pts,'#2b8a3e',9*k)}
    g.save();g.translate(b.px,y);g.scale(end?Math.max(.18,Math.abs(Math.cos(spin))):1,1);ply(g,0,0,k*.42,-Math.PI/4,'#4dabf7','#1971c2');ply(g,0,0,k*.42,Math.PI/4,'#66d9e8','#0f8a9d');g.restore();if(end)lineTo(g,[[b.px,y-10*k],[b.px,y+10*k]],'#2b8a3e',9*k);
    if(!end)b.p.forEach((q,i)=>{const nx=band.length===i;ringS(g,q[0],q[1],(nx?17+Math.sin(n*7)*3:13)*k,band.includes(i)?'#2b8a3e':'#ffd43b',6*k);lab(g,q[0]-34*k,q[1],String(i+1),'#fff','#12304a',16*k)})}}});
 pl._s={get st(){return end?-1:st},key};
 for(st=0;st<4;st++){pr=0;end=0;sp=[];setQ(L.steps[st]);const [p,ok]=signal();done=ok;await alive(run,p);prog(st+1,N);msg(L.oks[st]);await pause(run,L.oks[st]);if(st===3)break}
 pl._s=null;low.style.display='';return miss+await askAll(L,run,low,4,N)},

/* 4 动力船大实验 */
async crank(L,run){let miss=0;const [pl,low,C]=cvs(420,330);const N=L.runs.length*2+1+L.ask.length,RC=[];let mode='idle',tg=5,a=0,l=null,done=null,cm=0,T=0,to=0,fl=30,sp=0,held=0;
 const X=v=>96+v*(C.w-96-26)/100,Y0=()=>C.h*.6,pc=()=>[C.w*.3,C.h*.29],R=()=>Math.min(C.w*.24,C.h*.23);
 const wind=d=>{if(mode!=='wind')return;const b=Math.floor(Math.abs(a));a+=d;if(Math.abs(a)>=tg){a=tg;mode='ready';sfx('good');done()}else if(Math.floor(Math.abs(a))!==b)sfx('tap')};
 drag(run,pl,e=>{l=C.at(e);held=1;if(mode==='flag'){fl=clamp((l[0]-96)/(C.w-122)*100,0,100)}},e=>{const q=C.at(e);if(mode==='wind'){const [x,y]=pc();if(Math.hypot(q[0]-x,q[1]-y)>10)wind(dA(Math.atan2(q[1]-y,q[0]-x),Math.atan2(l[1]-y,l[0]-x))/6.283)}if(mode==='flag')fl=clamp((q[0]-96)/(C.w-122)*100,0,100);l=q},()=>{held=0});
 keysFor(run,{ArrowRight:()=>{wind(.5);if(mode==='flag')fl=clamp(fl+5,0,100)},ArrowLeft:()=>{if(mode==='flag')fl=clamp(fl-5,0,100)}});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,y=Y0(),[px,py]=pc(),r=R();
  if(mode==='run'){T=Math.min(3,T+dt);cm=to*(1-(1-T/3)**2);sp+=dt*(3-T)*8;if(T>=3){mode='idle';done()}}
  sky2(g,w,h,'#fff9db','#ffe8a3');box(g,0,y+58,w,h,0,'#e0b27a');box(g,8,y-6,w-16,70,10,'#e8590c');box(g,16,y-6,w-32,62,4,'#4dabf7');g.fillStyle='#74c0fc';g.beginPath();g.moveTo(16,y);for(let i=0;i<=20;i++)g.lineTo(16+(w-32)*i/20,y+Math.sin(i*1.3+n*3)*2.5);g.lineTo(w-16,y+14);g.lineTo(16,y+14);g.fill();
  // 船
  const bx=X(cm),bz=78;cimg(g,'boat',bx-bz*.46,y-2+Math.sin(n*3)*1.5,bz);if(mode==='run'){for(let i=0;i<5;i++)dot(g,bx-bz-6-i*7-Math.random()*6,y+6+Math.random()*8,2.5,'#ffffffb0')}
  // 尺
  const ry=y+66;box(g,X(0)-14,ry,X(100)-X(0)+28,30,6,'#ffd43b');g.fillStyle='#7a5200';for(let i=0;i<=100;i+=5){const q=i%20===0?13:i%10===0?10:6;g.fillRect(X(i)-1,ry,2,q)}for(let i=0;i<=100;i+=20)lab(g,X(i),ry+21,String(i),null,'#5c3d00',12);lab(g,w-48,ry+42,'厘米',null,'#5c3d00',13);
  if(cm>0){g.save();g.setLineDash([6,5]);lineTo(g,[[bx,y-4],[bx,ry+4]],'#e03131',3);g.restore();g.fillStyle='#e03131';g.beginPath();g.moveTo(bx,ry+3);g.lineTo(bx-7,ry-9);g.lineTo(bx+7,ry-9);g.fill()}
  if(mode==='flag'||mode==='flagged'){const fx=X(fl);lineTo(g,[[fx,ry+4],[fx,y-54]],'#5f3dc4',5);g.fillStyle='#7048e8';g.beginPath();g.moveTo(fx,y-56);g.lineTo(fx+40,y-42);g.lineTo(fx,y-28);g.fill();dot(g,fx,ry+4,9,'#7048e8');lab(g,fx,y-70,`${Math.round(fl)} 厘米`,'#7048e8','#fff',15)}
  // 螺旋桨与圈数
  if(mode!=='flag'&&mode!=='flagged'){dot(g,px,py,r+8,'#ffffffc0');g.save();g.translate(px,py);g.rotate(mode==='run'?-sp*2:a*6.283);imB(g,'prop',0,0,r*1.8);g.restore();if(mode==='wind'){g.save();g.setLineDash([12,9]);g.lineDashOffset=-n*46;ringS(g,px,py,r+4,'#fd7e14',7);g.restore();if(!held){const q=n*3;imB(g,'hand',px+Math.cos(q)*r,py+Math.sin(q)*r,44)}}
   if(mode==='run'||T>=3&&mode==='idle')lab(g,px,py+r+4,`${T.toFixed(1)} 秒`,'#12304a','#ffd43b',19);else lab(g,px,py+r+4,`${Math.floor(Math.abs(a)+.001)} / ${tg} 圈`,mode==='ready'?'#2b8a3e':'#e8590c','#fff',18)}
  // 记录表
  const tx=w*.61,tw=w-tx-10,rh=Math.min(27,(y-30)/5.6);box(g,tx,8,tw,rh*5+10,10,'#fff');lab(g,tx+tw*.27,8+rh*.7,'圈数',null,'#e8590c',14);lab(g,tx+tw*.72,8+rh*.7,'距离',null,'#1c7ed6',14);[5,10,20,15].forEach((t,i)=>{const yy=8+rh*(i+1.6)+2,z=RC.find(q=>q[0]===t);box(g,tx+6,yy-rh*.55,tw-12,1.5,0,'#dee2e6');lab(g,tx+tw*.27,yy,String(t),null,i===3?'#7048e8':'#12304a',15);lab(g,tx+tw*.72,yy,z?z[1]+' 厘米':'？',null,z?'#12304a':'#adb5bd',14)});lab(g,tx+tw*.5,8+rh*5+20,'示范数字',null,'#8a6d3b',11)});
 const go=async v=>{T=0;cm=0;to=v;mode='run';sfx('split');const [p,ok]=signal();done=ok;await alive(run,p)};
 pl._s={wind:()=>wind(.9),get m(){return mode},get tg(){return tg},flag:v=>fl=v};
 for(let i=0;i<L.runs.length;i++){const [t,v,q]=L.runs[i];tg=t;a=0;cm=0;T=0;low.innerHTML='';setQ(q);msg('绕着螺旋桨转圈圈！');const [p,ok]=signal();mode='wind';done=ok;await alive(run,p);setQ(L.go);const [p2,ok2]=signal();btn1(low,'放手！',ok2);await alive(run,p2);low.innerHTML='';hush();title('看！小船出发了！');await go(v);
  setQ(L.read);const o=shuf([v,v+10,v===20?40:v-10]);miss+=await choose(run,low,o.map(z=>z+' 厘米'),o.indexOf(v),'o3');RC.push([t,v]);prog(i*2+2,N);msg(`${t} 圈，移动 ${v} 厘米`);await pause(run,L.rec)}
 cm=0;T=0;fl=30;tg=15;a=0;mode='flag';setQ(L.pre);let first=1;for(;;){const [p,ok]=signal();mode='flag';btn1(low,'就放这里',ok);await alive(run,p);if(fl>=48&&fl<=72)break;if(first)miss++;first=0;sfx('bad');msg('看一看右上角的记录表！');await pause(run,L.far)}
 mode='flagged';low.innerHTML='';sfx('good');{const f=fl;await go(60);mode='flagged';fl=f}RC.push([15,60]);prog(7,N);msg('十五圈，移动 60 厘米');await pause(run,L.hit);mode='idle';pl._s=null;return miss+await askAll(L,run,low,7,N)},

/* 5 变数迷宫 */
async maze(L,run){let miss=0;const [pl,low,C]=cvs(372,372);low.style.display='none';const N=L.maps.length*3+L.ask.length,KC=['#e8590c','#1c7ed6','#2b8a3e','#2b8a3e'],Z=7;let M,V,at,pos,q=[],back=null,got=[],kind=0,bug,done=null,play=0,safe=0;
 const o=()=>{const u=Math.min((C.w-12)/Z,(C.h-12)/Z);return {u,x:(C.w-u*Z)/2,y:(C.h-u*Z)/2}},tok=(x,y)=>{const c=M[y]?.[x];return c>='0'&&c<='3'?+c:-1},free=(x,y)=>x>=0&&y>=0&&x<Z&&y<Z&&M[y][x]!=='#';
 const route=(tx,ty)=>{const s=at[1]*Z+at[0],e=ty*Z+tx,pv={[s]:s},Q=[s];while(Q.length){const c=Q.shift();if(c===e)break;const x=c%Z,y=c/Z|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=Y*Z+X;if(!free(X,Y)||k in pv)continue;const t=tok(X,Y);if(t>=0&&!got.includes(t)&&k!==e)continue;pv[k]=c;Q.push(k)}}if(!(e in pv))return null;const r=[];for(let c=e;c!==s;c=pv[c])r.unshift([c%Z,c/Z|0]);return r};
 const goTo=(x,y)=>{if(!play||!free(x,y))return;const r=route(x,y);if(r){q=r;back=null;sfx('tap')}else msg('这条路走不通，先绕开别的图卡！')};
 pl.onpointerdown=e=>{const [a,b]=C.at(e),z=o();goTo(Math.floor((a-z.x)/z.u),Math.floor((b-z.y)/z.u))};
 const st=(a,b)=>()=>{if(play&&!q.length&&free(at[0]+a,at[1]+b))q=[[at[0]+a,at[1]+b]]};keysFor(run,{ArrowLeft:st(-1,0),ArrowRight:st(1,0),ArrowUp:st(0,-1),ArrowDown:st(0,1)});
 const start=()=>{for(let y=0;y<Z;y++)for(let x=0;x<Z;x++)if(M[y][x]==='S'){at=[x,y];pos=[x,y]}q=[]};let first=1;
 const land=()=>{const t=tok(...at);if(t<0||got.includes(t))return;const k=t>1?2:t;if(k===kind){got.push(t);sfx('good');safe=1;msg(`${V[t][1]}：${['操纵性变数','反应性变数','固定性变数'][k]}`);if(kind<2||got.length===4){play=0;q=[];done()}else msg('还有一个固定性变数！')}else{if(first)miss++;first=0;sfx('bad');q=[];at=back||at;pos=[...at];say(L.no[kind]);msg(`“${V[t][1]}”不是${['操纵性变数','反应性变数','固定性变数'][kind]}`)}};
 loop(run,C.c,(dt,n)=>{if(!M)return;C.fit();const g=C.g,w=C.w,h=C.h,z=o(),u=z.u;sky2(g,w,h,'#b197fc','#7048e8');if(z.x>118)['操纵性变数','反应性变数','固定性变数'].forEach((t,k)=>{const y=h*(.2+k*.3),c=KC[k],q=play&&kind===k,W=z.x-24;box(g,8,y-34,W,68,14,q?'#fff':'#ffffff30');lab(g,8+W/2,y-20,t,c,'#fff',14);const l=k<2?[k]:[2,3];l.forEach((i,j)=>{const X=8+W/2+(j-(l.length-1)/2)*40;got.includes(i)?cimg(g,V[i][0],X,y+13,34):lab(g,X,y+14,'？',null,q?'#12304a':'#fff',22)})});box(g,z.x-6,z.y-6,u*Z+12,u*Z+12,16,'#3b2491');
  for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){const a=z.x+x*u,b=z.y+y*u;if(M[y][x]==='#'){box(g,a+1,b+1,u-2,u-2,9,'#5f3dc4');box(g,a+1,b+1,u-2,u*.72,9,'#845ef7')}else{box(g,a+1,b+1,u-2,u-2,7,'#f3f0ff');if(M[y][x]==='S')ringS(g,a+u/2,b+u/2,u*.3,'#d0bfff',4)}}
  for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){const t=tok(x,y);if(t<0)continue;const a=z.x+x*u,b=z.y+y*u,d=got.includes(t);box(g,a-1,b-1,u+2,u+2,9,d?KC[t]:'#ffd43b');box(g,a+2,b+2,u-4,u-4,7,'#fff');cimg(g,V[t][0],a+u/2,b+u*.38,u*.62);g.font='900 12px '+FF;lab(g,a+u/2,b+u*.82,V[t][1],null,d?KC[t]:'#2b1a5e',Math.min(13,u*.235));if(d){dot(g,a+u-5,b+7,8,KC[t]);lineTo(g,[[a+u-9,b+7],[a+u-6,b+10],[a+u-1,b+3]],'#fff',2.5)}}
  if(play&&q.length){const [tx,ty]=q[0],dx=tx-pos[0],dy=ty-pos[1],d=Math.hypot(dx,dy),s=dt*5.2;if(d<=s){back=at;at=[tx,ty];pos=[tx,ty];q.shift();land()}else{pos[0]+=dx/d*s;pos[1]+=dy/d*s}}
  bug.t+=dt*1.5;const m=bug.p.length-1,f=m?bug.t%(2*m):0,i=f>m?2*m-f:f,i0=Math.floor(i),i1=Math.min(m,i0+1),bp=[bug.p[i0][0]+(bug.p[i1][0]-bug.p[i0][0])*(i-i0),bug.p[i0][1]+(bug.p[i1][1]-bug.p[i0][1])*(i-i0)];
  cimg(g,'bug',z.x+(bp[0]+.5)*u,z.y+(bp[1]+.5)*u,u*.74,Math.sin(n*8)*.12);
  if(play&&Math.hypot(bp[0]-pos[0],bp[1]-pos[1])<.55){sfx('zap');kick(pl);start();msg('碰到迷糊虫，回到起点！');if(!voEnd)say(L.bug)}
  const rx=z.x+(pos[0]+.5)*u,ry=z.y+(pos[1]+.5)*u;ell(g,rx,ry+u*.36,u*.26,u*.08,'#0003');imB(g,'robo',rx,ry-u*.06+Math.sin(n*6)*1.5,u*1.02)});
 pl._s={goTo,get play(){return play&&!q.length},get kind(){return kind},get got(){return got},find:t=>{for(let y=0;y<Z;y++)for(let x=0;x<Z;x++)if(tok(x,y)===t)return [x,y]}};
 for(let i=0;i<L.maps.length;i++){const R=L.maps[i];V=R.v;got=[];kind=0;M=R.m;start();for(let y=0;y<Z;y++)for(let x=0;x<Z;x++)if(M[y][x]==='B'){const rn=(a,b)=>{const p=[[x,y]];for(const s of [1,-1])for(let k=1;;k++){const X=x+a*k*s,Y=y+b*k*s;if(!free(X,Y)||M[Y][X]!=='.')break;s>0?p.push([X,Y]):p.unshift([X,Y])}return p};const a=rn(1,0),b=rn(0,1);bug={p:a.length>=b.length?a:b,t:0}}
  play=0;title(R.t);bindSay(R.t);msg('');await pause(run,R.t);
  for(kind=0;kind<3;kind++){setQ(L.kinds[kind]);msg('点一点要去的格子');first=1;const [p,ok]=signal();done=ok;play=1;await alive(run,p);prog(i*3+kind+1,N);await pause(run,PRAISE[kind])}
  msg(R.ok);await pause(run,R.ok)}
 pl._s=null;low.style.display='';return miss+await askAll(L,run,low,L.maps.length*3,N)},

/* 6 保温大作战 */
async warm(L,run){let miss=0;const [pl,low,C]=cvs(400,300);const TG=.72,N=3+L.ask.length,J=shuf([{lv:.38},{lv:.96},{nolid:1},{big:1}]).map((z,i)=>({lv:TG,lid:!z.nolid,s:z.big?1.3:1,bad:0,...z,m:L.mats[i],T:80,a:0}));let st='fix',t=0,done=null,cur=-1,y0=0,mv=0,win=-1,coat=0;
 const geo=i=>{const v=C.h>C.w*1.02,c=v?2:4,w=C.w/c,h=(C.h-26)/(v?2:1),k=Math.min(w/100,h/215);return {x:(i%c+.5)*w,y:26+((i/c|0)+1)*h-44*k,k,w,h}},okJ=j=>Math.abs(j.lv-TG)<.045&&j.lid&&j.s===1,at=e=>{const [x,y]=C.at(e);return J.findIndex((_,i)=>{const z=geo(i);return Math.abs(x-z.x)<z.w/2&&y>z.y-z.h+40*z.k&&y<z.y+44*z.k})};
 const tapJ=i=>{const j=J[i];if(st==='fix'){if(j.s!==1){j.s=1;sfx('coin');msg('换成一样大的瓶子了！')}else if(!j.lid){j.lid=true;sfx('coin');msg('盖上盖子了！')}else sfx('tap')}else if(st==='pick')done(i)};
 drag(run,pl,e=>{cur=at(e);y0=C.at(e)[1];mv=0},e=>{if(cur<0||st!=='fix')return;const y=C.at(e)[1],z=geo(cur),j=J[cur];if(!mv&&Math.abs(y-y0)<6)return;if(!mv){mv=1;y0=y;return}j.lv=clamp(j.lv-(y-y0)/(104*z.k*j.s),.1,1);j.bad=0;y0=y},()=>{if(cur<0)return;const j=J[cur];if(!mv)tapJ(cur);else if(st==='fix'&&Math.abs(j.lv-TG)<.06){j.lv=TG;sfx('good');msg('水面刚好到虚线！')}});
 let ks=0;keysFor(run,{ArrowLeft:()=>ks=(ks+3)%4,ArrowRight:()=>ks=(ks+1)%4,ArrowUp:()=>J[ks].lv=Math.min(1,J[ks].lv+.04),ArrowDown:()=>J[ks].lv=Math.max(.1,J[ks].lv-.04),' ':()=>tapJ(ks)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;sky2(g,w,h,'#a5d8ff','#e3fafc');box(g,0,h*.62,w,h,0,'#ffe3a8');box(g,0,h*.62,w,6,0,'#f3c97a');
  if(st==='run'){t=Math.min(30,t+dt*5);if(t>=30){st='wait';done()}}coat=clamp(coat+(st==='fix'?-1:dt*1.4),0,1);
  J.forEach((j,i)=>{const z=geo(i),k=z.k,s=j.s,bw=74*k*s,bh=112*k*s,x=z.x-(st==='fix'?0:9*k),y=z.y;j.T=25+55*Math.exp(-Math.log(55/(j.m[2]-25))*t/30);
   if(win===i){g.globalAlpha=.5+.3*Math.sin(n*6);box(g,z.x-z.w*.47,y-bh-46*k,z.w*.94,bh+88*k,16,'#ffd43b');g.globalAlpha=1}
   ell(g,x,y+2,bw*.52,7*k,'#0002');box(g,x-bw/2,y-bh,bw,bh,14*k,j.bad?'#e03131':'#4dabf7');box(g,x-bw/2+4*k,y-bh+4*k,bw-8*k,bh-8*k,11*k,'#f1faff');const wh=(bh-10*k)*j.lv;box(g,x-bw/2+5*k,y-5*k-wh,bw-10*k,wh,9*k,'#ffa94d');ell(g,x,y-5*k-wh,bw/2-6*k,3.5*k,'#ffd8a8');
   if(j.lid)box(g,x-bw/2+4*k,y-bh-15*k,bw-8*k,19*k,6*k,'#e03131');else lab(g,x,y-bh-10*k,'没有盖子',null,'#c92a2a',12*k);
   for(let q=0;q<2;q++)if(!j.lid){g.globalAlpha=.5;lineTo(g,[[x-8*k+q*16*k,y-bh-24*k-Math.sin(n*3+q)*4],[x-4*k+q*16*k,y-bh-38*k]],'#fff',4*k);g.globalAlpha=1}
   if(st==='fix'){const Y=y-5*k-(112*k-10*k)*TG;g.save();g.setLineDash([8,6]);lineTo(g,[[z.x-z.w*.46,Y],[z.x+z.w*.46,Y]],'#e03131',3);g.restore();if(Math.abs(j.lv-TG)>=.045&&j.s===1){const b=Math.sin(n*5)*3,Yw=y-5*k-wh;ringS(g,x,Yw,10*k,'#fff',4);dot(g,x,Yw,7*k,'#e8590c');j.lv<TG?arw(g,x+22*k,Yw,x+22*k,Yw-24*k+b,'#e8590c',5*k):arw(g,x+22*k,Yw,x+22*k,Yw+24*k+b,'#e8590c',5*k)}if(okJ(j)){dot(g,z.x+34*k,y-bh+2*k,12*k,'#2b8a3e');lineTo(g,[[z.x+28*k,y-bh+2*k],[z.x+32*k,y-bh+7*k],[z.x+40*k,y-bh-4*k]],'#fff',3.5*k)}}
   else{g.globalAlpha=coat;const c={towel:'#e64980',news:'#e9ecef',tentb:'#5c8d5a',rainc:'#ffd43b'}[j.m[0]];box(g,x-bw/2-5*k,y-bh*.66,bw+10*k,bh*.6,10*k,c);cimg(g,j.m[0],x,y-bh*.36,54*k);g.globalAlpha=1;
    const tx=z.x+38*k,ty=y-6*k,H=100*k,f=clamp((j.T-20)/65,0,1);box(g,tx-6*k,ty-H,12*k,H,6*k,'#fff');box(g,tx-3*k,ty-H*f,6*k,H*f,3*k,'#e03131');dot(g,tx,ty,9*k,'#e03131');if(st!=='wait0')lab(g,z.x,y-bh-30*k,`${Math.round(j.T)} 度`,'#fff','#c92a2a',16*k)}
   lab(g,z.x,y+22*k,j.m[1],'#fff','#12304a',16*k)});
  if(st!=='fix'){lab(g,w/2,14,`${Math.round(t)} 分钟`,'#12304a','#ffd43b',17);lab(g,w-40,14,'示范数字',null,'#5c6b7a',11)}else lab(g,w/2,14,'热水要到红色虚线',null,'#c92a2a',14)});
 pl._s={J,tapJ,get st(){return st},TG};setQ(L.q);msg('拖动水面，点一点瓶子');
 {let f=1;for(;;){const [p,ok]=signal();btn1(low,'检查公平不公平',ok);await alive(run,p);J.forEach(j=>j.bad=!okJ(j));if(J.every(okJ))break;if(f)miss++;f=0;sfx('bad');kick(pl);msg('红色的瓶子还不公平！');say(L.bad)}}
 low.innerHTML='';J.forEach(j=>j.lv=TG);sfx('good');prog(1,N);st='coat';title(L.run);bindSay(L.run);msg('');await pause(run,L.run);{const [p,ok]=signal();done=ok;st='run';await alive(run,p)}prog(2,N);
 setQ(L.pickq);st='pick';let f=1;for(;;){const [p,ok]=signal();done=ok;const i=await alive(run,p);if(J[i].m[0]==='towel'){win=i;break}if(f)miss++;f=0;sfx('bad');msg(`${J[i].m[1]}瓶是 ${J[i].m[2]} 度，还有更高的！`);nudge()}
 st='end';sfx('win');prog(3,N);msg(L.ok);await pause(run,L.ok);pl._s=null;return miss+await askAll(L,run,low,3,N)},

/* 7 杠杆救援队 */
async lever(L,run){let miss=0;const [pl,low,C]=cvs(430,320);const N=L.rocks.length+L.ask.length,MX=60;let i=0,sl=1,lift=0,to=0,try_=[],an=0,show=0,shk=0,freeA=0;
 const o=()=>{const fx=C.w*.34,u=(C.w-fx-30)/5;return {fx,fy:C.h*.72,u}},set=x=>{const z=o();if(!to){const s=clamp(Math.round((x-z.fx)/z.u),1,5);if(s!==sl){sl=s;show=0;sfx('tap')}}};
 drag(run,pl,e=>set(C.at(e)[0]),e=>set(C.at(e)[0]));let done=null;
 const push=()=>{if(to||!done)return;const F=L.rocks[i][0]/sl;try_=[...try_.filter(t=>t[0]!==sl),[sl,F]].sort((a,b)=>a[0]-b[0]);show=F;if(F<=MX){to=1;sfx('split');setTimeout(()=>done&&done(),900)}else{shk=.5;if(try_.filter(t=>t[1]>MX).length>1&&!push.m){push.m=1;miss++}sfx('bad');msg(`需要 ${F} 牛顿的力，你只有 ${MX} 牛顿！`);say(L.weak)}};
 keysFor(run,{ArrowLeft:()=>set(o().fx+(sl-1)*o().u),ArrowRight:()=>set(o().fx+(sl+1)*o().u),' ':push});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,z=o(),R=L.rocks[Math.min(i,3)];lift+=(to-lift)*Math.min(1,dt*5);shk=Math.max(0,shk-dt);if(to)freeA+=dt;
  sky2(g,w,h,'#74c0fc','#e3fafc');puff(g,w*.2,36,.7);puff(g,w*.47,24,.5);g.fillStyle='#8ce99a';g.beginPath();g.ellipse(w*.75,h*.8,w*.7,h*.2,0,0,7);g.fill();box(g,0,z.fy+42,w,h,0,'#69db7c');box(g,0,z.fy+42,w,7,0,'#40c057');
  const A=-.1+lift*.2+(shk?Math.sin(n*50)*.012:0),P=(d,e=0)=>[z.fx+Math.cos(A)*d-Math.sin(A)*e,z.fy+Math.sin(A)*d+Math.cos(A)*e],aL=Math.min(z.u*1.0,z.fx-52);
  // 小动物和石头
  const gy=z.fy+42,zz=58+i*8;const ax=z.fx-aL-10-Math.min(1,freeA*.6)*(z.fx-aL-40)*.4;cimg(g,R[1],ax,gy-24-(to?Math.abs(Math.sin(n*8))*14:0),48);const rp=P(-aL,-zz*.42);imB(g,'rock',rp[0],rp[1],zz*1.25,A*1.4);lab(g,rp[0],rp[1]+6,`${R[0]}`,'#ffffffd0','#12304a',15);lab(g,rp[0],rp[1]+24,'牛顿',null,'#fff',11);
  g.fillStyle='#7048e8';g.beginPath();g.moveTo(z.fx,z.fy+4);g.lineTo(z.fx-24,z.fy+43);g.lineTo(z.fx+24,z.fy+43);g.fill();lineTo(g,[P(-aL-18),P(z.u*5+14)],'#5c3a1e',14);lineTo(g,[P(-aL-18,-2),P(z.u*5+14,-2)],'#a5703f',7);
  for(let k=1;k<=5;k++){const q=P(k*z.u);dot(g,q[0],q[1],k===sl?12:9,k===sl?'#e8590c':'#ffd43b');lab(g,q[0],q[1]+25,String(k),null,'#12304a',15)}lab(g,z.fx,z.fy+31,'支点',null,'#fff',13);
  const q=P(sl*z.u);imB(g,'hand',q[0],q[1]-52+(to?6:Math.sin(n*4)*4),62,Math.PI);{const s=sl===5?-1:1;arw(g,q[0]+30*s,q[1]-66,q[0]+30*s,q[1]-20,'#e8590c',8)}lab(g,clamp(q[0],40,w-40),q[1]-98,'动力点','#e8590c','#fff',14);
  // 距离
  const y2=z.fy+60;if(y2<h-8){arw(g,z.fx+sl*z.u/2,y2,z.fx+sl*z.u,y2,'#2b8a3e',4);arw(g,z.fx+sl*z.u/2,y2,z.fx,y2,'#2b8a3e',4);lab(g,z.fx+Math.max(sl*z.u/2,40),y2,`离支点 ${sl} 格`,'#fff','#2b8a3e',13)}
  // 力的表
  const tw=Math.min(210,w*.5),tx=w-tw-8;box(g,tx,8,tw,50,10,'#ffffffe6');['距离','力'].forEach((t,k)=>lab(g,tx+20,21+k*24,t,null,k?'#e8590c':'#2b8a3e',13));for(let k=1;k<=5;k++){const X=tx+38+(k-.5)*(tw-42)/5,t=try_.find(t=>t[0]===k);lab(g,X,21,String(k),null,k===sl?'#e8590c':'#12304a',14);lab(g,X,45,t?String(t[1]):'？',null,t?(t[1]<=MX?'#2b8a3e':'#c92a2a'):'#ced4da',14)}
  box(g,8,8,104,50,10,'#ffffffe6');lab(g,60,21,'最多能用的力',null,'#12304a',12);lab(g,60,43,'60 牛顿',null,'#e8590c',17)});
 pl._s={push,set:s=>set(o().fx+s*o().u),get R(){return done&&!to?L.rocks[i][0]:0}};
 for(i=0;i<L.rocks.length;i++){const [p,ok]=signal();done=ok;push.m=0;sl=1;to=0;lift=0;freeA=0;try_=[];setQ(L.q);msg(`石头有 ${L.rocks[i][0]} 牛顿重，动力点要放在哪里？`);btn1(low,'用力！',push);await alive(run,p);done=null;low.innerHTML='';sfx('good');prog(i+1,N);msg(`只用 ${L.rocks[i][0]/sl} 牛顿就撬起来了！`);await pause(run,L.rocks[i][2]);await alive(run,wait(500));if(i===3)break}
 await pause(run,L.done);pl._s=null;return miss+await askAll(L,run,low,L.rocks.length,N)},

/* 8 统计图画家 */
async bars(L,run){let miss=0;const [pl,low,C]=cvs(420,330);const N=L.rounds.length*2+L.ask.length,CL=['#1c7ed6','#e8590c','#c2255c'];let R=L.rounds[0],v=[0,0,0],bad=[0,0,0],play=0,cur=-1,ks=0,ok1=0;
 const o=()=>({x:62,y:86,w:C.w-76,h:C.h-86-42}),bx=i=>{const z=o();return [z.x+z.w*(i+.5)/3,Math.min(74,z.w/3*.62)]},Y=q=>{const z=o();return z.y+z.h*(1-q/R.mx)};
 const setV=(i,q)=>{if(!play)return;const n=clamp(Math.round(q/R.st)*R.st,0,R.mx);if(n!==v[i]){v[i]=n;bad[i]=0}};
 drag(run,pl,e=>{const [x,y]=C.at(e),z=o();if(!play||x<z.x)return cur=-1;cur=clamp(Math.floor((x-z.x)/z.w*3),0,2);ks=cur;sfx('tap');setV(cur,(z.y+z.h-y)/z.h*R.mx)},e=>{if(cur<0)return;const z=o();setV(cur,(z.y+z.h-C.at(e)[1])/z.h*R.mx)},()=>cur=-1);
 keysFor(run,{ArrowLeft:()=>ks=(ks+2)%3,ArrowRight:()=>ks=(ks+1)%3,ArrowUp:()=>setV(ks,v[ks]+R.st),ArrowDown:()=>setV(ks,v[ks]-R.st)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,z=o();box(g,0,0,w,h,0,'#fffdf5');for(let i=1;i<w/24;i++)box(g,i*24,0,1,h,0,'#e7f1fb');for(let i=1;i<h/24;i++)box(g,0,i*24,w,1,0,'#e7f1fb');
  // 资料卡
  box(g,8,6,w-16,48,12,'#5f3dc4');lab(g,42,30,'资料卡',null,'#ffd43b',15);R.k.forEach((t,i)=>{const X=74+(w-86)*(i+.5)/3;box(g,X-(w-86)/6+3,10,(w-86)/3-6,40,9,'#fff');cimg(g,R.ic[i],X-(w-86)/6+24,30,34);lab(g,X+17,21,t,null,'#12304a',Math.min(13,(w-86)/3/8));lab(g,X+17,39,String(R.v[i]),null,CL[i],18)});
  lab(g,w/2+20,70,`${R.t}`,null,'#2b1a5e',16);
  // 坐标轴
  for(let q=0;q<=R.mx;q+=R.g){const y=Y(q);box(g,z.x,y-.7,z.w,1.4,0,'#bfc9d4');lab(g,z.x-18,y,String(q),null,'#12304a',14)}
  if(R.g/R.st<=5)for(let q=0;q<=R.mx;q+=R.st)box(g,z.x-7,Y(q)-1,7,2,0,'#495057');else for(let q=0;q<=R.mx;q+=5)box(g,z.x-7,Y(q)-1,7,2,0,'#495057');
  lineTo(g,[[z.x,z.y-10],[z.x,z.y+z.h],[z.x+z.w,z.y+z.h]],'#343a40',4);g.save();g.translate(13,z.y+z.h/2);g.rotate(-Math.PI/2);lab(g,0,0,R.y,null,'#1c7ed6',14);g.restore();
  R.k.forEach((t,i)=>{const [X,W]=bx(i),y=Y(v[i]),yb=z.y+z.h,c=bad[i]?'#e03131':CL[i];if(v[i]>0)box(g,X-W/2,y,W,yb-y,[8,8,0,0],c);lab(g,X,yb+19,t,null,'#12304a',15);
   if(play){const b=cur===i?0:Math.sin(n*5+i)*2;dot(g,X,y,13,'#fff');ringS(g,X,y,12,c,5);g.fillStyle=c;for(const s of v[i]?[-1,1]:[-1]){g.beginPath();g.moveTo(X,y+s*26+b*s);g.lineTo(X-8,y+s*17+b*s);g.lineTo(X+8,y+s*17+b*s);g.fill()}
    if(cur===i||bad[i]&&0){g.save();g.setLineDash([6,5]);lineTo(g,[[z.x,y],[X-W/2,y]],c,2.5);g.restore()}if(R.g/R.st>5&&(cur===i||ks===i)&&v[i])lab(g,X+W*.62,y-4,String(v[i]),'#fff',c,15)}
   else if(ok1)lab(g,X,y-13,String(v[i]),null,c,17)});if(R.t[0]!=='不')lab(g,w-40,z.y-4,'示范数字',null,'#8a94a0',11)});
 pl._s={set:setV,get R(){return play?R:null}};
 for(let i=0;i<L.rounds.length;i++){R=L.rounds[i];v=[0,0,0];bad=[0,0,0];ok1=0;setQ(R.q);msg('把条形往上拉，再按“画好了”');play=1;let f=1;for(;;){const [p,ok]=signal();btn1(low,'画好了',ok);await alive(run,p);const tol=R.g/R.st>5?1:0;bad=v.map((q,k)=>Math.abs(q-R.v[k])>tol?1:0);if(!bad.some(Boolean))break;if(f)miss++;f=0;sfx('bad');kick(pl);msg('红色的条形，再调一调！');say(L.bad)}
  play=0;v=[...R.v];ok1=1;low.innerHTML='';sfx('good');prog(i*2+1,N);msg('');await pause(run,L.ok);setQ(R.z.q);miss+=await quiz3(run,low,R.z);prog(i*2+2,N)}
 pl._s=null;return miss+await askAll(L,run,low,6,N)},

/* 9 玻璃杯音乐会 */
async music(L,run){let miss=0,err=0;quiet=1;duck();const [pl,low,C]=cvs(430,300);const N=8+L.ask.length;let W=[],sel=-1,mode='',done=null,cur=-1,tg=0,gi=-1,drops=null,fx=[],nt=0,amp=0;
 const frq=l=>N2(84-l*17),N2=n=>440*2**((n-69)/12),ding=(f,v=.5)=>{if(!ac||ac.state!=='running')return;const t=ac.currentTime+.01;tone(f,t,1.1,'sine',v,sg);tone(f*2.4,t,.25,'sine',v*.25,sg);tone(f*3.9,t,.08,'triangle',v*.2,sg)};
 const tb=()=>C.h>C.w*1.05?C.h*.22:42,geo=i=>{const n=W.length,w=C.w/n,gw=Math.min(w*.78,82),gh=Math.min(gw*1.35,C.h*.42);return {x:(i+.5)*w,y:C.h-tb()-4,gw,gh,w}},at=e=>clamp(Math.floor(C.at(e)[0]/C.w*W.length),0,W.length-1);
 const hit=i=>{const z=W[i];if(!z)return;z.a=1;ding(z.f||frq(z.l));fx.push([i,0])};
 const strike=i=>{if(mode==='pick'){sel=i;hit(i);msg('最高吗？确定了就按“就是它”')}else if(mode==='song'&&drops&&!drops.hit){if(drops.t<.35)return;hit(i);if(i===drops.i){drops.hit=1;nt++;sfx&&0;done()}else{err++;kick(pl);msg('看一看水滴在哪个杯子上面！')}}else if(mode)hit(i)};
 const fit=()=>{const z=W[gi],d=N2?12*Math.log2(frq(z.l)/frq(tg)):0;if(Math.abs(d)<1.25){z.l=tg;done()}else msg(d>0?'你的音调太高了，加一点水！':'你的音调太低了，倒掉一点水！')};
 let y0=0;drag(run,pl,e=>{const i=at(e);if(mode==='tune'){cur=i===gi?i:-1;y0=C.at(e)[1];hit(i)}else strike(i)},e=>{if(mode!=='tune'||cur<0)return;const y=C.at(e)[1],z=W[cur];z.l=clamp(z.l-(y-y0)/(geo(cur).gh*.86),.05,.98);y0=y;if(Math.random()<.12){ding(frq(z.l),.25);z.a=.6}},()=>{if(mode==='tune'&&cur>=0){hit(cur);cur=-1;fit()}});
 keysFor(run,Object.fromEntries([1,2,3,4,5,6].map(k=>[String(k),()=>k<=W.length&&strike(k-1)]).concat([['ArrowUp',()=>{if(mode==='tune'){W[gi].l=clamp(W[gi].l+.05,.05,.98);hit(gi);fit()}}],['ArrowDown',()=>{if(mode==='tune'){W[gi].l=clamp(W[gi].l-.05,.05,.98);hit(gi);fit()}}]])));
 const wave=(g,x,y,w,f,c,t,n)=>{box(g,x,y-22,w,44,11,'#ffffffe8');lab(g,x+34,y,t,null,c,13);g.strokeStyle=c;g.lineWidth=3.5;g.beginPath();const a=x+68,b=x+w-10;for(let q=a;q<=b;q+=2){const Y=y+Math.sin((q-a)*f/1300-n*6)*12;q===a?g.moveTo(q,Y):g.lineTo(q,Y)}g.stroke()};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;if(mode==='song'||mode==='end'){sky2(g,w,h,'#2b1a5e','#7048e8');for(let i=0;i<26;i++){g.globalAlpha=.4+.4*Math.sin(n*2+i);dot(g,(i*97%100)/100*w,(i*53%60)/100*h,1.8,'#fff')}g.globalAlpha=1;[[.2,'#ffd43b'],[.8,'#ff8787']].forEach(([a,c],i)=>{g.globalAlpha=.14;g.fillStyle=c;g.beginPath();g.moveTo(w*a,0);g.lineTo(w*(.3+.4*i)+Math.sin(n+i)*40-90,h);g.lineTo(w*(.3+.4*i)+Math.sin(n+i)*40+90,h);g.fill();g.globalAlpha=1})}else{sky2(g,w,h,'#fff4e6','#ffe0b8')}
  box(g,0,h-tb(),w,tb(),0,'#b07a3c');box(g,0,h-tb(),w,6,0,'#d9a066');
  W.forEach((z,i)=>{const q=geo(i),{x,gw,gh}=q,y=q.y,s=z.a>0?Math.sin(n*70)*2.4*z.a:0;z.a=Math.max(0,(z.a||0)-dt*1.3);const X=x+s,t=y-26,b=gw*.36,tp=gw*.48;
   if(mode==='tune'&&i===gi||mode==='pick'&&i===sel||mode==='song'&&drops&&drops.i===i){g.globalAlpha=.5+.2*Math.sin(n*6);box(g,x-q.w*.47,t-gh-14,q.w*.94,gh+48,14,mode==='tune'?'#69db7c':'#ffd43b');g.globalAlpha=1}
   const path=k=>{const wt=b+(tp-b)*k,Yt=t-gh*k;g.beginPath();g.moveTo(X-wt,Yt);g.lineTo(X-b,t-gh*.12);g.quadraticCurveTo(X-b*.8,t,X,t);g.quadraticCurveTo(X+b*.8,t,X+b,t-gh*.12);g.lineTo(X+wt,Yt);g.closePath()};
   g.fillStyle='#ffffff70';path(1);g.fill();if(z.l>.02){g.fillStyle=mode==='song'||mode==='end'?['#ff6b6b','#ff922b','#fcc419','#51cf66','#339af0','#cc5de8'][i%6]:'#4dabf7';path(.12+.84*z.l);g.fill()}g.strokeStyle='#74c0fc';g.lineWidth=4;path(1);g.stroke();lineTo(g,[[X,t+2],[X,y-3]],'#74c0fc',6);lineTo(g,[[X-gw*.27,y-2],[X+gw*.27,y-2]],'#74c0fc',6);
   if(mode==='tune'&&i===gi&&cur!==i){const yy=t-gh*(.12+.84*z.l);ringS(g,X,yy,9,'#2b8a3e',4);arw(g,X,yy-12,X,yy-32,'#2b8a3e',5);arw(g,X,yy+12,X,yy+32,'#2b8a3e',5)}lab(g,x,h-tb()+24,z.n||String(i+1),'#fff','#5f3dc4',16)});
  fx=fx.filter(f=>{f[1]+=dt*1.5;const q=geo(f[0]);g.globalAlpha=Math.max(0,1-f[1]);ringS(g,q.x,q.y-26-q.gh,10+f[1]*40,mode==='song'?'#ffd43b':'#fd7e14',4);g.globalAlpha=1;return f[1]<1&&f[0]<W.length});
  if(mode==='tune'){const ww=Math.min(w-16,330),yy=Math.max(28,(h-geo(0).gh-tb()-40)*.3);wave(g,(w-ww)/2,yy,ww,frq(tg),'#7048e8','小博士',n);wave(g,(w-ww)/2,yy+50,ww,frq(W[gi].l),'#2b8a3e','你的杯子',n)}
  if(mode==='song'&&drops&&!drops.hit){drops.t=Math.min(1,drops.t+dt*2.1);const q=geo(drops.i),ye=q.y-26-q.gh-22,y=20+(ye-20)*drops.t**2+(drops.t>=1?Math.sin(n*9)*5:0);g.fillStyle='#74c0fc';g.beginPath();g.moveTo(q.x,y-20);g.quadraticCurveTo(q.x+17,y+4,q.x,y+14);g.quadraticCurveTo(q.x-17,y+4,q.x,y-20);g.fill();dot(g,q.x-4,y+3,3,'#fff')}});
 pl._s={strike,get m(){return mode},get W(){return W},get d(){return drops&&!drops.hit&&drops.t>.4?drops.i:-1},get ph(){return sel},get tg(){return tg},get gi(){return gi},tune:()=>{W[gi].l=tg;fit()}};
 const mk=()=>shuf([.1,.3,.5,.7,.92]).map(l=>({l,a:0}));
 for(const [k,q,okv] of [['hi',L.hi,L.hiok],['lo',L.lo,L.look]]){W=mk();sel=-1;mode='pick';setQ(q);let f=1;const right=()=>W.reduce((b,z,i)=>(k==='hi'?z.l<W[b].l:z.l>W[b].l)?i:b,0);pl._s.right=right;for(;;){const [p,ok]=signal();btn1(low,'就是它',()=>sel<0?msg('先敲一敲杯子！'):ok());await alive(run,p);if(sel===right())break;if(f)miss++;f=0;sfx('bad');kick(pl);msg('再敲一敲，比一比！');say(L.hino)}mode='';low.innerHTML='';sfx('good');W[sel].a=1;prog(k==='hi'?1:2,N);msg(okv);await pause(run,okv)}
 const T3=shuf([[.8,.25],[.15,.62],[.9,.45]]);for(let i=0;i<3;i++){W=[.12,.32,.52,.72,.9].map(l=>({l,a:0}));gi=[2,1,3][i];W[gi].l=T3[i][0];tg=T3[i][1];mode='tune';i?title(L.tune):setQ(L.tune);bindSay(L.tune);msg('拖动绿色杯子的水面，让两条波浪一样密！');const [p,ok]=signal();done=ok;btn1(low,'听小博士的声音',()=>ding(frq(tg)),'alt');await alive(run,p);mode='';sfx('good');ding(frq(tg));prog(3+i,N);msg('');await pause(run,L.tuok)}
 low.innerHTML='';const NT=[72,74,76,77,79,81],NN=['1','2','3','4','5','6'];W=NT.map((n,i)=>({l:.92-i*.155,f:N2(n),n:NN[i],a:0}));mode='song';title(L.song);bindSay(L.song);msg('');await pause(run,L.song);
 const S=[0,0,4,4,5,5,4,3,3,2,2,1,1,0,4,4,3,3,2,2,1];for(let i=0;i<S.length;i++){drops={i:S[i],t:0,hit:0};const [p,ok]=signal();done=ok;msg(`第 ${i+1} 个音，一共 ${S.length} 个`);await alive(run,p);prog(5+(i+1)/S.length*3,N);await alive(run,wait([6,13,20].includes(i)?420:120))}
 drops=null;mode='end';sfx('win');confetti();msg('');await pause(run,L.done);pl._s=null;return miss+Math.floor(err/3)+await askAll(L,run,low,8,N)},

/* 10 科学宾果夜 */
async bingo(L,run){let miss=0;const [pl,low,C]=cvs(400,320);low.style.display='none';const S=L.steps,ord=shuf([...S.keys()]);let n0=0,done=null,bad=-1,bt=0,N=20;
 const geo=k=>{const v=C.h/4,w=Math.min(140,C.w*.35),h=Math.min(56,v*.72);return {x:k%2?C.w-w-8:8,y:v*(k>>1)+(v-h)/2,w,h}};
 const tapS=k=>{if(!done||k<0)return;const s=ord[k];if(s<n0)return;if(s===n0){n0++;sfx('coin');msg(`第${'一二三四五六七八'[s]}步：${S[s]}`);prog(n0,N);if(n0===8)done()}else{miss+=.5;bad=k;bt=.6;sfx('bad');msg('顺序不对，想一想下一步是什么？');if(!voEnd)say(L.dno)}};
 pl.onpointerdown=e=>{const [x,y]=C.at(e);tapS(ord.findIndex((_,k)=>{const q=geo(k);return x>q.x-4&&x<q.x+q.w+4&&y>q.y-6&&y<q.y+q.h+6}))};
 keysFor(run,Object.fromEntries([1,2,3,4,5,6,7,8].map(k=>[String(k),()=>tapS(k-1)])));
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,x=w/2,y=h*.46,f=n0/8,r=Math.min(w*.15,h*.3);bt=Math.max(0,bt-dt);sky2(g,w,h,'#1a1040','#452a94');for(let i=0;i<30;i++){g.globalAlpha=.3+.3*Math.sin(n*2+i);dot(g,(i*83%100)/100*w,(i*47%100)/100*h,1.6,'#fff')}g.globalAlpha=1;
  if(f){const q=g.createRadialGradient(x,y,r*.2,x,y,r*(2+f*1.6));q.addColorStop(0,`rgba(255,212,59,${.65*f})`);q.addColorStop(1,'rgba(255,212,59,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}
  ord.forEach((s,k)=>{const q=geo(k),l=k%2===0,a=l?q.x+q.w:q.x,b=q.y+q.h/2;const on=s<n0;lineTo(g,[[a,b],[x+(l?-1:1)*r*1.12,b],[x+(l?-1:1)*r*.45,y+r*1.35]],on?'#ffd43b':'#6c56b8',on?6:4)});
  dot(g,x,y,r,f===1?'#ffe066':'#ffffff30');g.globalAlpha=f;dot(g,x,y,r*.96,'#ffd43b');g.globalAlpha=1;ringS(g,x,y,r,'#fff',4);lineTo(g,[[x-r*.3,y+r*.9],[x-r*.3,y+r*.1],[x-r*.12,y+r*.3],[x,y],[x+r*.12,y+r*.3],[x+r*.3,y+r*.1],[x+r*.3,y+r*.9]],f===1?'#e8590c':'#adb5bd',4);for(let i=0;i<3;i++)box(g,x-r*.42+i*3,y+r*(1+i*.2),r*.84-i*6,r*.16,4,'#ced4da');lab(g,x,y+r*1.9,`${n0} / 8`,'#fff','#5f3dc4',17);
  ord.forEach((s,k)=>{const q=geo(k),on=s<n0,e=bad===k&&bt?Math.sin(n*60)*4:0;box(g,q.x+e,q.y+4,q.w,q.h,14,'#0005');box(g,q.x+e,q.y,q.w,q.h,14,on?'#ffd43b':bad===k&&bt?'#ff8787':'#fff');if(on){dot(g,q.x+16,q.y+q.h/2,11,'#e8590c');lab(g,q.x+16,q.y+q.h/2,String(s+1),null,'#fff',14)}lab(g,q.x+q.w/2+(on?11:0),q.y+q.h/2,S[s],null,'#2b1a5e',Math.min(16,(q.w-(on?32:12))/S[s].length))})});
 pl._s={tapS,ord,get n(){return done?n0:8}};setQ(L.dq);msg('');{const [p,ok]=signal();done=ok;await alive(run,p)}done=null;pl._s=null;miss=Math.ceil(miss);sfx('win');await pause(run,L.dok);await alive(run,wait(500));
 // 宾果
 pl.onpointerdown=null;pl.classList.add('bgw');const cd=shuf([...QUIZ.keys()]);pl.innerHTML=`<div class="bg4">${cd.map(i=>`<button>${QUIZ[i].a}</button>`).join('')}</div>`;const B=[...pl.querySelectorAll('button')],LN=[...Array(4).keys()].flatMap(i=>[[0,1,2,3].map(j=>i*4+j),[0,1,2,3].map(j=>j*4+i)]).concat([[0,5,10,15],[3,6,9,12]]);
 const l1=pick(LN),l2=pick(LN.filter(l=>l!==l1&&l.some(q=>l1.includes(q)))),need=[...new Set([...l1,...l2])],ex=shuf([...Array(16).keys()].filter(i=>!need.includes(i))).slice(0,2);let Qs=shuf([...need,...ex]);const last=Qs.findIndex(q=>need.includes(q));Qs=[...Qs.filter((_,i)=>i!==last),Qs[last]];
 const got=new Set(),ln=new Set();title(L.bq);bindSay(L.bq);await pause(run,L.bq);const T0=Qs.length;let c=0;
 while(ln.size<2){const k=Qs.shift(),Q=QUIZ[cd[k]];setQ(Q.q);msg(`已经连成 ${ln.size} 条线`);const j=await alive(run,new Promise(ok=>B.forEach((b,i)=>b.onclick=()=>{if(!got.has(i))ok(i)})));
  if(j===k){got.add(k);B[k].classList.add('got');sfx('good');prog(8+ ++c*12/T0,N);msg(Q.why);await pause(run,Q.why);for(const [i,l] of LN.entries())if(!ln.has(i)&&l.every(q=>got.has(q))){ln.add(i);l.forEach(q=>B[q].classList.add('ln'));sfx('win');if(ln.size===1)await pause(run,L.line)}}
  else{miss++;sfx('bad');B[j].classList.add('wr');B[k].classList.add('tip');msg(`正确答案是“${Q.a}”`);await pause(run,L.no);B[j].classList.remove('wr');B[k].classList.remove('tip');const at=Math.min(Qs.length,2);Qs.splice(at,0,k)}}
 prog(1,1);confetti();msg('');await pause(run,L.end);return miss}
};
/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
