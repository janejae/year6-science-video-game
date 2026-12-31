// 全部插图都是自己画的 SVG
const S='stroke-linecap="round" stroke-linejoin="round"';
const svg=(vb,inner,extra='')=>`<svg viewBox="${vb}" ${extra} aria-hidden="true">${inner}</svg>`;
const el=(cx,cy,rx,ry,f,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x}/>`;
const ln=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${S} ${x}/>`;
const pa=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;

const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gU" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff9aa8"/><stop offset="1" stop-color="#e8456b"/></linearGradient>
<linearGradient id="gUi" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd9d6"/><stop offset="1" stop-color="#ff9fae"/></linearGradient>
<radialGradient id="gO" cx=".35" cy=".3"><stop stop-color="#efe2ff"/><stop offset="1" stop-color="#a987e0"/></radialGradient>
<radialGradient id="gE" cx=".35" cy=".3"><stop stop-color="#fffbe0"/><stop offset=".7" stop-color="#ffe28a"/><stop offset="1" stop-color="#f7b94c"/></radialGradient>
<radialGradient id="gC" cx=".35" cy=".3"><stop stop-color="#ffe7df"/><stop offset="1" stop-color="#ff9c8f"/></radialGradient>
<radialGradient id="gW" cx=".4" cy=".35"><stop stop-color="#d9fbff"/><stop offset="1" stop-color="#6cc9de"/></radialGradient>
<linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7fe0ff"/><stop offset="1" stop-color="#1f8fd0"/></linearGradient>
<linearGradient id="gM" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#cfdcec"/></linearGradient>
<linearGradient id="gS" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe0c4"/><stop offset="1" stop-color="#f7b48d"/></linearGradient>
<linearGradient id="gH" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2f8fb0"/><stop offset="1" stop-color="#175a7d"/></linearGradient>
<radialGradient id="gBr" cx=".35" cy=".3"><stop stop-color="#ffc4d2"/><stop offset="1" stop-color="#f0648c"/></radialGradient>
<radialGradient id="gY"><stop stop-color="#fffbd0"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
</defs></svg>`;

// 科学小博士
const robotIn=`<g class="rb">
${el(100,232,52,8,'#0003')}
<g class="arm l">${ln('M58 158Q36 168 34 190','#cfdcec',13)}<circle cx="34" cy="192" r="10" fill="#7fe0ff"/></g>
<g class="arm r">${ln('M142 158Q166 150 172 126','#cfdcec',13)}<circle cx="172" cy="122" r="10" fill="#7fe0ff"/></g>
<rect x="58" y="138" width="84" height="86" rx="34" fill="url(#gM)"/>${pa('M112 138h0q30 0 30 34v18q0 34-34 34h-8q26-14 24-50 0-26-12-36z','#b4c6dc','opacity=".5"')}
<circle cx="100" cy="180" r="13" fill="#ffc93c"/>${pa('M103 170l-9 12h6l-3 9 9-12h-6z','#fff')}
<path d="M100 20V6" stroke="#1f8fd0" stroke-width="5"/><circle class="bulb" cx="100" cy="8" r="9" fill="#ffc93c"/>
<ellipse cx="100" cy="82" rx="72" ry="64" fill="url(#gB)"/>${pa('M50 48q18-24 46-24-34 10-44 40z','#fff','opacity=".55"')}
<circle cx="28" cy="84" r="11" fill="#1f8fd0"/><circle cx="172" cy="84" r="11" fill="#1f8fd0"/>
<rect x="44" y="50" width="112" height="72" rx="35" fill="#fff"/>
<g class="eyes"><ellipse cx="78" cy="82" rx="10" ry="13" fill="#2b2440"/><ellipse cx="122" cy="82" rx="10" ry="13" fill="#2b2440"/><circle cx="82" cy="77" r="4" fill="#fff"/><circle cx="126" cy="77" r="4" fill="#fff"/></g>
${el(60,100,8,5,'#ffb3c1')}${el(140,100,8,5,'#ffb3c1')}
<path class="mouth" d="M88 100q12 14 24 0z" fill="#e8456b"/></g>`;
const robot=()=>svg('0 0 200 244',robotIn,'class="robot"');
const P=(id,name,inner)=>`<g class="part" data-p="${id}" data-n="${name}">${inner}</g>`;
const at=(x,y,s,inner,r=0,c='')=>`<g transform="translate(${x},${y}) scale(${s}) rotate(${r},70,70)"><g class="${c}">${inner}</g></g>`;
const flip=i=>`<g transform="translate(140,0) scale(-1,1)">${i}</g>`;
const ci=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const INK='#2b2440';
const eye=(x,y,r=6)=>ci(x,y,r,INK)+ci(x+r*.3,y-r*.35,r*.36,'#fff');
const eyes2=(x,y,d,r=6)=>eye(x-d,y,r)+eye(x+d,y,r);
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n,i)).join('');
const blush=(x,y,d)=>el(x-d,y,6,4,'#ff8fa3','opacity=".65"')+el(x+d,y,6,4,'#ff8fa3','opacity=".65"');
const smile=(x,y,w=8)=>ln(`M${x-w} ${y}q${w} ${w} ${w*2} 0`,INK,3);
const spots=(a,c)=>a.map(([x,y,r=4])=>ci(x,y,r,c)).join('');
const IC={
heart:`<path d="M70 122C10 82 14 30 46 28q16 0 24 18 8-18 24-18c32 2 36 54-24 94z" fill="#e5484d"/>${ln('M34 50q2-10 12-12','#fff',7,'opacity=".7"')}`,
kid:`<path d="M24 136q0-38 46-38t46 38z" fill="#4dabf7"/><circle cx="70" cy="62" r="42" fill="#ffd9bd"/><path d="M27 62a43 43 0 0 1 86 0q-14-22-42-20T27 62z" fill="#4a2c3a"/>${eyes2(70,66,16,5.5)}${smile(70,82,10)}${blush(70,78,28)}`,
tree:`${el(70,134,40,5,'#0002')}${pa('M58 136q6-30 0-60h24q-6 30 2 60z','#8a5a3a')}${ci(70,46,34,'#40a34a')}${ci(40,60,24,'#51b848')}${ci(100,60,24,'#379140')}${ci(60,36,18,'#6fcf5a')}`,
sun:`${ring(10,a=>`<g transform="rotate(${a} 70 70)">${ln('M70 20V6','#ffb300',9)}</g>`)}${ci(70,70,38,'#ffd43b')}${eyes2(70,66,13,5)}${smile(70,78,9)}`,
cup:`${pa('M38 20h64v30q0 34-32 34T38 50z','#ffc93c')}${ln('M38 30H18q0 28 24 30M102 30h20q0 28-24 30','#ffc93c',8)}<rect x="62" y="82" width="16" height="24" fill="#e29a00"/><rect x="42" y="104" width="56" height="18" rx="6" fill="#8a5a3a"/>${ln('M50 28v22','#fff',7,'opacity=".7"')}`,
kidq:`<path d="M24 136q0-38 46-38t46 38z" fill="#ffc93c"/><circle cx="70" cy="66" r="38" fill="#ffd9bd"/><path d="M32 66a38 38 0 0 1 76 0q-14-20-38-18T32 66z" fill="#4a2c3a"/>${eyes2(70,70,14,5.500)}${ln('M62 88h16',INK,3.500)}<text x="116" y="42" text-anchor="middle" font-size="50" font-weight="900" fill="#7048e8">?</text>`,
};
const FT=`font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif"`;
const tag=(x,y,s,c='#fff',f='#32204a',z=22)=>{const w=[...s].reduce((a,q)=>a+(q.charCodeAt()<128?.6:1),0)*z+24;return `<g class="tag"><rect x="${x-w/2}" y="${y-z*.8}" width="${w}" height="${z*1.65}" rx="${z*.82}" fill="${c}"/><text x="${x}" y="${y+z*.38}" text-anchor="middle" font-size="${z}" font-weight="800" fill="${f}" ${FT}>${s}</text></g>`};
const arrow=(x1,y1,x2,y2,c='#32204a',w=7)=>{const a=Math.atan2(y2-y1,x2-x1),p=(t,l)=>`${x2-Math.cos(a+t)*l} ${y2-Math.sin(a+t)*l}`;return ln(`M${x1} ${y1}L${x2} ${y2}M${p(.5,20)}L${x2} ${y2}L${p(-.5,20)}`,c,w,'class="arr"')};
const SK='#ffd9bd',HR='#4a2c3a';
// 全身小人：arms/legs 是手和脚的位置
const man=o=>{const [a1,a2]=o.arms||[[36,84],[104,84]],[l1,l2]=o.legs||[[56,130],[84,130]],c=o.c||'#4dabf7',p=o.p||'#364fc7',h=o.h||HR,hx=o.hx||0;
 return `${ln(`M60 92Q${(60+l1[0])/2-2} 112 ${l1[0]} ${l1[1]}`,p,13)}${ln(`M80 92Q${(80+l2[0])/2+2} 112 ${l2[0]} ${l2[1]}`,p,13)}${el(l1[0]+5,l1[1]+3,11,6,'#e5484d')}${el(l2[0]+5,l2[1]+3,11,6,'#e5484d')}${ln(`M54 66L${a1[0]} ${a1[1]}`,c,11)}<rect x="48" y="58" width="44" height="42" rx="15" fill="${c}"/>${ln(`M86 66L${a2[0]} ${a2[1]}`,c,11)}${ci(a1[0],a1[1],7,SK)}${ci(a2[0],a2[1],7,SK)}<g transform="translate(${hx} 0)">${o.g?ln('M44 30q-14 8-10 26M96 30q14 8 10 26',h,9):''}${ci(70,34,26,SK)}<path d="M43 36a27 27 0 0 1 54 0q-8-13-26-12T43 36z" fill="${h}"/>${eyes2(o.look?76:70,38,9,4)}${o.sad?ln('M64 51q6-6 12 0',INK,2.6)+pa('M95 22q6 9 0 12-6-3 0-12z','#4dabf7'):smile(o.look?75:70,46,6)}${blush(o.look?74:70,45,16)}</g>`};
const finger=(x,y,r=0,s=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-150" y="-20" width="76" height="40" rx="8" fill="#4dabf7"/><rect x="-84" y="-16" width="34" height="32" fill="${SK}"/><rect x="-64" y="-24" width="40" height="48" rx="17" fill="${SK}"/>${ln('M-34-8H-8',SK,17)}${ln('M-36 10h12','#eab08e',4)}</g>`;
const TX=(x,y,s,z,f='#32204a',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="900" fill="${f}" ${FT}>${s}</text>`;
const sm=(i,x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${i}</g>`;


/* ---------- 建筑和实验用具 ---------- */
const f1=v=>Math.round(v*10)/10;
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const re=(x,y,w,h,f,r=4,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const BAM='#d9a441',BAD_='#a8741f',INKL='#32204a';
const hat=(x=70,y=34)=>pa(`M${x-28} ${y-4}a28 27 0 0 1 56 0z`,'#ffc93c')+re(x-34,y-8,68,8,'#f59f00',4)+re(x-5,y-32,10,24,'#ffe066',4);
const cyl=(x,y,w,h,c,d,o='')=>`<g ${o}>${re(x,y,w,h,c,3)}${re(x+w*.68,y,w*.32,h,d,3,'opacity=".45"')}${el(x+w/2,y+h,w/2,w*.13,c)}${el(x+w/2,y,w/2,w*.13,d)}</g>`;
const windows=(x,y,c,r,dx,dy,w,h,f)=>Array.from({length:c*r},(_,i)=>re(x+(i%c)*dx,y+(i/c|0)*dy,w,h,f,1)).join('');
const wavyL=(x,y,w,n,a,c,s=5)=>ln('M'+x+' '+y+Array.from({length:n*2},(_,i)=>`l${f1(w/n/2)} ${i%2?a:-a}`).join(''),c,s);
// 会改变的东西：v 从 0 到 1
const FX={
bottle:v=>{const n=Math.round(v*5);return `${el(70,131,24,4,'#0002')}${pa('M60 14h20v26q12 8 12 24v58q0 8-8 8H56q-8 0-8-8V64q0-16 12-24z','#c5f6fa','opacity=".85" stroke="#22b8cf" stroke-width="4"')}${re(58,6,24,12,'#e64980',4)}${[[60,121],[78,121],[69,109],[58,100],[80,102]].slice(0,n).map(([x,y],i)=>el(x,y,11,8.5,['#868e96','#adb5bd','#748094'][i%3],'stroke="#495057" stroke-width="2"')).join('')}${ln('M56 60v44','#fff',5,'opacity=".8"')}`},
cork:v=>`${ln(`M54 66L${f1(56-v*42)} 128M86 66L${f1(84+v*42)} 128`,'#e8b06a',7)}${ln(`M62 66L${f1(62-v*22)} 122M78 66L${f1(78+v*22)} 122`,'#c98f4b',6)}${re(28,30,84,42,'#d9a066',18)}${el(106,51,9,20,'#c08552')}${[[44,44],[62,56],[80,40],[52,62],[88,58]].map(([x,y])=>ci(x,y,3,'#a47148')).join('')}`,
skater:v=>{const d=v*25,hy=88+d,kx=v*20;return `${el(70,133,40,4,'#0002')}${ln(`M62 ${f1(hy)}L${f1(56-kx*.2)} ${f1((hy+122)/2)}L50 122M78 ${f1(hy)}L${f1(86+kx)} ${f1((hy+122)/2-2)}L88 122`,'#364fc7',13)}${re(38,120,26,9,'#e64980',4)}${re(78,120,26,9,'#e64980',4)}${ln('M36 131h32M76 131h32','#adb5bd',4)}<g transform="translate(${f1(v*4)},${f1(d)})">${ln('M52 66L22 78M88 66l30 6','#20c997',11)}${ci(20,79,7,SK)}${ci(120,73,7,SK)}${re(48,56,44,42,'#20c997',15)}${ci(70,34,25,SK)}<path d="M44 36a26 26 0 0 1 52 0q-8-13-26-12T44 36z" fill="${HR}"/>${eyes2(72,38,9,4)}${v>.6?smile(72,46,6):ln('M66 50q6-6 12 0',INK,2.6)}${blush(72,45,16)}</g>`},
grandpa:v=>`${el(66,133,36,4,'#0002')}<g transform="translate(-14,0)">${man({c:'#74c0fc',p:'#495057',h:'#dee2e6',arms:[[38,88],[106,82]],sad:v<.6})}${pa('M60 49q10 10 20 0-2 12-10 12t-10-12z','#dee2e6')}</g>${ln(`M94 80L${f1(94+v*34)} 130`,'#8a5a3a',7)}${ln('M84 80h18','#8a5a3a',8)}${ci(92,82,7,SK)}`,
phone:v=>{const y=v*52;return `${el(70,131,34,5,'#0002')}${re(40,120,60,11,'#dee2e6',5)}${re(64,f1(56+y),12,f1(66-y),'#adb5bd',3)}<g transform="translate(0,${f1(y)})">${re(46,2,48,66,'#343a40',8)}${re(51,8,38,52,'#74c0fc',3)}${ci(70,30,9,'#ffd43b')}${pa('M51 60q12-22 22-8 8-10 16 2v6z','#40c057')}${re(44,64,52,8,'#ced4da',4)}</g>`},
};
for(const k in FX)for(let i=0;i<=10;i++)IC[k+i]=FX[k](i/10);
Object.assign(IC,{
chairB:`${el(70,132,56,5,'#0002')}${ln('M34 14V128M106 14V128',BAM,10)}${ln('M32 22h76M32 42h76M32 60h76',BAM,8)}${ln('M22 74h96M22 86h96',BAD_,9)}${ln('M22 76V128M118 76V128',BAM,9)}${ln('M22 108h96',BAD_,7)}${[[34,42],[106,42],[34,74],[106,74]].map(([x,y])=>ln(`M${x-5} ${y-4}l10 8M${x+5} ${y-4}l-10 8`,'#fff3bf',3)).join('')}`,
rack:`${el(70,132,46,4,'#0002')}${ln('M34 34L24 128M34 34l12 94M106 34L94 128M106 34l12 94',BAM,7)}${ln('M12 34h116',BAD_,8)}${ln('M29 32l10 6M39 32l-10 6','#fff3bf',3)}`,
boxT:`${el(70,132,62,5,'#0002')}${re(8,86,124,44,'#f783ac',5)}${re(8,86,124,12,'#faa2c1',5)}${el(70,88,26,5,'#a61e4d')}${pa('M54 88q-6-26 14-22 4-14 16-2 10 12 2 24z','#fff')}${[30,58,86,114].map(x=>ci(x,114,6,'#ffdeeb')).join('')}`,
pole:`${el(70,132,14,3,'#0002')}${re(62,6,16,124,'#868e96',3)}${re(73,6,5,124,'#495057',2)}${ln('M66 14v100','#e9ecef',3)}${el(70,6,8,3,'#ced4da')}`,
pyrM:`${el(70,132,66,5,'#0002')}${pa('M70 40L132 130H8z','#ffa94d')}${pa('M70 40L132 130H94z','#e8590c','opacity=".55"')}${ln('M34 110q20-14 34 2t30-6M52 84q14-8 26 4','#ffd8a8',4)}${eyes2(62,96,10,5)}${smile(62,110,7)}`,
hand:`${re(0,54,40,34,'#4dabf7',6)}${re(34,50,56,42,SK,16)}${ln('M84 60h30M84 72h34M84 84h28',SK,12)}`,
wgt:`${pa('M30 48h80l16 82H14z','#495057')}<path d="M50 48V34q0-14 20-14t20 14v14" fill="none" stroke="#495057" stroke-width="11"/>${TX(70,104,'重物',30,'#fff')}`,
helm:`<g transform="translate(0,54) scale(1)">${hat(70,40)}</g>`,
kidA:man({c:'#ff922b',p:'#364fc7',arms:[[34,60],[106,60]]})+hat(),
kidB:man({c:'#20c997',p:'#7048e8',g:1,look:1,arms:[[36,84],[112,44]]})+hat(),
ming:man({c:'#f783ac',p:'#228be6',look:1,arms:[[36,84],[114,70]]}),
dad:man({c:'#fcc419',p:'#495057',arms:[[34,78],[108,54]]}),
coin:`${ci(70,70,56,'#ffd43b')}${ci(70,70,45,'#ffe98a')}<circle cx="70" cy="70" r="45" fill="none" stroke="#f08c00" stroke-width="4"/>${TX(70,90,'$',58,'#e8590c')}`,
marb:`${ci(70,70,50,'#38d9a9')}${pa('M40 92q30-60 62-40-10 46-62 40z','#0ca678','opacity=".6"')}${ci(52,50,11,'#fff','opacity=".85"')}`,
book:`${re(6,48,128,44,'#e64980',6)}${re(18,56,116,28,'#fff',2)}${ln('M22 66h108M22 75h108','#dee2e6',2)}`,
truck:`${re(4,40,82,62,'#ff922b',8)}${re(12,50,66,34,'#ffc078',4)}${pa('M90 54h24l20 24v24H90z','#1c7ed6')}${pa('M98 62h13l12 16H98z','#d0ebff')}${re(4,100,130,8,'#495057',3)}${[30,108].map(x=>ci(x,112,15,'#343a40')+ci(x,112,6,'#ced4da')).join('')}`,
burjI:`${pa('M67 4h6l3 34h8v26h8v28h10v38H38V92h10V64h8V38h8z','#91a7ff')}${windows(44,98,7,3,8,10,4,6,'#dbe4ff')}${windows(55,44,4,5,8,10,4,6,'#dbe4ff')}`,
twinI:`${[34,106].map(x=>`${pa(`M${x} 2l4 22h6v18h6v88h-32V42h6V24h6z`,'#adb5bd')}${windows(x-12,48,4,8,7,10,4,6,'#e7f5ff')}`).join('')}${re(50,62,40,8,'#868e96',2)}${ln('M54 90L70 70l16 20','#868e96',4)}`,
eifI:`${pa('M67 4h6l6 56 10 30 22 40H92q-6-24-22-24t-22 24H29l22-40 10-30z','#b08968')}${re(44,86,52,6,'#7f5539',2)}${re(56,56,28,5,'#7f5539',2)}${ln('M60 62l18 22M80 62L62 84','#7f5539',3)}`,
domeB:`${pa('M22 92a48 48 0 0 1 96 0z','#f783ac')}${ln('M70 44V24','#ffd43b',6)}${ci(70,20,7,'#ffd43b')}${ln('M46 90q4-34 24-44 20 10 24 44','#ffdeeb',4)}${re(14,90,112,40,'#ffe3e3',4)}${[30,58,86].map(x=>pa(`M${x} 130v-16a11 11 0 0 1 22 0v16z`,'#c2255c')).join('')}`,
cylB:cyl(38,14,64,112,'#4dabf7','#1864ab')+windows(46,28,4,8,13,12,8,7,'#d0ebff'),
coneB:`${re(18,116,104,14,'#c92a2a',4)}${pa('M62 14h16l28 104H34z','#ff6b6b')}${pa('M55 44h30l7 24H48z','#fff')}${pa('M43 86h54l5 16H38z','#fff')}`,
archB:`${pa('M4 44h132v86h-22a44 48 0 0 0-88 0H4z','#adb5bd')}${ln('M20 130a50 54 0 0 1 100 0','#868e96',7)}${re(0,36,140,12,'#868e96',4)}${ln('M22 64h22M96 64h24M8 88h16M118 88h14M60 60h22','#868e96',3)}`,
corr:`${re(4,42,132,9,'#c98f4b',3)}${re(4,90,132,9,'#c98f4b',3)}${ln('M8 86'+Array.from({length:8},()=>'q4-34 8-34t8 34').join(''),'#e8b06a',6)}`,
domi:`${re(46,10,48,120,'#fff',9,'stroke="#32204a" stroke-width="5"')}${ln('M50 70h40','#32204a',4)}${ci(60,34,6,'#e64980')}${ci(80,48,6,'#e64980')}${[[60,88],[80,88],[60,112],[80,112]].map(([x,y])=>ci(x,y,6,'#1c7ed6')).join('')}`,
stone:el(70,96,44,32,'#868e96','stroke="#495057" stroke-width="4"')+ln('M46 84q14-12 28-8','#ced4da',5),
bridge0:`${re(0,84,16,46,'#8a5a3a',3)}${re(124,84,16,46,'#8a5a3a',3)}<path d="M4 84Q70 108 136 84" fill="none" stroke="#a47148" stroke-width="12" stroke-dasharray="13 4"/>${ln('M8 84V58M132 84V58M8 62Q70 84 132 62','#8a5a3a',5)}`,
bridge1:`${pa('M0 84h140v46h-14q-10-32-56-32t-56 32H0z','#adb5bd')}${re(0,76,140,12,'#495057',3)}${ln('M4 76L30 44H110l26 32M30 44v32M57 44v32M83 44v32M110 44v32M30 76l27-32 26 32 27-32','#1c7ed6',6)}`,
house0:`${el(70,132,54,5,'#0002')}${re(26,66,88,64,'#c49a6c',2)}${ln('M26 82h88M26 98h88M26 114h88','#8a5a3a',3)}${pa('M14 70L64 30l62 34z','#a47148')}${re(60,94,24,36,'#5c3d2e',2)}${ln('M34 72l14 20M98 74l10 12','#5c3d2e',3)}`,
house1:`${el(70,132,58,5,'#0002')}${re(22,64,96,66,'#e8795a',3)}${ln('M22 80h96M22 96h96M22 112h96','#ffd8cc',2)}${ln('M44 64v16M78 64v16M34 80v16M100 80v16M44 96v16M92 112v18','#ffd8cc',2)}${pa('M10 66L70 22l60 44z','#c92a2a')}${wavyL(24,60,92,9,5,'#ffa8a8',4)}${re(58,90,26,40,'#5c3d2e',3)}${re(30,78,18,18,'#d0ebff',2)}${re(94,78,18,18,'#d0ebff',2)}`,
wall0:`${re(6,74,128,56,'#e8795a',2)}${ln('M6 92h128M6 110h128M30 74v18M62 74v18M94 74v18M46 92v18M80 92v18M112 92v18M30 110v20M64 110v20M98 110v20','#ffd8cc',3)}${ln('M52 76l8 18-8 14 6 20','#5c1d0a',4)}`,
wall1:`${pa('M10 130L30 66h80l20 64z','#63e6be')}${pa('M30 66h80l6 18H24z','#96f2d7')}${ln('M36 100h70M28 116h86','#0ca678',4)}${ln('M54 72L44 128M86 72l10 56','#0ca678',3)}`,
tower0:`${ln('M62 50V130M78 50V130','#8a5a3a',7)}${ln('M62 76h16M62 100h16','#8a5a3a',5)}${re(36,14,68,42,'#74c0fc',8)}${re(36,14,68,10,'#1c7ed6',5)}`,
tower1:`${ln('M54 52L24 130M86 52l30 78','#495057',8)}${ln('M48 72h44M38 98h64M48 72l54 26M92 72L38 98M38 98l78 30M102 98L26 128','#868e96',5)}${re(40,12,60,44,'#74c0fc',8)}${re(40,12,60,10,'#1c7ed6',5)}`,
rocketF:`${pa('M70 6l22 34v66H48V40z','#ff6b6b')}${re(48,60,44,12,'#ffd43b',0)}${ln('M70 106v26','#8a5a3a',6)}${ci(70,132,5,'#ffd43b')}`,
crane:`${ln('M44 132V20M60 132V20','#f59f00',5)}${ln('M44 128l16-18-16-18 16-18-16-18 16-18-16-18','#f59f00',4)}${ln('M8 24H134M52 6L10 24M52 6l78 18','#f59f00',6)}${ln('M114 26v42','#495057',3)}${re(98,68,32,22,'#e8795a',3)}${re(28,128,48,8,'#495057',3)}`,
wood:`${[[18,96],[18,74],[34,52]].map(([x,y],i)=>re(x,y,i>1?72:104,20,'#d9a066',9)+ci(x+(i>1?70:102),y+10,10,'#ffe8cc')+ci(x+(i>1?70:102),y+10,5,'#c98f4b')).join('')}`,
bricks:`${[[14,92],[56,92],[98,92],[34,68],[78,68],[56,44]].map(([x,y])=>re(x-8,y,40,21,'#e8795a',3)+re(x-8,y,40,6,'#ffa58c',3)).join('')}`,
conc:`${pa('M16 60L44 36h82L98 60z','#ced4da')}${re(16,60,82,52,'#adb5bd',2)}${pa('M98 60l28-24v52l-28 24z','#868e96')}${[[34,78],[60,94],[80,74],[44,100]].map(([x,y])=>ci(x,y,3,'#868e96')).join('')}`,
steel:`${pa('M14 40h84v14H66v36h32v14H14V90h32V54H14z','#748ffc')}${pa('M98 40l28-12v14L98 54zM98 90l28-12v14l-28 12zM66 54l28-6v34l-28 8z','#4263eb')}`,
starY:`${ci(70,70,60,'#ffd43b','opacity=".25"')}`,
});
const star5=(x,y,r,f,o='')=>`<path d="M${Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.46:r;return f1(x+Math.cos(a)*q)+' '+f1(y+Math.sin(a)*q)}).join('L')}z" fill="${f}" stroke-linejoin="round" ${o}/>`;
IC.starY+=star5(70,72,54,'#ffd43b','stroke="#f08c00" stroke-width="6"');
IC.robo=`<g transform="translate(14,0) scale(.56)">${robotIn}</g>`;
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);

/* ---------- 讲解画面 600x450 ---------- */
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c',PUR='#7048e8',PNK='#c2255c',TEA='#0c8599';
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#32204a',z);
const panel=(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="#0001" stroke-width="4"/>`;
let scN=0;const sv=h=>{const c='sc'+(++scN);return svg('0 0 600 450',`<clipPath id="${c}"><rect width="600" height="450" rx="24"/></clipPath><g clip-path="url(#${c})">${h}</g>`,'class="scene"')};
const cloudS=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${el(0,0,46,16,'#fff')}${ci(-16,-10,18,'#fff')}${ci(12,-14,22,'#fff')}</g>`;
const skyline=(y,c)=>[[0,60,70],[64,100,50],[120,44,60],[186,120,44],[236,70,66],[310,96,46],[362,50,70],[438,112,48],[492,64,60],[556,90,60]].map(([x,h,w])=>re(x,y-h,w,h+4,c,2)).join('');
const BG={
site:`<rect width="600" height="450" fill="#bfe6ff"/>${ci(530,64,34,'#ffe066')}${cloudS(110,70,1.1)}${cloudS(390,54,.9)}${skyline(320,'#9ccdf0')}<rect y="318" width="600" height="132" fill="#f2cf94"/><rect y="318" width="600" height="8" fill="#e0b46c"/>`,
grass:`<rect width="600" height="450" fill="#cdeffd"/>${cloudS(130,60,1.2)}${cloudS(470,80,1)}${pa('M0 300q150-40 300-10t300-14v174H0z','#8ce99a')}${pa('M0 370q200-26 600 0v80H0z','#51cf66')}`,
room:`<rect width="600" height="450" fill="#fff3d6"/>${[60,180,300,420,540].map(x=>re(x,0,8,320,'#ffe8b8',0)).join('')}<rect y="320" width="600" height="130" fill="#d9a066"/><rect y="320" width="600" height="12" fill="#b98046"/>`,
sea:`<rect width="600" height="450" fill="#cdeffd"/>${cloudS(130,60,1.2)}${ci(520,70,34,'#ffe066')}<rect y="270" width="600" height="180" fill="#4dabf7"/>${ln('M0 300q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0','#a5d8ff',6)}`,
ice:`<rect width="600" height="450" fill="#d0ebff"/>${cloudS(130,60,1.2)}${pa('M0 260l120-120 90 100 110-140 130 150 150-90v120H0z','#e7f5ff')}<rect y="300" width="600" height="150" fill="#f1fbff"/>${ln('M40 380h140M300 420h180M420 350h120','#a5d8ff',5)}`,
night:`<rect width="600" height="450" fill="#1b2a5e"/>${(()=>{const r=rng(9);return Array.from({length:60},()=>ci(f1(r()*600),f1(r()*280),f1(1+r()*2),'#fff')).join('')})()}<rect y="330" width="600" height="120" fill="#3b2f5c"/>`,
};
const X_=(x,y,r)=>ln(`M${x-r} ${y-r}l${r*2} ${r*2}M${x+r} ${y-r}l${-r*2} ${r*2}`,RED,r*.55),OK_=(x,y,r)=>ln(`M${x-r} ${y}l${r*.7} ${r*.7} ${r*1.2}-${r*1.4}`,'#12b886',r*.55);
const G3=(x,y,s,k,c='')=>at(x,y,s,IC[k],0,c),GR=(x,y,s,k,r)=>at(x,y,s,IC[k],r);
const windS=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})" class="push">${ln('M0 0h70q20 0 18-16t-18-10M0 22h104q22 0 20 18t-20 10M10 44h46','#fff',8)}</g>`;
const cog=(x,y,t=1)=>ci(x,y,13,'#e5484d','stroke="#fff" stroke-width="4"')+(t?T(x+74,y,'重心',RED,22):'');
const baseL=(x,y,w,c='#e8590c')=>ln(`M${x-w/2} ${y}h${w}M${x-w/2} ${y-9}v18M${x+w/2} ${y-9}v18`,c,6);
const qk=`<g fill="none">${wavyL(20,40,90,4,10,'#e5484d',6)}${wavyL(490,40,90,4,10,'#e5484d',6)}</g>`;
const frameSq=(x,y,s,sk,d)=>ln(`M${x} ${y}h${s}l${sk} ${-s}h${-s}z${d?`M${x} ${y}l${s+sk} ${-s}`:''}`,'#c98f4b',16)+[[x,y],[x+s,y],[x+s+sk,y-s],[x+sk,y-s]].map(p=>ci(...p,9,'#495057')).join('');
const tw=(x,y,W,u,rh,c)=>W.map((w,i)=>re(x-w*u/2,y-(i+1)*rh,w*u,rh-3,c||['#4dabf7','#74c0fc'][i%2],4)+windows(x-w*u/2+7,y-(i+1)*rh+8,Math.max(1,Math.floor(w*u/20)),1,20,1,9,rh-20,'#e7f5ff')).join('');
const books=(x,y,n,w=130)=>Array.from({length:n},(_,i)=>re(x,y-(i+1)*24,w,22,['#40c057','#82c91e'][i%2],4)+re(x+8,y-(i+1)*24+5,w-8,11,'#fff',1)).join('');
const chairs=G3(150,200,1.3,'chairB');
const ART={
t1:()=>sv(BG.grass+G3(230,170,1.7,'chairB')+G3(278,150,1.05,'ming','bob')+G3(50,190,1.4,'dad')+T(300,412,'不会摇晃，也不会断裂',GRN,28)),
t2:()=>sv(BG.grass+GR(290,210,1.4,'rack',62)+G3(80,180,1.4,'ming')+T(420,130,'啊，倒了！',RED,34)+T(300,412,'没做好的晒衣架',ORG,28)),
t3:()=>sv(BG.room+panel(24,60,264,280,'#ffffffb0')+panel(312,60,264,280,'#ffffffb0')+G3(72,130,1.2,'chairB')+GR(362,150,1.1,'rack',70)+OK_(156,100,26)+X_(444,100,24)+T(156,310,'稳度高：不易倒',GRN,24)+T(444,310,'稳度低：容易倒',RED,24)+T(300,404,'稳度：稳不稳？',PUR,32)),
t4:()=>sv(BG.room+panel(24,60,264,280,'#ffffffb0')+panel(312,60,264,280,'#ffffffb0')+G3(86,200,.95,'pyrM')+G3(106,72,.72,'wgt','bob')+`<g transform="translate(382,244) scale(.95,.5)">${IC.boxT}</g>`+G3(394,152,.72,'wgt')+T(156,350,'强度大',GRN,26)+T(444,350,'强度小：压扁了',RED,24)+T(300,410,'强度：能不能承受外力？',PUR,30)),
t5:()=>sv(BG.site+G3(230,190,1.25,'boxT')+G3(60,210,1.1,'hand','push')+G3(256,120,.85,'wgt','bob')+G3(430,170,1.25,'kidA')+T(130,170,'推一推',BLU,28)+T(420,100,'压一压',ORG,28)),
s1:()=>sv(BG.site+G3(20,150,1.35,'cylB')+G3(190,170,1.25,'domeB')+G3(390,140,1.45,'pyrM')+T(300,408,'坚固和平稳的结构',PUR,32)),
s2:()=>sv(BG.site+G3(130,20,2.4,'pyrM')+T(300,405,'棱锥体：底部宽，顶部尖',ORG,30)),
s3:()=>sv(BG.site+G3(160,20,2.2,'cylB')+T(300,405,'圆柱体',BLU,34)),
s4:()=>sv(BG.site+G3(130,20,2.4,'domeB')+T(300,405,'半球体的屋顶',PNK,32)),
s5:()=>sv(BG.site+G3(50,130,1.6,'coneB')+G3(310,130,1.7,'archB')+T(162,400,'圆锥体',RED,30)+T(430,400,'拱形',TEA,30)),
s6:()=>sv(BG.site+G3(130,30,2.2,'pyrM')+ln('M150 316L284 118 420 316','#ffe066',12,'stroke-dasharray="4 20"')+finger(330,180,-140,1.1)+T(300,410,'沿着虚线描一描',PUR,32)),
h1:()=>sv(BG.room+panel(90,150,420,190,'#c98f4b')+[0,1,2,3,4,5,6,7].map(i=>re(100+i*50,160+(i%2)*84,50,84,'#ffe8cc',0)).join('')+re(150,190,26,60,'#343a40',10)+ci(163,184,17,'#343a40')+re(230,204,24,42,'#fff',9)+ci(242,198,15,'#fff')+`<g transform="rotate(78 380 280)">${re(364,190,30,100,'#343a40',10)}${ci(379,182,20,'#343a40')}</g>`+T(300,90,'倒下的都是高的棋子',RED,30)+`<g class="hop">${TX(520,130,'?',90,PUR)}</g>`),
h2:()=>sv(BG.room+cyl(140,240,90,90,'#f783ac','#c2255c')+cyl(370,90,90,240,'#74c0fc','#1864ab')+cog(185,286)+cog(415,214)+T(185,390,'矮：重心低',GRN,26)+T(415,390,'高：重心高',RED,26)),
h3:()=>sv(BG.room+[[150,60,'重心没超出',GRN,150,0],[430,60,'重心超出了',RED,250,1]].map(([x,w,t,c,h,o])=>`<g transform="translate(${x-60},330) rotate(-16)">${re(-60,0,250,14,'#b98046',4)}${re(40,-h,w,h,'#a5d8ff',5,'stroke="#1c7ed6" stroke-width="4"')}</g>`+(()=>{const a=-16*Math.PI/180,lx=40+w/2,ly=-h/2,X=x-60+lx*Math.cos(a)-ly*Math.sin(a),Y=330+lx*Math.sin(a)+ly*Math.cos(a);return ln(`M${X} ${Y}V318`,c,6,'stroke-dasharray="3 12"')+cog(X,Y,0)})()+T(x,410,t,c,26)).join('')),
h4:()=>sv(BG.room+panel(20,60,270,280,'#ffffffb0')+panel(310,60,270,280,'#ffffffb0')+cyl(50,240,40,70,'#f783ac','#c2255c')+cyl(130,180,40,130,'#f783ac','#c2255c')+cyl(210,110,40,200,'#f783ac','#c2255c')+cyl(336,180,26,130,'#74c0fc','#1864ab')+cyl(396,180,50,130,'#74c0fc','#1864ab')+cyl(476,180,84,130,'#74c0fc','#1864ab')+T(155,384,'高度不同',PNK,28)+T(445,384,'底部面积不同',BLU,28)),
h5:()=>sv(BG.room+`<g transform="translate(110,340) rotate(-14)">${re(0,0,400,16,'#b98046',5)}${cyl(70,-90,44,86,'#ffd43b','#f08c00')}${cyl(180,-140,44,136,'#69db7c','#2b8a3e')}${cyl(290,-196,44,192,'#ff8787','#c92a2a')}</g>`+arrow(536,330,536,220,ORG,12)+T(300,410,'慢慢抬高木板！',ORG,32)),
f1:()=>sv(BG.grass+windS(20,120,1.3)+windS(40,250,1)+GR(210,200,1,'bottle0',28)+GR(310,190,1.1,'phone0',22)+GR(440,190,1.1,'cork0',18)+T(300,60,'大风来了！',RED,36)),
f2:()=>sv(BG.ice+G3(40,130,1.5,'skater0','wig')+G3(330,130,1.5,'skater10')+arrow(264,240,326,240,ORG,11)+T(144,390,'站得直直的',null,24)+T(434,390,'弯曲膝盖，重心低',GRN,26)),
f3:()=>sv(BG.room+G3(60,100,1.6,'bottle0')+G3(330,100,1.6,'bottle10')+arrow(262,230,336,230,ORG,11)+cog(172,216,0)+cog(442,286,0)+T(172,390,'空瓶子',null,26)+T(442,390,'放了石头，更稳',GRN,26)),
f4:()=>sv(BG.grass+G3(50,140,1.45,'grandpa0','wig')+G3(330,140,1.45,'grandpa10')+arrow(270,240,334,240,ORG,11)+baseL(150,352,60)+baseL(440,352,130)+T(140,404,'底部面积小',null,24)+T(446,404,'底部面积大，更稳',GRN,26)),
f5:()=>sv(BG.site+G3(40,190,1.2,'kidA')+panel(230,70,330,110,'#fff')+panel(230,210,330,110,'#fff')+T(395,125,'降低重心',RED,32)+T(395,265,'增加底部面积',ORG,32)+T(300,404,'用的是哪一种方法？',PUR,30)),
b1:()=>sv(BG.site+G3(140,10,2.4,'twinI')+T(300,410,'国油双峰塔',PUR,32)),
b2:()=>sv(BG.site+tw(210,320,[7,6,5,4,3,2,1],22,36)+[-60,0,60].map(d=>re(202+d,324,18,86,'#868e96',3)).join('')+T(450,120,'顶部窄',BLU,28)+arrow(384,120,250,100,BLU,9)+T(470,270,'底部宽',ORG,28)+arrow(402,274,300,294,ORG,9)+T(450,380,'坚固的地基',RED,28)+arrow(370,380,300,376,RED,9)),
b3:()=>sv(BG.site+G3(50,50,2,'burjI')+G3(310,50,2,'eifI')+T(190,400,'哈里发塔',BLU,28)+T(450,400,'埃菲尔铁塔',ORG,28)),
b4:()=>sv(BG.site+tw(300,330,[7,6,4,3,2],34,50)+arrow(420,304,520,304,ORG,12)+arrow(180,304,80,304,ORG,12)+finger(470,250,-120,.9)+T(300,410,'左右拖动，改变宽度',PUR,30)),
b5:()=>sv(BG.site+qk+`<g class="wig">${tw(300,320,[7,5,4,3,2],30,44)}</g>`+G3(20,220,.9,'bricks')+G3(460,190,1.1,'kidB')+T(300,404,'地震测试！',RED,34)),
m1:()=>sv(BG.sea+`<path d="M40 280Q300 330 560 280" fill="none" stroke="${BAM}" stroke-width="26"/><path d="M40 292Q300 342 560 292" fill="none" stroke="${BAD_}" stroke-width="8"/>`+ln('M60 280V190M540 280V190M60 200Q300 250 540 200',BAM,9)+G3(150,160,1,'ming')+G3(300,166,1,'dad')+T(300,400,'竹子做的桥',GRN,32)),
m2:()=>sv(BG.room+[['塑料棒','#4dabf7',BLU,100],['竹签','#e0a94f',ORG,200],['铁枝','#868e96','#495057',300]].map(([t,c,d,y])=>re(190,y-9,360,18,c,9)+T(100,y,t,d,28)).join('')+T(300,400,'长度和粗细都一样',PUR,30)),
m3:()=>sv(BG.room+re(0,210,150,130,'#b98046',6)+re(450,210,150,130,'#b98046',6)+`<path d="M120 200Q300 224 480 200" fill="none" stroke="#e0a94f" stroke-width="13" stroke-linecap="round"/>`+ln('M300 212V250','#495057',4)+pa('M262 250h76l-10 90h-56z','#d0ebff','opacity=".9" stroke="#1c7ed6" stroke-width="4"')+[[284,322],[304,324],[318,310],[294,304]].map(([x,y])=>sm(IC.marb,x-14,y-14,.2)).join('')+G3(270,90,.42,'marb','bob')+T(300,404,'能挂越多，强度越大',ORG,30)),
m4:()=>sv(BG.site+[['wood','木材'],['bricks','砖块'],['conc','混凝土'],['steel','钢铁']].map(([k,n],i)=>panel(20+i*142,110,134,190,'#ffffffd0')+G3(24+i*142,118,.9,k)+T(87+i*142,270,n,[GRN,ORG,TEA,BLU][i],24)).join('')+T(300,390,'强度大的建筑材料',PUR,32)),
m5:()=>sv(BG.room+G3(60,150,1.4,'kidA')+panel(280,80,280,220,'#fff')+T(420,130,'要挂 10 颗！',ORG,28)+G3(330,170,.5,'marb')+G3(400,170,.5,'marb')+G3(470,170,.5,'marb')+T(420,270,'选哪一根？',PUR,28)),
p1:()=>sv(BG.room+books(60,340,5)+books(410,340,5)+`<path d="M180 216Q300 340 420 216" fill="none" stroke="#fff" stroke-width="10"/>`+G3(262,226,.3,'coin')+G3(300,226,.3,'coin')+T(300,120,'塌下去了！',RED,34)+T(300,402,'平平的纸，强度小',null,28)),
p2:()=>sv(BG.room+books(50,340,5)+books(420,340,5)+re(150,206,300,9,'#ffd43b',3)+`<path d="M182 336Q190 218 300 218T418 336" fill="none" stroke="#fff" stroke-width="11"/>`+[240,280,320].map(x=>G3(x-20,166,.3,'coin')).join('')+arrow(300,60,300,150,RED,12)+arrow(236,250,206,300,RED,10)+arrow(364,250,394,300,RED,10)+T(300,402,'压力向下，也向外分散',ORG,30)),
p3:()=>sv(BG.room+G3(90,10,3,'corr')+T(300,400,'瓦楞形：像波浪一样',ORG,32)),
p4:()=>sv(BG.room+cyl(130,150,80,180,'#fff','#ced4da')+cyl(260,150,80,180,'#fff','#ced4da')+cyl(390,150,80,180,'#fff','#ced4da')+G3(220,-10,1.15,'book')+G3(226,40,1.05,'book')+T(300,402,'圆柱体的纸筒',BLU,32)),
p5:()=>sv(BG.room+[['拱形',ORG],['瓦楞形',GRN],['圆柱体',BLU]].map(([n,c],i)=>panel(20+i*192,90,176,210,'#ffffffd0')+T(108+i*192,268,n,c,26)).join('')+ln('M52 220Q56 140 108 140T164 220',ORG,10)+ln('M236 210l22-60 22 60 22-60 22 60 22-60',GRN,9)+cyl(462,130,60,96,'#74c0fc','#1864ab')+T(300,392,'形状不同，强度也不同',PUR,32)),
r1:()=>sv(BG.room+frameSq(70,320,170,0,0)+arrow(256,230,336,230,ORG,12)+frameSq(330,320,170,80,0)+T(300,60,'四方形：一推就歪',RED,32)),
r2:()=>sv(BG.room+frameSq(210,320,190,0,1)+G3(40,170,1.1,'hand','push')+OK_(490,190,44)+T(300,60,'两个三角形：动也不动',GRN,32)),
r3:()=>sv(BG.site+ln('M60 300L300 90 540 300z','#c98f4b',16)+ln('M300 90V300M180 196l120 104M420 196L300 300','#c98f4b',12)+T(300,396,'屋顶的木架：三角形',ORG,32)),
r4:()=>sv(BG.site+frameSq(130,320,170,0,1)+frameSq(300,320,170,0,0)+ln('M300 320L470 150','#e64980',12,'stroke-dasharray="4 20"')+finger(462,160,-130,.9)+T(300,404,'从圆点画到斜对面',PUR,30)),
r5:()=>sv(BG.sea+frameSq(90,280,140,0,1)+frameSq(230,280,140,0,1)+frameSq(370,280,140,0,1)+G3(200,170,.95,'truck','push')+T(300,404,'小卡车，出发！',GRN,32)),
v1:()=>sv(BG.grass+GR(40,190,1.4,'house0',9)+G3(330,170,1.6,'bridge0','wig')+T(300,70,'会破裂、变形、倒塌！',RED,32)),
v2:()=>sv(BG.sea+G3(190,150,1.7,'bridge1')+G3(262,130,.6,'truck','push')+T(300,404,'实用性：发挥功用',TEA,32)),
v3:()=>sv(BG.grass+G3(60,150,1.6,'house1')+G3(330,190,1.2,'kidA','bob')+G3(450,190,1.2,'kidB','bob')+T(300,70,'经久耐用，安全使用',ORG,32)),
v4:()=>sv(BG.site+[['维修费',BLU],['保养费',PUR],['重建费',PNK]].map(([t,c],i)=>G3(60+i*180,110,.9,'coin')+T(124+i*180,268,t,c,28)+ln(`M${70+i*180} 268h108`,RED,6)).join('')+T(300,390,'减少成本，省下很多钱！',GRN,32)),
v5:()=>sv(BG.grass+G3(20,180,1.1,'house1')+G3(170,190,1.1,'tower1')+G3(320,180,1.2,'bridge1')+G3(480,60,.7,'coin','bob')+T(490,190,'100 金币',ORG,24)+T(240,70,'三十年小镇',PUR,36)),
d1:()=>sv(BG.room+[0,1,2,3].map(i=>G3(60+i*120,130,1.4,'domi')).join('')+T(300,60,'又高又窄，稳度低',RED,32)),
d2:()=>sv(BG.room+[60,44,26,0,0].map((r,i)=>`<g transform="translate(${80+i*96},330) rotate(${r} 30 0)">${sm(IC.domi,-50,-182,1.4)}</g>`).join('')+arrow(50,110,130,130,ORG,12)+T(320,410,'一块撞倒一块',PUR,30)),
d3:()=>sv(BG.night+[[140,110,'#ff8787'],[300,80,'#ffe066'],[460,120,'#66d9e8']].map(([x,y,c])=>`<g class="glow2">${ring(12,a=>`<g transform="rotate(${a} ${x} ${y})">${ln(`M${x} ${y-22}V${y-62}`,c,7)}</g>`)}</g>`).join('')+[0,1,2,3,4,5].map(i=>G3(70+i*78,220,.75,'domi')).join('')+T(300,396,'排好十块，点亮烟花！',PNK,32)),
};
const ship=()=>svg('0 0 460 330',`${tw(230,322,[11,9,7],32,46)}<g class="bob"><g transform="translate(132,4) scale(.86)">${robotIn}<g transform="translate(30,-2) scale(1)">${pa('M10 48a60 56 0 0 1 120 0z','#ffc93c')}${re(-2,42,144,14,'#f59f00',7)}${re(60,-12,20,54,'#ffe066',8)}</g></g></g>`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS,ship};
