{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('gongyidamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('gongyidamaoxian',JSON.stringify(save))}catch(e){}};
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
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x2="0" y2="1"><stop stop-color="#1864ab"/><stop offset=".7" stop-color="#4dabf7"/><stop offset="1" stop-color="#c3f0ff"/></linearGradient></defs><rect width="1200" height="560" fill="url(#h0)"/>${cloud(560,90,1.4)}${cloud(1090,70,1.1)}${cloud(300,60,.8)}<g opacity=".5">${blocks(500,[[330,150,80,'#1971c2'],[430,220,70,'#1864ab'],[520,130,90,'#1971c2'],[1120,200,80,'#1864ab'],[20,120,90,'#1971c2'],[120,180,70,'#1864ab'],[210,110,100,'#1971c2']])}</g>${pa('M0 500q300-40 600-10t600-14v84H0z','#37b24d')}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#4dabf7"/>${cloud(330,52,.9)}${cloud(860,44,.8)}<g opacity=".45">${blocks(224,[[20,90,70,'#1971c2'],[250,110,64,'#1864ab'],[440,80,80,'#1971c2'],[590,120,60,'#1864ab'],[760,90,70,'#1971c2'],[900,120,70,'#1864ab']])}</g><rect y="222" width="1000" height="78" fill="#2b8a3e"/><rect y="220" width="1000" height="9" fill="#8ce99a"/>`,
`<rect width="1000" height="300" fill="#0b2545"/>${starsS(1000,200,70,29)}<g opacity=".8">${blocks(224,[[30,110,70,'#1d4470'],[240,90,64,'#16365c'],[430,130,80,'#1d4470'],[600,100,60,'#16365c'],[760,130,70,'#1d4470'],[910,90,70,'#16365c']],.6)}</g><rect y="222" width="1000" height="78" fill="#0c8599"/><rect y="220" width="1000" height="9" fill="#66d9e8"/>`];
const FLO=[fl('fork',205,248,.5)+fl('phone',400,238,.42)+fl('drone',300,62,.5)+fl('bot',598,240,.5)+fl('scope',800,244,.44),fl('lrt',200,250,.5)+fl('jet',300,60,.5)+fl('arm',600,240,.5)+fl('vfarm',800,232,.55)+fl('pdrone',690,54,.45)+fl('evc',400,250,.48)];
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

const DECO=[svg('0 0 1000 700',`${pa('M0 700v-60q160-40 330-4t330-6 340 0v70z','#51cf66','opacity=".5"')}<g opacity=".28">${fl('hsr',70,190,.9)}${fl('tab',935,230,.9)}${fl('robo',935,540,.9)}${fl('micro',66,520,.9)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`${starsS(1000,500,70,51)}<g opacity=".32">${fl('jet',70,190,.9)}${fl('pdrone',935,230,.9)}${fl('evc',70,540,.8)}${fl('vfarm',935,540,.9)}</g>${pa('M0 700v-50q170-40 340-6t330-4 330 0v60z','#0c8599')}`,'preserveAspectRatio="xMidYMid slice"')];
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
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'小小发明家诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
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
const bigI={};const imgB=k=>bigI[k]||(bigI[k]=Object.assign(new Image(),{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 140 140">${IC[k]}</svg>`)}));
const imB=(g,k,x,y,z,rot=0,sy=1)=>{const i=imgB(k);if(!i.complete||!i.naturalWidth)return;g.save();g.translate(x,y);g.scale(1,sy);g.rotate(rot);g.drawImage(i,-z/2,-z/2,z,z);g.restore()};
const ringS=(g,x,y,r,c,w=6,d)=>{g.save();if(d)g.setLineDash(d);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.restore()};const cvs=(W,H)=>{const [pl,low]=lay('');pl.classList.add('cvw');return [pl,low,canvas(pl,W,H)]};
const cimg=(g,k,x,y,z,r,sx)=>im(g,k,x,y,z,r||0,sx||1);
const sky2=(g,w,h,a,b)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,w,h)};
const puff=(g,x,y,s,c='#fff')=>{ell(g,x,y,48*s,15*s,c);ell(g,x-18*s,y-11*s,24*s,16*s,c);ell(g,x+16*s,y-9*s,20*s,14*s,c)};
const G={
/* 1 极限贩卖机 */
async vend(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('vd');const N=L.rounds.length*2+L.ask.length,KID=['kidS','kidB','kidA'];
 for(let i=0;i<L.rounds.length;i++){const [si,li,pq,okv]=L.rounds[i],ord=shuf([...SHOP.keys()]);let row='',done=0;
  pl.innerHTML=`<div class="cust">${icon(si===6?'gran':KID[i%3])}<b>帮帮我！</b></div><div class="vmc"><div class="vsh">${ord.map((s,k)=>`<button data-k="${k}">${icon(SHOP[s][0])}<b>${SHOP[s][1]}</b><em>${'AB'[k>>2]}${k%4+1}</em></button>`).join('')}</div><div class="vot"><i>取物口</i><u>--</u></div></div>`;
  low.innerHTML=`<div class="opts kpd">${[...'AB1234'].map(t=>`<button>${t}</button>`).join('')}</div>`;const K=[...low.querySelectorAll('button')],B=[...pl.querySelectorAll('.vsh button')],scr=pl.querySelector('u');
  const upd=()=>{K.forEach((b,j)=>b.classList.toggle('off',row?j<2:j>1));B.forEach((b,k)=>b.classList.toggle('rowon',!!row&&'AB'[k>>2]===row));scr.textContent=(row||'-')+'-'};upd();setQ(pq);const [p,ok]=signal();let first=1;
  const buy=k=>{if(done)return;scr.textContent='AB'[k>>2]+(k%4+1);row='';const b=B[k];if(ord[k]===si){done=1;b.classList.add('fall');sfx('split');ok(b)}else{if(first)miss++;first=0;sfx('bad');b.classList.add('wr');kick(pl.querySelector('.vmc'));msg(`${SHOP[ord[k]][1]}帮不上忙，再看一看客人的困难！`);say(L.no).then(()=>{if(!done&&run===RUN)say(pq)});setTimeout(()=>{if(!done)upd()},500)}};
  K.forEach((b,j)=>b.onclick=()=>{if(done)return;if(j<2){row='AB'[j];sfx('tap');upd();msg('再按数字')}else if(row)buy('AB'.indexOf(row)*4+j-2);else{msg('先按字母 A 或 B');kick(low)}});
  B.forEach((b,k)=>b.onclick=()=>buy(k));
  keysFor(run,Object.fromEntries([...'ABab1234'].map(t=>[t,()=>K['AB1234'.indexOf(t.toUpperCase())]?.click()])));
  await alive(run,p);await alive(run,wait(650));pl.querySelector('.vot i').innerHTML=icon(SHOP[si][0]);sfx('good');pl.querySelector('.cust b').textContent='谢谢你！';pl.querySelector('.cust svg').outerHTML=icon(si===6?'gran':'kidA','hop');msg(okv);prog(i*2+1,N);await pause(run,okv);
  setQ(L.lq);miss+=await choose(run,low,LIM.map(l=>`<span style="color:${l[1]}">${l[0]}</span>`),li,'o3');prog(i*2+2,N);msg(`${SHOP[si][1]}：克服${LIM[li][0]}的极限`);await alive(run,wait(1100))}
 pl.innerHTML=icon('robo');return Math.ceil(miss*.7)+await askAll(L,run,low,L.rounds.length*2,N)},

/* 2 神奇手机 */
async phone(L,run){let miss=0;const [pl,low]=lay('');low.style.display='none';pl.classList.add('phw');pl.innerHTML='<div class="phf"><div></div></div>';const S=pl.querySelector('.phf>div'),N=L.rounds.length*2+L.ask.length;
 const ICN={call:'call',cam:'cam2',map:'map',pay:'pay',cls:'cls',bank:'bank',shop:'shop',game:'game'};
 const M={
 call(ok,no){S.innerHTML=`<div class="mini">${shuf([['gran','外婆'],['teach','老师'],['farmer','爸爸'],['kidB','同学']]).map(([k,n])=>`<button class="t" data-r="${k==='gran'?1:0}">${icon(k)}${n}</button>`).join('')}</div>`;S.querySelectorAll('.t').forEach(b=>b.onclick=()=>b.dataset.r==='1'?ok(b):no(b))},
 map(ok,no){S.innerHTML=`<div class="mini one">${svg('0 0 300 300',`<rect x="-300" y="-300" width="900" height="900" fill="#d3f9d8"/>${[['M40 270Q10 40 260 30','#e5484d',0],['M40 270L260 30','#e5484d',0],['M40 270Q290 270 260 30','#2f9e44',1]].map(([d,c,r])=>`<g class="rt" data-r="${r}" style="cursor:pointer">${ln(d,'#0000',58,'pointer-events="stroke"')}${ln(d,c,16)}${ln(d,'#fff',2.5,'stroke-dasharray="8 10"')}</g>`).join('')}<g pointer-events="none">${[[52,120],[96,64],[118,184],[176,122],[100,204],[160,140]].map(([x,y])=>G3(x-20,y-20,.3,'carR')).join('')}${T(66,40,'塞车',RED,18)}${T(150,112,'塞车',RED,18)}${T(222,216,'畅通',GRN,18)}${G3(10,240,.4,'evc')}${T(256,18,'目的地',null,17)}</g>`)}</div>`;S.querySelectorAll('.rt').forEach(b=>{b.setAttribute('tabindex',0);b.onclick=()=>b.dataset.r==='1'?ok(b):no(b)})},
 cam(ok,no){S.innerHTML=`<div class="mini one" style="background:#8ce99a">${svg('0 0 300 300',`<rect x="-300" y="-300" width="900" height="420" fill="#a5d8ff"/>${rr(80,50,140,84,4,'none','stroke="#fff" stroke-width="9"')}${G3(10,150,.9,'kidB')}`)}<div class="fz" style="left:56%;top:46%;width:38cqmin;height:30cqmin"></div><div class="mv" style="width:15cqmin;height:15cqmin">${icon('ball')}</div><button class="sht" aria-label="快门"></button></div>`;const b=S.querySelector('.mv'),f=S.querySelector('.fz');let t=0,inn=0,dn=0;loop(run,b,dt=>{if(dn)return false;t+=dt*.75;const x=.56+.44*Math.sin(t*1.3),y=.46+.3*Math.sin(t*1.3+.4)*Math.cos(t*.9);b.style.left=x*100+'%';b.style.top=y*100+'%';const r=f.getBoundingClientRect(),q=b.getBoundingClientRect(),cx=q.x+q.width/2,cy=q.y+q.height/2;inn=cx>r.x&&cx<r.right&&cy>r.y&&cy<r.bottom;f.classList.toggle('ok',!!inn)});
  const sh=S.querySelector('.sht');sh.onclick=()=>{if(dn)return;if(inn){dn=1;ok(f)}else no(sh)};S._in=()=>inn},
 pay(ok){const x=pick([24,74]),y=pick([26,70]);S.innerHTML=`<div class="mini one" style="background:#ffe8cc">${svg('0 0 300 300',`<rect x="-300" y="200" width="900" height="400" fill="#c98f50"/>${G3(110,120,.7,'bread')}${G3(20,130,.6,'egg')}${G3(210,130,.6,'veg')}`)}<div class="mv" style="left:${x}%;top:${y}%;width:28cqmin;height:28cqmin">${icon('pay')}</div><div class="fz" style="left:50%;top:50%;width:36cqmin;height:36cqmin"></div></div>`;const m=S.querySelector('.mini'),f=S.querySelector('.fz'),q=S.querySelector('.mv');let P=[50,50],l=null,dn=0;
  const mv=(a,b)=>{if(dn)return;P=[clamp(P[0]+a,8,92),clamp(P[1]+b,8,92)];f.style.left=P[0]+'%';f.style.top=P[1]+'%';const r=f.getBoundingClientRect(),z=q.getBoundingClientRect();if(Math.hypot(r.x+r.width/2-z.x-z.width/2,r.y+r.height/2-z.y-z.height/2)<r.width*.22){dn=1;f.classList.add('ok');ok(f)}};
  drag(run,m,e=>{l=[e.clientX,e.clientY]},e=>{const r=m.getBoundingClientRect();mv((e.clientX-l[0])/r.width*100,(e.clientY-l[1])/r.height*100);l=[e.clientX,e.clientY]});S._to=()=>mv(x-P[0],y-P[1]);keysFor(run,{ArrowLeft:()=>mv(-5,0),ArrowRight:()=>mv(5,0),ArrowUp:()=>mv(0,-5),ArrowDown:()=>mv(0,5)})},
 cls(ok){S.innerHTML=`<div class="mini col">${icon('teach')}<p>科学课 正在上课</p><div class="r2"><button>加入网课</button></div></div>`;S.querySelector('.r2 button').onclick=e=>ok(e.target)},
 bank(ok,no){S.innerHTML=`<div class="mini col">${icon('spy')}<p>陌生人：快把你的密码告诉我！</p><div class="r2">${shuf([['不理他，告诉大人',1],['把密码告诉他',0]]).map(([t,r])=>`<button data-r="${r}">${t}</button>`).join('')}</div></div>`;S.querySelectorAll('.r2 button').forEach(b=>b.onclick=()=>b.dataset.r==='1'?ok(b):no(b))},
 shop(ok,no){let c=0;S.innerHTML=`<div class="mini g6">${shuf([['veg','蔬菜',1],['egg','鸡蛋',1],['bread','面包',1],['sock','袜子',0],['ball','足球',0],['toy','玩具车',0]]).map(([k,n,r])=>`<button class="t" data-r="${r}">${icon(k)}${n}</button>`).join('')}</div>`;S.querySelectorAll('.t').forEach(b=>b.onclick=()=>{if(b.disabled)return;if(b.dataset.r==='1'){b.disabled=true;b.classList.add('y');sfx('coin');msg(`购物车：${++c} / 3`);if(c===3)ok(b)}else no(b)})}};
 for(let i=0;i<L.rounds.length;i++){const [key,q,mq,dn]=L.rounds[i];S.innerHTML=`<div class="apps">${shuf(L.apps).map(([k,n])=>`<button data-r="${k===key?1:0}">${icon(ICN[k])}${n}</button>`).join('')}</div>`;setQ(q);let first=1;const bad=b=>{if(first)miss++;first=0;kick(b);sfx('bad')};
  await alive(run,new Promise(ok=>S.querySelectorAll('.apps button').forEach(b=>b.onclick=()=>{if(b.dataset.r==='1'){sfx('good');ok()}else{bad(b);b.style.opacity=.35;msg(`“${b.textContent}”帮不上忙，再找一找！`);if(!voEnd)say(L.no)}})));prog(i*2+1,N);
  setQ(mq);first=1;pl._s=S;await alive(run,new Promise(ok=>M[key](()=>{sfx('good');ok()},b=>{bad(b);if(b.classList.contains('t'))b.classList.add('n');nudge()})));pl._s=null;prog(i*2+2,N);await alive(run,wait(500));S.insertAdjacentHTML('beforeend',`<div class="dly"><div>${icon({call:'gran',map:'evc',cam:'ball',pay:'bread',cls:'teach',bank:'bank',shop:'veg'}[key])}完成！</div></div>`);msg(dn);await pause(run,dn)}
 S.innerHTML=`<div class="dly"><div>${icon('phone')}任务全部完成！</div></div>`;low.style.display='';return Math.ceil(miss*.7)+await askAll(L,run,low,L.rounds.length*2,N)},

/* 3 无人机农夫：按住施肥，绿色范围放手 */
async drone(L,run){let miss=0;const [pl,low,C]=cvs(520,350);const fine=shuf([...Array(9).keys()]).slice(0,2),F=Array.from({length:9},(_,i)=>{const w=rnd(.16,.24),a=rnd(.45,.72);return {v:fine.includes(i)?1:rnd(.05,.2),a,b:a+w,ok:fine.includes(i),fine:fine.includes(i),t:0,over:0}});const N=7+L.ask.length;let sel=-1,D=null,on=0,play=0,okk=null,sick=0,flow=[],sp=0;
 const geo=()=>{const w=C.w,h=C.h,rv=46,u=(w-16)/3,v=(h-rv-62)/3;return {rv,u,v,x:8,y:54}},ctr=i=>{const o=geo();return [o.x+(i%3+.5)*o.u,o.y+((i/3|0)+.5)*o.v]};
 const go=i=>{if(!play||i<0||i>8)return;sel=i;on=0;sfx('tap');msg(F[i].ok?'这块田的农作物又绿又壮！':'飞到了就按住“施肥”')};
 const press=()=>{if(!play)return;if(sel<0){msg('先点一块田！');return}if(F[sel].ok){if(!F[sel].t){miss++;sfx('bad');F[sel].t=3;msg('这块田不用再施肥！');say(L.full)}return}on=1},off=()=>{if(!on)return;on=0;const f=F[sel];if(f.over||f.ok)return;if(f.v>=f.a){f.ok=1;sfx('good');const n=F.filter(q=>q.ok&&!q.fine).length;prog(n,N);msg(`刚刚好！还有 ${7-n} 块田`);if(n===7){play=0;setTimeout(()=>okk(),700)}}else msg('还不够，再按住一会儿！')};
 pl.onpointerdown=e=>{const [x,y]=C.at(e),o=geo(),a=Math.floor((x-o.x)/o.u),b=Math.floor((y-o.y)/o.v);if(a>=0&&a<3&&b>=0&&b<3)go(b*3+a)};
 holdBtn(btn1(low,'按住施肥',null,'hld'),press,off);
 keysFor(run,{ArrowLeft:()=>go(sel%3>0?sel-1:Math.max(0,sel)),ArrowRight:()=>go(sel%3<2?sel+1:sel),ArrowUp:()=>go(sel>2?sel-3:Math.max(0,sel)),ArrowDown:()=>go(sel<6?sel+3:sel)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo();box(g,0,0,w,h,0,'#a9dd7c');box(g,0,0,w,40,0,'#c5ecff');puff(g,w*.2,24,.6);puff(g,w*.75,22,.7);
  if(sick>0)sick-=dt;box(g,0,h-o.rv,w,o.rv,0,sick>0?'#94b13c':'#4dabf7');for(let i=0;i<8;i++)ell(g,((i*w/7+n*18)%(w+40))-20,h-o.rv+10+i%3*13,16,2,'#ffffff66');for(let i=0;i<3;i++)cimg(g,sick>0?'fishD':'fish',w-((n*22+i*w/3)%(w+60)-30),h-o.rv/2+Math.sin(n*2+i)*4,34);
  F.forEach((f,i)=>{const x=o.x+(i%3)*o.u,y=o.y+(i/3|0)*o.v;if(f.t>0)f.t=Math.max(0,f.t-dt);box(g,x+3,y+3,o.u-6,o.v-6,12,f.ok?'#8a5a3a':'#a8764a');if(sel===i){g.strokeStyle='#ffd43b';g.lineWidth=5;g.beginPath();g.roundRect(x+3,y+3,o.u-6,o.v-6,12);g.stroke()}const z=Math.min(o.u*.62,o.v*.86);cimg(g,f.over?'cropY':f.ok?'cropG':'cropY',x+o.u*.42,y+o.v*.52,z,Math.sin(n*2+i)*.03);
   if(!f.ok||f.over){const bx=x+o.u-24,by=y+10,bh=o.v-20;box(g,bx,by,13,bh,6,'#fff');box(g,bx,by+bh*(1-f.b),13,bh*(f.b-f.a),3,'#40c057');const q=clamp(f.v,0,1);box(g,bx+3,by+bh*(1-q),7,bh*q,3,f.v>f.b?'#e5484d':'#1c7ed6')}else{dot(g,x+o.u-20,y+20,11,'#2b8a3e');lineTo(g,[[x+o.u-25,y+20],[x+o.u-21,y+25],[x+o.u-14,y+15]],'#fff',3)}
   if(f.over>0){f.over-=dt;if(f.over<=0){f.v=rnd(.05,.15);f.over=0}}});
  if(!D)D=[w/2,60];const t=sel<0?[w/2,30]:[ctr(sel)[0]-o.u*.08,ctr(sel)[1]-o.v*.34];D[0]+=(t[0]-D[0])*Math.min(1,dt*6);D[1]+=(t[1]-D[1])*Math.min(1,dt*6);const near=Math.hypot(t[0]-D[0],t[1]-D[1])<14;
  if(on&&near&&sel>=0){const f=F[sel];if(!f.over&&!f.ok){f.v+=dt*.36;if((sp-=dt)<0){sp=.05;flow.push([D[0]+rnd(-16,16),D[1]+18,rnd(80,140),.5,'#4dabf7'])}if(f.v>f.b+.03){miss++;on=0;f.over=2.6;f.v=1;sick=4;sfx('bad');msg('太多了！绿色范围就要放手');for(let k=0;k<26;k++)flow.push([t[0]+rnd(-30,30),t[1]+30,rnd(90,220),2.2,'#94b13c']);say(L.over)}}}
  flow=flow.filter(p=>{p[1]+=p[2]*dt;p[3]-=dt;dot(g,p[0],p[1],3.2,p[4]);return p[3]>0&&p[1]<h-6});cimg(g,'drone',D[0],D[1]-8+Math.sin(n*5)*2,Math.min(74,o.v*.9))});
 setQ(L.q);msg('绿绿的田已经长好了，不用施肥');const [p,ok]=signal();okk=ok;play=1;pl._s={F,go,press,off,get sel(){return sel},get on(){return on}};await alive(run,p);pl._s=null;sfx('win');msg(L.done);await pause(run,L.done);return Math.min(3,miss)+await askAll(L,run,low,7,N)},

/* 4 内窥镜探险 */
async scope(L,run){let miss=0;const [pl,low,C]=cvs(480,350);low.style.display='none';const N=6+L.ask.length,c=z=>[1.1*Math.sin(z*.33)+.5*Math.sin(z*.71),.8*Math.sin(z*.27)+.3*Math.sin(z*.6)];let Z=0,cam=c(0),pc=c(0),play=0,okk=null,got=[],hurt=0,fl=0,SP=[],last=0,l=null,mvx=0,mvy=0,kd={};const LO=.62;
 const add=()=>{last=Math.max(last+4,Z+6);SP.push({z:last,a:rnd(0,6.28)})};for(let i=0;i<6;i++)add();
 const pj=(q,d)=>{const f=Math.min(C.w,C.h)*.5;return [C.w/2+(q[0]-cam[0])/d*f,C.h/2+(q[1]-cam[1])/d*f,f/d]},sp=s=>{const d=s.z-Z,q=pj(c(s.z),d);return [q[0]+Math.cos(s.a)*q[2]*.8,q[1]+Math.sin(s.a)*q[2]*.8,q[2]*.24,d]};
 const shot=s=>{s.ok=1;got.push(s);fl=1;sfx('good');msg(`咔嚓！拍到 ${got.length} / 6 张`);prog(got.length,N);if(got.length===6){play=0;setTimeout(()=>okk(),700)}};
 const tapAt=(x,y)=>{if(!play)return 0;const s=SP.filter(q=>!q.ok&&q.z>Z+.5&&q.z<Z+6).find(q=>{const p=sp(q);return Math.hypot(x-p[0],y-p[1])<Math.max(30,p[2]*1.4)});if(s)shot(s);return s};
 drag(run,pl,e=>{const p=C.at(e);if(!tapAt(...p))l=p},e=>{if(!l)return;const p=C.at(e),f=Math.min(C.w,C.h)*.5;cam[0]+=(p[0]-l[0])/f*1.3;cam[1]+=(p[1]-l[1])/f*1.3;l=p},()=>{l=null});
 {const st=(k,v)=>()=>{kd[k]=v};keysFor(run,{ArrowLeft:()=>cam[0]-=.13,ArrowRight:()=>cam[0]+=.13,ArrowUp:()=>cam[1]-=.13,ArrowDown:()=>cam[1]+=.13,' ':()=>{const s=SP.find(q=>!q.ok&&q.z>Z+.5&&q.z<Z+4);s&&play&&shot(s)}})}
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;box(g,0,0,w,h,0,'#12304a');if(play)Z+=dt*1.0;const cc=c(Z);cam[0]+=(cc[0]-pc[0])*.45;cam[1]+=(cc[1]-pc[1])*.45;pc=cc;
  const off=[cam[0]-cc[0],cam[1]-cc[1]],od=Math.hypot(...off);if(hurt>0)hurt-=dt;if(od>LO){if(hurt<=0&&play){miss++;hurt=2.6;sfx('bad');msg('碰到旁边了！');if(!voEnd)say(L.hit)}cam[0]=cc[0]+off[0]/od*LO*(hurt>2?.8:.98);cam[1]=cc[1]+off[1]/od*LO*(hurt>2?.8:.98)}
  const R=Math.min(w,h)*.5-4;g.save();g.beginPath();if(w>h)g.roundRect(w/2-Math.min(w/2-4,R*1.5),4,Math.min(w-8,R*3),h-8,R*.6);else g.roundRect(4,h/2-Math.min(h/2-4,R*1.5),w-8,Math.min(h-8,R*3),R*.6);g.clip();box(g,0,0,w,h,0,'#e8839f');
  g.save();const z0=Math.ceil((Z+.36)/.5);for(let i=z0;i<z0+18;i++){const z=i*.5,d=z-Z,q=pj(c(z),d),b=clamp(1.15-d*.115,.12,1),e=i%2?1:.88;g.fillStyle=`rgb(${232*b*e|0},${120*b*e|0},${148*b*e|0})`;g.beginPath();g.ellipse(q[0],q[1],q[2]*(1+.04*Math.sin(i*2.1)),q[2]*(1+.04*Math.cos(i*1.7)),0,0,7);g.fill();g.strokeStyle=`rgba(255,210,220,${b*.35})`;g.lineWidth=Math.max(1,q[2]*.05);g.stroke();g.clip()}
  g.restore();for(const s of [...SP].reverse())if(!s.ok&&s.z<Z+6.5){const p=sp(s);if(p[3]>.45){g.globalAlpha=clamp((6.5-p[3])*.8,0,1);dot(g,p[0],p[1],p[2]*1.5,'#ffe06699');dot(g,p[0],p[1],p[2]*(1+.1*Math.sin(n*6)),'#e01f1f');dot(g,p[0]-p[2]*.3,p[1]-p[2]*.3,p[2]*.25,'#ff9b9b');if(p[3]<5.5)ringS(g,p[0],p[1],Math.max(24,p[2]*1.7),'#ffe066',3,[8,6]);g.globalAlpha=1}}
  g.restore();for(const s of SP)if(!s.ok&&!s.miss&&s.z<Z+.4){s.miss=1;if(play)add()}
  if(od>LO*.5&&play){const a=Math.atan2(-off[1],-off[0]);arw(g,w/2-Math.cos(a)*16,h/2-Math.sin(a)*16,w/2+Math.cos(a)*44,h/2+Math.sin(a)*44,'#ffd43b',9);lab(g,w/2,h/2+60,'往这边','#ffd43b')}else ringS(g,w/2,h/2,18,'#ffffff99',3,[6,6]);
  if(hurt>1.9){g.globalAlpha=(hurt-1.9)*.7;box(g,0,0,w,h,0,'#ff0000');g.globalAlpha=1}if(fl>0){g.globalAlpha=fl;box(g,0,0,w,h,0,'#fff');g.globalAlpha=1;fl-=dt*3}
  for(let i=0;i<6;i++){const x=w>h?w-28:w/2+(i-2.5)*40,y=w>h?h/2+(i-2.5)*42:26;box(g,x-17,y-17,34,34,8,i<got.length?'#e8839f':'#ffffff40');if(i<got.length)dot(g,x,y,9,'#e01f1f')}});
 setQ(L.q);const [p,ok]=signal();okk=ok;play=1;pl._s={get cam(){return cam},set(x,y){cam[0]=x;cam[1]=y},c,get Z(){return Z},SP,shot};await alive(run,p);pl._s=null;sfx('win');msg(L.done);await pause(run,L.done);low.style.display='';return Math.min(3,Math.ceil(miss*.6))+await askAll(L,run,low,6,N)},

/* 5 机器人砌墙：排指令 */
async code(L,run){let miss=0;const [pl,low]=lay('');pl.classList.add('cdw');const N=L.maps.length+L.ask.length,AR=k=>svg('0 0 24 24',ln(ARR[k],'#fff',3.6)),NM={u:'向上',d:'向下',l:'向左',r:'向右'},DX={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
 for(let m=0;m<L.maps.length;m++){const A=L.maps[m],W=A[0].length,H=A.length;let P=[],busy=0,first=1;
  pl.innerHTML=`<div class="wall"><div class="wl" style="--r:${W*(innerWidth<innerHeight?1.05:1.5)/H};grid-template:repeat(${H},minmax(0,1fr))/repeat(${W},minmax(0,1fr))"></div></div><div class="pgm"></div>`;const wl=pl.querySelector('.wl'),pg=pl.querySelector('.pgm');let pos=[0,0],put=new Set();
  const place=()=>{const r=wl.querySelector('.rb');r.style.left=pos[0]/W*100+'%';r.style.top=pos[1]/H*100+'%'};
  const wall=()=>{pos=[0,0];put=new Set();wl.innerHTML=A.map((r,y)=>[...r].map((c,x)=>`<i class="${c==='.'?'gap':''}" data-p="${x},${y}"></i>`).join('')).join('')+`<div class="rb" style="width:${100/W}%;height:${100/H}%">${icon('bot')}</div>`;place()};wall();
  const paint=(on=-1,er=-1)=>{pg.innerHTML=P.length?P.map((k,i)=>`<button aria-label="删除第${i+1}步" class="${k==='p'?'pt':''} ${i===on?'on':''} ${i===er?'er':''}">${k==='p'?'放':AR(k)}</button>`).join(''):'指令会排在这里';pg.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(busy)return;P.splice(i,1);sfx('tap');wall();paint()})};paint();
  low.innerHTML=`<div class="opts p7">${['l','r','u','d'].map(k=>`<button aria-label="${NM[k]}">${AR(k)}</button>`).join('')}<button class="pt">放砖</button><button class="un">撤销</button><button class="rn">执行</button></div>`;const B=[...low.querySelectorAll('button')];const [p,ok]=signal();
  const push=k=>{if(busy)return;if(P.length>=26)return msg('指令太多了，先执行看看！');P.push(k);sfx('tap');if(put.size||pos[0]||pos[1])wall();paint()};['l','r','u','d','p'].forEach((k,i)=>B[i].onclick=()=>push(k));B[5].onclick=()=>{if(busy)return;P.pop();sfx('tap');wall();paint()};
  const exec=async()=>{if(busy)return;if(!P.length)return msg('先点箭头和放砖，排好指令！');busy=1;B.forEach(b=>b.disabled=true);wall();await alive(run,wait(250));let er=-1;for(let i=0;i<P.length;i++){paint(i);const k=P[i];if(k==='p'){const q=pos.join(','),c=wl.querySelector(`[data-p="${q}"]`);if(A[pos[1]][pos[0]]!=='.'||put.has(q)){er=i;break}put.add(q);c.className='new';sfx('split')}else{const x=pos[0]+DX[k][0],y=pos[1]+DX[k][1];if(x<0||y<0||x>=W||y>=H){er=i;break}pos=[x,y];place();sfx('tap')}await alive(run,wait(400))}
   const left=A.join('').split('.').length-1-put.size;if(er<0&&!left)return ok();if(first)miss++;first=0;sfx('bad');paint(-1,er);const t=er>=0?L.bad:L.less;msg(er>=0?(P[er]==='p'?'这一格不是空位，不能放砖！':'再走就出界了！'):`还有 ${left} 个空位`);say(t);busy=0;B.forEach(b=>b.disabled=false)};B[6].onclick=exec;
  keysFor(run,{ArrowLeft:()=>push('l'),ArrowRight:()=>push('r'),ArrowUp:()=>push('u'),ArrowDown:()=>push('d')});
  if(!m)setQ(L.q);else title(L.q);msg(`第 ${m+1} 面墙：先看机器人在哪里，再数一数要走几步`);pl._s={push,exec,A,get busy(){return busy},clear(){P=[]}};await alive(run,p);pl._s=null;sfx('win');msg(L.ok[m]);prog(m+1,N);await pause(run,L.ok[m])}
 return miss+await askAll(L,run,low,L.maps.length,N)},

/* 6 变身交通队 */
async morph(L,run){let miss=0;const [pl,low,C]=cvs(520,320),N=L.rounds.length+L.ask.length;let k='evc',ter='city',nt=null,fade=0,X=0,sp=30,kk=0,trav=0,okk=null,shk=0,pf=[];
 const YV={rail:.6,sea:.62,sky:.42,city:.7,deep:.62,space:.45};
 const terr=(g,w,h,t,n)=>{const m=(v,p)=>((-X*v%p)+p)%p;if(t==='space'){sky2(g,w,h,'#0b1530','#1d2b64');for(let i=0;i<60;i++){const s=(i*97)%100/100;dot(g,((i*61-X*(.2+s*.4))%w+w)%w,(i*83)%h,1+s*1.6,'#fff')}ringS(g,w*.8,h*.24,34,'#ffd43b',3);dot(g,w*.8,h*.24,26,'#e8703a');ell(g,w/2,h*1.25,w*.8,h*.42,'#339af0');return}
  if(t==='deep'){sky2(g,w,h,'#74c0fc','#0b3c6b');for(let i=0;i<12;i++)ell(g,((i*w/10-X*.3)%(w+60)+w+60)%(w+60)-30,8+i%2*4,34,7,'#ffffff66');for(let i=0;i<16;i++)dot(g,(i*67)%w,h-((n*30+i*41)%h),2+i%3,'#ffffff55');for(let i=0;i<4;i++)cimg(g,'fish',((i*170-X*1.2)%(w+80)+w+80)%(w+80)-40,h*(.3+.13*i),30);box(g,0,h*.88,w,h*.12,0,'#c9a86a');for(let i=0;i<7;i++)ell(g,((i*110-X)%(w+100)+w+100)%(w+100)-50,h*.9,30,12,'#a88750');return}
  sky2(g,w,h,'#74c0fc','#e7f5ff');for(let i=0;i<5;i++)puff(g,((i*150-X*(t==='sky'?1.4:.25))%(w+140)+w+140)%(w+140)-70,h*(.14+(i%3)*(t==='sky'?.27:.08)),t==='sky'?1.2:.7);if(t==='sky')return puff(g,((300-X*2)%(w+300)+w+300)%(w+300)-150,h*.86,2.2);
  if(t==='sea'){for(let r=0;r<3;r++){g.fillStyle=['#4dabf7','#339af0','#1c7ed6'][r];g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+10;x+=10)g.lineTo(x,h*(.66+r*.1)+Math.sin((x+X*(1+r*.4))/26+r)*5);g.lineTo(w,h);g.fill()}return}
  for(let i=0;i<9;i++){const x=((i*78-X*.5)%(9*78)+9*78)%(9*78)-78,H=h*(.24+((i*37)%30)/100);box(g,x,h*.78-H,62,H,5,['#a5d8ff','#d0bfff','#b2f2bb','#ffd8a8'][i%4]);for(let a=0;a<2;a++)for(let b=0;b<3;b++)box(g,x+10+a*26,h*.78-H+12+b*24,14,14,2,'#ffffffaa')}
  if(t==='rail'){box(g,0,h*.76,w,14,0,'#868e96');box(g,0,h*.75,w,4,0,'#495057');for(let i=0;i<8;i++)box(g,((i*110-X*1.6)%(w+130)+w+130)%(w+130)-60,h*.76+12,26,h,0,'#adb5bd');for(let i=0;i<9;i++)cimg(g,['carR','hybc','carR'][i%3],i*66+20,h*.94,56)}
  else{box(g,0,h*.76,w,h*.24,0,'#495057');for(let i=0;i<8;i++)box(g,((i*90-X*2)%(w+110)+w+110)%(w+110)-60,h*.89,44,6,2,'#ffd43b')}};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;sp+=((trav>0?420:24)-sp)*Math.min(1,dt*3);X+=sp*dt;if(nt){fade+=dt*3.2;if(fade>=1){ter=nt;nt=null}}else if(fade>0)fade=Math.max(0,fade-dt*3.2);terr(g,w,h,ter,n);
  if(trav>0){trav-=dt;for(let i=0;i<7;i++){const y=(i*53+n*7)%h;box(g,((-X*3+i*130)%(w+160)+w+160)%(w+160)-80,y,60,3,2,'#ffffff88')}if(ter==='city'||0){}if(trav<=0)okk&&okk()}
  if(shk>0)shk-=dt;const x=w*.42+(trav>0?Math.sin(Math.min(1,(2.4-trav)/2.4)*3.1)*w*.18:0)+(shk>0?Math.sin(n*50)*8:0),y=h*YV[ter]+Math.sin(n*3)*(ter==='rail'||ter==='city'?1:5),z=Math.min(w*.4,h*.52)*(k==='evc'?.8:1);cimg(g,k,x,y-(ter==='rail'?z*.14:ter==='city'?z*.06:0),z,ter==='space'&&k==='rocket'?.9:0,k==='cargo'||k==='jet'||1?1:1);
  pf=pf.filter(p=>{p[2]-=dt*1.8;if(p[2]<=0)return false;g.globalAlpha=p[2];dot(g,x+p[0]*(1.6-p[2]),y+p[1]*(1.6-p[2]),18*p[2],p[3]);g.globalAlpha=1;return p[2]>0});if(shk>0)lab(g,x,y-z*.55,'走不动！','#e5484d','#fff',20);
  const q=clamp(kk/L.rounds.length,0,1);box(g,14,12,w-28,12,6,'#ffffff88');box(g,14,12,Math.max(12,(w-28)*q),12,6,'#ffc93c');lab(g,w-34,18,'终点','#e5484d','#fff',14);if(fade>0){g.globalAlpha=fade;box(g,0,0,w,h,0,'#fff');g.globalAlpha=1}});
 for(let i=0;i<L.rounds.length;i++){const [v,t,q]=L.rounds[i];nt=t;await alive(run,wait(500));const o=shuf(L.vs);low.innerHTML=`<div class="opts v6">${o.map(z=>`<button class="oi">${icon(z[0])}${z[1]}</button>`).join('')}</div>`;setQ(q);let first=1;const B=[...low.querySelectorAll('button')];
  await alive(run,new Promise(ok=>B.forEach((b,j)=>b.onclick=()=>{k=o[j][0];pf=Array.from({length:14},()=>[rnd(-60,60),rnd(-50,50),1,pick(['#ffd43b','#fff','#ff922b'])]);if(k===v){B.forEach(z=>z.disabled=true);b.classList.add('y');sfx('split');ok()}else{if(first)miss++;first=0;shk=1.2;sfx('bad');b.classList.add('off');b.disabled=true;nudge()}})));
  const [p,ok]=signal();okk=ok;trav=2.4;kk=i+1;prog(i+1,N);msg(`变身成功！${o.find(z=>z[0]===v)[1]}，出发！`);sfx('good');await alive(run,p)}
 low.innerHTML='';sfx('win');msg(L.done);confetti();await pause(run,L.done);return Math.ceil(miss*.7)+await askAll(L,run,low,L.rounds.length,N)},

/* 7 玻璃桥 */
async glass(L,run){let miss=0;const [pl,low,C]=cvs(500,340),R=L.rounds,N=R.length;let cam=0,row=-1,side=0,J=null,F=0,br={},okr={},sh=[],cur_=0,okk=null,play=0,wn=0;const rt=R.map(()=>Math.random()<.5?0:1);
 const pr=r=>{const d=1+Math.max(-.6,r)*.42,s=1/d;return [C.h*.2+C.h*.66*s,s]},px=(sd,s)=>wn?C.w/2:C.w/2+(sd===null?0:(sd?1:-1)*Math.min(C.w*.26,150)*s);
 const jump=sd=>{if(!play||J)return;const i=cur_,ok=sd===rt[i];if(br[i+'_'+sd])return;hush();sfx('tap');J={t:0,to:sd,ok}};
 pl.onpointerdown=e=>jump(C.at(e)[0]>C.w/2?1:0);keysFor(run,{ArrowLeft:()=>jump(0),ArrowRight:()=>jump(1)});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;sky2(g,w,h,'#4dabf7','#e3fafc');puff(g,w*.18,h*.16,.8);puff(g,w*.82,h*.2,.9);puff(g,(w*.3+n*8)%(w+100)-50,h*.86,1.4);puff(g,(w*.9+n*6)%(w+100)-50,h*.95,1.6);
  cam+=(row-cam)*Math.min(1,dt*5);const tw=Math.min(C.w*.46,250);{const [y1,s1]=pr(N-cam-.4),[y2,s2]=pr(N-cam+.9);g.fillStyle='#2b8a3e';g.beginPath();g.moveTo(w/2-tw*1.15*s1,y1+4);g.lineTo(w/2+tw*1.15*s1,y1+4);g.lineTo(w/2+tw*1.15*s2,y2);g.lineTo(w/2-tw*1.15*s2,y2);g.fill();lab(g,w/2,y2-14-10*s2,'终点','#ffd43b','#12304a',14+8*s2)}
  for(const sd of[-1,0,1]){const a=pr(-.5),b=pr(N-cam);lineTo(g,[[w/2+sd*Math.min(w*.51,292)*a[1],a[0]+6],[w/2+sd*Math.min(w*.51,292)*b[1],b[0]]],'#e8590c',5)}
  for(let i=N-1;i>=-1;i--){const r=i-cam;if(r<-1.2)continue;const [y1,s1]=pr(r-.34),[y2,s2]=pr(r+.34);if(i<0){g.fillStyle='#2b8a3e';g.beginPath();g.moveTo(w/2-tw*1.1*s1,y1+30);g.lineTo(w/2+tw*1.1*s1,y1+30);g.lineTo(w/2+tw*1.1*s2,y2);g.lineTo(w/2-tw*1.1*s2,y2);g.fill();continue}
   for(const sd of[0,1]){if(br[i+'_'+sd])continue;const x1=px(sd,s1),x2=px(sd,s2);g.fillStyle=okr[i]===sd?'#8ce99aee':i===cur_&&play?(Math.sin(n*5)>0?'#fff3bfee':'#d3f9ffee'):'#d3f9ffbb';g.beginPath();g.moveTo(x1-tw/2*s1,y1);g.lineTo(x1+tw/2*s1,y1);g.lineTo(x2+tw/2*s2,y2);g.lineTo(x2-tw/2*s2,y2);g.closePath();g.fill();g.strokeStyle='#0c8599';g.lineWidth=3*s1;g.stroke();if(i===cur_&&play)lab(g,(x1+x2)/2,(y1+y2)/2,sd?'右':'左','#fff','#0c8599',18*s1)}}
  let kx,ky,ks,rot=0;if(J){J.t+=dt*(J.fall?1.1:2);const a=pr(row-cam),b=pr(row+1-cam),x0=px(row<0?null:side,a[1]),x1=px(J.to,b[1]);if(!J.fall){const u=Math.min(1,J.t);kx=x0+(x1-x0)*u;ky=a[0]+(b[0]-a[0])*u-Math.sin(u*3.14)*70;ks=a[1]+(b[1]-a[1])*u;if(u>=1){if(J.ok){okr[cur_]=J.to;side=J.to;row=cur_;J=null;sfx('good');okk(1)}else{br[cur_+'_'+J.to]=1;sfx('split');sfx('bad');for(let k=0;k<26;k++)sh.push([x1+rnd(-60,60),b[0]+rnd(-10,10),rnd(-70,70),rnd(-120,20),1]);J.fall=1;J.t=0;miss++}}}else{kx=x1;ky=b[0]+J.t*J.t*h*.8;ks=b[1];rot=J.t*4;if(J.t>1){J=null;okk(0)}}}
  if(!J&&!kx){const a=pr(row-cam);kx=px(row<0?null:side,a[1]);ky=a[0]+(wn?-Math.abs(Math.sin(n*6))*24:0);ks=a[1]}const z=Math.min(150,h*.42)*ks;ell(g,kx,ky,z*.3,z*.07,'#0003');cimg(g,wn?'kidA':'kidB',kx,ky-z*.44,z,rot);
  sh=sh.filter(p=>{p[3]+=400*dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;p[4]-=dt;g.save();g.translate(p[0],p[1]);g.rotate(p[4]*9);g.fillStyle='#e3fafcdd';g.beginPath();g.moveTo(-7,5);g.lineTo(8,3);g.lineTo(0,-9);g.fill();g.restore();return p[4]>0});
  if(play){const q=R[cur_],ps=q[1]==='+';lab(g,w/2,24,`${q[0]}工艺 ${ps?'＋ 正面影响':'－ 负面影响'}`,ps?'#2b8a3e':'#c92a2a','#fff',19)}});
 for(let i=0;i<N;i++){cur_=i;const [,,q,a,b]=R[i],tx=rt[i]?[b,a]:[a,b];low.innerHTML=`<div class="opts two2 gls">${tx.map((t,k)=>`<button>${k?'':'← '}${t}${k?' →':''}</button>`).join('')}</div>`;const B=[...low.querySelectorAll('button')];setQ(q);
  await alive(run,new Promise(ok=>{play=1;okk=v=>{if(v){play=0;B[rt[i]].classList.add('y');ok()}else{B[1-rt[i]].disabled=true;B[1-rt[i]].classList.add('off');say(L.fall)}};B.forEach((z,k)=>z.onclick=()=>jump(k))}));msg(`对！${R[i][0]}工艺的${R[i][1]==='+'?'正面':'负面'}影响：${a}`);prog(i+1,N);await alive(run,wait(1300))}
 row=N;side=0;wn=1;low.innerHTML='';sfx('win');confetti();msg(L.done);await pause(run,L.done);return Math.ceil(miss*.6)},

/* 8 疏通大塞车 */
async rush(L,run){let miss=0,hints=0;const [pl,low,C]=cvs(430,360),N=L.maps.length*2+L.ask.length,CO=['#20c997','#e5484d','#339af0','#ffc93c','#7048e8','#ff922b','#e64980','#0c8599','#94d82d','#868e96'];let V=[],play=0,okk=null,D=null,out=0,mv=0,hn=null,ht=0;
 const occ=s=>{const g=Array(36).fill(-1);s.forEach((c,i)=>{for(let k=0;k<c[2];k++)g[(c[1]+(c[3]?k:0))*6+c[0]+(c[3]?0:k)]=i});return g};
 const lim=i=>{const g=occ(V),c=V[i],p=c[3]?c[1]:c[0],at=q=>c[3]?q*6+c[0]:c[1]*6+q;let a=0,b=0;while(p-a-1>=0&&g[at(p-a-1)]<0)a++;while(p+c[2]+b<6&&g[at(p+c[2]+b)]<0)b++;return [-a,b]};
 const solve=()=>{const st=V.map(c=>c[3]?c[1]:c[0]),k0=st.join(''),q=[st],S=new Map([[k0,null]]);for(let h=0;h<q.length&&h<60000;h++){const s=q[h];if(s[0]===4){let k=s.join(''),f=null;while(S.get(k)){f=S.get(k);k=f[0]}return f?[f[1],f[2]]:null}const w=V.map((c,i)=>c[3]?[c[0],s[i],c[2],1]:[s[i],c[1],c[2],0]),g=occ(w);w.forEach((c,i)=>{for(const d of[-1,1])for(let k=1;;k++){const p=s[i]+(d<0?-k:c[2]-1+k);if(p<0||p>5||g[c[3]?p*6+c[0]:c[1]*6+p]>=0)break;const t=s.slice();t[i]+=d*k;const kk=t.join('');if(!S.has(kk)){S.set(kk,[s.join(''),i,d*k]);q.push(t)}}})}return null};
 const geo=()=>{const u=Math.min((C.w-54)/6,(C.h-14)/6);return {u,x:(C.w-u*6-34)/2+4,y:(C.h-u*6)/2}};
 const mov=(i,d)=>{if(!d)return;V[i][V[i][3]?1:0]+=d;mv++;hn=null;sfx('tap');msg(`走了 ${mv} 步`);if(V[0][0]===4){play=0;out=.01;sfx('good');setTimeout(()=>okk(),1300)}};
 drag(run,pl,e=>{if(!play)return;const [x,y]=C.at(e),o=geo(),a=Math.floor((x-o.x)/o.u),b=Math.floor((y-o.y)/o.u);if(a<0||b<0||a>5||b>5)return;const i=occ(V)[b*6+a];if(i>=0)D={i,x,y,l:lim(i),d:0}},e=>{if(!D)return;const [x,y]=C.at(e),u=geo().u;D.d=clamp((V[D.i][3]?y-D.y:x-D.x)/u,D.l[0],D.l[1])},()=>{if(!D)return;const d=D;D=null;mov(d.i,Math.round(d.d))});
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo(),u=o.u;box(g,0,0,w,h,0,'#8ce99a');for(let i=0;i<14;i++)dot(g,(i*97)%w,(i*61)%h,14,'#69db7c');box(g,o.x-8,o.y-6,u*6+16,u*6+12,12,'#495057');box(g,o.x+u*6-2,o.y+u*2+2,w,u-4,0,'#495057');for(let a=0;a<6;a++)for(let b=0;b<6;b++)box(g,o.x+a*u+2,o.y+b*u+2,u-4,u-4,6,'#5c6770');arw(g,o.x+u*6+4+Math.sin(n*5)*3,o.y+u*2.5,o.x+u*6+36+Math.sin(n*5)*3,o.y+u*2.5,'#69db7c',9);
  if(out>0)out+=dt*5;V.forEach((c,i)=>{let x=c[0],y=c[1];if(D&&D.i===i)c[3]?y+=D.d:x+=D.d;if(i===0&&out>0)x+=out;const W=(c[3]?1:c[2])*u-8,H=(c[3]?c[2]:1)*u-8,X=o.x+x*u+4,Y=o.y+y*u+4;box(g,X+2,Y+4,W,H,11,'#0004');box(g,X,Y,W,H,11,CO[i]);const L_=c[3]?H:W;const p=(a,b,c2,d,col)=>c[3]?box(g,X+b,Y+a,d,c2,4,col):box(g,X+a,Y+b,c2,d,4,col),T_=c[3]?W:H;
    if(i===0){for(let k=0;k<4;k++)p(8+k*(L_-30)/4,6,(L_-30)/4-5,T_-12,'#a5d8ff');p(L_-14,6,8,T_-12,'#e7f5ff');lab(g,X+W/2-4,Y+H/2,'⚡ 巴士','#fff','#0c8599',Math.min(16,u*.27))}else{p(L_*.2,6,L_*.14,T_-12,'#ffffff99');p(L_*.68,6,L_*.14,T_-12,'#d3f1ff');p(L_*.38,8,L_*.26,T_-16,'#0001')}
    if(D&&D.i===i||hn&&hn[0]===i&&Math.sin(n*8)>0){g.strokeStyle='#ffd43b';g.lineWidth=5;g.beginPath();g.roundRect(X,Y,W,H,11);g.stroke()}
    if(hn&&hn[0]===i){const cx=X+W/2,cy=Y+H/2,s=Math.sign(hn[1])*(L_/2+u*.45);c[3]?arw(g,cx,cy,cx,cy+s,'#ffd43b',11):arw(g,cx,cy,cx+s,cy,'#ffd43b',11)}})});
 for(let m=0;m<L.maps.length;m++){const reset=()=>{V=L.maps[m].map(c=>c.slice());mv=0;hn=null;out=0;D=null};reset();if(!m)setQ(L.q);else title(L.q);msg(`第 ${m+1} 条路，共 3 条`);low.innerHTML='<div class="row"><button class="big alt">重来</button><button class="big">提示</button></div>';const [a,b]=low.querySelectorAll('button'),[p,ok]=signal();okk=ok;play=1;a.onclick=()=>{if(play){sfx('tap');reset()}};b.onclick=()=>{if(!play||hn)return;hn=solve();hints++;sfx('tap');msg('移动闪亮的车子！')};pl._s={solve,mov,get play(){return play}};await alive(run,p);pl._s=null;sfx('win');prog(m*2+2,N);low.innerHTML='';msg(`${L.ok[m]}`);await pause(run,L.ok[m])}
 return Math.min(3,Math.floor(hints/4))+await askAll(L,run,low,L.maps.length*2,N)},

/* 9 玩具车工厂 */
async plant(L,run){let miss=0;const [pl,low,C]=cvs(520,320),N=L.st.length+L.ask.length;let s=0,cnt=0,tgt=3,cars=[],fire=0,pw=0,acc=0,play=0,okk=null,hit=0,ord=0,con=0,pt=0,sm_=[],hist=[],tt=0;const IK=['hand','steam','line2','arm','cloudn'],PC=['#e5484d','#339af0','#40c057','#ff922b','#7048e8'];const CN=['机器','产品','人员','系统'],CI=['arm','toy','kidA','tab'];
 const mk=()=>{if(!play)return;cnt++;cars.push({x:0,c:cnt});sfx('coin');msg(`做好了 ${cnt} / ${tgt} 辆`);if(cnt>=tgt){play=0;hist.push([L.st[s][0],tgt/Math.max(1,tt)]);setTimeout(()=>okk(),1100)}};
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h;box(g,0,0,w,h,0,s===4?'#e5dbff':'#ffe8cc');for(let i=0;i<4;i++){box(g,w*(.05+i*.24),14,w*.18,34,6,'#fff');box(g,w*(.06+i*.24),18,w*.16,26,4,'#a9e0ff')}box(g,0,h*.86,w,h*.14,0,'#c98f50');const by=h*.7;
  let rt=0;if(play)tt+=dt;if(s===1){if(play)fire=Math.max(0,fire-dt*.13);rt=fire>.2?.35+fire*.75:0}if(s===2)rt=pw?2.6:0;if(s===3)rt=ord>3?3.6:0;if(s===4)rt=con>3?8:0;if(play&&rt){acc+=dt*rt;if(acc>=1){acc-=1;mk()}}
  const run_=rt>0||s===0&&hit>0;box(g,w*.4,by,w*.6,18,9,'#495057');for(let i=0;i<8;i++)dot(g,w*.4+12+((i*w*.08+(run_?n*60:0))%(w*.57)),by+9,4,'#ced4da');
  const v=s===0?90:s===1?90:s===2?130:s===3?150:240;cars.forEach(c=>c.x+=v*dt);cars=cars.filter(c=>c.x<w*.6);cars.forEach(c=>{cimg(g,['toy','hybc','evc'][c.c%3],w*.4+c.x,by-19,58)});
  if(s===0){cimg(g,'kidA',w*.16,h*.6+(h*.5-Math.min(h*.5,w*.36))*.42,Math.min(h*.5,w*.36));box(g,w*.26,by+2,w*.13,12,4,'#8a5a3a');if(hit>0){g.save();g.beginPath();const z=Math.min(110,w*.24);g.rect(w*.33-z/2,by-z*.85,z*hit/4,z);g.clip();cimg(g,'toy',w*.33,by-z*.34,z);g.restore()}cimg(g,'hand',w*.33+Math.sin(n*4)*4,by-h*.3,54,3.14);}
  else if(s===4){const cx=w*.2,cy=h*.42,P=[[w*.07,h*.24],[w*.34,h*.24],[w*.07,h*.66],[w*.34,h*.66]];P.forEach((p,i)=>{const on=i<con||con>3;lineTo(g,[[cx,cy],p],on?'#7048e8':'#ced4da',on?6:3);if(on)dot(g,cx+(p[0]-cx)*((n*.8+i*.2)%1),cy+(p[1]-cy)*((n*.8+i*.2)%1),6,'#ffd43b')});cimg(g,'cloudn',cx,cy,h*.26);P.forEach((p,i)=>{cimg(g,CI[i],p[0],p[1],h*.2)})}
  else{const z=Math.min(w*.36,h*.56);cimg(g,IK[s],w*.2+(run_?Math.sin(n*40)*1.4:0),h*.56,z,s===3&&run_?Math.sin(n*5)*.08:0);if(s===1){box(g,w*.02,64,22,h*.5,11,'#fff');const q=h*.5*fire;box(g,w*.02,64+h*.5-Math.max(10,q),22,Math.max(10,q),11,fire>.2?'#ff922b':'#868e96');lab(g,w*.02+36,56,'蒸汽','#fff','#12304a',14);if(run_&&Math.random()<.3)sm_.push([w*.12,h*.32,1])}if(s===2){box(g,w*.34,h*.16,40,64,8,'#868e96');lineTo(g,[[w*.34+20,h*.16+32],[w*.34+20,h*.16+(pw?56:8)]],pw?'#40c057':'#e5484d',11)}}
  sm_=sm_.filter(p=>{p[1]-=40*dt;p[2]-=dt*.6;g.globalAlpha=Math.max(0,p[2]*.6);dot(g,p[0]+Math.sin(p[1]/12)*8,p[1],14*(1.6-p[2]),'#adb5bd');g.globalAlpha=1;return p[2]>0});
  lab(g,w*.7,72,`${L.st[s][0]}　${Math.min(cnt,tgt)} / ${tgt} 辆`,PC[s],'#fff',24);box(g,w*.45,96,w*.5,12,6,'#fff');box(g,w*.45,96,Math.max(12,w*.5*Math.min(1,cnt/tgt)),12,6,PC[s]);
  if(hist.length){g.font=`700 13px ${FF}`;const mx=Math.max(...hist.map(q=>q[1]));hist.forEach((q,i)=>{const y=118+i*17,W=w*.3*q[1]/mx;g.fillStyle='#12304a';g.textAlign='right';g.textBaseline='middle';g.fillText(q[0],w*.58,y+6);box(g,w*.6,y,Math.max(6,W),12,6,PC[i])})}});
 for(let i=0;i<L.st.length;i++){const [nm,t,q,dn]=L.st[i];s=i;tgt=t;cnt=0;cars=[];acc=0;hit=0;tt=0;fire=i===1?.55:0;const [p,ok]=signal();okk=ok;play=1;setQ(q);
  if(i===0)btn1(low,'动手做！',()=>{if(!play)return;hit++;sfx('tap');if(hit>=4){hit=0;mk()}});
  if(i===1)btn1(low,'加煤',()=>{if(!play)return;fire=Math.min(1,fire+.16);sfx('tap')});
  if(i===2)btn1(low,'拉下电闸',()=>{pw=1;sfx('split');low.firstChild.disabled=true;low.firstChild.textContent='通电了！'});
  if(i===3){const O=['身体','轮子','上色','检查'],o=shuf(O);ord=0;low.innerHTML=`<div class="opts o4">${o.map(x=>`<button>${x}</button>`).join('')}</div>`;const B=[...low.querySelectorAll('button')];msg('顺序：身体、轮子、上色、检查');let f=1;B.forEach((b,k)=>b.onclick=()=>{if(ord>3)return;if(o[k]===O[ord]){ord++;b.classList.add('y');b.disabled=true;sfx('tap');if(ord>3){sfx('good');msg('程序写好了，机器手臂开工！')}}else{if(f)miss++;f=0;ord=0;sfx('bad');kick(b);B.forEach(z=>{z.disabled=false;z.classList.remove('y')});msg('顺序不对，从身体开始！');nudge()}})}
  if(i===4){con=0;let g=new Set();low.innerHTML=`<div class="opts o4">${CN.map((x,k)=>`<button class="oi">${icon(CI[k])}${x}</button>`).join('')}</div>`;low.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{if(g.has(k))return;g.add(k);b.classList.add('y');sfx('coin');con=g.size;msg(con>3?'全部连接好了！':`连接了 ${con} / 4`)})}
  pl._s={i};await alive(run,p);sfx('win');msg(dn);prog(i+1,N);await pause(run,dn)}
 return miss+await askAll(L,run,low,L.st.length,N)},

/* 10 未来城市 */
async city(L,run){let miss=0;const [pl,low,C]=cvs(560,330),N=10,Qs=shuf(QUIZ),B=Array(10).fill(0);let sel=-1,play=0,okk=null,lit=0,fx=[],fin=0;const Sr=(()=>{const r=rng(5);return Array.from({length:70},()=>[r(),r()*.6,1+r()*1.6])})();
 const geo=()=>{const tl=C.h>C.w*.95,c=tl?3:5,r=tl?4:2,u=Math.min((C.w-10)/c,(C.h-(tl?24:44))/r*1.0);return {c,r,u,v:(C.h-(tl?20:40))/r,x:(C.w-u*c)/2,y:tl?16:36}},ctr=i=>{const o=geo();let a=i%o.c,b=i/o.c|0;const off=o.c===3&&b===3?o.u:0;return [o.x+(a+.5)*o.u+off,o.y+(b+.5)*o.v,Math.min(o.u,o.v)]};
 const tap=i=>{if(!play||i<0||B[i])return;sel=i;play=0;sfx('tap');okk(i)};pl.onpointerdown=e=>{const [x,y]=C.at(e);for(let i=0;i<10;i++){const c=ctr(i);if(Math.abs(x-c[0])<geo().u/2&&Math.abs(y-c[1])<geo().v/2)return tap(i)}};keysFor(run,Object.fromEntries([...'1234567890'].map((k,i)=>[k,()=>tap(i)])));
 loop(run,C.c,(dt,n)=>{C.fit();const g=C.g,w=C.w,h=C.h,o=geo();lit+=(((B.filter(Boolean).length/10)*.6+(fin?.4:0))-lit)*dt*2;sky2(g,w,h,'#0b2545',lit>.8?'#7048e8':'#1d4470');for(const s of Sr)dot(g,s[0]*w,s[1]*h,s[2]*(1+.3*Math.sin(n*3+s[0]*9)),'#fff');dot(g,w*.93,24,14,'#fff3bf');
  for(let r=0;r<o.r;r++)box(g,0,o.y+(r+1)*o.v-14,w,12,0,'#12304a');for(let i=0;i<10;i++){const [x,y,z]=ctr(i);ell(g,x,y+z*.4,z*.44,z*.1,B[i]?'#2b8a3e':'#495057');if(B[i]){B[i]=Math.min(2,B[i]+dt*2.4);const u=clamp(B[i]-1,0.02,1),e=u<1?1+Math.sin(u*3.14)*.25:1;if(fin){g.globalAlpha=.3+.15*Math.sin(n*4+i);dot(g,x,y,z*.48,'#ffe066');g.globalAlpha=1}cimg(g,L.blds[i][0],x,y-z*.02,z*.8*u*e,0);lab(g,x,y+z*.45,L.blds[i][1],'#fff','#12304a',Math.min(15,z*.13))}
   else{g.globalAlpha=sel===i?.75:.28;cimg(g,L.blds[i][0],x,y-z*.02,z*.74);g.globalAlpha=1;if(play||sel===i){g.save();g.setLineDash([9,7]);g.strokeStyle=sel===i?'#ffd43b':'#a5d8ff';g.lineWidth=3;g.beginPath();g.roundRect(x-z*.42,y-z*.42,z*.84,z*.8,12);g.stroke();g.restore()}lab(g,x,y+z*.45,L.blds[i][1],'#ffffff40','#fff',Math.min(15,z*.13))}}
  if(fin&&Math.random()<dt*4)fx.push([rnd(.1,.9)*w,rnd(.08,.4)*h,0,pick(['#ffd43b','#ff8787','#69db7c','#74c0fc'])]);fx=fx.filter(f=>{f[2]+=dt*1.2;g.globalAlpha=Math.max(0,1-f[2]);for(let k=0;k<10;k++)dot(g,f[0]+Math.cos(k*.63)*f[2]*46,f[1]+Math.sin(k*.63)*f[2]*46,3,f[3]);g.globalAlpha=1;return f[2]<1})});
 pl._s={B,tap,get play(){return play}};let k=0;while(B.some(b=>!b)){low.innerHTML='';if(!k||!voEnd)k?title(L.q):setQ(L.q);msg(`点一块空地！已经建好 ${B.filter(Boolean).length} / 10`);const [p,ok]=signal();okk=ok;play=1;sel=-1;const i=await alive(run,p),Q=Qs[0];
  const o=shuf([Q.a,...Q.x]);low.innerHTML=`<div class="opts o3">${o.map(t=>`<button>${t}</button>`).join('')}</div>`;setQ(Q.q);msg(`建造：${L.blds[i][1]}`);const b=[...low.querySelectorAll('button')];const j=await alive(run,new Promise(r=>b.forEach((z,q)=>z.onclick=()=>r(q))));b.forEach(z=>z.disabled=true);b[o.indexOf(Q.a)].classList.add('y');Qs.shift();
  if(o[j]===Q.a){B[i]=1;sel=-1;sfx('good');k++;prog(k,N);msg(Q.why);await pause(run,Q.why)}else{miss++;Qs.push(Q);b[j].classList.add('n');sfx('bad');msg(Q.why);await pause(run,Q.why);await alive(run,say(L.no))}k=Math.max(k,1);sel=-1}
 pl._s=null;low.innerHTML='';fin=1;title('未来城市亮起来了！');sfx('win');confetti();msg('');await pause(run,L.end);await alive(run,wait(900));return Math.ceil(miss*.6)}
};
/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
