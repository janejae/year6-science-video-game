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
/* ---------- 通用小人（140x140） ---------- */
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
const TX=(x,y,s,z,f='#32204a',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="900" fill="${f}" ${FT}>${s}</text>`;
const car=(c,d)=>`${el(70,112,60,6,'#0002')}${pa('M8 92q0-22 26-26l18-26q4-6 12-6h28q8 0 14 7l18 26q12 2 12 14v15q0 6-6 6H14q-6 0-6-10z',c)}${pa('M46 64l13-20q2-3 6-3h9v23zM80 41h11q4 0 7 4l13 19H80z','#d3f1ff')}${pa('M8 88h128v8H8z',d,'opacity=".55"')}${el(130,80,5,6,'#ffe066')}${el(12,80,4,6,'#ff8787')}${wheel(38,102,15)}${wheel(104,102,15)}`;
const turtleSide=(sh,sk,ridge)=>`${el(70,122,54,6,'#0001')}${pa('M104 84q8-22 24-18 14 6 8 20-8 10-28 10z',sk)}${pa('M22 92L4 104l22 2z',sk)}${pa('M88 98q26 10 30 34-26-2-46-26z',sk)}${pa('M38 100q-10 14-26 18 6-16 14-24z',sk)}${pa('M16 94Q30 44 74 48q36 4 38 44-46 18-96 2z',sh)}${ridge}${eye(124,76,5)}${ln('M134 86q-6 4-12 2',INK,2.6)}`;
/* ---------- 第9课的小图标（140x140） ---------- */
const mic=(x,y,r,c,d)=>`${ring(8,a=>`<g transform="rotate(${a} ${x} ${y})">${ln(`M${x} ${y-r}v${-r*.35}`,d,r*.16)}</g>`)}${ci(x,y,r,c)}${eyes2(x,y-r*.1,r*.36,r*.2)}${smile(x,y+r*.3,r*.3)}`;
const crateB=(c)=>`<rect x="8" y="8" width="124" height="124" rx="14" fill="${c}"/><rect x="18" y="18" width="104" height="104" rx="9" fill="#fff"/>${ln('M8 40h10M8 100h10M122 40h10M122 100h10','#0002',8)}`;
const sm=(i,x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${i}</g>`;
const binB=(c,sy='')=>`${el(70,130,44,6,'#0002')}${pa('M26 40h88l-8 84q-1 8-9 8H43q-8 0-9-8z',c)}<rect x="18" y="26" width="104" height="18" rx="8" fill="${c}"/><rect x="18" y="26" width="104" height="18" rx="8" fill="#fff" opacity=".28"/><rect x="54" y="15" width="32" height="12" rx="5" fill="${c}"/>${sy}`;
const RECY=(x,y,r,c='#fff')=>ring(3,a=>`<g transform="rotate(${a} ${x} ${y})">${ln(`M${x-r*.55} ${y-r*.62}h${r*.8}`,c,r*.3)}${pa(`M${x+r*.2} ${y-r*1.05}l${r*.62} ${r*.44}-${r*.62} ${r*.44}z`,c)}</g>`);
const fac=(roof,wall,sign)=>`${el(70,132,62,6,'#0002')}<rect x="14" y="56" width="112" height="76" rx="6" fill="${wall}"/>${pa('M8 60L70 20l62 40z',roof)}<rect x="52" y="92" width="36" height="40" rx="5" fill="#495057"/>${sign}`;
const flw=(x,y,r,c)=>ring(6,a=>`<g transform="rotate(${a} ${x} ${y})">${ci(x,y-r,r*.62,c)}</g>`)+ci(x,y,r*.6,'#ffd43b');
Object.assign(IC,{
news:`<g transform="rotate(-6 70 70)"><rect x="16" y="22" width="108" height="96" rx="5" fill="#ced4da"/><rect x="12" y="18" width="104" height="96" rx="5" fill="#f8f5ec"/><rect x="22" y="28" width="84" height="16" fill="#495057"/><rect x="22" y="52" width="40" height="34" fill="#adb5bd"/>${ln('M70 56h36M70 66h36M70 76h36M70 86h30M22 96h84M22 105h60','#adb5bd',4)}</g>`,
carton:`${el(70,126,56,6,'#0002')}${pa('M18 54h104v68H18z','#d9a066')}${pa('M18 54L4 34l52-6 14 26zM122 54l14-20-52-6-14 26z','#e8bd8a')}${pa('M18 54h104v14H18z','#c08a4e')}<rect x="60" y="54" width="20" height="68" fill="#f3dcb8"/>${ln('M30 104h18M30 112h12','#a8703a',4)}`,
book:`${pa('M70 36Q42 18 12 28v84q30-10 58 8z','#fff','stroke="#1c7ed6" stroke-width="5"')}${pa('M70 36q28-18 58-8v84q-30-10-58 8z','#fff','stroke="#1c7ed6" stroke-width="5"')}${ln('M24 48q18-4 34 6M24 64q18-4 34 6M24 80q18-4 34 6M82 54q16-10 34-6M82 70q16-10 34-6M82 86q16-10 34-6','#adb5bd',4)}`,
sheet:`<rect x="26" y="26" width="84" height="98" rx="4" fill="#dee2e6"/><rect x="20" y="20" width="84" height="98" rx="4" fill="#fff" stroke="#74c0fc" stroke-width="4"/>${ln('M34 42h56M34 58h56M34 74h40','#a5d8ff',5)}${RECY(86,98,17,'#2b8a3e')}${ln('M120 16v16M112 24h16','#ffd43b',5)}`,
pulp:`${el(70,126,50,6,'#0002')}${pa('M18 56h104l-10 58q-2 12-14 12H42q-12 0-14-12z','#74c0fc')}${el(70,56,54,17,'#e9e4d8')}${el(70,54,46,12,'#f8f5ec')}${spots([[46,54,5],[70,60,4],[92,52,6],[60,48,3]],'#ced4da')}${ln('M88 50L110 12','#a8703a',8)}`,
gjar:`${el(70,128,36,5,'#0002')}<rect x="40" y="10" width="60" height="20" rx="6" fill="#e5484d"/>${pa('M44 30h52q0 10 8 16 6 6 6 16v52q0 12-12 12H42q-12 0-12-12V62q0-10 6-16 8-6 8-16z','#c5f0ee','stroke="#5fb8b2" stroke-width="5" opacity=".92"')}${ln('M42 62v44','#fff',8,'opacity=".9"')}<rect x="52" y="68" width="48" height="32" rx="5" fill="#fff" opacity=".85"/>${ci(76,84,9,'#e5484d')}`,
cullet:`${el(70,122,54,7,'#0002')}${pa('M18 118l14-40 26 8 8 32z','#8ce0c8')}${pa('M52 118l10-64 30 22-2 42z','#c5f0ee','stroke="#5fb8b2" stroke-width="3"')}${pa('M84 118l18-36 22 36z','#63c7b0')}${pa('M38 72l12-28 14 22-8 14z','#a5d8ff','stroke="#5fb8b2" stroke-width="3"')}${ln('M68 74l6 30M100 96l6 14','#fff',4)}`,
nbot:`${el(70,130,28,5,'#0002')}${pa('M58 12h24v28q0 10 10 18 6 6 6 16v44q0 10-10 10H52q-10 0-10-10V74q0-10 6-16 10-8 10-18z','#69db9c','stroke="#2b8a3e" stroke-width="5"')}<rect x="54" y="6" width="32" height="12" rx="4" fill="#ffd43b"/>${ln('M54 76v40','#fff',7,'opacity=".8"')}${ln('M118 20v18M109 29h18M24 52v14M17 59h14','#ffd43b',5)}`,
pbot:`<g transform="rotate(16 70 70)"><rect x="58" y="6" width="24" height="14" rx="4" fill="#1c7ed6"/>${pa('M60 20h20q0 14 12 22 4 6 4 14v62q0 12-12 12H56q-12 0-12-12V56q0-8 4-14 12-8 12-22z','#d0ebff','stroke="#4dabf7" stroke-width="4"')}<rect x="46" y="64" width="48" height="28" fill="#ff8787"/>${ln('M54 78h32','#fff',5)}${ln('M54 100h32M54 112h32','#74c0fc',4)}</g>`,
pellet:`${el(70,122,54,7,'#0002')}${[[34,108],[56,112],[80,110],[104,108],[44,94],[68,94],[92,92],[56,78],[80,76],[68,62]].map(([x,y],i)=>`<rect x="${x-12}" y="${y-9}" width="24" height="19" rx="9" fill="${['#4dabf7','#74c0fc','#339af0'][i%3]}"/>${el(x-4,y-4,5,3,'#fff','opacity=".8"')}`).join('')}`,
pail:`${el(70,128,40,6,'#0002')}${ln('M26 46q44-70 88 0','#868e96',6)}${pa('M22 44h96l-12 78q-1 8-9 8H43q-8 0-9-8z','#1c7ed6')}${el(70,44,49,12,'#4dabf7')}${el(70,45,41,8,'#1864ab')}${RECY(70,90,20)}${ln('M126 14v16M118 22h16','#ffd43b',5)}`,
bag:`${pa('M30 50q-10 60 4 82 36 10 72 0 14-22 4-82-40 10-80 0z','#f1f3f5','stroke="#adb5bd" stroke-width="4" opacity=".95"')}${ln('M42 52q-4-38 14-38 12 0 10 38M74 52q0-38 12-38 16 0 12 38','#adb5bd',6)}${ln('M48 74q6 24 0 46M90 72q-6 26 2 48','#ced4da',5)}`,
toy:`${el(70,128,50,6,'#0002')}<rect x="38" y="16" width="64" height="48" rx="12" fill="#ff922b"/>${ci(56,40,9,'#fff')}${ci(56,40,4,INK)}${ln('M78 34l14 12M92 34l-14 12',INK,5)}${ln('M58 56h24','#fff',5)}<rect x="44" y="72" width="54" height="42" rx="9" fill="#4dabf7"/>${ln('M62 72l8 14-10 10 10 18',INK,4)}${ln('M44 82L22 96','#4dabf7',12)}<g transform="rotate(30 118 104)"><rect x="104" y="98" width="30" height="12" rx="6" fill="#4dabf7"/></g>${ln('M58 114v12M86 114v12','#e8590c',11)}`,
tin:`${el(70,126,40,6,'#0002')}<rect x="32" y="36" width="76" height="86" fill="#adb5bd"/>${el(70,122,38,9,'#adb5bd')}<rect x="32" y="52" width="76" height="52" fill="#e5484d"/>${ci(70,78,16,'#ffd43b')}${el(70,36,38,10,'#495057')}<g transform="rotate(-38 104 32)">${el(104,18,30,10,'#dee2e6','stroke="#868e96" stroke-width="3"')}</g>${ln('M32 112h76M32 118h76','#868e96',2.5)}`,
canx:`<g transform="rotate(-10 70 70)">${pa('M38 24h64l-6 24 8 22-10 20 8 26H38l6-26-10-20 10-22z','#4dabf7')}${el(70,24,32,8,'#ced4da')}${el(70,24,10,4,'#868e96')}${el(70,116,32,8,'#adb5bd')}${ln('M48 50l20 8 22-6M46 88l22-8 20 8','#1864ab',4)}</g>`,
ingot:`${el(70,118,58,7,'#0002')}${pa('M14 114l12-34h38l12 34zM74 114l12-34h30l12 34z','#ced4da')}${pa('M26 80h38l-5-9H31zM86 80h30l-5-9H91z','#f1f3f5')}${pa('M42 78l12-34h36l12 34z','#adb5bd')}${pa('M54 44h36l-5-10H59z','#f1f3f5')}${ln('M56 66l8-14','#fff',5)}`,
ncan:`${el(70,128,34,5,'#0002')}<rect x="38" y="24" width="64" height="96" rx="8" fill="#f1f3f5"/>${el(70,24,32,8,'#ced4da')}${el(70,24,10,4,'#868e96')}${el(70,120,32,7,'#adb5bd')}<rect x="38" y="44" width="64" height="56" fill="#40c057"/>${RECY(70,74,19)}${ln('M120 20v18M111 29h18M20 62v14M13 69h14','#ffd43b',5)}`,
pot:`${el(70,122,48,6,'#0002')}${pa('M20 50h92v44q0 24-24 24H44q-24 0-24-24z','#868e96')}<rect x="14" y="42" width="104" height="14" rx="7" fill="#adb5bd"/>${ln('M112 62q22-2 20 16','#495057',9)}${pa('M52 118l8-26-10-8 16-26 0 24 12 6-10 30z','#343a40')}${ln('M30 66v26','#ced4da',6)}`,
batt:`<g transform="rotate(-24 60 74)"><rect x="34" y="34" width="44" height="88" rx="7" fill="#343a40"/><rect x="34" y="34" width="44" height="30" rx="7" fill="#e8a33d"/><rect x="46" y="24" width="20" height="12" rx="3" fill="#ced4da"/>${ln('M48 50h16M56 42v16','#fff',5)}</g><g transform="rotate(20 98 86)"><rect x="82" y="50" width="34" height="72" rx="6" fill="#2b8a3e"/><rect x="82" y="96" width="34" height="26" rx="6" fill="#ffd43b"/><rect x="92" y="42" width="14" height="10" rx="3" fill="#ced4da"/></g>`,
pills:`<g transform="rotate(-10 70 74)"><rect x="20" y="30" width="78" height="92" rx="9" fill="#ced4da"/>${[0,1,2].map(r=>[0,1].map(c=>el(42+c*34,48+r*28,12,9,c+r?'#69db7c':'#868e96')+el(39+c*34,45+r*28,4,3,'#fff')).join('')).join('')}</g><g transform="rotate(38 108 100)"><rect x="86" y="90" width="46" height="21" rx="10" fill="#e5484d"/><rect x="109" y="90" width="23" height="21" rx="10" fill="#fff" stroke="#e5484d" stroke-width="2"/></g>`,
tube:`<g transform="rotate(-38 70 70)"><rect x="4" y="58" width="132" height="24" rx="8" fill="#f8f9fa" stroke="#ced4da" stroke-width="3"/><rect x="4" y="58" width="17" height="24" rx="5" fill="#868e96"/><rect x="119" y="58" width="17" height="24" rx="5" fill="#868e96"/>${ln('M4 64h-7M4 76h-7M136 64h7M136 76h7','#495057',4)}${ln('M32 66h70','#d0ebff',6)}<rect x="22" y="60" width="13" height="20" fill="#adb5bd" opacity=".8"/></g>`,
fishb:`${ln('M46 70h66','#f1e9d8',8)}${ln('M58 48l10 44M74 50l8 40M90 54l6 32','#f1e9d8',7)}${pa('M50 70Q40 44 18 52 4 60 4 72q0 12 14 18 22 6 32-20z','#f1e9d8','stroke="#cbbf9f" stroke-width="3"')}${ln('M18 62l10 10M28 62l-10 10',INK,4)}${pa('M110 70l24-20-6 20 6 20z','#f1e9d8','stroke="#cbbf9f" stroke-width="3"')}`,
banana:`${el(70,124,54,6,'#0002')}${pa('M62 30q6-14 18-10l-2 16q26 22 50 74-30 4-46-34-2 34-22 46-18-10-10-50Q34 100 8 100 24 50 62 30z','#ffd43b')}${pa('M62 34q-26 24-42 58 22-6 38-42zM78 38q22 24 38 60-22-6-34-46z','#fff3bf')}${pa('M66 18h12l2 16H64z','#7a4b2a')}${spots([[44,66,3],[66,92,4],[100,72,3]],'#a8703a')}`,
egg:`${el(70,122,46,6,'#0002')}${pa('M22 78q4 44 48 44t48-44l-14 10-12-14-14 14-14-14-14 14-12-14z','#fff3e0','stroke="#e8c9a0" stroke-width="4"')}${pa('M44 52q8-34 30-34t32 36l-14-8-12 12-12-12-12 14z','#fff3e0','stroke="#e8c9a0" stroke-width="4"')}`,
poop:`${el(70,124,54,7,'#0002')}${pa('M18 108q0-20 22-20-8-18 14-24-6-20 22-34 0 16 14 20 14 6 6 20 18 2 14 20 18 2 14 20-4 14-28 14H40q-22 0-22-16z','#7a5230')}${ln('M42 90q28 10 56-2M56 66q18 8 34 0','#5c3b1f',5)}${ln('M34 40q8-10 0-20M112 44q8-10 0-20','#a9b665',5)}`,
leaf:`<g transform="rotate(20 70 70)">${pa('M70 8q50 34 38 78-10 30-38 32-28-2-38-32Q20 42 70 8z','#51b848')}${ln('M70 24v112M70 56l22-14M70 56L48 42M70 80l26-14M70 80L44 66M70 102l18-10M70 102L52 92','#2f7d2a',4.5)}</g>`,
leafR:`<g transform="rotate(20 70 70)">${pa('M70 8q50 34 38 78-10 30-38 32-28-2-38-32Q20 42 70 8z','#8a5a2b')}${ln('M70 24v112M70 56l22-14M70 56L48 42M70 80l26-14M70 80L44 66M70 102l18-10M70 102L52 92','#5c3b1f',4.5)}${[[50,54,9],[90,70,12],[56,88,10],[84,42,7],[78,104,6]].map(([x,y,r])=>el(x,y,r,r*.75,'#e0c9a6')).join('')}</g>${spots([[36,36,5],[104,40,4],[112,96,5]],'#7a9b58')}`,
branch:`${ln('M12 118Q60 92 126 26','#8a5a3a',13)}${ln('M56 94L42 50M84 68l36 12','#8a5a3a',8)}${el(38,40,10,16,'#69b34c','transform="rotate(-18 38 40)"')}${el(128,86,16,9,'#69b34c')}${ln('M22 112Q62 90 112 40','#a8754f',4)}`,
bread:`${el(70,124,50,6,'#0002')}${pa('M24 54q-14-32 22-34 24-8 48 0 36 2 22 34v58q0 8-8 8H32q-8 0-8-8z','#c77f3c')}${pa('M34 56q-12-24 16-26 20-6 40 0 28 2 16 26v52H34z','#ffe3b3')}${spots([[54,60,4],[80,52,4],[66,82,5],[90,88,4]],'#f0c078')}`,
breadR:`${el(70,122,42,6,'#0002')}${pa('M36 66q-8-22 18-24 10-10 24 2 28-2 26 20l-8 14 8 20-12 14-20-4-18 8-14-10 4-16z','#c9b27c')}${[[54,62,13],[84,68,12],[66,92,13],[92,94,8]].map(([x,y,r],i)=>ci(x,y,r,['#7a9b58','#5c7d4a','#8aa86a','#dfe6d2'][i])).join('')}${spots([[50,58,3],[86,64,3],[68,96,3]],'#cfe0b8')}${spots([[24,104,5],[116,110,5]],'#c9b27c')}`,
cloth:`${pa('M42 20L8 46l16 24 14-8v62h64V62l14 8 16-24-34-26q-28 20-56 0z','#74c0fc','stroke="#339af0" stroke-width="4"')}${pa('M50 88h18v18H50z','#ffd43b')}${ln('M48 86l22 22M70 86l-22 22','#e8590c',3)}${ln('M84 96l12 10-6 8','#339af0',4)}`,
foil:`${el(70,120,52,6,'#0002')}${pa('M20 92l10-38 22-14 18-20 26 12 20 22 8 34-20 24-34 6-32-4z','#ced4da')}${pa('M30 54l22-14 8 26-22 14zM70 20l26 12-14 26-22 8zM96 32l20 22-24 18-10-14zM38 80l22-14 14 28-22 14z','#f1f3f5')}${pa('M82 58l10 14-18 22-14-28zM92 72l32 16-20 24-30-18z','#adb5bd')}`,
tyre:`${el(70,128,46,6,'#0002')}${ci(70,70,56,'#343a40')}${ring(14,a=>`<g transform="rotate(${a} 70 70)">${ln('M70 14v10','#6c757d',6)}</g>`)}${ci(70,70,36,'#495057')}${ci(70,70,28,'#e9ecef')}`,
spray:`${el(70,130,28,5,'#0002')}<rect x="46" y="42" width="48" height="86" rx="8" fill="#1c7ed6"/><rect x="54" y="26" width="32" height="18" rx="5" fill="#e5484d"/><rect x="46" y="66" width="48" height="34" fill="#fff"/>${el(70,83,8,10,INK)}${ln('M58 76l24 14M82 76L58 90',INK,3)}${ln('M50 32L24 24M50 36H20','#a5d8ff',5)}`,
straw:`${ln('M38 124L78 42l28-20','#ff6b8a',13)}${ln('M44 112l8 4M54 92l8 4M64 72l8 4','#fff',5)}`,
micro:`${[[36,40,9,'#ff6b8a'],[72,28,7,'#4dabf7'],[104,46,10,'#ffd43b'],[54,70,8,'#69db7c'],[92,80,9,'#ff922b'],[30,98,9,'#4dabf7'],[66,108,10,'#ff6b8a'],[112,110,7,'#69db7c']].map(([x,y,r,c],i)=>`<g transform="rotate(${i*37} ${x} ${y})"><rect x="${x-r}" y="${y-r*.8}" width="${r*2}" height="${r*1.6}" rx="3" fill="${c}"/></g>`).join('')}`,
cupP:`${pa('M34 34h72l-10 88q-1 8-8 8H52q-7 0-8-8z','#e7f5ff','stroke="#74c0fc" stroke-width="4" opacity=".95"')}<rect x="28" y="24" width="84" height="13" rx="6" fill="#fff" stroke="#74c0fc" stroke-width="4"/>${ln('M80 24L92 2','#e5484d',8)}${ln('M48 58l5 48','#fff',7)}`,
jelly:`${pa('M18 66Q20 14 70 14t52 52q-10 12-20 2-10 12-20 2-12 12-24 0-10 10-20-2-10 10-20-2z','#d0bfff','opacity=".92"')}${pa('M36 40q12-16 30-16','none')}${ln('M36 42q10-14 26-16','#fff',6,'opacity=".8"')}${ln('M36 74q-10 22 2 44M56 76q8 24-2 50M78 76q-8 26 4 50M100 74q12 20-2 46','#b197fc',6)}${eyes2(70,50,14,5)}${smile(70,60,6)}`,
fish:`${pa('M96 70l34-26-6 26 6 26z','#ff922b')}${el(60,70,46,30,'#ffa94d')}${ln('M58 46q10 24 0 48M76 48q8 22 0 44','#fff',7)}${eye(32,62,6)}${smile(22,76,5)}`,
fishB:`${pa('M96 70l34-26-6 26 6 26z','#339af0')}${el(60,70,46,28,'#74c0fc')}${pa('M50 44q14-20 30-8l-6 10z','#339af0')}${ln('M54 70h40','#ffd43b',6)}${eye(32,62,6)}${smile(22,76,5)}`,
turtle:flip(turtleSide('#5c8f3f','#8fbf62',ln('M40 64L58 74 80 66 98 78M58 74L52 94M80 66L84 94M40 64L28 84','#3f6b28',4))),
turtleR:turtleSide('#5c8f3f','#8fbf62',ln('M40 64L58 74 80 66 98 78M58 74L52 94M80 66L84 94M40 64L28 84','#3f6b28',4)),
micA:mic(70,72,38,'#69db7c','#2b8a3e'),
micB:mic(70,72,38,'#ffa8d8','#c2255c'),
leaves:`${el(70,122,58,8,'#0002')}${pa('M12 120q10-52 58-56 48 4 58 56z','#a8703a')}${[[34,98,-30,'#c98f50'],[60,82,20,'#8a5a2b'],[88,92,-14,'#d9a066'],[108,108,30,'#8a5a2b'],[52,112,8,'#e0a040'],[80,112,-40,'#c98f50']].map(([x,y,r,c])=>`<g transform="rotate(${r} ${x} ${y})">${el(x,y,17,9,c)}${ln(`M${x-13} ${y}h26`,'#5c3b1f',2.5)}</g>`).join('')}${ln('M20 70l50 24M118 62L84 90','#6b4423',7)}`,
soil:`${el(70,122,58,8,'#0002')}${pa('M12 120q14-58 58-62 44 4 58 62z','#6b4423')}${spots([[44,100,6],[70,82,7],[94,104,6],[60,112,4],[104,90,4],[36,114,4]],'#8a5a3a')}${spots([[56,92,3],[84,96,3],[74,110,3]],'#3d2613')}`,
scraps:`${el(70,122,58,8,'#0002')}${pa('M12 120q12-42 58-44 46 2 58 44z','#69b34c')}${el(42,98,22,12,'#40a34a','transform="rotate(-20 42 98)"')}${pa('M74 92q20-26 40-8-16 0-26 20z','#ffd43b')}${pa('M56 78q16-18 32 0-6 14-18 14t-14-14z','#fff3e0','stroke="#e8c9a0" stroke-width="3"')}${ci(96,108,11,'#e5484d')}${ci(62,110,8,'#ff922b')}${ln('M20 112l20 4','#f1e9d8',6)}`,
sugar:`${ln('M96 60l34-30','#ced4da',11)}${el(66,74,42,24,'#ced4da')}${el(66,70,34,17,'#a0522d')}${spots([[50,66,4],[66,74,4],[80,64,4],[62,60,3],[76,76,3]],'#d9925a')}`,
planter:`${el(70,128,46,6,'#0002')}${ln('M48 66V34M70 66V26M92 66V38','#2b8a3e',5)}${flw(48,32,11,'#ff6b8a')}${flw(72,24,12,'#ffa94d')}${flw(94,38,11,'#b197fc')}${pa('M24 66h92l-8 54q-2 10-12 10H44q-10 0-12-10z','#a5d8ff','stroke="#4dabf7" stroke-width="5"')}${pa('M31 86h78l-5 32q-1 6-8 6H44q-7 0-8-6z','#6b4423')}`,
tote:`${el(70,128,46,6,'#0002')}${ln('M46 54q0-42 24-42t24 42','#2b8a3e',9)}${ln('M44 50q-4-22 8-28M86 46q12-16 22-10','#69b34c',10)}${ci(66,44,14,'#ff922b')}${pa('M20 50h100l-8 78H28z','#f3e3c3')}${RECY(70,90,22,'#2b8a3e')}`,
bins:`${[['#1c7ed6',4],['#ffc93c',48],['#e8590c',92]].map(([c,x])=>`<rect x="${x}" y="46" width="42" height="82" rx="6" fill="${c}"/><rect x="${x-1}" y="38" width="44" height="13" rx="6" fill="#343a40"/><rect x="${x+10}" y="60" width="22" height="8" rx="4" fill="#343a40"/>${RECY(x+21,96,12)}`).join('')}${sm(IC.can||'',52,-4,.34)}`,
bikefix:`${ci(34,94,26,'none','stroke="#343a40" stroke-width="7"')}${ci(106,94,26,'none','stroke="#343a40" stroke-width="7"')}${ln('M34 94L58 54h38L70 94H34L62 48M96 54l10 40M96 54l-6-16h14','#e5484d',7)}${ln('M52 46h20','#343a40',8)}${ln('M108 20l-22 22','#868e96',11)}${ci(112,16,12,'#868e96')}${ci(117,11,6,'#fff')}`,
nostraw:`${sm(IC.cup0||'',0,0,1)}`,
tinpen:`${ln('M50 60L40 14M70 60V8M90 60l12-44','#ffa94d',10)}${pa('M34 4l12 6-8 10zM64 2h12l-6-8zM98 8l12 6-10 8z','#343a40')}${el(70,128,40,6,'#0002')}<rect x="32" y="52" width="76" height="74" rx="6" fill="#ffc93c"/><rect x="32" y="52" width="76" height="14" fill="#e29a00"/>${ci(70,96,18,'#c98f50')}${spots([[64,90,3],[76,94,3],[68,104,3]],'#5c3b1f')}`,
lunchb:`${el(70,122,58,7,'#0002')}<rect x="12" y="48" width="116" height="70" rx="16" fill="#ff922b"/><rect x="22" y="56" width="96" height="54" rx="10" fill="#fff"/>${ln('M70 56v54','#ff922b',5)}${el(45,82,17,18,'#f8f9fa','stroke="#dee2e6" stroke-width="3"')}${ci(45,82,6,'#e5484d')}${ci(88,74,11,'#51b848')}${ci(106,78,9,'#69db7c')}${el(94,98,18,8,'#c77f3c')}`,
hose:`${ln('M4 100Q40 60 70 86T136 60','#2b8a3e',17)}${ln('M4 96Q40 56 70 82T136 56','#69db7c',5)}<g transform="rotate(14 72 86)"><rect x="52" y="70" width="42" height="32" rx="7" fill="#ffe8a3" stroke="#e29a00" stroke-width="3"/>${ln('M62 78v16M72 78v16M82 78v16','#e29a00',4)}</g>${pa('M36 30q10 16 0 22-12-6 0-22z','#74c0fc')}${ln('M22 22l28 34M50 22L22 56','#e5484d',5)}`,
heap:`${el(70,126,62,7,'#0002')}${pa('M8 124q4-28 28-32 4-30 34-30 28 0 32 28 28 6 30 34z','#495057')}${pa('M28 122q0-26 22-26t22 26zM72 122q2-30 26-28 20 2 20 28z','#343a40')}${sm(IC.banana||'',50,36,.42)}${ln('M46 34q6-8 0-16M94 40q6-8 0-16','#a9b665',5)}${spots([[30,54,4],[112,62,4],[72,24,4]],INK)}`,
lit:`<rect x="0" y="78" width="140" height="56" rx="16" fill="#ffe8a3"/>${pa('M0 78q35-12 70 0t70 0V40H0z','#4dabf7')}`,
bagsea:`${pa('M0 44q18-12 35 0t35 0 35 0 35 0v90H0z','#4dabf7')}${ln('M20 6l-6 18M54 4l-6 18M88 6l-6 18M122 4l-6 18','#74c0fc',5)}`,
dump:`${pa('M0 92q18-10 35 0t35 0 35 0 35 0v42H0z','#5c7d4a')}<g transform="rotate(38 66 44)"><rect x="34" y="14" width="66" height="58" rx="6" fill="#ffc93c"/>${ln('M34 28h66M34 58h66','#e29a00',4)}${el(67,43,11,12,INK)}${ci(62,41,3,'#fff')}${ci(72,41,3,'#fff')}</g>${pa('M96 72q16 8 12 34H92q4-18-6-28z','#8ce03a')}`,
gutter:`${pa('M0 40h30v94H0zM110 40h30v94h-30z','#adb5bd')}${pa('M30 70h80v64H30z','#5c8aa8')}`,
openb:`${el(70,128,56,7,'#0003')}${pa('M24 126q4-26 46-28 42 2 46 28z','#495057')}${pa('M70 30q8 24 24 36 16 18 8 42-10 16-32 16t-32-16q-6-20 10-34 4 8 8 10 0-32 14-54z','#ff6b1a')}${pa('M72 72q6 14 12 20 6 14-2 22-6 6-14 4-14-2-12-18 2-8 16-28z','#ffd43b')}${ci(38,26,16,'#868e96','opacity=".8"')}${ci(98,18,18,'#868e96','opacity=".7"')}${ci(68,10,13,'#adb5bd','opacity=".8"')}`,
compo:fac('#2b8a3e','#b2f2bb',sm(IC.leaf||'',46,40,.36)),
recy:fac('#1c7ed6','#d0ebff',RECY(70,76,12,'#1c7ed6')),
incI:`<rect x="96" y="4" width="20" height="60" fill="#868e96"/><rect x="96" y="14" width="20" height="9" fill="#e5484d"/>${fac('#e8590c','#ffe8cc','')}${pa('M70 52q4 12 12 18 6 12-2 18-14 6-22-2-6-10 4-18 6-6 8-16z','#ff6b1a')}`,
landf:`${el(70,130,62,6,'#0002')}${pa('M4 130V84h22l14 34h60l14-34h22v46z','#8a5a3a')}${pa('M28 88h84l-14 28H42z','#c98f50')}${ln('M30 88l14 30h52l14-30','#343a40',5)}${sm(IC.heap0||'',0,0,1)}${pa('M40 100q30-22 60 0l-6 14H46z','#868e96')}${ln('M56 56l22-26M78 30l22 16','#ffc93c',9)}${pa('M92 40l22 10-12 16-16-8z','#ffc93c')}`,
btls:`${sm('',0,0,1)}`,
mixw:`${pa('M30 128Q4 112 24 72q18-30 38-40h16q20 10 38 40 20 40-6 56z','#495057')}${pa('M54 32q-12-20 2-22 14 8 28 0 14 2 2 22z','#343a40')}${ln('M48 32h44','#ffc93c',7)}${ln('M40 70q-10 20-4 40','#868e96',6)}${ln('M62 78l24 24M86 78l-24 24','#fff',8)}`,
ash:`${el(70,124,56,7,'#0002')}${pa('M12 122q14-50 58-52 44 2 58 52z','#adb5bd')}${spots([[44,104,6],[70,88,5],[96,106,7],[60,114,4],[84,96,4]],'#868e96')}${spots([[54,96,4],[106,114,4]],'#e9ecef')}${ln('M56 58q8-10 0-22M84 58q8-10 0-22','#ced4da',6)}`,
truck:`${el(70,122,64,6,'#0002')}${pa('M4 40h78v68H4z','#2b8a3e')}${pa('M4 40l-0 68 -0 0z','#2b8a3e')}<rect x="12" y="50" width="62" height="46" rx="5" fill="#40c057"/>${RECY(43,73,15)}${pa('M86 54h26q8 0 12 10l8 18v26H86z','#69db7c')}${pa('M96 62h14q5 0 8 8l4 10H96z','#d3f1ff')}${wheel(30,110,14)}${wheel(106,110,14)}`,
kidG:man({c:'#40c057',p:'#364fc7'}),
rat:`${ln('M16 98Q0 84 14 66','#e8a9a0',6)}${el(62,92,44,28,'#868e96')}${ci(104,74,22,'#868e96')}${ci(94,52,12,'#adb5bd')}${ci(94,52,7,'#ffc9c9')}${eye(110,70,5)}${ci(127,80,5,'#ff8787')}${ln('M118 84l16 6M118 80h18',INK,2)}${ln('M44 116v8M80 118v8','#e8a9a0',7)}`,
fly:`${el(46,46,28,14,'#d0ebff','transform="rotate(28 46 46)" opacity=".9"')}${el(94,46,28,14,'#d0ebff','transform="rotate(-28 94 46)" opacity=".9"')}${el(70,82,20,30,'#495057')}${ci(70,46,16,'#343a40')}${ci(61,42,8,'#e5484d')}${ci(79,42,8,'#e5484d')}${ln('M52 78L34 92M88 78l18 14M54 96l-14 16M86 96l14 16',INK,4)}`,
flower:`${ln('M70 118V60','#2b8a3e',8)}${el(48,92,20,10,'#69b34c','transform="rotate(24 48 92)"')}${el(92,86,20,10,'#69b34c','transform="rotate(-24 92 86)"')}${flw(70,44,22,'#ff6b8a')}${eyes2(70,42,6,3)}${smile(70,49,4)}`,
wcan:`${pa('M36 50h60v66q0 8-8 8H44q-8 0-8-8z','#e5484d')}${ln('M44 50q22-40 44 0','#a51111',8)}${ln('M94 88l28-36','#e5484d',11)}${pa('M108 36l26 22-8 8-26-22z','#a51111')}${ln('M126 72l4 14M136 66l6 12','#74c0fc',4)}${ln('M48 64v44','#ff8787',7)}`,
pin:`${el(70,132,24,5,'#0003')}<rect x="60" y="2" width="20" height="13" rx="4" fill="#e5484d"/>${pa('M62 15h16q0 16 12 26 6 8 6 18v60q0 12-12 12H56q-12 0-12-12V59q0-10 6-18 12-10 12-26z','#d0ebff','stroke="#4dabf7" stroke-width="4"')}${pa('M46 92h48v26q0 10-10 10H56q-10 0-10-10z','#4dabf7','opacity=".6"')}<rect x="46" y="58" width="48" height="24" fill="#ffd43b"/>${eyes2(70,68,9,4)}${smile(70,75,5)}`,
bowl:`${ci(70,70,56,'#7048e8')}${el(50,46,18,12,'#b197fc')}${ci(84,48,7,'#2a1c5c')}${ci(100,60,7,'#2a1c5c')}${ci(80,68,7,'#2a1c5c')}`,
glove:`${pa('M46 132V88q-26-14-28-30 4-10 14-2l12 12V22q8-10 14 0v30-38q8-10 14 0v38-32q8-10 14 0v36-22q8-8 14 0v52q0 22-12 36v14z','#ffd43b','stroke="#e29a00" stroke-width="4" stroke-linejoin="round"')}`,
dart:`${pa('M70 4l9 40H61z','#adb5bd')}<rect x="60" y="42" width="20" height="50" rx="8" fill="#e5484d"/>${pa('M62 88l-22 24v24l30-16 30 16v-24L78 88z','#ffc93c')}`
});
IC.nostraw=IC.cupP+`${ci(104,104,32,'#e5484d')}${ci(104,104,23,'#fff')}${ln('M104 118V92','#ff6b8a',8)}${ln('M84 124l40-40','#e5484d',8)}`;
IC.bins+=sm(IC.canx,50,0,.3);
IC.heap+=sm(IC.banana,50,34,.42)+sm(IC.pbot,78,44,.4);
IC.lit+=sm(IC.pbot,6,72,.44)+sm(IC.bag,50,78,.42)+sm(IC.canx,94,74,.38);
IC.bagsea+=sm(IC.bag,34,40,.6);
IC.gutter+=sm(IC.pbot,26,46,.4)+sm(IC.bag,62,40,.42)+sm(IC.canx,44,80,.36)+sm(IC.news,78,84,.36);
IC.compo=fac('#2b8a3e','#b2f2bb',sm(IC.leaf,50,46,.32));
IC.btls=sm(IC.gjar,-4,34,.72)+sm(IC.pbot,50,20,.8)+sm(IC.canx,42,68,.5);
IC.crc=crateB('#c98f50')+sm(IC.scraps,22,16,.68);IC.crr=crateB('#c98f50')+sm(IC.btls,22,18,.68);IC.crb=crateB('#c98f50')+sm(IC.mixw,22,20,.68);IC.crl=crateB('#c98f50')+sm(IC.ash,22,18,.68);
for(const k in KIND){const s={glass:'gjar',paper:'news',plastic:'pbot',metal:'tin',toxic:'batt',food:'fishb',dung:'poop'}[k];IC['b_'+k]=binB(KIND[k][1],ci(70,86,28,'#fff')+sm(IC[s],44,60,.37))}
IC.robo=`<g transform="translate(14,0) scale(.56)">${robotIn}</g>`;
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);

/* ---------- 讲解画面 600x450 ---------- */
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c',PUR='#7048e8';
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#32204a',z);
const cloud=(x,y,s=1)=>el(x,y,54*s,16*s,'#fff')+el(x-16*s,y-13*s,28*s,18*s,'#fff')+el(x+16*s,y-9*s,24*s,15*s,'#fff');
const panel=(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="#0001" stroke-width="4"/>`;
const sv=h=>svg('0 0 600 450',h,'class="scene"');
Object.assign(BG,{
city:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(110,60)}${cloud(470,50)}${[[20,130,90],[120,90,80],[214,150,96],[330,100,84],[430,140,70],[512,80,80]].map(([x,y,w],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${310-y}" fill="${['#a5d8ff','#b2f2bb','#ffd8a8','#d0bfff','#ffc9c9','#99e9f2'][i]}"/>${Array.from({length:6},(_,k)=>`<rect x="${x+14+(k%2)*(w-46)}" y="${y+16+(k>>1)*40}" width="18" height="22" rx="3" fill="#fff" opacity=".8"/>`).join('')}`).join('')}<rect y="300" width="600" height="150" fill="#adb5bd"/><rect y="300" width="600" height="14" fill="#ced4da"/>`,
gard:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(110,60)}${cloud(470,50)}${pa('M0 230q150-40 300-10t300-16v246H0z','#a9dd7c')}${pa('M0 330q200-24 600 0v120H0z','#8bcf5f')}`,
under:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(300,50)}<rect y="130" width="600" height="320" fill="#8a5a3a"/><rect y="124" width="600" height="22" fill="#69b34c"/>${spots([[60,200,7],[180,400,9],[330,210,6],[540,240,8],[470,410,7],[250,330,6],[90,330,8]],'#6b4423')}`,
ocean:`<rect width="600" height="450" fill="#1c7ed6"/><rect width="600" height="150" fill="#339af0"/>${pa('M0 0h600v26q-75 18-150 0t-150 0-150 0-150 0z','#74c0fc')}${pa('M0 400q150-40 300-10t300-10v70H0z','#e8d19a')}${[[60,120],[520,190],[300,90],[420,320],[130,300]].map(([x,y])=>ci(x,y,8,'#fff','opacity=".35"')).join('')}${ln('M40 420q-16-40 4-70M70 420q14-30 0-60M560 410q-16-40 4-70','#2b8a3e',10)}`,
room:`<rect width="600" height="450" fill="#fff3d6"/><rect y="340" width="600" height="110" fill="#e0b27a"/>${ln('M0 342h600','#c98f50',5)}`,
plant:`<rect width="600" height="450" fill="#dbe4ff"/><rect y="330" width="600" height="120" fill="#748ffc"/>${[0,1,2,3,4,5].map(i=>`<rect x="${i*100+10}" y="30" width="80" height="50" rx="8" fill="#fff" opacity=".7"/>`).join('')}`
});
const four=(a,c)=>a.map(([k,n],i)=>panel(24+(i%2)*284,20+(i>>1)*210,268,196,c&&c[i]||'#fff')+at(24+(i%2)*284+64,24+(i>>1)*210,1,IC[k],0,'bob')+T(24+(i%2)*284+134,188+(i>>1)*210,n,null,24)).join('');
const chain=(y,ks,cs)=>ks.map(([k,n],i)=>at(28+i*196,y,1.05,IC[k],0,'bob')+T(100+i*196,y+168,n,cs,22)+(i<ks.length-1?arrow(184+i*196,y+76,220+i*196,y+76,ORG,9):'')).join('');
const seed=(x,y,k,s=1,t)=>`<g transform="translate(${x},${y}) scale(${s})">${pa('M0 0h110v130q0 10-10 10H10q-10 0-10-10z','#495057','opacity=".35"')}${pa('M5 40h100v88q0 7-7 7H12q-7 0-7-7z','#6b4423')}${k?sm(IC[k],22,52,.47):''}${ln('M0 0v130q0 10 10 10h90q10 0 10-10V0','#343a40',5)}${t?TX(55,24,t,20,'#fff'):''}</g>`;
const LAY=['#a8703a','#6b4423','#69b34c'];
const pail=(x,y,n,s=1,ex='')=>`<g transform="translate(${x},${y}) scale(${s})">${Array.from({length:n},(_,i)=>`<rect x="8" y="${196-(i+1)*26}" width="184" height="27" fill="${LAY[i%3]}"/>`).join('')}${pa('M0 0h200v186q0 14-14 14H14q-14 0-14-14z','#a5d8ff','opacity=".28"')}${ln('M0 0v186q0 14 14 14h172q14 0 14-14V0','#4dabf7',7)}${ex}</g>`;
const wheel5=(x,y,r,rot=0)=>[0,1,2,3,4].map(i=>{const a=(i*72+rot-90)*Math.PI/180,b=a+72*Math.PI/180,m=a+36*Math.PI/180;return `<path d="M${x} ${y}L${x+Math.cos(a)*r} ${y+Math.sin(a)*r}A${r} ${r} 0 0 1 ${x+Math.cos(b)*r} ${y+Math.sin(b)*r}z" fill="${RC[i]}" stroke="#fff" stroke-width="5"/>`+TX(x+Math.cos(m)*r*.62,y+Math.sin(m)*r*.62+8,RN[i],r*.17,'#fff')}).join('')+ci(x,y,r*.22,'#fff')+TX(x,y+r*.08,'5R',r*.22,PUR);
const RC=['#7048e8','#f08c00','#2b8a3e','#1098ad','#e03131'];
const X_=(x,y,r)=>ln(`M${x-r} ${y-r}l${r*2} ${r*2}M${x+r} ${y-r}l${-r*2} ${r*2}`,RED,r*.55),OK_=(x,y,r)=>ln(`M${x-r} ${y}l${r*.7} ${r*.7} ${r*1.2}-${r*1.4}`,'#12b886',r*.55);
const sling=(x,y,s,k)=>`<g transform="translate(${x},${y}) scale(${s})">${ln('M0 120V60M0 60L-44 10M0 60L44 10','#8a5a3a',18)}${ln('M-44 10L0 66M44 10L0 66','#e5484d',7)}${sm(IC[k],-36,30,.52)}</g>`;
const ART={
slA:()=>sv(BG.city+at(20,190,1.3,IC.heap)+at(220,240,.8,IC.pbot,0,'bob')+at(320,300,.7,IC.canx)+at(400,190,1.35,IC.truck,0,'bob')+at(190,340,.6,IC.banana)+at(480,330,.65,IC.news)+T(300,60,'废物：不再有使用价值，被丢弃的物品',PUR,27)),
slB:()=>sv(BG.soft+panel(20,30,270,390,'#d0ebff')+panel(310,30,270,390,'#ffe8cc')+at(40,110,.95,IC.gjar,0,'bob')+at(150,110,.95,IC.nbot,0,'bob')+at(320,90,.9,IC.can,0,'bob')+at(445,90,.9,IC.tin,0,'bob')+at(385,220,.95,IC.pot,0,'bob')+at(90,240,.9,IC.cullet)+T(155,70,'玻璃',BLU,32)+T(445,70,'金属',ORG,32)),
slC:()=>sv(BG.soft+panel(20,30,270,390,'#d3f9d8')+panel(310,30,270,390,'#ffdeeb')+at(40,110,.95,IC.news,0,'bob')+at(150,120,.95,IC.carton,0,'bob')+at(94,250,.9,IC.book,0,'bob')+at(320,100,.95,IC.pbot,0,'bob')+at(445,100,.9,IC.bag,0,'bob')+at(385,240,.95,IC.toy,0,'bob')+T(155,70,'纸',GRN,32)+T(445,70,'塑料','#d6336c',32)),
slD:()=>sv(BG.soft+panel(40,30,520,390,'#fff3bf')+at(60,100,1,IC.batt,0,'wig')+at(230,100,1,IC.pills,0,'wig')+at(400,100,1,IC.spray,0,'wig')+at(120,250,1.05,IC.tube,0,'wig')+`<g class="wig"><rect x="330" y="260" width="76" height="130" rx="12" fill="#343a40"/><rect x="338" y="272" width="60" height="98" rx="4" fill="#74c0fc"/>${ln('M350 280l20 30-14 20 24 30','#fff',4)}</g>`+T(300,72,'有毒废料','#b08900',34)),
slE:()=>sv(BG.soft+panel(20,30,270,390,'#ffe3e3')+panel(310,30,270,390,'#e5dbff')+at(40,110,.95,IC.banana,0,'bob')+at(150,110,.95,IC.fishb,0,'bob')+at(94,240,.95,IC.egg,0,'bob')+at(355,130,1.3,IC.poop,0,'bob')+T(155,70,'厨余','#c92a2a',32)+T(445,70,'排遗物',PUR,32)+T(445,370,'粪便',null,26)),
slF:()=>sv(BG.city+['paper','glass','plastic','metal'].map((k,i)=>at(30+i*140,40,.9,IC['b_'+k])+T(93+i*140,186,KIND[k][0],KIND[k][1],22)).join('')+sling(300,280,1.15,'news')+ln('M300 270L110 190','#fff',7,'stroke-dasharray="3 18"')),
scA:()=>sv(BG.under+at(70,200,1.2,IC.leaf)+at(350,200,1.2,IC.bag)+at(235,20,.8,IC.kidq)+T(150,410,'树叶',GRN,26)+T(436,410,'塑料袋','#d6336c',26)),
scB:()=>sv(BG.under+at(220,180,1.2,IC.leafR,0,'wig')+at(60,170,.75,IC.micA,0,'hop')+at(110,290,.7,IC.micB,0,'hop')+at(420,180,.75,IC.micB,0,'hop')+at(430,300,.7,IC.micA,0,'hop')+T(300,70,'微生物分解树叶，树叶腐烂',GRN,30)),
scC:()=>sv(BG.soft+four([['scraps','厨余'],['news','纸制品'],['cloth','棉布'],['branch','树枝、落叶、粪便']],['#d3f9d8','#d3f9d8','#d3f9d8','#d3f9d8'])),
scD:()=>sv(BG.soft+four([['pbot','塑料'],['tin','金属'],['gjar','玻璃'],['batt','有毒废料']],['#ffe3e3','#ffe3e3','#ffe3e3','#ffe3e3'])),
scE:()=>sv(BG.under+at(90,190,1.1,IC.banana,0,'bob')+at(250,170,1.1,IC.news,0,'bob')+ln('M60 380Q250 200 420 180','#fff27a',16,'opacity=".85"')+at(400,130,.8,IC.micA,0,'hop')+at(430,290,.95,IC.tin)+X_(500,356,34)+T(180,60,'切开它！',GRN,30)+T(480,60,'别碰！',RED,30)),
buA:()=>sv(BG.room+[['leaf','树叶'],['bread','面包'],['foil','铝箔纸'],['bag','塑料袋']].map(([k,n],i)=>at(14+i*146,150,.95,IC[k],0,'bob')+T(80+i*146,310,n,null,24)).join('')+T(300,70,'谁能被微生物分解？',PUR,32)),
buB:()=>sv(BG.room+seed(200,130,null,1.55)+at(400,40,1.2,IC.wcan,0,'wig')+ln('M180 192v144M170 192h20M170 336h20',RED,6)+T(110,270,'5 厘米',RED,28)+T(300,410,'装入土壤，浇水',null,26)),
buC:()=>sv(BG.room+`<g transform="translate(60,130) scale(1.5)">${pa('M5 90h100v38q0 7-7 7H12q-7 0-7-7z','#6b4423')}${sm(IC.leaf,26,42,.42)}${ln('M0 0v130q0 10 10 10h90q10 0 10-10V0','#343a40',5)}</g>`+arrow(250,240,340,240,ORG,11)+seed(370,130,'leaf',1.5)+T(142,400,'放上树叶',GRN,24)+T(452,400,'再盖上土壤','#8a5a3a',24)),
buD:()=>sv(BG.gard+at(460,10,.95,IC.sun,0,'bob')+[['leaf'],['bread'],['foil'],['bag']].map(([k],i)=>seed(30+i*142,200,k,1.05)).join('')+at(20,30,.95,IC.wcan,0,'wig')+T(270,90,'每天浇水，等三个星期',BLU,26)+T(300,400,'放在阳光充足的地方',null,24)),
buE:()=>sv(BG.room+at(80,120,1.4,IC.glove,0,'wig')+`<g transform="translate(330,120)">${ln('M0 60h210','#a8703a',16)}${ln('M10 60l20 70h150l20-70','#c98f50',10)}${ln('M34 84h142M42 106h126M60 64l10 64M100 64v64M140 64l-10 64','#8a5a3a',3)}</g>`+at(380,90,.7,IC.leafR)+spots([[380,290,6],[420,310,7],[460,284,5],[500,304,6]],'#6b4423')+T(160,370,'戴上手套',ORG,26)+T(440,370,'摇筛子看结果',GRN,26)),
laA:()=>sv(BG.ocean+at(70,110,1.5,IC.jelly,0,'bob')+at(330,110,1.45,IC.bag,0,'bob')+T(175,370,'水母',PUR,30)+T(435,370,'塑料袋','#d6336c',30)+TX(300,240,'?',90,'#fff')),
laB:()=>sv(BG.ocean+at(40,160,1.75,IC.turtleR,0,'bob')+at(330,130,1.35,IC.bag,0,'wig')+`${ci(200,90,14,'#fff')}${ci(224,66,8,'#fff')}`+panel(70,14,200,64,'#fff')+TX(170,58,'是水母！',32)+X_(424,226,50)+T(430,390,'不能消化',RED,28)),
laC:()=>sv(BG.ocean+at(40,120,1.3,IC.micro,0,'bob')+at(300,170,1.6,IC.fishB,0,'bob')+at(200,80,.9,IC.micro,0,'bob')+`${ci(126,214,104,'none','stroke="#fff" stroke-width="10"')}${ln('M200 290l50 50','#fff',18)}`+T(140,60,'微塑料：很小的塑料',ORG,26)+T(430,390,'误食会危害生命',RED,26)),
laD:()=>sv(BG.ocean+at(80,110,.9,IC.bag)+at(170,170,.85,IC.pbot)+at(80,230,.8,IC.straw)+`<ellipse cx="170" cy="230" rx="140" ry="130" fill="#ffd43b30" stroke="#ffd43b" stroke-width="10" stroke-dasharray="22 14"/>`+at(400,90,1,IC.jelly,0,'bob')+at(390,250,1.05,IC.fish,0,'bob')+finger(330,330,-120,.8)),
coA:()=>sv(BG.gard+at(50,150,1.1,IC.scraps)+at(50,280,1.1,IC.leaves)+arrow(220,260,310,260,ORG,12)+pail(350,150,5)+T(120,110,'果皮和落叶',ORG,26)+T(450,110,'有机肥料',GRN,28)),
coB:()=>sv(BG.gard+pail(200,130,2,1.1,ci(50,200,8,'#fff')+ci(100,200,8,'#fff')+ci(150,200,8,'#fff'))+arrow(140,330,206,330,ORG,8)+T(84,330,'树枝落叶','#8a5a2b',22)+arrow(470,300,420,300,ORG,8)+T(516,300,'土壤','#6b4423',24)+T(300,406,'桶底钻小孔',BLU,26)),
coC:()=>sv(BG.gard+pail(200,150,6,1.1)+at(40,120,.95,IC.scraps,0,'bob')+T(106,270,'厨余',GRN,24)+ln('M430 206h60',RED,6)+T(520,180,'八分满',RED,24)+T(300,70,'一层，一层，再一层！',PUR,30)),
coD:()=>sv(BG.gard+pail(200,170,6,1.05)+at(260,20,1.2,IC.sugar,0,'wig')+spots([[270,190,5],[300,200,5],[330,188,5],[360,204,5],[290,214,4],[345,218,4]],'#a0522d')+T(480,90,'红糖',"#a0522d",30)+T(300,420,'提供养分，促进发酵',GRN,26)),
coE:()=>sv(BG.gard+pail(40,170,6,1)+`<g class="wig">${ln('M140 80v200','#a8703a',14)}</g>`+arrow(260,270,330,270,ORG,11)+at(350,180,1.6,IC.soil)+at(400,70,1.15,IC.flower,0,'sway')+T(140,60,'每星期加水、搅拌',BLU,24)+T(460,410,'三个月后完成！',GRN,26)),
coF:()=>sv(BG.gard+pail(200,210,3,.95)+`<g class="chase1">${pa('M250 50h110l-34 54v26h-42v-26z','#ffc93c','stroke="#e29a00" stroke-width="5"')}</g>`+arrow(305,140,305,240,ORG,10)+T(110,80,'对准了再放！',PUR,28)),
daA:()=>sv(BG.soft+wheel5(300,225,205,-36)),
daB:()=>sv(BG.soft+T(300,50,'再使用 Reuse',RC[0],34)+at(60,140,1.35,IC.pbot,0,'bob')+arrow(260,240,340,240,ORG,12)+at(360,130,1.45,IC.planter,0,'bob')+T(300,400,'旧东西，新用途',null,28)),
daC:()=>sv(BG.soft+T(300,50,'减量化 Reduce',RC[1],34)+at(60,120,1.5,IC.tote,0,'bob')+at(330,140,1.45,IC.lunchb,0,'bob')+T(170,390,'自备环保袋',null,28)+T(432,390,'自备便当盒',null,28)),
daD:()=>sv(BG.soft+T(300,50,'再循环 Recycle',RC[2],34)+at(180,110,1.75,IC.bins)+at(40,160,.9,IC.kidG,0,'bob')+T(300,400,'先分类，再放进回收箱',null,28)),
daE:()=>sv(BG.soft+T(300,50,'维修 Repair',RC[3],34)+at(50,130,1.55,IC.bikefix,0,'bob')+at(340,130,1.45,IC.hose,0,'bob')+T(300,400,'修好了，继续用',null,28)),
daF:()=>sv(BG.soft+T(300,50,'拒绝 Refuse',RC[4],34)+at(60,120,1.55,IC.kidG)+panel(270,100,300,90,'#fff3bf')+TX(420,158,'不用了，谢谢！',36)+at(350,210,1.3,IC.nostraw,0,'wig')+T(180,400,'减少白色污染',null,28)),
daG:()=>sv(BG.soft+wheel5(300,180,165,0)+at(238,310,.9,IC.dart,0,'hop')),
meA:()=>sv(BG.plant+at(20,150,1.15,IC.truck,0,'bob')+arrow(196,240,236,240,ORG,10)+at(236,120,1.4,IC.recy)+arrow(436,240,470,240,ORG,10)+at(470,90,.8,IC.sheet,0,'bob')+at(470,200,.8,IC.nbot,0,'bob')+at(470,300,.8,IC.ncan,0,'bob')+T(330,350,'分解和加工',PUR,26)+T(110,60,'先分类',GRN,28)),
meB:()=>sv(BG.soft+chain(10,[['news','旧报纸'],['pulp','纸浆'],['sheet','新纸张']],GRN)+chain(226,[['gjar','玻璃瓶'],['cullet','碎玻璃'],['nbot','新玻璃瓶']],BLU)),
meC:()=>sv(BG.soft+chain(10,[['canx','铝罐'],['ingot','金属块'],['ncan','新铝罐']],ORG)+chain(226,[['pbot','塑料瓶'],['pellet','塑料粒'],['pail','新水桶']],'#d6336c')),
meD:()=>sv(BG.plant+panel(30,130,540,190)+at(40,150,1,IC.canx)+at(180,150,1,IC.canx,0,'chase1')+arrow(330,220,400,220,ORG,12)+at(415,150,1,IC.ingot,0,'bob')+T(300,70,'相同 + 相同 = 变身！',GRN,34)+finger(270,370,-60,.8)),
meE:()=>sv(BG.plant+panel(330,120,220,240,'#ffe3e3')+`<rect x="330" y="120" width="220" height="240" rx="24" fill="none" stroke="${RED}" stroke-width="10"/>`+T(440,90,'不能混进来',RED,26)+at(40,100,1.1,IC.banana,0,'chase1')+at(50,250,1.1,IC.batt,0,'chase1')+arrow(230,230,310,230,ORG,12)+X_(440,240,50)),
puA:()=>sv(BG.gard+four([['compo','制作有机肥料'],['recy','循环再造'],['incI','垃圾焚烧'],['landf','垃圾填埋']])),
puB:()=>sv(BG.city+at(20,240,1,IC.mixw)+arrow(166,320,210,320,ORG,11)+at(196,130,1.65,IC.incI)+arrow(430,330,470,330,ORG,11)+at(470,270,.8,IC.ash)+pa('M480 60l-40 66h32l-14 54 54-74h-32l18-46z','#ffd43b','stroke="#e29a00" stroke-width="4" class="bob"')+T(530,240,'发电',ORG,24)+T(526,410,'体积缩小了',null,22)),
puC:()=>sv(BG.gard+pa('M0 200h110l60 170h260l60-170h110v250H0z','#8a5a3a')+ln('M108 200l62 172h260l62-172','#343a40',9)+pa('M136 260q160-50 328 0l-40 104H176z','#adb5bd')+at(180,220,.6,IC.bag)+at(270,230,.6,IC.mixw)+at(350,226,.6,IC.canx)+pa('M124 226q176-34 352 0l-12 34q-170-44-328 0z','#c98f50')+at(400,60,1,IC.truck,0,'bob')+T(200,90,'倒入特殊处理的坑，再用土掩埋','#8a5a3a',22)),
puD:()=>sv(BG.gard+pa('M0 160h180l40 130h110l40-130h230v290H0z','#8a5a3a')+ln('M178 160l42 130h110l42-130','#343a40',8)+pa('M190 190q80-24 170 0l-34 94H224z','#adb5bd')+ln('M275 290v60h110','#5c7d4a',11)+panel(388,300,120,90,'#a5d8ff')+TX(448,354,'处理池',26)+arrow(512,340,546,250,BLU,9)+at(480,80,.8,IC.flower,0,'sway')+T(150,360,'渗滤液','#5c7d4a',26)+T(290,60,'处理好，用来灌溉植物',GRN,26)),
puE:()=>sv(BG.gard+at(60,130,1.45,IC.openb,0,'wig')+at(330,150,1.4,IC.heap)+X_(160,240,70)+X_(430,250,70)+T(160,400,'露天焚烧',RED,28)+T(430,400,'随处填埋、丢弃',RED,26)),
puF:()=>sv(BG.gard+panel(50,120,500,190,'#fff3bf')+at(70,140,1.1,IC.robo)+arrow(220,220,262,220,ORG,11)+at(266,148,1,IC.crc,0,'push')+at(410,140,1.05,IC.compo)+T(300,70,'只能推，不能拉！',PUR,30)+T(300,380,'推错了，按“后退”',null,26)),
flA:()=>sv(BG.city+at(180,170,1.7,IC.heap)+at(60,140,.8,IC.fly,0,'chase1')+at(420,120,.8,IC.fly,0,'chase2')+at(420,300,.95,IC.rat,0,'hop')+T(300,60,'苍蝇、老鼠 → 传染病',RED,30)),
flB:()=>sv(`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(120,60)}<rect y="150" width="600" height="90" fill="#339af0"/><rect y="230" width="600" height="220" fill="#ffe8a3"/>`+at(60,250,.9,IC.pbot)+at(190,300,.85,IC.bag)+at(310,250,.75,IC.canx)+at(90,340,.6,IC.cupP)+at(410,220,1.2,IC.kidq)+T(300,60,'海滩变脏，游客不来了',ORG,30)),
flC:()=>sv(`<rect width="300" height="450" fill="#d3f9d8"/><rect x="300" width="300" height="450" fill="#d0ebff"/>`+at(50,90,1.4,IC.dump)+at(350,90,1.4,IC.gutter)+T(150,50,'有毒废料',"#b08900",28)+T(450,50,'堵住的沟渠',BLU,28)+T(150,370,'水源被污染',RED,28)+T(450,370,'发生水灾',RED,28)),
flD:()=>sv(BG.gard+at(50,150,1.6,IC.openb)+`${el(430,90,110,40,'#868e96')}${el(370,70,60,36,'#868e96')}${el(480,66,60,34,'#868e96')}`+ln('M360 150l-14 44M410 150l-14 44M460 150l-14 44M510 150l-14 44','#a9b665',7)+at(400,220,1.1,IC.tree)+T(430,90,'酸雨',null,28)+T(200,60,'废气污染空气',RED,28)),
flE:()=>sv(BG.soft+[['#ffe8cc','原因'],['#d0ebff','照片'],['#d3f9d8','后果']].map(([c,n],i)=>panel(150,30+i*132,300,122,c)+T(300,92+i*132,n,[ORG,BLU,GRN][i],36)).join('')+[1,2].map(i=>arrow(130,92+i*132,70,92+i*132,PUR,12)+arrow(470,92+i*132,530,92+i*132,PUR,12)).join('')),
boA:()=>sv(`<rect width="600" height="450" fill="#e5dbff"/>`+pa('M200 60h200l140 390H60z','#f3c98b')+[[215,60],[290,60],[365,60],[252,110],[328,110],[290,160]].map(([x,y])=>at(x-28,y-10,.62,IC.pin)).join('')+at(230,300,1,IC.bowl,0,'hop')+T(490,60,'再使用！',RC[0],30)),
boB:()=>sv(`<rect width="600" height="450" fill="#e5dbff"/>`+pa('M200 60h200l140 390H60z','#f3c98b')+[[215,60],[290,60],[365,60],[252,110],[328,110],[290,160]].map(([x,y])=>at(x-28,y-10,.62,IC.pin)).join('')+arrow(300,300,300,220,RED,12)+at(255,320,.7,IC.bowl)+arrow(230,410,150,410,PUR,9)+arrow(380,410,460,410,PUR,9)),
boC:()=>sv(`<rect width="600" height="450" fill="#e5dbff"/>`+[[120,120,-60],[230,60,40],[340,90,-30],[430,150,70],[180,240,100],[380,260,-80]].map(([x,y,r])=>at(x,y,.8,IC.pin,r,'bob')).join('')+at(240,150,.9,IC.bowl)+T(300,410,'全中！',RED,44))
};
const ship=()=>svg('0 0 460 330',`${el(230,306,216,22,'#0002')}${at(-4,150,1.05,IC.b_plastic)}${at(322,150,1.05,IC.b_paper)}${at(20,50,.7,IC.pbot,0,'bob')}${at(340,60,.7,IC.news,0,'bob')}<g transform="translate(142,64) scale(.98)">${robotIn}</g>${at(90,250,.5,IC.flower,0,'sway')}`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS};
