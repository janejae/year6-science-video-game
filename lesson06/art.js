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
lens:`${ln('M92 92l34 34','#7048e8',16)}${ci(60,60,46,'#7048e8')}${ci(60,60,35,'#d3f1ff')}${ln('M42 48q8-12 22-12','#fff',7)}`,
fire:`${pa('M70 6q10 30 30 44 26 22 16 54-10 30-46 30t-46-30q-6-24 12-42 2 14 10 16 4-44 24-72z','#ff6b1a')}${pa('M72 58q4 18 16 26 12 14 4 30-8 14-22 14t-22-14q-4-16 10-26 2 8 6 8 0-22 8-38z','#ffd43b')}`,
can:`<g transform="rotate(-18 70 70)"><rect x="38" y="24" width="64" height="94" rx="10" fill="#e5484d"/>${el(70,26,32,9,'#ced4da')}${el(70,26,10,4,'#868e96')}${el(70,116,32,8,'#adb5bd')}${ln('M42 74q28 14 56-8','#fff',9)}</g>`,
tyre:`${ci(70,70,54,'#343a40')}${ci(70,70,40,'#495057')}${ci(70,70,26,'#8fd0e8')}${ring(12,a=>`<g transform="rotate(${a} 70 70)">${ln('M70 18v8','#868e96',5)}</g>`)}`,
book:`${pa('M22 22h84q10 0 10 10v86H34q-12 0-12-12z','#1c7ed6')}<rect x="34" y="100" width="82" height="18" fill="#fff"/><rect x="40" y="38" width="60" height="26" rx="5" fill="#fff"/>${ln('M50 51h40','#1c7ed6',5)}${ci(70,82,10,'#ffd43b')}`,
shoe:`${pa('M14 58q18 10 34-8 18 28 54 32 26 2 26 26H14z','#e5484d')}<rect x="12" y="104" width="118" height="14" rx="7" fill="#fff" stroke="#ced4da" stroke-width="3"/>${ln('M52 62l12-8M64 72l12-8M78 80l10-8','#fff',5)}`,
umb:`${pa('M8 74Q14 18 70 16q56 2 62 58-16-10-30 0-16-10-32 0-16-10-32 0-14-10-30 0z','#7048e8')}${pa('M38 74Q42 26 70 16q28 10 32 58-16-10-32 0-16-10-32 0z','#9775fa')}${ln('M70 70v46q0 14-14 14-12 0-12-12','#495057',6)}`,
gull:`<g class="flap">${pa('M62 62Q30 20 4 34q24 6 34 24 10 14 26 16z','#dfe6ee')}${pa('M78 62q32-42 58-28-24 6-34 24-10 14-26 16z','#c6d0db')}</g>${el(70,80,20,28,'#fff')}${ci(70,48,17,'#fff')}${eyes2(70,46,7,4.500)}${pa('M64 53h12l-6 14z','#ffa94d')}${pa('M58 104h24l-12 20z','#c6d0db')}`,
kidq:`<path d="M24 136q0-38 46-38t46 38z" fill="#ffc93c"/><circle cx="70" cy="66" r="38" fill="#ffd9bd"/><path d="M32 66a38 38 0 0 1 76 0q-14-20-38-18T32 66z" fill="#4a2c3a"/>${eyes2(70,70,14,5.500)}${ln('M62 88h16',INK,3.500)}<text x="116" y="42" text-anchor="middle" font-size="50" font-weight="900" fill="#7048e8">?</text>`,
};
const FT=`font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif"`;
const tag=(x,y,s,c='#fff',f='#32204a',z=22)=>{const w=[...s].reduce((a,q)=>a+(q.charCodeAt()<128?.6:1),0)*z+24;return `<g class="tag"><rect x="${x-w/2}" y="${y-z*.8}" width="${w}" height="${z*1.65}" rx="${z*.82}" fill="${c}"/><text x="${x}" y="${y+z*.38}" text-anchor="middle" font-size="${z}" font-weight="800" fill="${f}" ${FT}>${s}</text></g>`};
const arrow=(x1,y1,x2,y2,c='#32204a',w=7)=>{const a=Math.atan2(y2-y1,x2-x1),p=(t,l)=>`${x2-Math.cos(a+t)*l} ${y2-Math.sin(a+t)*l}`;return ln(`M${x1} ${y1}L${x2} ${y2}M${p(.5,20)}L${x2} ${y2}L${p(-.5,20)}`,c,w,'class="arr"')};
const BG={
sky:`<rect width="600" height="450" fill="#a9e0ff"/>${[[110,90],[430,70],[300,150]].map(([x,y])=>el(x,y,60,18,'#fff')+el(x-20,y-14,30,20,'#fff')+el(x+18,y-10,26,16,'#fff')).join('')}${pa('M0 340q150-20 300 0t300 0v110H0z','#339ad0')}${pa('M0 372q150-20 300 0t300 0v78H0z','#2684b8')}`,
field:`<rect width="600" height="450" fill="#c5ecff"/>${el(120,70,56,17,'#fff')}${el(96,58,28,18,'#fff')}${pa('M0 250q150-50 300-16t300-20v236H0z','#a9dd7c')}${pa('M0 330q200-30 600 0v120H0z','#8bcf5f')}`,
soft:`<rect width="600" height="450" rx="30" fill="#ffffff80"/>`,
};
const sc=(bg,items,extra='')=>svg('0 0 600 450',BG[bg]+items.map(([k,x,y,s,c='',r=0,f=0])=>at(x-70*s,y-70*s,s,f?flip(IC[k]):IC[k],r,c)).join('')+extra,'class="scene"');
/* ---------- 第6课的小图标（140x140） ---------- */
const SK='#ffd9bd',HR='#4a2c3a';
// 全身小人：arms/legs 是手和脚的位置
const man=o=>{const [a1,a2]=o.arms||[[36,84],[104,84]],[l1,l2]=o.legs||[[56,130],[84,130]],c=o.c||'#4dabf7',p=o.p||'#364fc7',h=o.h||HR,hx=o.hx||0;
 return `${ln(`M60 92Q${(60+l1[0])/2-2} 112 ${l1[0]} ${l1[1]}`,p,13)}${ln(`M80 92Q${(80+l2[0])/2+2} 112 ${l2[0]} ${l2[1]}`,p,13)}${el(l1[0]+5,l1[1]+3,11,6,'#e5484d')}${el(l2[0]+5,l2[1]+3,11,6,'#e5484d')}${ln(`M54 66L${a1[0]} ${a1[1]}`,c,11)}<rect x="48" y="58" width="44" height="42" rx="15" fill="${c}"/>${ln(`M86 66L${a2[0]} ${a2[1]}`,c,11)}${ci(a1[0],a1[1],7,SK)}${ci(a2[0],a2[1],7,SK)}<g transform="translate(${hx} 0)">${o.g?ln('M44 30q-14 8-10 26M96 30q14 8 10 26',h,9):''}${ci(70,34,26,SK)}<path d="M43 36a27 27 0 0 1 54 0q-8-13-26-12T43 36z" fill="${h}"/>${eyes2(o.look?76:70,38,9,4)}${o.sad?ln('M64 51q6-6 12 0',INK,2.6)+pa('M95 22q6 9 0 12-6-3 0-12z','#4dabf7'):smile(o.look?75:70,46,6)}${blush(o.look?74:70,45,16)}</g>`};
const ball5=(x,y,r)=>`${ci(x,y,r,'#fff','stroke="#343a40" stroke-width="3"')}<path d="M${x} ${y-r*.42}l${r*.4} ${r*.29}-${r*.15} ${r*.47}h-${r*.5}l-${r*.15}-${r*.47}z" fill="#343a40"/>${[0,72,144,216,288].map(a=>`<path transform="rotate(${a} ${x} ${y})" d="M${x-r*.26} ${y-r*.93}h${r*.52}l-${r*.26} ${r*.2}z" fill="#343a40"/>`).join('')}`;
const pool=(x,y,r,c,n)=>ci(x,y,r,c)+(n?ci(x,y,r*.5,'#fff')+`<text x="${x}" y="${y+r*.24}" text-anchor="middle" font-size="${r*.66}" font-weight="900" fill="#32204a">${n}</text>`:'')+el(x-r*.38,y-r*.5,r*.24,r*.14,'#fff','opacity=".8"');
const wheel=(x,y,r)=>ci(x,y,r,'#343a40')+ci(x,y,r*.45,'#ced4da');
const cardbox=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#d9a066"/><rect x="${x}" y="${y}" width="${w}" height="${h*.2}" fill="#c08a4e"/><rect x="${x+w*.42}" y="${y}" width="${w*.16}" height="${h}" fill="#f3dcb8"/>`;
// 握住东西的手：袖子在左边，手在 (0,0)
const fist=(x,y,r=0,s=1,f=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s*f},${s})"><rect x="-120" y="-17" width="74" height="36" rx="8" fill="#4dabf7"/><rect x="-56" y="-13" width="34" height="28" fill="${SK}"/><rect x="-34" y="-24" width="40" height="48" rx="17" fill="${SK}"/>${ln('M-8-14h14M-6-3h15M-6 8h14','#eab08e',4)}${ln('M-26-20q10-12 22-6','#ffd9bd',11)}</g>`;
const finger=(x,y,r=0,s=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-150" y="-20" width="76" height="40" rx="8" fill="#4dabf7"/><rect x="-84" y="-16" width="34" height="32" fill="${SK}"/><rect x="-64" y="-24" width="40" height="48" rx="17" fill="${SK}"/>${ln('M-34-8H-8',SK,17)}${ln('M-36 10h12','#eab08e',4)}</g>`;
const bottleP=(x,y,w,h,k=0,f='#bfe6ff')=>`<path d="M${x-w*.2} ${y}h${w*.4}v${h*.1}q${w*.3} ${h*.06} ${w*.3} ${h*.22}q${-w*k} ${h*.24} 0 ${h*.48}q0 ${h*.2}-${w*.12} ${h*.2}h-${w*.76}q-${w*.12} 0-${w*.12}-${h*.2}q${w*k} ${-h*.24} 0-${h*.48}q0-${h*.16} ${w*.3}-${h*.22}z" fill="${f}" stroke="#4dabf7" stroke-width="5" stroke-linejoin="round" opacity=".92"/><rect x="${x-w*.24}" y="${y-h*.1}" width="${w*.48}" height="${h*.11}" rx="4" fill="#1c7ed6"/>`;
const plunger=(x,y,sq=0)=>`${ln(`M${x} ${y-130}V${y-28}`,'#d9a066',13)}${pa(`M${x-12} ${y-34+sq*16}h24q30 8 36 34h-96q6-26 36-34z`,'#c92a2a')}<rect x="${x-54}" y="${y-4}" width="108" height="10" rx="5" fill="#a51111"/>`;
Object.assign(IC,{
drawer:`<rect x="18" y="16" width="104" height="112" rx="8" fill="#b9743c"/><rect x="28" y="26" width="84" height="26" rx="5" fill="#e0a368"/><rect x="28" y="92" width="84" height="26" rx="5" fill="#e0a368"/><rect x="22" y="56" width="96" height="34" rx="6" fill="#ffc58a"/>${ln('M60 39h20M60 105h20','#7a4b28',6)}${ln('M58 76h24','#7a4b28',7)}`,
door:`<rect x="26" y="10" width="88" height="122" rx="6" fill="#8a5a3a"/>${pa('M34 18l58 12v98l-58-4z','#e8a35c')}${ci(82,78,6,'#ffd43b')}`,
cart:`${ln('M10 26h16l16 66h72','#495057',7)}${pa('M30 38h96l-12 44H40z','#ff922b')}${ln('M50 40l5 40M72 40v40M94 40l-4 40M34 56h86','#fff',3)}${wheel(54,112,12)}${wheel(104,112,12)}`,
bell:`<rect x="30" y="14" width="80" height="112" rx="16" fill="#dee2e6"/>${ci(70,76,26,'#fff')}${ci(70,76,18,'#e5484d')}`,
football:ball5(70,70,52),
pushman:man({c:'#ff922b',arms:[[108,72],[110,84]],legs:[[34,130],[72,130]],look:1}),
sponge:`<rect x="20" y="40" width="100" height="62" rx="14" fill="#4dabf7"/>${spots([[40,58,6],[66,54,4],[92,62,7],[50,84,5],[78,84,7],[104,84,4]],'#1c7ed6')}`,
spongeSq:`${pa('M36 30q34 22 68 0 6 14-8 34t8 48q-34-16-68 0-8-22 6-46t-6-36z','#4dabf7')}${spots([[54,48,5],[84,50,5],[70,72,5],[54,96,5],[86,94,5]],'#1c7ed6')}`,
canflat:`${el(70,112,48,10,'#adb5bd')}${pa('M26 92q8 8 0 18 44 14 88 0-8-10 0-18-44 12-88 0z','#e5484d')}${el(70,92,46,11,'#ced4da')}${el(70,92,14,5,'#868e96')}`,
dough:`${el(70,98,60,22,'#ffe8b8')}${el(70,94,56,18,'#fff3d4')}<g transform="rotate(-14 70 70)"><rect x="24" y="54" width="92" height="28" rx="14" fill="#c98a4a"/><rect x="4" y="62" width="22" height="12" rx="6" fill="#8a5a3a"/><rect x="114" y="62" width="22" height="12" rx="6" fill="#8a5a3a"/></g>`,
pool1:pool(70,70,50,'#fffdf2')+'',pool8:pool(70,70,50,'#343a40','8'),pool3:pool(70,70,50,'#e5484d','3'),
bat:`<g transform="rotate(35 70 70)">${ln('M70 96v36','#d9a066',15)}${el(70,56,40,44,'#e5484d')}${pa('M44 88q26 14 52 0l-14 14H58z','#343a40')}</g>`,
pball:ci(70,70,46,'#ff922b')+el(54,50,12,8,'#fff','opacity=".8"'),
glove:`${pa('M24 78Q14 40 30 24q8-4 12 6l6 22Q46 14 60 10q12-2 14 10l2 28q0-34 14-36 14 0 12 18l-4 32q10-26 22-22 12 6 4 24-8 40-30 62-30 14-52-4-16-20-18-44z','#b5651d')}${el(68,84,26,24,'#8a4a12')}${ln('M42 56q26 14 58-2','#f3dcb8',3)}`,
baseball:ci(70,70,48,'#fff','stroke="#ced4da" stroke-width="3"')+ln('M40 34q26 36 0 72M100 34q-26 36 0 72','#e5484d',5),
coin:`${ci(70,72,54,'#d99a00')}${ci(70,68,54,'#ffd43b')}${ci(70,68,42,'none','stroke="#e8a900" stroke-width="5"')}<text x="70" y="86" text-anchor="middle" font-size="52" font-weight="900" fill="#b97a00">20</text>`,
slide:`${ln('M34 28v100M52 28v100M34 50h18M34 74h18M34 98h18','#1c7ed6',7)}${pa('M30 26h26q10 60 44 80 14 10 32 10v16q-30 2-52-14Q42 90 30 26z','#ffc93c')}${pa('M26 26l18-20 18 20z','#e5484d')}`,
brake:`${ci(70,76,56,'none','stroke="#343a40" stroke-width="11"')}${ring(8,a=>`<g transform="rotate(${a} 70 76)">${ln('M70 76V24','#adb5bd',2.5)}</g>`)}${ci(70,76,11,'#868e96')}${ln('M70 4v18','#495057',7)}${ln('M48 34q22-22 44 0','#495057',9)}<rect x="36" y="28" width="16" height="26" rx="5" fill="#e5484d"/><rect x="88" y="28" width="16" height="26" rx="5" fill="#e5484d"/>`,
cupH:`${pa('M42 20h56l-6 106H48z','#d3f1ff','stroke="#4dabf7" stroke-width="4"')}${pa('M45 60h50l-4 62H49z','#74c0fc')}${ln('M8 96q26 4 40-14M100 62q10 0 14 10','#ffd9bd',18)}${ln('M44 66h44M44 82h46M46 98h42','#ffd9bd',14)}`,
hands:`<g class="wig">${pa('M20 120L56 40q6-10 14 0l6 78q-28 18-56 2z','#ffd9bd')}</g><g>${pa('M120 120L84 40q-6-10-14 0l-6 78q28 18 56 2z','#f7c19b')}</g>${ln('M30 26q-8-8 0-16M52 18q-8-8 0-16M88 18q-8-8 0-16M110 26q-8-8 0-16','#ff6b1a',5)}`,
match:`${ln('M96 124L64 60','#d9a066',9)}${pa('M58 60q-24-22 0-52 4 14 14 20 12 18-2 34-6 4-12-2z','#ff6b1a')}${pa('M62 56q-10-10 0-26 10 12 6 24-2 4-6 2z','#ffd43b')}<rect x="8" y="92" width="58" height="34" rx="4" fill="#e5484d"/><rect x="8" y="118" width="58" height="9" fill="#5c3a1e"/>`,
worn:`${pa('M46 10q30-8 40 16 8 24-2 46 8 26-2 46-10 18-32 12-22-6-20-34 4-20-2-40-2-36 18-46z','#adb5bd')}${ln('M48 30l12-4M44 48l10-2','#868e96',5)}${pa('M54 84q18-8 22 6-2 26-18 24-10-6-4-30z','#dee2e6')}${ln('M100 30l20-8M104 52h22M100 74l18 8','#e5484d',5)}`,
sole:`${pa('M46 10q30-8 40 16 8 24-2 46 8 26-2 46-10 18-32 12-22-6-20-34 4-20-2-40-2-36 18-46z','#343a40')}${ln('M42 28l10-8 10 8 10-8 10 8M38 44l11-8 11 8 11-8 12 8M42 60l10-8 10 8 10-8 8 8M42 92l9-8 9 8 9-8 9 8M40 108l10-8 10 8 10-8 8 8','#dee2e6',5)}`,
push:`<rect x="72" y="18" width="60" height="110" rx="6" fill="#b9743c"/><rect x="80" y="28" width="44" height="40" rx="4" fill="#e0a368"/><rect x="80" y="76" width="44" height="40" rx="4" fill="#e0a368"/>${ci(88,48,4,'#5c3a1e')}${ci(88,96,4,'#5c3a1e')}<g transform="translate(-30,14) scale(.86)">${man({c:'#12a594',arms:[[112,70],[114,84]],legs:[[34,128],[70,130]],look:1,sad:1})}</g>`,
hotm:`<rect x="22" y="58" width="96" height="66" rx="14" fill="#868e96"/>${ci(52,92,18,'#ced4da')}${ring(6,a=>`<g transform="rotate(${a} 52 92)">${ln('M52 92V80','#495057',5)}</g>`)}<rect x="82" y="74" width="26" height="12" rx="4" fill="#e5484d"/><rect x="82" y="96" width="26" height="12" rx="4" fill="#ffd43b"/>${ln('M40 46q-10-12 0-22t0-20M70 46q-10-12 0-22t0-20M100 46q-10-12 0-22t0-20','#ff6b1a',7)}`,
noise:`${pa('M10 52h60l12 8v18l-12 8H54l-8 44H18l6-44H10z','#e5484d')}${ln('M82 69h36','#495057',7)}${pa('M118 60l18 9-18 9z','#868e96')}${ln('M96 34l12-22M112 46l22-14M96 104l12 22M112 92l22 14','#ff922b',7)}`,
block:`<rect x="14" y="44" width="112" height="60" rx="6" fill="#d9a066"/>${ln('M28 60q40 10 84 0M28 76q40 12 84 0M28 92q40 8 84 0','#b98045',4)}`,
marble:ci(70,70,46,'#7048e8')+pa('M40 84q30-6 44-50 26 26 6 58-26 24-50-8z','#b197fc')+el(52,48,12,8,'#fff','opacity=".9"'),
mat:`${pa('M24 40h92l20 74H4z','#22b8cf')}${[0,1,2].flatMap(r=>[0,1,2,3,4].map(c=>el(36-r*6+c*(17+r*3),56+r*21,6,4,'#c5f6fa'))).join('')}`,
oil:`${pa('M40 48h60v70q0 12-12 12H52q-12 0-12-12z','#ffd43b')}<rect x="50" y="34" width="40" height="16" rx="4" fill="#495057"/>${pa('M62 34L76 6l6 2-4 26z','#e5484d')}${pa('M98 18q12 16 0 22-12-6 0-22z','#ffb300')}${pa('M70 66q22 28 0 40-22-12 0-40z','#fff')}`,
wheel:`<rect x="24" y="42" width="92" height="14" rx="6" fill="#868e96"/>${ln('M44 56v14M96 56v14','#495057',9)}${wheel(44,92,25)}${wheel(96,92,25)}`,
sandp:`${pa('M16 30h92q-4 44 20 82H34Q14 74 16 30z','#c98f50')}${spots([[34,48,3],[52,40,2.5],[72,52,3],[92,44,2.5],[40,66,2.5],[60,72,3],[84,68,3],[48,90,3],[70,96,2.5],[96,92,3],[108,104,2.5],[36,78,2]],'#7a4b1e')}${pa('M108 30q14 8 16 22-8-6-16-4z','#f3dcb8')}`,
band:`${el(60,76,42,34,'none','stroke="#e5484d" stroke-width="11"')}${el(84,60,40,32,'none','stroke="#1c7ed6" stroke-width="11"')}`,
wax:`${pa('M22 70q0-40 48-40t48 40v40q0 18-48 18t-48-18z','#ffe066')}${el(70,50,46,18,'#fff3bf')}<text x="70" y="104" text-anchor="middle" font-size="34" font-weight="900" fill="#b97a00" font-family="'Noto Sans SC',sans-serif">蜡</text>`,
powder:`<rect x="42" y="50" width="56" height="78" rx="10" fill="#fff" stroke="#adb5bd" stroke-width="4"/><rect x="48" y="30" width="44" height="22" rx="6" fill="#f06595"/>${spots([[56,18,3],[70,12,3.5],[84,18,3],[64,22,2.5],[78,24,2.5]],'#ced4da')}<text x="70" y="100" text-anchor="middle" font-size="24" font-weight="900" fill="#d6336c" font-family="'Noto Sans SC',sans-serif">滑粉</text>`,
glove2:`${pa('M44 126V84L22 62q-4-12 8-14l20 18V26q4-10 13 0v28V16q6-10 14 0v38V22q6-9 13 0v36V36q6-9 13 0v60l-10 30z','#343a40')}${spots([[60,84,4],[76,84,4],[92,84,4],[66,98,4],[84,98,4]],'#ffd43b')}<rect x="42" y="114" width="54" height="14" rx="5" fill="#e5484d"/>`,
sole2:`${at(-6,-4,.62,'@sole')}${at(52,50,.62,IC.shoe)}`,
stream:`${pa('M6 78q34-26 84-24 30 2 44 20-16 16-46 18-50 2-82-14z','#fff','stroke="#adb5bd" stroke-width="4"')}${pa('M58 78l-26 40h16l36-36z','#e5484d')}${pa('M8 74L2 40h16l20 26z','#e5484d')}${spots([[60,68,4],[74,67,4],[88,68,4]],'#1c7ed6')}${pa('M106 62q14 2 20 10h-18z','#74c0fc')}${ln('M34 32q40-14 90 4M44 20q34-8 70 2','#74c0fc',4)}`,
planeB:`${pa('M10 54h96v36H10z','#ced4da')}${pa('M106 54h14v36h-14z','#74c0fc')}${pa('M44 72l-18 44h18l26-44z','#e5484d')}${pa('M12 54V22h16l8 32z','#e5484d')}${spots([[44,66,4],[60,66,4],[76,66,4],[92,66,4]],'#1c7ed6')}${ln('M126 40q-10 8 4 16M130 94q-12-6-4-16','#e5484d',5)}`,
wet:`${pa('M4 60h132v72H4z','#b9e3f5')}${ln('M4 60h132M4 96h132M48 60v72M92 60v72','#fff',4)}${el(66,98,46,16,'#4dabf7','opacity=".65"')}${el(50,92,12,4,'#fff')}${pa('M100 14q14 18 0 26-14-8 0-26zM30 20q12 16 0 22-12-6 0-22z','#4dabf7')}`,
box:cardbox(18,34,104,90)+ln('M52 104l-12 10M96 104l12 10','#7a4b28',4),
boxW:cardbox(24,18,92,78)+`<rect x="14" y="96" width="112" height="9" rx="4" fill="#495057"/>`+wheel(36,116,14)+wheel(104,116,14),
cap:`${pa('M56 30h28v18q20 8 20 30v42q0 12-12 12H48q-12 0-12-12V78q0-22 20-30z','#e5484d')}<rect x="50" y="12" width="40" height="22" rx="5" fill="#fff" stroke="#adb5bd" stroke-width="4"/>${ln('M58 16v14M66 16v14M74 16v14M82 16v14','#ced4da',3)}<rect x="40" y="80" width="60" height="30" rx="6" fill="#fff"/>${ci(70,95,10,'#e5484d')}`,
sciss:`${ln('M42 92L104 14M98 92L36 14','#a85f2a',11)}${ln('M42 92L104 14M98 92L36 14','#ced4da',4,'stroke-dasharray="10 12"')}${ci(70,54,7,'#5c3a1e')}${ci(34,108,18,'none','stroke="#e5484d" stroke-width="10"')}${ci(106,108,18,'none','stroke="#e5484d" stroke-width="10"')}`,
bike:`${ci(32,96,26,'none','stroke="#343a40" stroke-width="7"')}${ci(108,96,26,'none','stroke="#343a40" stroke-width="7"')}${ln('M32 96L54 54h40l14 42M54 54l18 42 22-42M32 96h40','#e5484d',7)}${ln('M94 54L88 32h18','#495057',7)}${ln('M54 54l-4-12M40 40h22','#495057',7)}`,
carrom:`<rect x="8" y="12" width="124" height="118" rx="8" fill="#5c3a1e"/><rect x="20" y="24" width="100" height="94" fill="#ffd8a8"/>${[[24,28],[116,28],[24,114],[116,114]].map(([x,y])=>ci(x,y,8,'#2b2440')).join('')}${ci(70,71,20,'none','stroke="#e5484d" stroke-width="3"')}${spots([[70,71,8],[86,64,8],[60,86,8]],'#343a40')}${spots([[56,62,8],[82,84,8]],'#fff')}${ci(44,98,10,'#4dabf7')}`,
flat:`<g transform="translate(0,-8)">${IC.shoe}</g>${ln('M20 124h96','#ced4da',5)}${ln('M8 132q20-8 34 0t34 0 34 0','#4dabf7',5)}`,
balloon:`${ln('M70 112q-10 14 2 26','#868e96',3)}${pa('M70 112l-8 9h16z','#c92a4b')}${el(70,62,42,50,'#ff6b8a')}${el(54,42,10,16,'#fff','opacity=".6" transform="rotate(20 54 42)"')}`,
pbottle:bottleP(70,20,64,112),pbottleD:bottleP(70,20,64,112,.3),
mount:`${pa('M4 128L56 26l24 40 16-20 40 82z','#7a8a99')}${pa('M56 26l-18 36 12-6 8 10 10-12 6 4z','#fff')}${pa('M96 46l-9 11 9 8 10-2z','#fff')}`,
hotair:`${pa('M70 6q46 2 46 44 0 26-30 48H54Q24 76 24 50 24 8 70 6z','#e5484d')}${pa('M70 6q20 6 20 44 0 26-12 48H62Q50 76 50 50 50 12 70 6z','#ffd43b')}${ln('M54 98l4 14M86 98l-4 14','#8a5a3a',3)}<rect x="54" y="110" width="32" height="24" rx="6" fill="#a8703a"/>${ln('M54 120h32','#7a4b28',3)}`,
gauge:`${ci(70,70,60,'#b9743c')}${ci(70,70,50,'#fff')}${ring(8,a=>`<g transform="rotate(${a} 70 70)">${ln('M70 26v8','#343a40',4)}</g>`)}${ln('M70 74L96 42','#e5484d',6)}${ci(70,70,7,'#343a40')}`,
syringe:`${ln('M70 112v24','#868e96',4)}${pa('M46 36h48v64l-18 12H64l-18-12z','#e7f5ff','stroke="#4dabf7" stroke-width="4"')}${pa('M48 66h44v33l-17 11H65l-17-11z','#51cf66')}<rect x="48" y="58" width="44" height="9" fill="#343a40"/>${ln('M70 58V14','#adb5bd',9)}${ln('M50 12h40','#868e96',9)}${ln('M36 36h68','#4dabf7',8)}`,
hook:`<rect x="8" y="10" width="26" height="120" rx="4" fill="#a5d8ff"/>${pa('M34 36q46 6 46 30T34 96z','#ff922b')}<rect x="78" y="58" width="16" height="16" rx="4" fill="#868e96"/>${ln('M92 66q18 4 14 26t-22 12','#495057',7)}`,
straw:`${ln('M88 8L70 116','#e5484d',9)}${pa('M28 40h84l-10 92H38z','#d3f1ff','stroke="#4dabf7" stroke-width="4" opacity=".75"')}${pa('M31 66h78l-7 62H38z','#ffa94d','opacity=".9"')}${ln('M82 44L70 116','#e5484d',9,'opacity=".6"')}`,
plunger:plunger(70,130),
card:`${pa('M36 14h68l-8 84H44z','#d3f1ff','stroke="#4dabf7" stroke-width="4"')}${pa('M38 24h64l-7 74H45z','#38d9a9')}<rect x="28" y="98" width="84" height="8" rx="3" fill="#d9a066"/>${arrow(70,138,70,112,'#e5484d',7)}`,
particle:ring(6,a=>`<g transform="rotate(${a} 70 70)">${ci(70,26,10,'#4dabf7')}${ln('M70 44v8','#a5d8ff',4)}</g>`)+ci(70,70,12,'#1c7ed6'),
brother:man({c:'#ff922b',arms:[[24,80],[30,90]],legs:[[62,130],[104,126]],look:1}),
runA:man({c:'#ff922b',p:'#2f5fd0',arms:[[34,84],[106,70]],legs:[[34,118],[104,128]],look:1}),
runB:man({c:'#ff922b',p:'#2f5fd0',arms:[[52,92],[96,92]],legs:[[62,130],[78,122]],look:1}),
kicker:man({c:'#e5484d',p:'#fff',arms:[[26,76],[108,58]],legs:[[48,130],[116,114]],look:1}),
keeper:man({c:'#ffd43b',p:'#2b2440',arms:[[18,46],[122,46]],legs:[[46,130],[94,130]]}),
girl:man({c:'#f783ac',p:'#7048e8',g:1}),
trophy:IC.cup
});
IC.sole2=IC.sole2.replace('@sole',IC.sole);
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);

/* ---------- 背景与场景 ---------- */
Object.assign(BG,{
room:`<rect width="600" height="450" fill="#ffedd5"/><rect y="330" width="600" height="120" fill="#d9a066"/>${ln('M0 330h600','#b98045',6)}${ln('M100 332l-40 118M250 332l-14 118M390 332l14 118M520 332l40 118','#c48f54',3)}<rect x="440" y="50" width="110" height="100" rx="8" fill="#a5d8ff" stroke="#fff" stroke-width="10"/>${ln('M495 50v100M440 100h110','#fff',6)}`,
table:`<rect width="600" height="450" fill="#e7f5ff"/><rect y="300" width="600" height="150" fill="#c98a4a"/><rect y="300" width="600" height="14" fill="#e0a368"/>${ln('M40 350h180M280 380h220M90 420h260M430 345h130','#b9743c',4)}`,
pitch:`<rect width="600" height="450" fill="#a9e0ff"/>${el(120,70,56,17,'#fff')}${el(430,50,60,18,'#fff')}<rect y="150" width="600" height="300" fill="#69c85a"/>${[0,2,4].map(i=>`<rect x="${i*120}" y="150" width="120" height="300" fill="#5bb84d"/>`).join('')}${ln('M0 158h600','#fff',6)}`,
hill:`<rect width="600" height="450" fill="#a9e0ff"/>${pa('M150 450L360 70l80 120 50-50 180 310z','#8795a3')}${pa('M360 70l-48 88 26-14 20 24 28-26 20 14z','#fff')}${pa('M0 400q200-50 600 0v50H0z','#69c85a')}`});
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#32204a',z);
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c';
const parts=(n,x,y,w,h,c='#1c7ed6',sd=1)=>Array.from({length:n},(_,i)=>{const a=Math.sin((i+1)*12.9*sd)*43758,b=Math.sin((i+1)*78.2*sd)*12543;return ci(x+(a-Math.floor(a))*w,y+(b-Math.floor(b))*h,6,c,`class="bob" style="animation-delay:${-(i%7)*.3}s"`)}).join('');
const dents=(x,y,k)=>bottleP(x,y,110,210,k);
const ART={
pushA:()=>sc('room',[['door',110,220,1.5],['drawer',300,250,1.1],['pushman',470,250,1.5,'bob']],T(300,56,'推一推，拉一拉，都用到力',ORG)),
pushB:()=>svg('0 0 600 450',`<rect width="300" height="450" fill="#fff3bf"/><rect x="300" width="300" height="450" fill="#d0ebff"/>${cardbox(150,180,110,110)}${fist(150,235,0,1,1)}${arrow(150,330,260,330,ORG,10)}${cardbox(320,180,110,110)}${ln('M430 235h50','#8a5a3a',7)}${fist(478,235,0,1,-1)}${arrow(340,330,450,330,BLU,10)}${T(150,80,'推力',ORG,40)}${T(450,80,'拉力',BLU,40)}${T(150,390,'推开')}${T(450,390,'拉过来')}`,'class="scene"'),
pushC:()=>svg('0 0 600 450',BG.room+at(210,200,1.35,man({c:'#ff922b',arms:[[104,76],[106,88]],legs:[[34,130],[72,130]],look:1}))+cardbox(355,260,120,120)+arrow(380,226,520,226,ORG,10)+T(300,60,'推：往外送',ORG,30)+T(300,420,'拉：往自己这边来',BLU,30),'class="scene"'),
pushD:()=>svg('0 0 600 450',`<rect width="600" height="450" fill="#e7f5ff"/><rect x="60" y="60" width="480" height="270" rx="12" fill="#fff" stroke="#868e96" stroke-width="12"/><text x="180" y="230" font-size="100" font-weight="900" fill="#343a40" text-anchor="middle" ${FT}>科</text><g class="push"><rect x="300" y="160" width="120" height="60" rx="10" fill="#495057"/><rect x="300" y="204" width="120" height="18" fill="#adb5bd"/>${fist(368,150,70,1.1)}</g>${arrow(300,290,440,290,ORG,9)}${arrow(420,312,280,312,BLU,9)}${T(300,390,'推力和拉力，都用到了',GRN,30)}`,'class="scene"'),
pushE:()=>svg('0 0 600 450',BG.room+at(150,140,1.7,IC.drawer)+`<g class="push">${fist(330,242,0,1,-1)}</g>`+arrow(390,320,530,320,BLU,10)+T(300,60,'按住，顺着箭头拖动',ORG,30),'class="scene"'),
efA:()=>svg('0 0 600 450',BG.soft+[['canflat','改变形状'],['pool1','静止变移动'],['football','改变速度'],['bat','改变方向'],['glove','停止移动']].map(([k,n],i)=>{const x=[110,300,490,205,395][i],y=[110,110,110,300,300][i];return at(x-49,y-60,.7,IC[k],0,'bob')+T(x,y+64,n,null,20)}).join('')+T(300,420,'力的五个效应',ORG,28),'class="scene"'),
efB:()=>sc('soft',[['can',110,180,1.1],['canflat',110,330,1],['sponge',300,170,1.1],['spongeSq',300,320,1.1],['dough',490,240,1.3]],T(300,50,'1  改变物体的形状',ORG,30)),
efC:()=>svg('0 0 600 450',`<rect width="600" height="450" fill="#2b8a3e"/>${ln('M0 24h600M0 426h600','#8a5a3a',44)}${ln('M20 330L236 238','#e0a368',13)}${pool(272,222,34,'#fffdf2')}${pool(440,150,34,'#e5484d','3')}${arrow(320,204,392,172,'#ffd43b',10)}${T(300,60,'2  让静止的物体移动',ORG,30)}`,'class="scene"'),
efD:()=>sc('pitch',[['kicker',170,270,1.7],['football',300,350,.6]],ln('M330 330h40M334 350h60M330 370h40','#fff',7)+arrow(400,350,560,350,'#ffd43b',12)+T(300,60,'3  改变物体移动的速度',ORG,30)),
efE:()=>svg('0 0 600 450',`<rect width="600" height="450" fill="#d0ebff"/><rect y="330" width="600" height="26" fill="#1864ab"/>${ln('M300 330v-60','#fff',8)}${at(40,110,1.5,IC.bat)}${ci(230,200,18,'#ff922b')}${arrow(540,110,264,190,'#868e96',8)}${arrow(260,216,540,290,'#e5484d',11)}${T(300,60,'4  改变物体移动的方向',ORG,30)}`,'class="scene"'),
efF:()=>sc('field',[['glove',200,240,2],['baseball',206,254,.62]],ln('M560 130Q400 120 290 210','#e5484d',8,'stroke-dasharray="4 20"')+T(300,60,'5  让物体停止移动',ORG,30)),
frA:()=>svg('0 0 600 450',BG.table+at(300,300,.7,IC.coin)+at(210,300,.7,`<g opacity=".4">${IC.coin}</g>`)+at(130,300,.7,`<g opacity=".2">${IC.coin}</g>`)+finger(150,340,0,1)+T(430,260,'咦，停下来了？',ORG,28),'class="scene"'),
frB:()=>svg('0 0 600 450',`<rect width="600" height="450" fill="#fff3bf"/>${pa('M120 90h360v130l-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14z','#1c7ed6')}${pa('M40 340V250l20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14 20 14 20-14v104z','#b9743c')}${T(300,150,'物体',null,30)}${T(300,300,'桌面',null,30)}${T(300,400,'互相接触，就有摩擦力',RED,32)}`,'class="scene"'),
frC:()=>svg('0 0 600 450',BG.table+at(216,170,1.2,IC.coin)+arrow(330,150,520,150,BLU,14)+arrow(270,300,80,300,RED,14)+T(425,100,'移动的方向',BLU,28)+T(170,370,'摩擦力的方向',RED,28),'class="scene"'),
frD:()=>svg('0 0 600 450',[['#d3f1ff','冰面：光滑','摩擦力小',470],['#c98a4a','木桌面','摩擦力中等',320],['#8a6a3a','砂纸：粗糙','摩擦力大',200]].map(([c,n,m,x],i)=>`<rect y="${i*150}" width="600" height="150" fill="${c}"/>${i===2?parts(40,0,302,600,146,'#5c421e'):''}${ln(`M50 ${i*150+100}H${x-40}`,'#fff',7,'stroke-dasharray="14 12"')}${at(x-42,i*150+58,.6,IC.coin)}${T(130,i*150+42,n,null,24)}${T(470,i*150+36,m,RED,22)}`).join(''),'class="scene"'),
frE:()=>svg('0 0 600 450',BG.table+`<rect x="380" y="314" width="110" height="110" rx="14" fill="#51cf66" opacity=".85"/>`+at(140,320,.7,IC.coin)+ln('M150 370H60','#ffc93c',12)+finger(130,372,0,.9)+T(435,280,'停在这里',GRN)+T(300,80,'往后拉，再放手',ORG,32),'class="scene"'),
gbA:()=>sc('field',[['slide',170,230,1.8],['brake',430,230,1.5]],T(300,50,'好处 1：减慢速度，停下来',GRN,28)),
gbB:()=>sc('soft',[['cupH',170,190,1.6],['shoe',430,180,1.5,'bob']],T(170,330,'握牢物体',GRN)+T(430,330,'站稳走路',GRN)+T(300,410,'好处 2 和 3',null,26)),
gbC:()=>sc('soft',[['hands',170,200,1.6],['match',430,200,1.5]],T(170,340,'双手温暖',GRN)+T(430,340,'点燃火柴',GRN)+T(300,410,'好处 4：产生热能',null,26)),
gbD:()=>svg('0 0 600 450',BG.soft+[['worn','花纹磨损'],['push','工作更费力'],['hotm','机器变热'],['noise','刺耳的声音']].map(([k,n],i)=>{const x=155+(i%2)*290,y=100+(i>>1)*205;return at(x-56,y-62,.85,IC[k],0,'bob')+T(x,y+82,n,RED,23)}).join(''),'class="scene"'),
gbE:()=>svg('0 0 600 450',BG.field+[['shoe',90,60],['noise',250,150],['hands',420,40]].map(([k,x,y])=>`<rect x="${x-6}" y="${y-6}" width="104" height="104" rx="18" fill="#fff"/>${at(x+2,y+2,.62,IC[k])}`).join('')+basket(300,360,1)+T(300,425,'接住正确的卡片',ORG,28),'class="scene"'),
paA:()=>svg('0 0 600 450',BG.field+[[0,'girl','轻，容易拉',GRN,.9],[300,'kidB','重，很费力',RED,1.25]].map(([x,k,t,c,s],i)=>`${ln(`M${x+130} 330Q${x+170} 300 ${x+206} 262`,'#8a5a3a',10)}${el(x+92,344,70,18,'#a8703a')}${at(x+92-70*s*.8,344-120*s*.8,s*.8,man({c:i?'#12a594':'#f783ac',p:'#7048e8',g:!i,legs:[[90,112],[104,112]]}))}${at(x+176,190,1,man({c:'#ff922b',arms:[[26,72],[30,84]],legs:[[62,130],[104,126]],look:1,sad:i}))}${T(x+150,410,t,c,26)}`).join('')+ln('M300 20v410','#fff',8)+T(300,50,'为什么拉弟弟比较费力？',ORG,28),'class="scene"'),
paB:()=>svg('0 0 600 450',pailArt(1,0,0)+T(300,40,'物体的质量会影响摩擦力吗？',ORG,26),'class="scene"'),
paC:()=>svg('0 0 600 450',pailArt(1,2,0)+arrow(300,150,390,150,BLU,9)+arrow(210,150,120,150,RED,9)+T(350,110,'拉力',BLU,24)+T(160,110,'摩擦力',RED,24)+T(300,40,'加弹珠，拉力变大',ORG,26),'class="scene"'),
paD:()=>svg('0 0 600 450',pailArt(3,1,0)+T(300,40,'木块增加了，摩擦力会怎样？',ORG,26),'class="scene"'),
ruA:()=>svg('0 0 600 450',`<rect width="300" height="450" fill="#d0ebff"/><rect x="300" width="300" height="450" fill="#ffe8cc"/>${at(20,240,1.6,IC.wet)}${at(60,130,1.2,man({c:'#ff922b',arms:[[20,50],[122,46]],legs:[[34,126],[112,118]],sad:1}),-14,'wig')}${at(420,210,1.25,IC.box)}${at(300,190,1.25,man({c:'#12a594',arms:[[108,76],[110,88]],legs:[[34,130],[72,130]],look:1,sad:1}))}${T(150,60,'摩擦力太小',BLU,30)}${T(450,60,'摩擦力太大',RED,30)}`,'class="scene"'),
ruB:()=>sc('soft',[['sole',110,190,1.2,'bob'],['mat',300,190,1.2,'bob'],['glove2',490,190,1.2,'bob']],T(110,310,'添加花纹',null,24)+T(300,310,'防滑垫',null,24)+T(490,310,'戴手套',null,24)+T(300,60,'增加摩擦力：让表面变粗糙',GRN,30)),
ruC:()=>sc('soft',[['boxW',110,190,1.2,'bob'],['oil',300,190,1.2,'bob'],['stream',490,190,1.25,'bob']],T(110,310,'轮子、滚轮',null,24)+T(300,310,'油、润滑剂',null,24)+T(490,310,'流线型设计',null,24)+T(300,60,'减少摩擦力',ORG,32)),
ruD:()=>sc('field',[['runA',150,250,1.6,'hop'],['wet',430,330,1.4]],at(240,60,.7,IC.mat)+at(360,60,.7,IC.oil)+at(480,60,.7,IC.wheel)+T(400,180,'选哪一个工具？',ORG,28)),
aiA:()=>svg('0 0 600 450',BG.field+parts(46,20,20,560,400)+at(230,170,1.5,IC.girl)+T(300,60,'空气粒子到处乱跑',BLU,32),'class="scene"'),
aiB:()=>svg('0 0 600 450',`<rect width="600" height="450" fill="#e7f5ff"/><rect x="430" width="170" height="450" fill="#ff922b"/>${[80,170,260,350].map((y,i)=>arrow(150+i%2*60,y,412,y+10,'#74c0fc',7)+ci(140+i%2*60,y,16,BLU)+ln(`M424 ${y-14}l-20-12M424 ${y+34}l-20 12`,'#ffd43b',7)).join('')}${T(515,220,'表面',null,30)}${T(230,415,'粒子撞击表面，产生气压',BLU,28)}`,'class="scene"'),
aiC:()=>svg('0 0 600 450',BG.soft+el(300,210,150,160,'#ff8fa8','stroke="#e8456b" stroke-width="8"')+parts(34,200,90,200,230)+[[300,40,300,8],[460,210,500,210],[140,210,100,210],[300,380,300,412]].map(a=>arrow(...a,RED,10)).join('')+T(300,210,'里面气压高',RED,28)+T(500,400,'胀大！',ORG,28),'class="scene"'),
aiD:()=>svg('0 0 600 450',BG.soft+dents(300,130,.34)+parts(4,280,220,40,90)+parts(16,20,40,170,360,BLU,2)+parts(16,410,40,170,360,BLU,3)+arrow(150,235,246,235,RED,12)+arrow(450,235,354,235,RED,12)+T(300,60,'外面气压高，瓶子被压扁',RED,30),'class="scene"'),
aiE:()=>svg('0 0 600 450',BG.soft+el(200,200,110,125,'#ff8fa8','stroke="#e8456b" stroke-width="8"')+parts(20,130,110,140,180)+`<rect x="420" y="70" width="70" height="270" rx="20" fill="#fff" stroke="#343a40" stroke-width="6"/><rect x="424" y="110" width="62" height="70" fill="#51cf66"/>`+pa('M408 146l-30-18v36z',RED)+T(300,400,'把指针留在绿色区',ORG,30),'class="scene"'),
flA:()=>svg('0 0 600 450',BG.hill+parts(5,260,20,220,60)+parts(34,20,330,560,90)+T(170,90,'山顶：空气稀薄',BLU,26)+T(300,424,'山脚：粒子很多',RED,26),'class="scene"'),
flB:()=>svg('0 0 600 450',BG.hill+at(150,20,.9,IC.gauge)+at(20,280,.9,IC.gauge)+T(480,60,'气压较低',BLU,28)+T(480,400,'气压较高',RED,28),'class="scene"'),
flC:()=>svg('0 0 600 450',`<rect width="300" height="450" fill="#a9e0ff"/>${pa('M0 220L120 90l180 130v230H0z','#5fa85a')}<rect x="300" width="300" height="450" fill="#ffe8cc"/><rect x="300" y="350" width="300" height="100" fill="#adb5bd"/>${bottleP(150,190,90,180)}${bottleP(450,190,90,180,.34)}${arrow(222,280,376,280,ORG,11)}${T(150,60,'金马仑高原',GRN,28)}${T(450,60,'怡保',ORG,28)}${T(150,410,'盖紧瓶盖')}${T(450,410,'凹陷了！',RED)}`,'class="scene"'),
flD:()=>svg('0 0 600 450',BG.soft+dents(300,130,.34)+parts(5,280,220,40,90)+parts(20,20,60,170,330,BLU,2)+parts(20,410,60,170,330,BLU,3)+arrow(150,235,246,235,RED,12)+arrow(450,235,354,235,RED,12)+T(300,60,'山下的气压比较高',RED,30)+T(300,390,'瓶子里的气压较低',BLU,24),'class="scene"'),
flE:()=>svg('0 0 600 450',BG.hill+at(120,140,1.5,IC.hotair,0,'bob')+arrow(110,300,110,170,ORG,11)+T(170,390,'按住往上飞',ORG,28),'class="scene"'),
toA:()=>svg('0 0 600 450',strawArt(.75,0)+T(420,60,'外面气压高，推上来',RED,26),'class="scene"'),
toB:()=>svg('0 0 600 450',syrArt(.7)+T(450,60,'里面气压下降',BLU,26),'class="scene"'),
toC:()=>svg('0 0 600 450',hookArt(1,1)+T(420,60,'周围气压高，压得紧',RED,26),'class="scene"'),
toD:()=>svg('0 0 600 450',plugArt(.3,.4)+T(300,40,'皮搋子帮忙通水槽',ORG,28),'class="scene"'),
toE:()=>svg('0 0 600 450',cardArt(3)+T(420,60,'大力士纸卡',ORG,30),'class="scene"'),
kiA:()=>sc('pitch',[['kicker',170,270,1.7],['football',290,360,.55]],goalArt(330,140,250,150)+arrow(330,340,430,240,'#ffd43b',11)+T(300,60,'点球大战！',ORG,36)),
kiB:()=>svg('0 0 600 450',BG.pitch+goalArt(60,100,480,240)+['推力','拉力','气压'].map((t,i)=>T(145+i*155,170,t,i===1?GRN:null,32)).join('')+at(240,220,.9,IC.keeper,0,'push')+at(265,350,.6,IC.football)+T(480,410,'点答案，射门！',ORG,26),'class="scene"')
};
function basket(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})">${ln('M-54-20q54-90 108 0','#8a5a3a',9)}${pa('M-70-20h140l-18 64q-52 14-104 0z','#d9a066')}${ln('M-64-2h128M-60 18h120M-40-18l8 60M0-18v64M40-18l-8 60','#a8703a',5)}</g>`}
function goalArt(x,y,w,h){let s='';for(let i=1;i<12;i++)s+=`M${x+i*w/12} ${y}v${h}`;for(let j=1;j<7;j++)s+=`M${x} ${y+j*h/7}h${w}`;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff40"/>`+ln(s,'#ffffffb0',2.5)+ln(`M${x} ${y+h}V${y}h${w}v${h}`,'#fff',12)}
// 木块实验：n 个木块、m 颗弹珠、木块移动的距离 d
function pailArt(n,m,d){const y=230,x=130+d;return `<rect width="600" height="450" fill="#e3f2fd"/><rect x="0" y="${y}" width="440" height="24" rx="4" fill="#e0a368"/><rect x="0" y="${y+24}" width="430" height="10" fill="#b9743c"/><rect x="40" y="${y+30}" width="28" height="190" fill="#868e96"/><rect x="370" y="${y+30}" width="28" height="190" fill="#868e96"/>${Array.from({length:n},(_,i)=>`<rect x="${x}" y="${y-46-i*46}" width="104" height="44" rx="5" fill="${['#d9a066','#e8b47a','#c98a4a'][i]}" stroke="#a8703a" stroke-width="3"/>${ln(`M${x+12} ${y-32-i*46}q40 8 80 0M${x+12} ${y-18-i*46}q40 8 80 0`,'#b98045',3)}`).join('')}${ln(`M${x+104} ${y-24}H452Q468 ${y-24} 468 ${y-6}V${y+50+d}`,'#e5484d',4)}${ci(452,y-6,16,'#adb5bd','stroke="#868e96" stroke-width="4"')}${ci(452,y-6,5,'#495057')}<g transform="translate(0,${d})">${ln(`M432 ${y+88}Q468 ${y+20} 504 ${y+88}`,'#495057',4)}${pa(`M428 ${y+86}h80l-9 82q-31 9-62 0z`,'#74c0fc','opacity=".75"')}${Array.from({length:m},(_,i)=>ci(446+(i%4)*15,y+156-(i>>2)*15,8,['#7048e8','#f06595','#12a594','#ff922b'][i%4])).join('')}${ln(`M428 ${y+86}h80`,'#1c7ed6',6)}</g>`}
/* 气压魔法屋：t 是进度 0..1 */
const upArrows=(a)=>a.map(p=>arrow(...p,RED,8)).join('');
function strawArt(t,hole){const top=60,yb=330,ys=250,lv=ys-(ys-top-6)*t;return `<rect width="600" height="450" fill="#fff3d6"/><rect y="388" width="600" height="62" fill="#c98a4a"/><g transform="translate(50,72) scale(.84)">${pa('M130 200h170l-14 184H144z','#e7f5ff','stroke="#4dabf7" stroke-width="6"')}${pa(`M${134+(t>0&&!hole?0:0)} ${ys+t*14}h${162}l-11 ${128-t*14}H145z`,'#ffa94d')}<rect x="204" y="${top}" width="24" height="${yb-top}" fill="#fff" stroke="#e5484d" stroke-width="5"/><rect x="207" y="${hole?ys+t*6:lv}" width="18" height="${yb-(hole?ys+t*6:lv)-3}" fill="#ff922b"/>${hole?ci(228,130,9,'#fff3d6','stroke="#e5484d" stroke-width="4"')+(t>0?arrow(300,130,246,130,BLU,8)+T(390,130,'空气进去了',BLU,22):''):parts(Math.round(7*(1-t)),208,70,14,Math.max(10,lv-80),'#74c0fc')}${t>0?arrow(160,170,160,226,RED,9)+arrow(272,170,272,226,RED,9)+T(100,146,hole?'气压一样':'气压较高',RED,20):''}<g transform="translate(-30,0)">${ci(300,20,58,SK)}${pa('M242 24q0-66 60-66t60 66l0-60h-120z',HR)}${eye(282,16,6)}${el(262,42,14,t>0?7:5,'#c2255c')}${el(300,38,9,6,'#ff8fa3')}</g></g>`}
function syrArt(t){const y0=190,yb=330,py=yb-10-t*120;return `<rect width="600" height="450" fill="#e3f2fd"/><rect y="400" width="600" height="50" fill="#a9c7de"/>${pa('M110 250h260l-16 154H126z','#fff','stroke="#4dabf7" stroke-width="6" opacity=".8"')}${pa(`M${114} ${290+t*22}h252l-12 ${112-t*22}H126z`,'#69db7c')}<rect x="200" y="${y0-24}" width="80" height="${yb-y0+30}" rx="6" fill="#ffffffd0" stroke="#1c7ed6" stroke-width="5"/>${pa(`M226 ${yb+6}h28l-8 34h-12z`,'#a5d8ff','stroke="#1c7ed6" stroke-width="4"')}<rect x="203" y="${py}" width="74" height="${yb-py+3}" fill="#51cf66"/><rect x="203" y="${py-14}" width="74" height="16" fill="#343a40"/><rect x="230" y="${py-170}" width="20" height="158" fill="#adb5bd"/><rect x="196" y="${py-184}" width="88" height="18" rx="8" fill="#868e96"/>${[0,1,2,3,4].map(i=>ln(`M203 ${yb-10-i*30}h18`,'#1c7ed6',4)).join('')}${t>.05?arrow(150,226,150,280,RED,9)+arrow(330,226,330,280,RED,9)+T(450,220,'外面气压较高',RED,22):''}`}
// s: 0 没按 1 按扁；bag 挂上书包
function hookArt(s,bag){return `<rect width="600" height="450" fill="#fff3d6"/><rect width="190" height="450" fill="#74c0fc"/>${ln('M0 90h190M0 180h190M0 270h190M0 360h190M95 0v450','#d3f1ff',6)}${s?pa('M190 120q58 10 58 80t-58 80z','#ff922b'):pa('M196 110q120 14 120 90t-120 90q34-90 0-180z','#ff922b')}${s?'':parts(6,206,150,60,100,'#1c7ed6')}<rect x="${s?244:312}" y="184" width="34" height="32" rx="7" fill="#868e96"/>${ln(`M${s?278:346} 200q40 6 34 50t-54 22`,'#495057',12)}${s?[120,200,280].map(y=>arrow(420,y,300-(y===200?-22:0),y===200?160:y,RED,9)).join('')+arrow(200,104,222,60,BLU,7)+arrow(200,296,222,340,BLU,7):''}${bag?`<g transform="translate(236,262)">${pa('M10 40q0-40 50-40t50 40v80q0 16-16 16H26q-16 0-16-16z','#7048e8')}<rect x="28" y="66" width="64" height="44" rx="10" fill="#b197fc"/>${ln('M44 4q0-22 16-22t16 22','#5f3dc4',8)}</g>`:''}`}
// p: 皮搋子的高度 0 压下 1 拉起；c: 畅通程度 0..1
function plugArt(p,c){const y=226-p*70;return `<rect width="600" height="450" fill="#e3f2fd"/>${pa('M60 120h40v110h140v44H60zM500 120h-40v110H320v44h180z','#adb5bd')}${pa(`M100 ${150+c*70}h360v${80-c*70}H100z`,'#74c0fc','opacity=".8"')}<rect x="240" y="230" width="80" height="150" fill="#d0ebff" stroke="#868e96" stroke-width="6"/><rect x="240" y="340" width="330" height="70" fill="#d0ebff" stroke="#868e96" stroke-width="6"/><rect x="246" y="300" width="68" height="60" fill="#d0ebff"/>${c<1?[[380,376],[404,362],[402,388],[428,374],[446,388],[442,360]].map(([x,yy],i)=>`<g transform="translate(${c*(40+i*24)},${Math.sin(i*2)*c*10})">${ci(x,yy,14,['#a8703a','#69a84f','#ff922b'][i%3])}</g>`).join(''):''}${c>=1?ln('M280 250v110q0 14 14 14h260','#4dabf7',26,'class="flow" stroke-dasharray="20 12"'):''}<g class="plg">${plunger(280,y+6,p<.2?1:0)}</g>`}
// 纸卡：0 杯子 1 盖上 2 倒转 3 放手
function cardArt(s){const g=`${pa('M-70-110h140l-14 210H-56z','#e7f5ff','stroke="#4dabf7" stroke-width="6" opacity=".9"')}${pa('M-67-94h134l-12 188h-110z','#38d9a9')}${s>0?'<rect x="-92" y="-122" width="184" height="13" rx="5" fill="#d9a066" stroke="#a8703a" stroke-width="3"/>':''}`;return `<rect width="600" height="450" fill="#fff3d6"/><rect y="400" width="600" height="50" fill="#c98a4a"/><g transform="translate(300,${s>1?190:290}) rotate(${s>1?180:0})">${g}</g>${s===2?`<g transform="translate(300,330) rotate(-90)">${fist(0,0,0,1.2)}</g>`:''}${s===3?[230,300,370].map(x=>arrow(x,394,x,322,RED,11)).join('')+parts(12,130,330,240,60,BLU)+T(490,360,'大气压往上推',RED,22):''}${s===1?finger(300,166,90,.9):''}`}
/* 推推拉拉：t 是拖动的进度 */
const PEN='#7048e8';
const ACT={
drawer:{d:[150,0],h:[372,190],draw:t=>`<rect x="110" y="60" width="230" height="250" rx="10" fill="#b9743c"/><rect x="122" y="74" width="206" height="66" rx="6" fill="#8a5a3a"/><rect x="122" y="152" width="206" height="72" rx="6" fill="#5c3a1e"/><rect x="122" y="236" width="206" height="62" rx="6" fill="#8a5a3a"/><g transform="translate(${t*150},0)"><rect x="124" y="160" width="206" height="60" rx="6" fill="#ffc58a"/>${ln('M150 160v-14M176 160v-20M200 160v-12',PEN,8)}<rect x="326" y="150" width="14" height="78" rx="4" fill="#e0a368"/><rect x="340" y="178" width="24" height="18" rx="8" fill="#495057"/>${fist(366,188,0,1,-1)}</g>`},
cart:{d:[200,0],h:[130,130],draw:t=>`${ln('M20 306h560','#adb5bd',8)}<g transform="translate(${t*200},0)">${at(120,84,1.6,IC.cart)}${fist(146,126,0,1)}</g>`},
capoff:{d:[110,0],h:[420,180],draw:t=>`<rect x="80" y="158" width="250" height="44" rx="12" fill="${PEN}"/>${pa('M330 162l54 14v10l-54 14z','#d0bfff')}<g transform="translate(${t*110},0)"><rect x="318" y="152" width="104" height="56" rx="14" fill="#5f3dc4"/><rect x="330" y="142" width="80" height="9" rx="4" fill="#b197fc"/>${fist(428,182,0,1,-1)}</g>`},
capon:{d:[130,0],h:[180,180],draw:t=>`<rect x="370" y="158" width="190" height="44" rx="12" fill="#e8590c"/>${pa('M370 162l-54 14v10l54 14z','#ffd8a8')}<g transform="translate(${t*130},0)"><rect x="150" y="152" width="104" height="56" rx="14" fill="#a83a00"/><rect x="164" y="142" width="80" height="9" rx="4" fill="#ffa94d"/>${fist(150,182,0,1)}</g>`},
suitcase:{d:[180,0],h:[232,170],draw:t=>`${ln('M10 306h580','#adb5bd',8)}<g transform="translate(${t*180},0)"><rect x="70" y="170" width="96" height="116" rx="14" fill="#e5484d"/>${ln('M94 186v84M118 186v84M142 186v84','#ff8787',6)}${wheel(88,296,12)}${wheel(150,296,12)}${ln('M150 172L230 170','#495057',8)}<g transform="translate(190,58) scale(1.75)">${man({c:'#12a594',arms:[[24,64],[104,84]],legs:[[46,130],[96,130]],look:1})}</g></g>`},
piano:{d:[0,58],h:[300,120],draw:t=>`<rect x="60" y="150" width="480" height="160" rx="10" fill="#343a40"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${78+i*64}" y="${168+(i===3?t*9:0)}" width="58" height="${128-(i===3?0:0)}" rx="6" fill="${i===3&&t>.9?'#ffe066':'#fff'}"/>`).join('')}${[0,1,3,4,5].map(i=>`<rect x="${120+i*64}" y="168" width="36" height="70" rx="4" fill="#1b1b22"/>`).join('')}<g transform="translate(0,${t*58-20})">${finger(300,176,90,1)}</g>`},
bow:{d:[-150,0],h:[330,180],draw:t=>{const x=330-t*150;return `${ln('M340 20Q470 180 340 340','#8a5a3a',14)}${ln(`M340 22L${x} 180 340 338`,'#495057',4)}${ln(`M${x} 180h200`,'#d9a066',7)}${pa(`M${x+200} 168l30 12-30 12z`,'#868e96')}${pa(`M${x} 180l-4-14h26l8 14-8 14h-26z`,'#e5484d')}${fist(x,182,0,.95)}`}},
board:{d:[260,0],h:[150,170],draw:(t,m)=>`<rect x="40" y="30" width="520" height="270" rx="12" fill="#fff" stroke="#868e96" stroke-width="12"/><text x="300" y="206" font-size="120" font-weight="900" text-anchor="middle" fill="#343a40" opacity="${1-(m||0)}" ${FT}>科学</text><g transform="translate(${t*260},0)"><rect x="90" y="140" width="120" height="66" rx="10" fill="#495057"/><rect x="90" y="190" width="120" height="18" fill="#adb5bd"/>${fist(156,128,70,1.1)}</g>`}
};
const ship=()=>svg('0 0 460 330',`${el(230,306,216,22,'#0002')}${at(2,150,1.05,IC.kicker,0,'bob')}${at(112,250,.45,IC.football,0,'wig')}${at(320,140,1.1,IC.hotair,0,'bob')}<g transform="translate(142,64) scale(.98)">${robotIn}</g>${at(20,24,.8,IC.balloon,0,'bob')}${at(300,240,.55,IC.coin,0,'hop')}${at(350,30,.7,IC.gauge,0,'bob')}`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,ACT,strawArt,syrArt,hookArt,plugArt,cardArt,pailArt};
