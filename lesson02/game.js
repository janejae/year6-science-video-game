{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=a=>a[Math.random()*a.length|0];
let RUN=0,cur=0,save={s:{},mus:1,voc:1};
try{Object.assign(save,JSON.parse(localStorage.getItem('rentidamaoxian')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('rentidamaoxian',JSON.stringify(save))}catch(e){}};
// 等待后若玩家已离开本关，就永远停在这里
const alive=async(run,p)=>{const v=await p;if(run!==RUN)await new Promise(()=>{});return v};

/* ---------- 声音 ---------- */
let ac,mg,sg,step=0,nextT=0;const vo=new Audio();vo.preload='auto';let voEnd=null;
function audio(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);sg=ac.createGain();sg.gain.value=.5;sg.connect(ac.destination);nextT=ac.currentTime+.1;setInterval(music,120)}
 if(ac.state!=='running')ac.resume().catch(()=>{});unlock();duck()}
const duck=()=>{if(mg)mg.gain.setTargetAtTime(!save.mus||document.hidden?0:voEnd?.05:.15,ac.currentTime,.15)};
function tone(f,t,d,type,g,to,slide){const o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.012);e.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(e).connect(to);o.start(t);o.stop(t+d+.05)}
const N=n=>440*2**((n-69)/12);
const CH=[[48,64,67,72],[45,60,64,69],[41,57,60,65],[43,59,62,67]],MEL=[76,0,79,0,81,79,76,0,72,0,74,76,74,0,0,0,77,0,81,0,84,81,79,0,79,77,76,74,72,0,74,0];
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
const rbc=(x,y,s,r=0)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${el(0,0,40,27,'#e23b50')}${el(0,-3,24,13,'#b9253f')}${ln('M-28-10q10-12 26-13','#ff9a9a',5)}</g>`;
const neu=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})">${[0,51,103,154,206,257,309].map(a=>`<g transform="rotate(${a})">${ln('M20 0Q50-12 76 6T120 0M52-3l16-20','currentColor',8)}</g>`).join('')}<circle r="32" fill="${c}"/><circle r="12" fill="#ffe28a"/></g>`;
$('.hero').insertAdjacentHTML('afterbegin',svg('0 0 1200 560',`<defs><linearGradient id="h0" x1="0" x2="1"><stop stop-color="#f0526c"/><stop offset=".55" stop-color="#ff7f6b"/><stop offset="1" stop-color="#ffb27a"/></linearGradient><radialGradient id="h1" cx=".68" cy=".5" r=".5"><stop stop-color="#fff0c2"/><stop offset="1" stop-color="#ffcf8f" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="560" fill="url(#h0)"/><rect width="1200" height="560" fill="url(#h1)"/>
${pa('M0 0h1200v70q-90 60-190 26T800 90 600 76 400 104 190 84 0 120z','#d93a5c')}${pa('M0 0h1200v30q-110 48-220 16T760 52 540 36 330 60 130 42 0 66z','#b8294b')}
${pa('M0 560V452q120-54 240-10t230-14 230 12 240-20 260 22v118z','#e2476a')}${pa('M0 560v-62q140-40 280 0t280-6 300 6 340-12v74z','#b8294b')}
${ln('M60 520q60-40 60-90M1130 520q-50-50-30-110','#ff8fa0',14)}${rbc(640,170,.8,-18)}${rbc(1110,150,1.1,20)}${rbc(560,400,1,14)}${rbc(1010,420,.7,-30)}${rbc(470,130,.5,30)}${rbc(1160,330,.6)}${rbc(330,470,.7,-12)}${rbc(700,500,.6,8)}
${[[610,270,9],[540,220,6],[1090,260,8],[960,120,7],[420,330,7],[1040,330,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7"/>`).join('')}`,'class="bg" preserveAspectRatio="xMidYMid slice"')+ship());
const POS=[[11,62],[30.5,40],[50,64],[69.5,40],[89,62]],path='M110 186C200 186 215 120 305 120S400 192 500 192 600 120 695 120 800 186 890 186';
const lands=[
`<rect width="1000" height="300" fill="#b8294b"/>${pa('M0 90q120-60 260-20t260-10 260 10 220-30v260H0z','#d93a5c')}${pa('M0 236q150-40 300-6t330-10 370 10v70H0z','#8f1f42')}${[[60,262],[250,250],[590,262],[800,250],[960,264]].map(([x,y])=>ln(`M${x} ${y+40}q-14-40-4-70M${x} ${y+40}q10-30 26-44`,'#f26a83',12)+`<circle cx="${x-4}" cy="${y-32}" r="12" fill="#ffb3a7"/><circle cx="${x+27}" cy="${y-6}" r="9" fill="#ffd9a0"/>`).join('')}`,
`<rect width="1000" height="300" fill="#0d4a66"/>${pa('M0 100q160-50 320-14t320-16 360 10v220H0z','#12607f')}<g color="#2a86a8">${neu(150,66,.6,'#4fd1ff')}${neu(420,250,.7,'#4fd1ff')}${neu(610,60,.55,'#ff9d3c')}${neu(930,90,.6,'#4fd1ff')}${neu(780,262,.6,'#ff9d3c')}</g>${pa('M0 260q170-26 340-4t330-6 330 6v44H0z','#083448')}`];
function map(){$$('.world').forEach((w,k)=>{w.querySelectorAll('svg.land,.node').forEach(n=>n.remove());
 w.insertAdjacentHTML('afterbegin',svg('0 0 1000 300',lands[k]+ln(path,'#fff',9,'opacity=".75" stroke-dasharray="3 20"'),'class="land" preserveAspectRatio="none"'));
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

const DECO=[svg('0 0 1000 700',`${pa('M0 0h1000v40q-110 50-230 14T540 50 300 34 0 66z','#ff9c8a','opacity=".55"')}${pa('M0 700V560q130-60 270-14t250-10 240 6 240-30v188z','#ffab98','opacity=".6"')}${pa('M0 700v-70q160-44 330-4t330-6 340 0v80z','#f7836f','opacity=".6"')}<g opacity=".35">${rbc(70,190,.8,-20)}${rbc(935,250,1,24)}${rbc(890,480,.6,-14)}${rbc(110,470,.55,18)}</g>`,'preserveAspectRatio="xMidYMid slice"'),
svg('0 0 1000 700',`<g color="#2a86a8" opacity=".45">${neu(80,180,.8,'#4fd1ff')}${neu(940,300,.9,'#4fd1ff')}${neu(130,520,.6,'#ff9d3c')}${neu(860,590,.6,'#ff9d3c')}</g>${pa('M0 700v-60q170-40 340-6t330-4 330 0v70z','#062d40')}`,'preserveAspectRatio="xMidYMid slice"')];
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
function intro(cs,L){return new Promise(done=>{const T=$('#talk');let k=0;const run=RUN;
 const end=()=>{T.classList.remove('on');hush();done()};
 const draw=()=>{const c=cs[k];T.querySelector('.fit').innerHTML=c.art==='robot'?ship():ART[c.art]();const s=T.querySelector('.fit>svg');s.classList.remove('ship');
  if(c.hl){s.classList.add('dim');c.hl.split(',').forEach(p=>{const g=s.querySelector(`[data-p="${p}"]`);g.classList.add('hl')});c.hl.split(',').forEach(p=>pin(s,p))}else s.querySelectorAll('.part').forEach(g=>pin(s,g.dataset.p));
  T.querySelector('.bubble div').textContent=c.t;$('#tkPrev').style.visibility=k?'visible':'hidden';$('#tkNext').textContent=k===cs.length-1?'开始游戏':'下一页';
  const at=k;say(c.t).then(async full=>{if(!full)return;await wait(900);if(run===RUN&&T.classList.contains('on')&&k===at&&k<cs.length-1&&!voEnd){k++;draw()}})};
 $('#tkNext').onclick=()=>{sfx('tap');if(k===cs.length-1)end();else{k++;draw()}};$('#tkPrev').onclick=()=>{sfx('tap');k--;draw()};$('#skip').onclick=()=>{sfx('tap');end()};
 T.classList.add('on');draw()})}
// 器官名称标签
const PIN={testis:[80,324,200,324],penis:[480,150,318,150],ovary:[92,292,118,232],tube:[470,34,440,72],uterus:[300,28,300,70],vagina:[450,400,330,390],brain:[348,60,262,78],cord:[334,170,220,206],nerves:[72,442,150,470]};
function pin(s,p){const [x,y,tx,ty]=PIN[p]||[];if(!x||s.querySelector(`.pin[data-k="${p}"]`))return;const n=s.querySelector(`[data-p="${p}"]`).dataset.n,w=n.length*22+24;
 s.insertAdjacentHTML('beforeend',`<g class="pin" data-k="${p}" pointer-events="none"><path d="M${x} ${y}L${tx} ${ty}" stroke="#32204a" stroke-width="3"/><circle cx="${tx}" cy="${ty}" r="5" fill="#32204a"/><rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" rx="18"/><text x="${x}" y="${y+7}" text-anchor="middle">${n}</text></g>`)}
function result(L,st){sfx(st?'win':'bad');if(st)confetti();const all=nextLevel()<0,b=$('#res .box'),last=cur===LEVELS.length-1;
 b.innerHTML=`${robot()}<h2>${st?(all&&last?'人体小博士诞生！':['','完成啦！','真棒！','完美通关！'][st]):'再挑战一次！'}</h2><div class="stars">${[1,2,3].map(n=>star(n<=st)).join('')}</div><p>${st?(all&&last?FINAL:L.recap):L.lose}</p><div class="row">${st&&!last?'<button class="big" id="rn">下一关</button>':''}<button class="big ${st&&!last?'alt':''}" id="ra">再玩一次</button><button class="big alt" id="rm">地图</button></div>`;
 $('#res').classList.add('on');say(st?(all&&last?FINAL:L.recap):L.lose);
 if($('#rn'))$('#rn').onclick=()=>start(cur+1);$('#ra').onclick=()=>start(cur);$('#rm').onclick=home}

/* ---------- 六种玩法 ---------- */
const G={
async spot(L,run){let miss=0;const qs=L.qs[0].art==='nerve'?shuf(L.qs):[...shuf(L.qs.slice(0,2)),...shuf(L.qs.slice(2))];
 for(let k=0;k<qs.length;k++){const Q=qs[k];prog(k,qs.length);
  if(!k||qs[k-1].art!==Q.art)stage(ask('')+`<div class="fit play">${ART[Q.art]()}</div><div id="msg">${L.goal}</div>`);
  const s=$('#stage .fit>svg');s.removeAttribute('aria-hidden');$('.ask span').textContent=Q.q;bindSay(Q.q);say(Q.q);let bad=0;
  await alive(run,new Promise(ok=>s.querySelectorAll('.part').forEach((g,j)=>{g.setAttribute('tabindex',0);g.setAttribute('role','button');g.setAttribute('aria-label','部位'+(j+1));
   const hit=async()=>{if(!ok)return;if(g.dataset.p===Q.p){const f=ok;ok=null;sfx('good');g.classList.add('good');pin(s,Q.p);const w=pick(PRAISE);$('#msg').textContent=`${w}${g.dataset.n}！`;await say(w);await wait(save.voc?250:1100);g.classList.remove('good');s.querySelectorAll('.pin').forEach(p=>p.remove());f()}
    else{sfx('bad');bad++;if(bad===1)miss++;g.classList.remove('bad');void g.getBoundingClientRect();g.classList.add('bad');const w=pick(OOPS);$('#msg').textContent=`这是${g.dataset.n}。${w}`;if(!voEnd)say(w);if(bad>1)s.querySelector(`[data-p="${Q.p}"]`).classList.add('good')}};
   g.onclick=hit;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hit()}}})))}
 prog(1,1);return miss},

swim(L,run){return new Promise(done=>{stage(`<canvas id="cv" tabindex="0" aria-label="受精大冲刺"></canvas><div id="msg">${L.goal}</div>`);
 const cv=$('#cv'),g=cv.getContext('2d');let W,H,x=.5,tx=.5,d=0,hits=0,got=0,slow=0,last=0,zone=-1,end=0,flash=0,keyL=0,keyR=0,T=0;const items=[];
 for(let q=.05;q<.95;q+=.021){const n=items.length;items.push({d:q,x:.12+Math.random()*.76,bad:n%5===2||n%5===4,on:1})}
 const rivals=Array.from({length:7},(_,i)=>({x:.12+i*.127,off:.02+Math.random()*.1,v:.78+Math.random()*.16,p:Math.random()*6}));
 const size=()=>{const r=cv.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*q;cv.height=H*q;g.setTransform(q,0,0,q,0,0)};size();const onR=()=>{if(run===RUN)size();else removeEventListener('resize',onR)};addEventListener('resize',onR);
 const wid=q=>q<.2?.56:q<.62?.56+Math.min(1,(q-.2)/.07)*.38-(q>.55?(q-.55)/.07*.4:0):.54;
 const cen=q=>.5+Math.sin(q*26)*(1-wid(q))*.46;
 const mv=e=>{const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width};cv.onpointerdown=mv;cv.onpointermove=mv;
 const kd=e=>{if(run!==RUN||end>1){removeEventListener('keydown',kd);removeEventListener('keyup',ku);return}if(e.key==='ArrowLeft')keyL=1;if(e.key==='ArrowRight')keyR=1},ku=e=>{if(e.key==='ArrowLeft')keyL=0;if(e.key==='ArrowRight')keyR=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
 const COL=[['#ffc0c4','#e2476a'],['#ffd9cf','#d93a5c'],['#ffcfe0','#b8377a']];
 const sp=(px,py,s,c,me,t)=>{g.save();g.translate(px,py);g.scale(s,s);g.lineCap='round';g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.moveTo(0,14);for(let i=1;i<=9;i++)g.lineTo(Math.sin(t*14-i*.9)*i*1.1,14+i*7);g.stroke();g.fillStyle=c;g.beginPath();g.ellipse(0,0,14,20,0,0,7);g.fill();g.fillStyle='#ffffff80';g.beginPath();g.ellipse(-5,-7,4,7,.3,0,7);g.fill();if(me){g.fillStyle='#fff';g.beginPath();g.arc(-5,-3,4.5,0,7);g.arc(6,-3,4.5,0,7);g.fill();g.fillStyle='#1d1b4c';g.beginPath();g.arc(-5,-4,2.4,0,7);g.arc(6,-4,2.4,0,7);g.fill()}g.restore()};
 const S=1.55; // 每屏显示的路程 = 1/ (S*…)
 const Y=(q,py)=>py-(q-d)*H*S*4;
 function frame(t){if(run!==RUN||!cv.isConnected)return;t/=1000;const dt=Math.min(.04,last?t-last:.016);last=t;T=t;const py=H*.76,px0=x*W;
  if(!end){if(keyL)tx-=dt*1.1;if(keyR)tx+=dt*1.1;slow=Math.max(0,slow-dt);d+=dt*(slow?.013:.031);const c=cen(d),w=wid(d)/2-.05;tx=Math.max(0,Math.min(1,tx));x+=(tx-x)*Math.min(1,dt*9);x=Math.max(c-w,Math.min(c+w,x));
   const z=d<.2?0:d<.62?1:2;if(z!==zone){zone=z;say(L.zones[z][1])}prog(d,1);
   for(const o of items){if(!o.on)continue;const ox=(cen(o.d)+(o.x-.5)*(wid(o.d)-.14))*W,oy=Y(o.d,py);if(Math.hypot(ox-px0,oy-py)<(o.bad?33:36)){o.on=0;if(o.bad){hits++;slow=1.1;flash=.35;sfx('bad')}else{got++;sfx('coin')}}}
   if(d>=1){end=.001;sfx('win');say(L.win).then(async()=>{await wait(700);if(run===RUN)done(hits<=2?0:hits<=5?2:4)})}}
  else{end+=dt;x+=(.5-x)*dt*4}
  // 画面
  g.fillStyle=COL[Math.max(zone,0)][1];g.fillRect(0,0,W,H);
  g.beginPath();for(let y=-10;y<=H+10;y+=12){const q=d+(py-y)/(H*S*4);g.lineTo((cen(q)-wid(q)/2)*W+Math.sin(q*190)*5,y)}for(let y=H+10;y>=-10;y-=12){const q=d+(py-y)/(H*S*4);g.lineTo((cen(q)+wid(q)/2)*W+Math.sin(q*170)*5,y)}g.closePath();g.fillStyle=COL[Math.max(zone,0)][0];g.fill();g.strokeStyle='#ffffffb0';g.lineWidth=7;g.stroke();
  for(const o of items){if(!o.on)continue;const oy=Y(o.d,py);if(oy<-40||oy>H+40)continue;const ox=(cen(o.d)+(o.x-.5)*(wid(o.d)-.14))*W;
   if(o.bad){g.fillStyle='#8f9a4a';g.beginPath();for(let a=0;a<6.3;a+=.35){const r=21+Math.sin(a*4+t*3)*3;g.lineTo(ox+Math.cos(a)*r,oy+Math.sin(a)*r)}g.fill();g.fillStyle='#c3cf77';g.beginPath();g.ellipse(ox-6,oy-8,7,4,-.5,0,7);g.fill();g.strokeStyle='#4d5522';g.lineWidth=3;g.beginPath();g.moveTo(ox-9,oy+1);g.lineTo(ox-4,oy+3);g.moveTo(ox+9,oy+1);g.lineTo(ox+4,oy+3);g.moveTo(ox-5,oy+11);g.quadraticCurveTo(ox,oy+7,ox+5,oy+11);g.stroke()}
   else{const r=15+Math.sin(t*5+o.d*90)*1.5;g.fillStyle='#ffffff90';g.beginPath();g.arc(ox,oy,r+6,0,7);g.fill();g.fillStyle='#ffc93c';g.beginPath();g.arc(ox,oy,r,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(ox+3,oy-10);g.lineTo(ox-6,oy+2);g.lineTo(ox,oy+2);g.lineTo(ox-3,oy+10);g.lineTo(ox+6,oy-2);g.lineTo(ox,oy-2);g.fill()}}
  rivals.forEach((r,i)=>{const q=end?1-.008-(i%3)*.012:d+r.off*.55*Math.sin(t*.35+r.p)-.03,yy=Y(q,py)+(end?40:0);if(yy>-50&&yy<H+60)sp((cen(q)+(r.x-.5)*(wid(q)-.16))*W,yy,.72,'#a9b4f0',0,t+r.p)});
  const ey=Y(1.035,py);if(ey>-130){const R=Math.min(80,W*.17),ex=cen(1)*W;const gl=end?1+Math.sin(end*9)*.05:1;g.fillStyle=end?'#fff6a0':'#ffe28a80';g.beginPath();g.arc(ex,ey,R*1.25*gl,0,7);g.fill();g.fillStyle='#ffd566';g.beginPath();g.arc(ex,ey,R*gl,0,7);g.fill();g.fillStyle='#fff6d2';g.beginPath();g.arc(ex,ey,R*.82*gl,0,7);g.fill();g.fillStyle='#ff9c8f';g.beginPath();g.arc(ex,ey,R*.28,0,7);g.fill();if(end){const k=Math.min(1,end*1.4);sp(px0+(ex-px0)*k,py+(ey+R*.3-py)*k,1.1*(1-k*.5),'#4a5fe0',1,t)}}
  if(!end)sp(x*W,py,1.12,slow?'#8a8fb5':'#4a5fe0',1,t);
  if(flash>0){flash-=dt;g.fillStyle=`rgba(120,20,50,${flash})`;g.fillRect(0,0,W,H)}
  g.font='900 19px "Noto Sans SC",sans-serif';const lab=(s,lx,al)=>{const w=g.measureText(s).width+26;g.fillStyle='#ffffffe8';g.beginPath();g.roundRect(al?W-w-12:lx,12,w,36,18);g.fill();g.fillStyle='#32204a';g.fillText(s,al?W-w+1:lx+13,37)};lab(end?'受精成功！':'现在：'+L.zones[Math.max(zone,0)][0],12);lab('能量 '+got,0,1);
  requestAnimationFrame(frame)}
 cv.focus({preventScroll:true});requestAnimationFrame(frame)})},

async divide(L,run){let miss=0;const ns=[1,2,4,8,16],pts=[[520,120],[470,66],[410,74],[352,112],[300,150]];
 stage(`<div class="duo"><div class="fit">${ART.female()}</div><button aria-label="点一下" id="tapc">${svg('-30 -30 260 260','<g id="cc"></g><circle id="ring" cx="100" cy="100" r="88"/>')}</button></div><div id="msg">${L.goal}</div>`);
 const mk=$('.duo .fit svg');mk.insertAdjacentHTML('beforeend','<g id="mk"></g>');
 const place=k=>{$('#mk').innerHTML=`<g transform="translate(${pts[k][0]-34},${pts[k][1]-34}) scale(.34)">${cell(ns[k])}</g>`;$('#cc').innerHTML=cell(ns[k])};place(0);
 for(let k=0;k<4;k++){prog(k,5);const sp=1700-k*170,t0=performance.now();
  await alive(run,new Promise(ok=>{let R=2,go=1,cool=0;const f=t=>{if(run!==RUN||!go)return;const p=((t-t0)%sp)/sp;R=1.45-p*.75;const r=$('#ring');r.setAttribute('r',88*R);r.style.stroke=Math.abs(R-1)<.13?'#12a55b':'#32204a';requestAnimationFrame(f)};requestAnimationFrame(f);
   const hit=()=>{if(!go||performance.now()<cool)return;if(Math.abs(R-1)<.15){go=0;removeEventListener('keydown',kk);sfx('split');ok()}else{miss++;cool=performance.now()+350;sfx('bad');$('#msg').textContent=R>1?'太早啦，等光圈贴上细胞再点！':'慢了一点点，再来！';const c=$('#tapc');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}};
   const kk=e=>{if(run!==RUN)return removeEventListener('keydown',kk);if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)hit()}};addEventListener('keydown',kk);$('#tapc').onpointerdown=hit}));
  place(k+1);$('#msg').textContent=`${ns[k]}个变${ns[k+1]}个！`;await alive(run,wait(450))}
 // 着床
 prog(4,5);stage(`<button class="fit" aria-label="点一下，让它着床" id="tapc">${svg('0 0 600 400',`<path d="M0 0h600v400H0z" fill="#ffd9d6"/><path d="M0 400V318q50-26 100 0t100 0 100 0 100 0 100 0 100 0v82z" fill="#e8456b"/><path id="tg" d="" fill="#ffe28a"/><path d="M0 0h600v34q-50 26-100 0t-100 0-100 0-100 0-100 0T0 34z" fill="#e8456b"/><g id="mk"></g>`)}</button><div id="msg">${L.land}</div>`);say(L.land);
 const gx=170+Math.random()*260;$('#tg').setAttribute('d',`M${gx-74} 322q18-24 50-20t50 0 48 20q-20 34-74 34t-74-34z`);
 await alive(run,new Promise(ok=>{let x=300,go=1,cool=0;const t0=performance.now();const f=t=>{if(run!==RUN||!go)return;x=300+Math.sin((t-t0)/900)*230;$('#mk').innerHTML=`<g transform="translate(${x-50},${96+Math.sin(t/260)*10}) scale(.5)">${cell(16)}</g>`;requestAnimationFrame(f)};requestAnimationFrame(f);
  const hit=async()=>{if(!go||performance.now()<cool)return;if(Math.abs(x-gx)<58){go=0;removeEventListener('keydown',kk);for(let y=96;y<244;y+=9){$('#mk').innerHTML=`<g transform="translate(${x-50},${y}) scale(.5)">${cell(16)}</g>`;await wait(16)}sfx('good');$('#msg').textContent='着床成功！';prog(1,1);await say(L.win);await wait(400);ok()}else{miss++;cool=performance.now()+400;sfx('bad');$('#msg').textContent='还没对准发亮的地方，再试一次！'}};
  const kk=e=>{if(run!==RUN)return removeEventListener('keydown',kk);if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)hit()}};addEventListener('keydown',kk);$('#tapc').onpointerdown=hit}));
 return miss},

async sort(L,run){let miss=0,whyP=0,whyOn=0,combo=0,q=[];while(q.length<L.count)q.push(...shuf(L.items));q=q.slice(0,L.count);
 const bin=(b,k)=>`<button class="bin" data-k="${k}" style="background:${b.c}">${icon(b.i)}<span>${b.n}</span>${b.s?`<small>${b.s}</small>`:''}</button>`;
 stage(`<div class="sort">${bin(L.left,0)}<div id="slot"></div>${bin(L.right,1)}</div><div id="msg">${L.goal}</div>`);
 for(let k=0;k<q.length;k++){prog(k,q.length);const [n,ic,side]=q[k];$('#slot').innerHTML=`<div class="card pop">${icon(ic)}${n}<div class="time"><i></i></div></div>`;const c=$('#slot .card');if(!voEnd||voEnd!==whyOn)say(n);let first=1;
  await alive(run,new Promise(ok=>{let on=1,x0=null,left=10,last=0;const bar=c.querySelector('i');
   const tick=t=>{if(run!==RUN||!on)return;if(last&&left>0){left-=Math.min(.1,(t-last)/1000);bar.style.width=Math.max(0,left*10)+'%';if(left<=0)$('#msg').textContent='慢慢想，不着急！'}last=t;requestAnimationFrame(tick)};requestAnimationFrame(tick);
   const go=async s=>{if(!on)return;c.classList.remove('pop');if(s===side){on=0;off();combo=first?combo+1:0;sfx('good');c.classList.add('fly');const b=$(`.bin[data-k="${s}"]`),r=b.getBoundingClientRect(),m=c.getBoundingClientRect();c.style.transform=`translate(${r.left+r.width/2-m.left-m.width/2}px,${r.top+r.height/2-m.top-m.height/2}px) scale(.3)`;c.style.opacity=0;b.classList.add('on');$('#msg').textContent=combo>2?`连对${combo}个，太神啦！`:'答对啦！';await wait(420);b.classList.remove('on');ok()}
    else{if(first)miss++;first=0;combo=0;sfx('bad');c.style.transform='';c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');$('#msg').textContent=L.why[side];whyP=say(L.why[side]);whyOn=voEnd}};
   c.onpointerdown=e=>{x0=e.clientX;c.classList.remove('pop','shake');try{c.setPointerCapture(e.pointerId)}catch(_){}};c.onpointermove=e=>{if(x0===null||!on)return;const dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`};
   c.onpointerup=c.onpointercancel=e=>{if(x0===null||!on)return;const dx=e.clientX-x0;x0=null;if(e.type==='pointerup'&&Math.abs(dx)>60)go(dx<0?0:1);else c.style.transform=''};
   const kk=e=>{if(run!==RUN)return off();if(e.key==='ArrowLeft')go(0);if(e.key==='ArrowRight')go(1)},off=()=>removeEventListener('keydown',kk);addEventListener('keydown',kk);
   $$('.bin').forEach(b=>b.onclick=()=>go(+b.dataset.k))}))}
 prog(1,1);await alive(run,whyP);return miss},

async order(L,run){let miss=0;for(let r=0;r<L.rounds.length;r++){const R=L.rounds[r],n=R.items.length;
 const oc=i=>`${icon(i[1])}${i[2]?`<em>${i[2]}</em>`:''}<span>${i[0]}</span>`,hide=i=>/^第/.test(i[2]||'')?[i[0],i[1]]:i;
 let idx;do idx=shuf(R.items.map((_,i)=>i));while(idx.every((v,i)=>v===i));
 stage(ask(R.q)+`<div class="slots">${R.items.map((_,i)=>`<div class="slot">${i+1}</div>`).join('')}</div><div id="msg">${L.goal}</div><div class="deck">${idx.map(i=>`<button class="oc" data-i="${i}">${oc(hide(R.items[i]))}</button>`).join('')}</div>`);bindSay(R.q);say(R.q);
 let k=0;await alive(run,new Promise(ok=>$$('.deck .oc').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===k){sfx('good');b.classList.add('gone');const s=$$('.slot')[k];s.classList.add('full');s.innerHTML=`<div class="oc pop">${oc(R.items[i])}</div>`;k++;prog(r*n+k,L.rounds.length*n);$('#msg').textContent=k<n?'对！接下来呢？':'顺序全对！';if(k===n)ok()}
   else{miss++;sfx('bad');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('#msg').textContent=k?`想一想：“${R.items[k-1][0]}”之后是什么？`:'想一想：最先发生的是什么？';nudge()}})));
 await alive(run,wait(350));for(const s of $$('.slot')){s.classList.add('lit');sfx(L.spark?'zap':'coin');await alive(run,wait(L.spark?260:200));s.classList.remove('lit')}
 await alive(run,say(pick(PRAISE)));await alive(run,wait(500))}return miss},

async quiz(L,run){const N=12;let hp=N,life=3,qs=shuf(QUIZ).slice(0,N+2),miss=0;
 for(let k=0;k<qs.length&&hp>0;k++){const Q=qs[k],o=shuf([Q.a,...Q.x]);prog(N-hp,N);
  stage(`<div class="arena"><div><div class="hearts" aria-label="剩下${life}颗心">${[1,2,3].map(n=>heart(n<=life)).join('')}</div><div class="art">${robot()}</div></div><div><div class="hp"><i style="width:${hp/N*100}%"></i></div><div class="art" id="mo">${ART.monster()}</div></div></div>${ask(Q.q)}<div class="opts">${o.map(t=>`<button>${t}</button>`).join('')}</div><div id="msg"></div>`);bindSay(Q.q);say(Q.q);
  const right=await alive(run,new Promise(ok=>$$('.opts button').forEach(b=>b.onclick=()=>{const y=b.textContent===Q.a;$$('.opts button').forEach(z=>{z.disabled=true;if(z.textContent===Q.a)z.classList.add('y')});if(!y)b.classList.add('n');ok(y)})));
  if(right){hp--;sfx('zap');sfx('good');$('#mo').classList.add('hit');$('.hp i').style.width=hp/N*100+'%';const w=pick(PRAISE);$('#msg').textContent=w;await alive(run,say(w));await alive(run,wait(save.voc?200:900))}
  else{miss++;life--;sfx('bad');$$('.hearts svg').forEach((h,i)=>h.classList.toggle('no',i>=life));$('#msg').innerHTML='<button class="big" id="nx">继续</button>';$('.ask span').textContent=Q.why;bindSay(Q.why);say(Q.why);await alive(run,new Promise(ok=>$('#nx').onclick=ok));if(life<=0)return -1}}
 prog(1,1);await alive(run,say(L.win));return miss}};

/* ---------- 彩纸 ---------- */
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const col=['#ffc93c','#ff6f61','#4fd1ff','#12a594','#a987e0'],p=Array.from({length:110},(_,i)=>({x:innerWidth*(i%2?.1:.9),y:innerHeight*.75,vx:(i%2?1:-1)*(2+Math.random()*9),vy:-8-Math.random()*13,r:Math.random()*6,c:col[i%5]}));let n=0;
 (function f(){g.clearRect(0,0,c.width,c.height);if(++n>170)return;for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.32;q.vx*=.985;q.r+=.15;g.save();g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-6,-4,12,8);g.restore()}requestAnimationFrame(f)})()}
map();pack('c').catch(()=>{});pack('p'+Math.max(0,nextLevel())).catch(()=>{});
// 新版本发布时保留所在关卡
window.claude?.hot?.snapshot?.(()=>({cur,playing:$('#play').classList.contains('on')}));
window.claude?.hot?.ready?.(d=>{if(d&&d.playing)start(d.cur|0)});
}
