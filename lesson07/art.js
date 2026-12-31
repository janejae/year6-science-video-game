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
Object.assign(IC,{
runA:man({c:'#ff922b',p:'#2f5fd0',arms:[[34,84],[106,70]],legs:[[34,118],[104,128]],look:1}),
runB:man({c:'#ff922b',p:'#2f5fd0',arms:[[52,92],[96,92]],legs:[[62,130],[78,122]],look:1}),
trophy:IC.cup
});
/* ---------- 第7课的小图标（140x140，全部朝右） ---------- */
const TX=(x,y,s,z,f='#32204a',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="900" fill="${f}" ${FT}>${s}</text>`;
const car=(c,d)=>`${el(70,112,60,6,'#0002')}${pa('M8 92q0-22 26-26l18-26q4-6 12-6h28q8 0 14 7l18 26q12 2 12 14v15q0 6-6 6H14q-6 0-6-10z',c)}${pa('M46 64l13-20q2-3 6-3h9v23zM80 41h11q4 0 7 4l13 19H80z','#d3f1ff')}${pa('M8 88h128v8H8z',d,'opacity=".55"')}${el(130,80,5,6,'#ffe066')}${el(12,80,4,6,'#ff8787')}${wheel(38,102,15)}${wheel(104,102,15)}`;
const leg4=(xs,y,h,c,w=11)=>xs.map((x,i)=>ln(`M${x} ${y}l${i%2?-7:7} ${h}`,c,w)).join('');
const kit=(legs)=>`${ln('M24 78Q4 66 14 40','#f08c3a',9)}${legs}${el(58,82,38,20,'#ffa94d')}${ln('M40 66v12M54 63v13M68 64v12','#e8772e',5)}${pa('M84 36l4-20 14 12h10l14-12 2 22z','#ffa94d')}${ci(106,52,24,'#ffa94d')}${ln('M100 32v8M108 31v8','#e8772e',4)}${eyes2(108,50,9,4.5)}${pa('M106 58h8l-4 5z','#ff6b8a')}${smile(110,64,5)}${ln('M92 60l-14-2M92 65l-13 4','#c96a20',2)}`;
Object.assign(IC,{
snail:`${pa('M8 118q30-20 70-20 26 0 32-34 6-12 14-4 8 40-14 58z','#f3c98b')}${ci(58,72,40,'#c2703a')}${ln('M58 72q0-10 10-8 14 6 6 20-14 18-32 4-14-20 4-38 24-18 44 4','#8a4a22',7)}${ln('M116 62l-4-24M122 62l10-22','#f3c98b',5)}${ci(112,36,6,INK)}${ci(132,38,6,INK)}${smile(114,78,5)}`,
tort:`${leg4([34,50,82,98],92,28,'#8fae5a',16)}${pa('M104 88q8-34 26-30 12 6 6 22-6 14-26 18z','#9dbf66')}${eye(124,70,4.5)}${ln('M122 82q6 2 10-2',INK,2.5)}${pa('M12 98Q14 40 66 38q50 2 54 60z','#8a6a3a')}${pa('M12 98h108v6H12z','#6b4f28')}${ln('M50 56h32l12 22-12 18H50L38 78zM50 56l-10-12M82 56l10-12M38 78H18M94 78h22','#c9a566',4)}`,
worm:`${ln('M12 108Q30 60 54 92T100 88Q118 70 122 48','#e58f86',20)}${ln('M30 80l8 12M46 78l-8 14M62 96l6-14M80 104l2-16M100 92l-6-14','#c96a62',4)}${ci(122,46,11,'#e58f86')}${eyes2(124,44,5,3.5)}${ln('M56 92q10 14 22 10','#f7c1ba',18)}`,
gecko:`${ln('M16 112Q40 120 48 92','#c9b27a',11)}${ln('M52 88l-18-14M60 96l-6 22M88 62l-16-16M98 72l12 18','#d9c48e',8)}${[[34,74],[54,118],[72,46],[110,90]].map(([x,y])=>ring(4,a=>`<g transform="rotate(${a} ${x} ${y})">${ci(x,y-6,3.6,'#d9c48e')}</g>`)).join('')}${ln('M50 94L94 64','#e3d19d',24)}${el(108,52,20,16,'#e3d19d','transform="rotate(-36 108 52)"')}${eye(104,42,5)}${eye(116,56,5)}${spots([[60,88,4],[72,78,4],[84,72,4]],'#b39a5c')}`,
swim:`${pa('M0 92q18-12 35 0t35 0 35 0 35 0v44H0z','#4dabf7')}${ln('M20 84Q52 72 78 80','#ffd9bd',16)}${ln('M70 78Q60 34 92 30L118 58','#ffd9bd',13)}${ci(98,76,19,'#ffd9bd')}${pa('M78 76a20 20 0 0 1 38-9q-18 0-38 9z','#e5484d')}<rect x="98" y="70" width="17" height="9" rx="4" fill="#1c7ed6"/>${smile(106,85,4)}${pa('M0 104q18-12 35 0t35 0 35 0 35 0v32H0z','#74c0fc')}`,
skate:man({c:'#22b8cf',p:'#343a40',arms:[[30,56],[112,62]],legs:[[46,112],[96,112]],look:1}).replace('</g>','</g>'+pa('M43 34a27 27 0 0 1 54-2l-6 2q-22-8-48 0z','#1c7ed6'))+`<rect x="26" y="117" width="92" height="8" rx="4" fill="#e8590c"/>${ci(44,130,7,'#343a40')}${ci(100,130,7,'#343a40')}`,
rabbit:`${ci(22,84,12,'#fff')}${pa('M30 104q-10-40 32-42 34 0 42 26l-6 18z','#c9b8a8')}${ln('M40 102l-20 18M54 104l-14 18M92 98l20 14M100 92l24 8','#c9b8a8',11)}${el(84,30,8,26,'#c9b8a8','transform="rotate(-28 84 30)"')}${el(98,30,8,26,'#d8c9bb','transform="rotate(-14 98 30)"')}${el(98,32,3.5,18,'#ffb3c1','transform="rotate(-14 98 32)"')}${ci(106,66,20,'#d8c9bb')}${eye(110,62,5)}${ci(125,68,4,'#ff6b8a')}${ln('M118 76q-4 5-9 2',INK,2.5)}`,
drone:`${ln('M34 44L70 70 106 44M34 44v-8M106 44v-8','#495057',8)}<g class="flap">${el(34,32,30,5,'#74c0fc','opacity=".8"')}${el(106,32,30,5,'#74c0fc','opacity=".8"')}</g><rect x="42" y="56" width="56" height="28" rx="13" fill="#fff" stroke="#adb5bd" stroke-width="3"/>${ci(70,70,8,'#e5484d')}${ln('M52 84l-10 24M88 84l10 24M34 108h16M90 108h16','#495057',6)}<rect x="60" y="86" width="20" height="16" rx="5" fill="#343a40"/>${ci(70,94,5,'#4dabf7')}`,
jet:`${pa('M8 66L2 30h16l24 30z','#e5484d')}${pa('M6 66q50-14 98-10 30 4 34 18-6 12-34 14-54 4-88-8-12-6-10-14z','#fff','stroke="#adb5bd" stroke-width="3"')}${pa('M64 78l-28 44h18l44-44z','#1c7ed6')}${pa('M72 60l-14-24h12l28 22z','#74c0fc')}${spots([[50,66,3.6],[62,65,3.6],[74,64,3.6],[86,64,3.6],[98,65,3.6]],'#1c7ed6')}${pa('M112 62q14 2 20 10h-18z','#74c0fc')}`,
bus:`${el(70,118,62,6,'#0002')}<rect x="4" y="30" width="132" height="80" rx="12" fill="#ffc93c"/><rect x="4" y="80" width="132" height="12" fill="#e8590c"/>${[12,38,64].map(x=>`<rect x="${x}" y="40" width="22" height="28" rx="4" fill="#d3f1ff"/>`).join('')}<rect x="92" y="40" width="16" height="58" rx="3" fill="#a5d8ff"/><rect x="112" y="40" width="24" height="34" rx="4" fill="#d3f1ff"/>${el(132,98,4,5,'#fff3bf')}${wheel(34,110,14)}${wheel(108,110,14)}`,
carR:car('#e5484d','#a51111'),carB:car('#339af0','#1864ab'),carG:car('#40c057','#2b8a3e'),carO:car('#ff922b','#d9480f'),
carP:car('#f06595','#a61e4d')+ln('M20 60V14','#495057',4)+ci(20,12,6,'#ffd43b'),
traini:`${ln('M0 118h140','#868e96',5)}${pa('M0 40h82q34 4 54 46 4 18-12 20H0z','#fff','stroke="#adb5bd" stroke-width="3"')}${pa('M0 84h135q2 14-11 20H0z','#e5484d')}${pa('M88 50q20 6 30 26H88z','#343a40')}${[6,32,58].map(x=>`<rect x="${x}" y="52" width="20" height="20" rx="4" fill="#74c0fc"/>`).join('')}${wheel(24,110,9)}${wheel(56,110,9)}${wheel(100,110,9)}`,
ship:`${pa('M10 82h122l-20 34H28z','#1c7ed6')}${pa('M10 82h122l-4 8H14z','#fff')}<rect x="30" y="58" width="74" height="24" rx="4" fill="#fff"/><rect x="42" y="38" width="46" height="22" rx="4" fill="#e7f5ff"/>${pa('M54 38l4-24h16l2 24z','#e5484d')}${spots([[42,70,4],[56,70,4],[70,70,4],[84,70,4]],'#1c7ed6')}${pa('M0 112q18-10 35 0t35 0 35 0 35 0v20H0z','#4dabf7')}`,
truck:`${el(70,118,62,6,'#0002')}<rect x="4" y="28" width="86" height="76" rx="6" fill="#12b886"/><rect x="12" y="38" width="70" height="40" rx="4" fill="#96f2d7"/>${pa('M94 48h22q6 0 9 6l11 24v26H94z','#ffd43b')}${pa('M102 56h12l9 20h-21z','#d3f1ff')}<rect x="4" y="100" width="132" height="8" fill="#495057"/>${wheel(28,110,14)}${wheel(62,110,14)}${wheel(114,110,14)}`,
bike:`${ci(30,104,24,'none','stroke="#343a40" stroke-width="6"')}${ci(110,104,24,'none','stroke="#343a40" stroke-width="6"')}${ln('M30 104L52 72h42l16 32M52 72l18 32 24-32M30 104h40M94 72l-3-14h12','#e5484d',6)}${ln('M54 66L78 80 70 104','#ffc93c',11)}${ln('M54 64L66 40','#7048e8',19)}${ln('M66 42L98 58','#7048e8',9)}${ci(76,22,17,SK)}${pa('M58 22a19 19 0 0 1 37-5q-18-1-37 5z','#f06595')}${eye(84,22,4)}${smile(83,30,4)}${ln('M60 24q-10 6-8 18',HR,6)}`,
sloth:`${pa('M30 130q-8-64 40-64t40 64z','#a08060')}${ln('M34 84Q14 98 30 122M106 84Q126 98 110 122','#8a6a4c',17)}${ci(70,52,38,'#a08060')}${el(70,56,30,26,'#f1dfc4')}${pa('M42 54q8-12 22-6-2 14-18 14zM98 54q-8-12-22-6 2 14 18 14z','#6b4f38')}${eyes2(70,54,13,5)}${el(70,64,8,6,INK)}${smile(70,72,9)}${ln('M26 122l-4 10M32 124v10M108 124v10M114 122l4 10','#f1dfc4',4)}`,
rhino:`${leg4([32,50,82,98],88,34,'#8d99a6',18)}${ln('M12 66q-10 8-8 22','#8d99a6',5)}${pa('M8 78Q10 40 60 40q38 0 48 26l4 30-90 6Q8 98 8 78z','#a5b1bd')}${pa('M86 48q30-10 44 22 8 14-4 22-22 8-36-10z','#b5c0cb')}${pa('M126 70l12-32-22 20z','#f8f0dc')}${pa('M112 54l4-14-12 8z','#f8f0dc')}${pa('M88 50l-2-20 14 14z','#8d99a6')}${eye(108,64,4.5)}${ln('M112 86q8 4 14-2',INK,3)}`,
horse:`${ln('M16 58Q-2 74 8 104','#6b3e1e',11)}${ln('M34 78l-18 40M46 80l4 40M84 80l-6 40M94 74l28 24','#c47a3a',12)}${pa('M12 66q4-20 34-16 24 6 42-6l14 28q-10 20-44 18-46 4-46-24z','#d98f4e')}${pa('M78 62Q88 24 104 14l26 32q4 10-8 12l-18-8q-2 22-10 26z','#d98f4e')}${pa('M100 14Q78 22 74 58l12-6q2-18 16-28z','#6b3e1e')}${pa('M100 16l2-14 9 13z','#d98f4e')}${eye(111,34,4.5)}${ci(126,50,2.5,INK)}`,
kitA:kit(ln('M36 92L20 122M50 96l10 26M76 96L66 122M84 92l20 28','#f08c3a',9)),
kitB:kit(ln('M34 94l4 28M50 96l-8 26M76 96l8 26M86 92l-2 30','#f08c3a',9)),
kitS:`${ln('M34 118Q4 116 14 88','#f08c3a',10)}${pa('M34 126q-6-62 34-62t38 62z','#ffa94d')}${ln('M58 126V98M82 126V98','#f08c3a',9)}${pa('M42 28l2-22 18 12h16L96 6l2 24z','#ffa94d')}${ci(70,44,30,'#ffa94d')}${ln('M62 20v9M70 18v10M78 20v9','#e8772e',4)}${eyes2(70,42,12,5)}${pa('M66 51h8l-4 5z','#ff6b8a')}${smile(70,58,6)}`,
books:[['#e5484d',96],['#1c7ed6',68],['#12b886',40]].map(([c,y])=>`<rect x="14" y="${y}" width="112" height="24" rx="5" fill="${c}"/><rect x="22" y="${y+6}" width="104" height="12" fill="#fff"/>`).join(''),
watch:`<rect x="60" y="4" width="20" height="18" rx="4" fill="#868e96"/>${ln('M108 34l10-10','#868e96',10)}${ci(70,78,54,'#1c7ed6')}${ci(70,78,43,'#fff')}${ring(12,a=>`<g transform="rotate(${a} 70 78)">${ln('M70 40v6','#343a40',3)}</g>`)}${ln('M70 78V50','#e5484d',6)}${ln('M70 78l18 10','#343a40',5)}${ci(70,78,6,'#343a40')}`,
tapeI:`${pa('M20 34h56q24 0 24 24v52H20q-10 0-10-10V44q0-10 10-10z','#ffc93c')}${ci(54,72,24,'#343a40')}${ci(54,72,12,'#adb5bd')}<rect x="98" y="98" width="42" height="12" fill="#fff" stroke="#868e96" stroke-width="2"/>${ln('M106 98v6M114 98v6M122 98v6M130 98v6','#343a40',2)}`,
gem:`${pa('M36 26h68l28 34-62 66L8 60z','#4dabf7')}${pa('M36 26l14 34 20-34 20 34 14-34M8 60h124M50 60l20 66 20-66','none','stroke="#d0ebff" stroke-width="5" stroke-linejoin="round"')}`,
flag:`${ln('M40 132V12','#868e96',8)}${pa('M44 14l74 24-74 26z','#e5484d')}`,
segw:man({c:'#e5484d',p:'#343a40',arms:[[96,72],[100,78]],legs:[[56,110],[80,110]],look:1})+ln('M104 78l6 42','#495057',6)+wheel(74,120,17)
});
Object.assign(IC,{segw2:IC.segw.replace(/#e5484d(?=")/,'#e5484d').replace(/stroke="#e5484d"/g,'stroke="#1c7ed6"').replace(/fill="#e5484d"\/><path/,'fill="#1c7ed6"/><path'),
...Object.fromEntries([['2','#1c7ed6','#343a40'],['3','#9c36b5','#495057']].flatMap(([n,c,p])=>[['runA'+n,man({c,p,h:'#1b1b22',arms:[[34,84],[106,70]],legs:[[34,118],[104,128]],look:1})],['runB'+n,man({c,p,h:'#1b1b22',arms:[[52,92],[96,92]],legs:[[62,130],[78,122]],look:1})]]))});
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);

/* ---------- 背景与场景 ---------- */
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c',PUR='#7048e8';
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#32204a',z);
const cloud=(x,y,s=1)=>el(x,y,54*s,16*s,'#fff')+el(x-16*s,y-13*s,28*s,18*s,'#fff')+el(x+16*s,y-9*s,24*s,15*s,'#fff');
Object.assign(BG,{
park:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(110,60)}${cloud(470,50)}${pa('M0 200q150-50 300-16t300-20v286H0z','#a9dd7c')}${pa('M0 300q300-40 600 0v80q-300-40-600 0z','#f2d8a8')}`,
track:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(120,60)}${cloud(460,54)}${pa('M0 180h600v40H0z','#69c85a')}<rect y="210" width="600" height="240" fill="#e07a4c"/>${ln('M0 212h600M0 290h600M0 370h600M0 446h600','#fff',5)}`,
road:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(120,60)}${cloud(460,54)}${pa('M0 230q200-60 600-10v90H0z','#8bcf5f')}<rect y="290" width="600" height="110" fill="#5c6470"/>${ln('M10 345h590','#fff',7,'stroke-dasharray="44 30"')}<rect y="400" width="600" height="50" fill="#8bcf5f"/>`,
sea:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(200,70)}${cloud(420,54)}${pa('M0 250q75-16 150 0t150 0 150 0 150 0v200H0z','#339af0')}${pa('M0 310q75-16 150 0t150 0 150 0 150 0v140H0z','#1c7ed6')}`,
night:`<rect width="600" height="450" fill="#e7f5ff"/>`,
lab:`<rect width="600" height="450" fill="#fff3d6"/><rect y="330" width="600" height="120" fill="#e0b27a"/>${ln('M0 332h600','#c98f50',5)}`});
// 时钟：h 时 m 分
const clk=(x,y,r,h,m)=>`${ci(x,y,r,'#e5484d')}${ci(x,y,r*.85,'#fff')}${ring(12,a=>`<g transform="rotate(${a} ${x} ${y})">${ln(`M${x} ${y-r*.76}v${r*.1}`,'#343a40',r*.05)}</g>`)}<g transform="rotate(${(h%12+m/60)*30} ${x} ${y})">${ln(`M${x} ${y}v${-r*.42}`,'#343a40',r*.1)}</g><g transform="rotate(${m*6} ${x} ${y})">${ln(`M${x} ${y}v${-r*.64}`,'#1c7ed6',r*.07)}</g>${ci(x,y,r*.08,'#343a40')}`;
// 速度表：f 是 0..1
const spd=(x,y,r,f,s,u)=>`${ci(x,y,r,'#343a40')}${ci(x,y,r*.88,'#fff')}${Array.from({length:9},(_,i)=>`<g transform="rotate(${-120+i*30} ${x} ${y})">${ln(`M${x} ${y-r*.8}v${r*.14}`,i>6?'#e5484d':'#343a40',r*.05)}</g>`).join('')}<g transform="rotate(${-120+240*f} ${x} ${y})">${ln(`M${x} ${y+r*.12}v${-r*.72}`,'#e5484d',r*.07)}</g>${ci(x,y,r*.1,'#343a40')}${TX(x,y+r*.5,s,r*.3)}${TX(x,y+r*.72,u,r*.18,'#868e96')}`;
// 折线统计图：o={x,y,w,h,xn,yn,xs,ys,xl,yl}, ls=[[颜色,点,粗]]
const grf=(o,ls,ex='')=>{const X=v=>o.x+v/o.xn*o.w,Y=v=>o.y+o.h-v/o.yn*o.h;let g='';for(let v=0;v<=o.xn+1e-6;v+=o.xs)g+=ln(`M${X(v)} ${o.y}V${o.y+o.h}`,'#ced4da',2)+TX(X(v),o.y+o.h+24,v,18);for(let v=0;v<=o.yn+1e-6;v+=o.ys)g+=ln(`M${o.x} ${Y(v)}H${o.x+o.w}`,'#ced4da',2)+(v?TX(o.x-10,Y(v)+6,v,18,'#32204a','end'):'');
 return `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#fff"/>${g}${ln(`M${o.x} ${o.y-10}V${o.y+o.h}H${o.x+o.w+12}`,'#343a40',5)}${TX(o.x-6,o.y-18,o.yl,19,'#32204a','middle')}${TX(o.x+o.w,o.y+o.h+48,o.xl,19,'#32204a','end')}${ls.map(([c,p,w=7,d=''])=>ln('M'+p.map(q=>X(q[0])+' '+Y(q[1])).join('L'),c,w,d)).join('')}${typeof ex==='function'?ex(X,Y):ex}`};
const frac=(x,y,a,b,z=40,c='#32204a',w=130)=>TX(x,y-z*.35,a,z,c)+ln(`M${x-w/2} ${y}h${w}`,c,5)+TX(x,y+z*1.05,b,z,c);
const panel=(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="#0001" stroke-width="4"/>`;
const sp=(x,y,n=3,c='#fff')=>Array.from({length:n},(_,i)=>ln(`M${x-(i%2)*14} ${y+i*17}h${-34-(i%2)*18}`,c,6)).join('');
const flags=(y,g,n,k,c)=>Array.from({length:n},(_,i)=>at(60+i*g-16,y-66,.5,IC.flag)).join('')+at(60+(n-1)*g+4,y-92,.78,IC[k]);
const ramp=(n,cx,ex='')=>{const y=330,t=y-n*32;return `${Array.from({length:n},(_,i)=>`<rect x="26" y="${y-32-i*32}" width="104" height="30" rx="5" fill="${['#e5484d','#1c7ed6','#12b886'][i]}"/><rect x="34" y="${y-25-i*32}" width="96" height="16" fill="#fff"/>`).join('')}${ln(`M40 ${t-6}L200 ${y-4}`,'#a8703a',13)}${ex}`};
const kidb=o=>man({c:'#ff922b',...o});
const GA={x:110,y:70,w:400,h:290,xn:25,yn:5,xs:5,ys:1,xl:'时间（秒）',yl:'距离（米）'},GB={x:110,y:70,w:400,h:290,xn:5,yn:250,xs:1,ys:50,xl:'时间（小时）',yl:'距离（公里）'};
const sv=h=>svg('0 0 600 450',h,'class="scene"');
const ART={
spA:()=>sv(BG.park+cloud(300,110)+at(300,20,1.35,IC.jet,0,'bob')+sp(300,90)+at(330,190,1.1,IC.kitA,0,'hop')+sp(330,270)+at(80,270,1.05,IC.snail,0,'wig')+T(400,30,'飞机：很快',BLU,22)+T(500,360,'小猫：快',ORG,22)+T(160,420,'蜗牛：很慢',GRN,22)),
spB:()=>sv(BG.park+at(60,190,1.35,IC.bike,0,'bob')+sp(56,280)+at(310,170,1.4,IC.skate,0,'bob')+sp(326,260)+T(300,60,'速度 = 物体移动的快慢程度',PUR,32)+T(300,420,'正在移动，就有速度',null,26)),
spC:()=>sv(BG.track+[[215,'kitB',150,'1 秒'],[300,'rabbit',380,'1 秒']].map(([y,k,d,s],i)=>ln(`M50 ${y+76}H${50+d}`,'#ffd43b',9)+at(40+d,y-26,.75,IC[k],0,'bob')).join('')+at(20,120,.6,IC.watch)+T(240,150,'同样是 1 秒钟',null,26)+T(430,255,'移动得近：慢',BLU,24)+T(300,420,'移动得远：快',RED,26)),
spD:()=>sv(BG.road+spd(300,170,140,.45,'90','km/j')+at(60,280,1,IC.carR,0,'bob')+T(470,420,'数字越大，速度越快',ORG,24)),
spE:()=>sv(BG.track+at(250,190,1.5,IC.runA,0,'hop')+[70,170,270].map(x=>at(x-10,300,.6,IC.flag)).join('')+`${ci(120,150,46,'#ff922b')}${TX(120,164,'左',42,'#fff')}${ci(480,150,46,'#1c7ed6')}${TX(480,164,'右',42,'#fff')}`+T(300,60,'左、右、左、右，轮流点！',PUR,30)),
unA:()=>sv(`<rect width="600" height="450" fill="#d8f5a2"/><rect y="300" width="600" height="60" fill="#ffe066"/>${Array.from({length:13},(_,i)=>ln(`M${40+i*43} 300v${i%2?16:28}`,'#343a40',4)).join('')}`+at(130,146,1.25,IC.snail,0,'wig')+arrow(330,280,390,280,RED,9)+T(420,240,'1 秒移动 1 厘米',null,26)+T(300,410,'厘米/秒  cm/s',GRN,40)),
unB:()=>sv(BG.park+at(70,120,1.5,IC.skate,0,'bob')+ln('M150 336H500M150 326v20M325 326v20M500 326v20','#32204a',6)+TX(240,366,'1 米',22)+TX(415,366,'1 米',22)+T(420,230,'1 秒移动 2 米',null,26)+T(300,410,'米/秒  m/s',ORG,40)),
unC:()=>sv(`<rect width="600" height="450" fill="#a5d8ff"/>${cloud(110,80)}${cloud(480,300)}${cloud(150,330)}`+at(170,90,1.9,IC.jet,0,'bob')+sp(170,210)+T(420,70,'1 小时飞 905 公里',null,26)+T(300,410,'公里/小时  km/j',BLU,40)),
unD:()=>sv(BG.soft+[['cm/s','慢慢爬',GRN,['snail','worm','tort']],['m/s','跑步、游泳',ORG,['rabbit','swim','drone']],['km/j','走很远的路',BLU,['carR','bus','jet']]].map(([u,n,c,k],i)=>panel(16+i*194,20,180,410)+T(106+i*194,62,u,c,34)+T(106+i*194,112,n,null,22)+k.map((q,j)=>at(66+i*194,140+j*94,.6,IC[q])).join('')).join('')),
unE:()=>sv(`<rect width="600" height="450" fill="#d8f5a2"/>${ln('M0 225h220M220 225Q330 225 440 80M220 225h220M220 225Q330 225 440 370','#868e96',16)}${ln('M220 225Q330 225 440 80','#ffd43b',9)}`+at(60,150,1,IC.traini,0,'bob')+[['cm/s',80,GRN],['m/s',225,ORG],['km/j',370,BLU]].map(([u,y,c])=>`<rect x="446" y="${y-50}" width="130" height="100" rx="18" fill="${c}"/>${TX(511,y+14,u,38,'#fff')}`).join('')+T(200,60,'换轨道！',PUR,32)),
raA:()=>sv(BG.park+at(70,190,1.2,IC.segw,0,'bob')+at(340,190,1.2,IC.segw2,0,'bob')+at(20,20,.7,IC.watch)+T(330,60,'一起出发，20 分钟后停下',PUR,28)+T(300,420,'谁的速度比较快？',null,28)),
raB:()=>sv(BG.track+ln('M60 280h170','#ffd43b',9)+ln('M60 360h390','#ffd43b',9)+at(200,190,.7,IC.runB2)+at(420,268,.7,IC.runA,0,'bob')+TX(150,266,'30 米',26,'#fff')+TX(250,346,'80 米',26,'#fff')+at(20,20,.65,IC.watch)+T(330,60,'相同的时间：20 秒',null,28)+T(400,420,'走得远，速度较快',RED,26)),
raC:()=>sv(BG.lab+ramp(3)+at(60,178,.62,IC.carR,24)+arrow(230,290,330,300,ORG,9)+T(170,60,'斜面越高',PUR,30)+T(440,230,'车子越快',RED,30)),
raD:()=>sv(BG.lab+ramp(2)+at(440,258,.7,IC.carR)+`<rect x="204" y="350" width="246" height="20" fill="#ffe066" stroke="#e29a00" stroke-width="3"/>${Array.from({length:12},(_,i)=>ln(`M${214+i*20} 350v9`,'#343a40',3)).join('')}`+at(446,320,.55,IC.tapeI)+ln('M202 320v70','#e5484d',5,'stroke-dasharray="8 8"')+T(320,410,'只量地面上的距离',RED,26)+at(480,30,.7,IC.watch)+T(400,130,'跑 5 秒',null,24)+T(150,60,'公平的实验',PUR,28)),
raE:()=>sv(BG.lab+[1,2,3].map((n,i)=>`<g transform="translate(${10+i*195},90) scale(.86)">${ramp(n)}${at(60,330-n*32-68,.5,IC.carR,n*8)}</g>`).join('')+T(300,60,'斜面变高，车子会走得更远吗？',PUR,28)+TX(300,428,'？  ？  ？',44,'#e5484d')),
waA:()=>sv(BG.track+[['runA',60],['runB2',30],['runA3',90]].map(([k,x],i)=>at(x,170+i*78,.78,IC[k],0,'bob')).join('')+`<g transform="translate(500,210)">${Array.from({length:24},(_,i)=>`<rect x="${(i%2)*18}" y="${(i>>1)*20}" width="18" height="20" fill="${(i+(i>>1))%2?'#fff':'#343a40'}"/>`).join('')}</g>`+T(300,60,'大家跑的距离一样',PUR,30)),
waB:()=>sv(BG.track+at(470,170,.78,IC.runA,0,'hop')+at(270,250,.78,IC.runB2)+at(330,20,.75,IC.cup)+ln('M560 210v236','#fff',12)+T(180,130,'第一名：时间最短',RED,26)+T(180,420,'后到：时间较长',null,24)),
waC:()=>sv(`<rect width="600" height="225" fill="#fff3bf"/><rect y="225" width="600" height="225" fill="#d3f9d8"/>`+[['runB',0,7,10,'20 分钟','走路：时间较长',BLU],['bike',225,7,0,'10 分钟','骑脚车：时间较短',RED]].map(([k,y,h,m,s,n,c])=>clk(80,y+90,54,6,50)+at(180,y+44,.95,IC[k],0,'bob')+ln(`M160 ${y+184}H450`,'#868e96',7,'stroke-dasharray="4 14"')+clk(510,y+90,54,h,m)+T(368,y+60,s,c,26)+T(300,y+206,n,null,22)+TX(80,y+172,'从家出发',18)+TX(510,y+172,'到学校',18)).join('')),
waD:()=>sv(BG.track+at(60,190,.9,IC.carR,0,'bob')+at(300,230,.9,IC.carB,0,'bob')+at(230,20,1,IC.cup)+T(300,190,'谁用的时间最短？',PUR,30)),
waE:()=>sv(BG.track+at(210,60,1.3,IC.watch)+`<rect x="40" y="60" width="70" height="130" rx="20" fill="#343a40"/>${ci(75,95,22,'#868e96')}${ci(75,154,22,'#40c057')}`+at(60,230,.8,IC.carR)+ln('M540 212v80','#fff',14)+T(490,110,'按停止',RED,28)+T(490,60,'绿灯亮，按开始',GRN,24)+arrow(540,140,540,200,RED,9)),
slA:()=>sv(BG.park+`<rect x="286" y="60" width="26" height="300" fill="#8a5a3a"/>${ci(300,60,70,'#51b848')}`+at(232,140,.95,IC.sloth,0,'sway')+at(10,220,1.25,IC.rhino)+at(410,210,1.3,IC.horse)+T(115,200,'2 小时 100 公里',null,20)+T(490,190,'3 小时 240 公里',null,20)+T(300,420,'谁比较快？',RED,30)),
slB:()=>sv(BG.soft+panel(60,120,480,210,'#fff3bf')+TX(190,242,'速度  =',56)+frac(400,226,'距离','时间',56,'#e5484d',170)+T(300,60,'速度的公式',PUR,32)+T(300,390,'距离 除以 时间',null,28)),
slC:()=>sv(BG.soft+at(40,140,1.5,IC.rhino,0,'bob')+panel(290,110,280,220,'#ffe3ec')+TX(430,180,'时间：2 小时',32)+TX(430,240,'距离：100 公里',32)+T(430,110,'步骤一',RED,26)+T(300,40,'整理已知信息',PUR,30)+TX(430,300,'2 j    100 km',26,'#868e96')),
slD:()=>sv(BG.soft+panel(50,90,500,270,'#ffe3ec')+TX(160,196,'速度 =',42)+frac(330,182,'100 km','2 j',42,'#32204a',170)+TX(300,326,'=  50 km/j',50,'#e5484d')+T(130,90,'步骤二',RED,26)+T(300,40,'把信息代入公式',PUR,30)+T(300,410,'每小时 50 公里',null,28)),
slE:()=>sv(BG.soft+TX(150,186,'速度 =',42)+`<rect x="260" y="70" width="220" height="76" rx="16" fill="#fff" stroke="#e8590c" stroke-width="5" stroke-dasharray="12 9"/><rect x="260" y="186" width="220" height="76" rx="16" fill="#fff" stroke="#1c7ed6" stroke-width="5" stroke-dasharray="12 9"/>`+ln('M250 166h240','#32204a',6)+TX(370,120,'距离',32,'#e8590c')+TX(370,236,'时间',32,'#1c7ed6')+T(160,360,'100 公里',ORG,32)+T(420,360,'2 小时',BLU,32)+arrow(200,320,290,150,ORG,8)+arrow(430,320,400,270,BLU,8)),
saA:()=>sv(BG.soft+panel(20,150,220,150,'#d3f9d8')+TX(82,234,'速度=',30)+frac(180,226,'距离','时间',30,'#32204a',86)+arrow(250,190,320,120,RED,10)+arrow(250,260,320,330,RED,10)+panel(336,50,244,140,'#ffe8cc')+TX(402,130,'时间=',32)+frac(506,122,'距离','速度',32,'#e8590c',90)+panel(336,260,244,130,'#d0ebff')+TX(458,336,'距离=速度×时间',29,'#1864ab')),
saB:()=>sv(BG.soft+at(40,150,1.3,IC.tort,0,'wig')+T(140,120,'1 秒走 8 厘米',GRN,26)+panel(290,130,280,190,'#fff3bf')+TX(430,190,'2 分钟',38)+TX(430,240,'↓',34)+TX(430,296,'120 秒',44,'#e5484d')+T(300,50,'先把单位变一致',PUR,30)+T(300,400,'1 分钟 = 60 秒',null,28)),
saC:()=>sv(BG.soft+panel(50,60,500,290,'#d0ebff')+TX(300,130,'距离 = 速度 × 时间',40)+TX(300,206,'= 8 厘米/秒 × 120 秒',38)+TX(300,300,'= 960 厘米',54,'#e5484d')+at(440,320,.8,IC.tort)),
saD:()=>sv(BG.soft+at(20,150,1.35,IC.bike,0,'bob')+panel(240,80,340,290,'#fff3bf')+TX(330,170,'时间 =',34)+frac(480,160,'15 km','30 km/j',30,'#32204a',150)+TX(410,270,'= 0.5 j',44,'#e5484d')+TX(410,336,'半小时',36)+T(120,120,'每小时 30 公里',ORG,22)),
saE:()=>sv(`<rect width="600" height="450" fill="#d0bfff"/>${safeArt(['4','8','0'],0)}`+at(440,40,.9,IC.gem,0,'bob')+at(30,60,.7,IC.gem,0,'bob')),
wkA:()=>sv(BG.night+grf(GA,[[ORG,[[0,0],[20,4],[25,4]]]])+arrow(140,404,300,404,BLU,8)+arrow(40,330,40,180,RED,8)+T(36,130,'距离',RED,20)+T(220,436,'时间',BLU,20)),
wkB:()=>sv(BG.night+grf(GA,[[ORG,[[0,0],[20,4]],9]],(X,Y)=>ln(`M${X(20)} ${Y(4)}V${Y(0)}M${X(20)} ${Y(4)}H${X(0)}`,BLU,4,'stroke-dasharray="9 9"')+at(X(9)-50,Y(2)-100,.7,IC.kitA,-30)+T(X(20),Y(4)-32,'20 秒，4 米',RED,22))),
wkC:()=>sv(BG.night+grf(GA,[['#adb5bd',[[0,0],[20,4]]],[RED,[[20,4],[25,4]],11]],(X,Y)=>at(X(22)-50,Y(4)-108,.72,IC.kitS)+T(X(12),Y(4.5),'线平了：停下来',RED,24))),
wkD:()=>sv(BG.night+grf(GA,[[RED,[[0,0],[10,5]],9],[BLU,[[0,0],[25,2.5]],9],['#868e96',[[14,4],[25,4]],9]],(X,Y)=>T(X(5),Y(4.6),'陡：快',RED,24)+T(X(17),Y(1.1),'斜：慢',BLU,24)+T(X(19),Y(4.45),'平：停止',null,22))),
wkE:()=>sv(BG.night+grf(GA,[['#adb5bd',[[0,0],[20,4],[25,4]],8,'stroke-dasharray="4 14"'],[ORG,[[0,0],[11,2.2]],9]],(X,Y)=>at(X(11)-46,Y(2.2)-96,.66,IC.kitA))+T(410,300,'停下 · 慢走 · 快跑',PUR,24)),
scA:()=>sv(BG.road+at(400,246,.8,IC.carB,0,'bob')+at(110,310,.8,IC.carR,0,'bob')+T(300,60,'都走了 200 公里',PUR,30)+T(440,200,'蓝车：2 小时',BLU,26)+T(180,420,'红车：4 小时',RED,26)),
scB:()=>sv(BG.night+grf(GB,[[BLU,[[0,0],[2,200]],9],[RED,[[0,0],[4,200]],9]],(X,Y)=>at(X(2)-50,Y(200)-66,.6,IC.carB)+at(X(4)-30,Y(200)-66,.6,IC.carR)+T(X(3.4),Y(60),'线较陡，速度较快',BLU,22))),
scC:()=>sv(BG.night+grf(GB,[[RED,[[0,0],[4,200]],8]],(X,Y)=>arrow(X(2),Y(0),X(2),Y(100)+8,ORG,8)+arrow(X(2),Y(100),X(0)+8,Y(100),GRN,8)+T(X(3.3),Y(30),'1 找时间，往上',ORG,22)+T(X(1.6),Y(140),'2 往左，看距离',GRN,22))),
scD:()=>sv(BG.night+grf(GB,[[BLU,[[0,0],[2,200]],8],[RED,[[0,0],[4,200]],8]],(X,Y)=>`<rect x="${X(1.5)-4}" y="50" width="8" height="312" fill="${PUR}"/>${ci(X(1.5),206,24,PUR)}${arrow(X(1.5)+30,206,X(1.5)+100,206,PUR,8)}${arrow(X(1.5)-30,206,X(1.5)-72,206,PUR,8)}`)+T(440,320,'拖动时间线',PUR,26)),
arA:()=>sv(BG.sea+pa('M-20 270q60-90 130 0z','#69c85a')+pa('M490 270q60-90 130 0z','#69c85a')+at(220,150,1.2,IC.ship,0,'bob')+clk(90,90,60,7,0)+T(90,180,'早上 7:00',null,22)+T(300,360,'240 公里，每小时 60 公里',PUR,28)),
arB:()=>sv(BG.sea+panel(110,40,380,150,'#fff')+TX(300,100,'240 ÷ 60 = 4 小时',38)+TX(300,160,'7:00 + 4 小时 = 11:00',32,'#e5484d')+clk(110,320,76,7,0)+arrow(210,320,380,320,'#ffd43b',12)+clk(480,320,76,11,0)),
arC:()=>sv(`<rect width="300" height="450" fill="#ffe3e3"/><rect x="300" width="300" height="450" fill="#d0ebff"/>`+at(70,110,1.2,IC.carR,0,'bob')+sp(70,180,3,'#e5484d')+at(370,110,1.2,IC.carB)+T(150,60,'速度快',RED,32)+T(450,60,'速度慢',BLU,32)+at(100,270,.7,IC.watch)+at(400,270,.7,IC.watch)+T(150,410,'时间短',RED,30)+T(450,410,'时间长',BLU,30)),
arD:()=>sv(BG.sea+at(60,170,1.1,IC.ship,0,'bob')+spd(420,140,110,.5,'60','km/j')+`<rect x="100" y="350" width="400" height="18" rx="9" fill="#fff"/><rect x="100" y="350" width="200" height="18" rx="9" fill="#ffc93c"/>${ci(300,359,24,'#ffc93c')}`+T(300,420,'拖动，调好速度',PUR,26)),
trA:()=>sv([['#4dabf7','swim','游泳','1.5 公里'],['#8bcf5f','bike','骑脚车','40 公里'],['#e07a4c','runA','跑步','10 公里']].map(([c,k,n,d],i)=>`<rect x="${i*200}" width="200" height="450" fill="${c}"/>${at(i*200+16,130,1.2,IC[k],0,'bob')}${T(i*200+100,60,(i+1)+' '+n,null,28)}${T(i*200+100,370,d,PUR,28)}`).join('')),
trB:()=>sv(BG.track+at(430,170,1,IC.runA,0,'hop')+at(230,40,1.1,IC.cup)+at(60,60,1,IC.watch)+at(130,240,.9,IC.runB2)+T(300,420,'时间最短，就是冠军！',RED,30)),
trC:()=>sv(BG.track+at(320,150,1.5,IC.runA,0,'hop')+sp(330,240)+at(60,200,1.05,IC.runB2)+T(300,60,'答对 = 加速！',GRN,36)+T(170,420,'对手追上来啦',null,24))
};
// 保险箱
function safeArt(d,open){const n=d.length;return `<rect x="120" y="60" width="360" height="330" rx="26" fill="#495057"/><rect x="144" y="84" width="312" height="282" rx="16" fill="#868e96"/>${ci(300,170,52,'#ffc93c')}${ci(300,170,36,'#e29a00')}${ring(6,a=>`<g transform="rotate(${a} 300 170)">${ln('M300 170v-46','#ffc93c',11)}</g>`)}${d.map((c,i)=>`<rect x="${300-n*36+i*72}" y="256" width="64" height="84" rx="12" fill="#fff"/>${TX(332-n*36+i*72,316,c,52)}`).join('')}<rect x="150" y="390" width="50" height="22" fill="#343a40"/><rect x="400" y="390" width="50" height="22" fill="#343a40"/>`}
const ship=()=>svg('0 0 460 330',`${el(230,306,216,22,'#0002')}${at(0,40,.85,IC.jet,0,'bob')}${at(6,180,.95,IC.snail,0,'wig')}${at(318,180,1.05,IC.bike,0,'bob')}<g transform="translate(142,64) scale(.98)">${robotIn}</g>${at(330,40,.8,IC.watch,0,'bob')}${at(120,250,.5,IC.carR,0,'hop')}`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS};
