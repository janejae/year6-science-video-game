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
/* ---------- 第8课的小图标（140x140） ---------- */
const TX=(x,y,s,z,f='#32204a',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="900" fill="${f}" ${FT}>${s}</text>`;
const bread=(sp='')=>`${pa('M22 54Q12 22 44 20h52q32 2 22 34-4 8-8 10v50q0 8-8 8H38q-8 0-8-8V64q-4-2-8-10z','#c77f3c')}${pa('M30 52Q22 30 46 29h48q24 1 16 23-2 6-8 9v46q0 6-6 6H44q-6 0-6-6V61q-6-3-8-9z','#ffe3b3')}${sp}`;
const mold=a=>a.map(([x,y,r,c='#5c940d'])=>ci(x,y,r,'#e9ecef')+ci(x,y,r*.68,c,'opacity=".85"')+ci(x-r*.3,y-r*.3,r*.2,'#fff')).join('');
const appl=(c,d,x='')=>`${el(70,124,38,6,'#0002')}${pa('M70 40q-46-24-54 22-4 52 40 62 14 0 14-4 0 4 14 4 44-10 40-62-8-46-54-22z',c)}${pa('M106 52q14 34-18 64 26-10 28-52z',d,'opacity=".5"')}${ln('M70 42Q68 24 78 14','#7a4b2a',7)}${pa('M78 26q18-18 34-6-14 16-34 6z','#51cf66')}${x}`;
const bottleM=(f,cap,lab,x='')=>`${el(70,130,36,5,'#0002')}<rect x="52" y="8" width="36" height="16" rx="5" fill="${cap}"/>${pa('M54 24h32v10q18 8 18 28v54q0 12-12 12H48q-12 0-12-12V62q0-20 18-28z','#e7f5ff','stroke="#a5d8ff" stroke-width="4"')}${pa('M40 62h60v52q0 10-10 10H50q-10 0-10-10z',f)}${lab}${x}`;
const fishy=(c,d,e,x='')=>`${pa('M96 70l36-26q-10 26 0 52z',d)}${pa('M58 40q14-22 32-14l-6 20z',d)}${pa('M6 72q24-40 62-36 30 4 40 34-12 32-44 36-36 2-58-34z',c)}${pa('M10 74q30 24 56 22 28-4 40-24-10 32-42 34-34 2-54-32z','#fff','opacity=".45"')}${ln('M44 50q10 20 0 42',d,4)}${ci(28,64,8,'#fff')}${e}${x}`;
const leaf=(a,b)=>`${pa('M70 80Q20 78 20 38 30 8 62 20q8-14 20-2 32-10 38 20 2 40-50 42z',a)}${pa('M58 70h24l8 44q0 14-20 14t-20-14z',b)}${ln('M70 100V36M70 66L46 40M70 60l26-24',b,6)}`;
const chil=(c,d,n=0)=>[[38,34,-22],[72,24,4],[100,40,24]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})">${ln('M0 0v-12','#2b8a3e',6)}${pa('M-13 0q13-8 26 0 4 52-14 86-14-30-12-86z',c)}${n?ln('M-6 14q8 6 12 2M-7 32q8 6 12 0M-5 50q6 5 10 0',d,3.5):ln('M-5 8q-2 24 2 44',d,5,'opacity=".8"')}${el(0,1,13,5,'#40a34a')}</g>`).join('');
const mush=(a,b,x='')=>`${pa('M52 74h36l6 44q-24 14-48 0z',b)}${pa('M10 78Q12 22 70 20q58 2 60 58-60 22-120 0z',a)}${x}`;
const shr=(c,d,x='')=>`${pa('M112 34Q56 8 28 46q-20 44 22 74l14-20q-26-18-10-40 18-14 40 0z',c)}${pa('M50 120l-26 10 2-22zM52 116l-4 18 20-10z',d)}${ln('M60 30l8 26M42 42l18 18M32 62l22 4M34 84l20-8',d,4)}${ln('M106 34Q126 20 132 34M108 44q18 2 22 14',d,3)}${ln('M78 60l2 14M90 58l4 14',d,4)}${eye(98,34,5)}${x}`;
const bowl=(c,s,x)=>`${el(70,126,44,6,'#0002')}${pa('M12 64h116q-4 58-58 58T12 64z',c)}${el(70,64,58,16,s)}${x}`;
const jar=(f,x,l='#e5484d')=>`${el(70,132,40,5,'#0002')}<rect x="38" y="8" width="64" height="18" rx="6" fill="${l}"/><rect x="28" y="26" width="84" height="104" rx="18" fill="#e7f5ff" stroke="#a5d8ff" stroke-width="4"/><rect x="33" y="44" width="74" height="81" rx="13" fill="${f}"/>${x}${ln('M40 50v50','#fff',6,'opacity=".6"')}`;
const tin=(c,x)=>`${el(70,128,44,7,'#0002')}<rect x="26" y="24" width="88" height="102" rx="8" fill="#ced4da"/>${el(70,126,44,8,'#adb5bd')}<rect x="26" y="40" width="88" height="70" fill="${c}"/>${el(70,24,44,11,'#f1f3f5')}${el(70,24,34,7,'#ced4da')}${el(70,24,10,4,'#868e96')}${x}`;
const pkgB=(x,c='#d0ebff')=>`<rect x="10" y="14" width="120" height="112" rx="12" fill="${c}" stroke="#74c0fc" stroke-width="4" opacity=".95"/><rect x="10" y="14" width="120" height="13" rx="6" fill="#4dabf7"/>${x}${ln('M22 38q8 28 2 74M118 40q-8 30-2 72','#fff',5,'opacity=".9"')}`;
const grm=(c,d,k=0)=>`${ring(10,a=>`<g transform="rotate(${a} 70 70)">${ln('M70 26V10',d,8)}${ci(70,10,6,d)}</g>`)}${ci(70,70,46,d)}${ci(68,67,41,c)}${el(52,46,14,8,'#fff','opacity=".5"')}${eyes2(70,64,15,7)}${k?pa('M50 84q20 22 40 0z',INK)+`<path d="M56 85l5 8 5-7zM76 86l5 7 5-8z" fill="#fff"/>`:smile(70,82,11)}${ln('M46 50l12 6M94 50l-12 6',INK,4)}`;
const flake=(x,y,r,c='#4dabf7')=>ring(3,a=>`<g transform="rotate(${a/2} ${x} ${y})">${ln(`M${x} ${y-r}V${y+r}M${x-r*.3} ${y-r*.8}L${x} ${y-r*.5}L${x+r*.3} ${y-r*.8}M${x-r*.3} ${y+r*.8}L${x} ${y+r*.5}L${x+r*.3} ${y+r*.8}`,c,r*.14)}</g>`);
const corn=`${pa('M44 24q26-26 52 0 14 48-6 96-20 16-40 0-20-48-6-96z','#ffd43b')}${[36,52,68,84,100].map(y=>[52,64,76,88].map(x=>ci(x,y,5,'#fab005')).join('')).join('')}${pa('M48 126Q14 96 28 56q22 30 34 74zM92 126q34-30 20-70-22 30-34 74z','#51cf66')}`;
const dur=`${pa('M14 74Q16 24 70 22q54 2 56 52-2 50-56 50T14 74z','#8fae2a')}${ring(14,a=>`<g transform="rotate(${a} 70 73)">${pa('M62 24l8-14 8 14z','#6c8a1a')}</g>`)}${[[44,52],[70,46],[96,52],[34,76],[58,72],[84,72],[108,76],[46,98],[72,98],[96,98]].map(([x,y])=>pa(`M${x-8} ${y+7}l8-15 8 15z`,'#6c8a1a')).join('')}${ln('M70 20V6','#7a4b2a',8)}`;
const seg=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})">${el(0,0,30,17,'#fcc419')}${el(-6,-5,18,7,'#ffe066')}</g>`;
const pine=`${pa('M70 46q-10-34-34-38 16 10 20 30-14-14-30-10 22 8 30 22h28q8-14 30-22-16-4-30 10 4-20 20-30-24 4-34 38z','#40a34a')}${el(70,88,36,44,'#fcc419')}${ln('M42 64l56 50M36 84l44 44M60 46l44 40M98 64l-56 50M104 84l-44 44M80 46L36 86','#e8890c',3.5)}`;
Object.assign(IC,{
breadN:bread(eyes2(70,72,14,6)+smile(70,86,9)),
breadM:bread(mold([[52,50,13],[88,62,16,'#40734a'],[60,92,11],[96,96,8,'#495057'],[74,40,7]])),
appleN:appl('#f03e3e','#a51111',el(40,60,10,16,'#fff','opacity=".5"')),
appleO:appl('#a0522d','#5c2e12',ln('M36 60q14 10 8 26M56 54q10 20 2 44M84 56q-8 20 2 40M104 64q-10 12-4 30','#5c2e12',4)),
appleW:appl('#ff4d4d','#a51111',el(40,60,11,18,'#fff','opacity=".85"')+el(92,54,7,10,'#fff','opacity=".7"')+ln('M110 20v16M102 28h16','#ffd43b',5)),
milk:bottleM('#fff','#1c7ed6',`<rect x="40" y="74" width="60" height="32" fill="#4dabf7"/>${TX(70,98,'牛奶',22,'#fff')}`),
milkM:bottleM('#e6e3b0','#1c7ed6',`${[[52,72,9],[70,64,8],[88,72,9],[60,60,6],[80,58,5]].map(([x,y,r])=>ci(x,y,r,'#fffbe0','stroke="#c9c48a" stroke-width="2"')).join('')}${[[56,98,10],[80,104,12],[90,88,7]].map(([x,y,r])=>el(x,y,r,r*.7,'#fffde8')).join('')}`),
juice:bottleM('#ff922b','#2b8a3e',`<rect x="40" y="74" width="60" height="32" fill="#fff"/>${TX(70,98,'橙汁',22,'#e8590c')}`),
fish:fishy('#74c0fc','#339af0',ci(29,64,4.5,INK),smile(20,80,4)),
fishM:fishy('#a9ad8f','#7f8468',ln('M23 59l10 10M33 59l-10 10',INK,3),[[60,60,9],[82,76,8],[56,86,6]].map(([x,y,r])=>el(x,y,r,r*.6,'#6b6f55')).join('')+ln('M50 22q6-8 0-16M72 18q6-8 0-14','#8a9a3a',4)),
fishS:fishy('#c98a3a','#8a5a22',ci(29,64,4.5,INK),ln('M56 54l12 30M74 52l8 28','#8a5a22',4)),
fishD:fishy('#d9c9a0','#a8946a',ci(29,64,4.5,INK),ln('M56 50v44M70 48v44M84 54v32','#a8946a',3)+spots([[50,60,2.5],[64,72,2.5],[78,64,2.5],[62,90,2.5],[90,74,2.5]],'#fff')),
veg:leaf('#40c057','#d8f5a2'),vegM:leaf('#c9b037','#e6dfa8')+ln('M34 40l10 10M96 34l-8 12M46 62l-10 4','#8a6a1a',6),
carrot:`${pa('M52 36q18-14 36 0 10 40-18 96-28-56-18-96z','#ff922b')}${ln('M52 58h16M74 76h14M58 92h12','#e8590c',4)}${pa('M70 38Q44 30 42 6q18 6 26 22 0-18 8-26 8 10 4 28 10-14 24-16-6 20-34 24z','#40c057')}`,
cakeN:`${pa('M16 66l54-30 54 30-54 30z','#ffa8c5')}${pa('M16 66l54 30v28L16 94z','#f06595')}${pa('M124 66L70 96v28l54-30z','#e64980')}${ln('M16 80l54 30 54-30','#fff',5)}`,
cakeM:`${pa('M16 66l54-30 54 30-54 30z','#c98a86')}${pa('M16 66l54 30v28L16 94z','#a86a66')}${pa('M124 66L70 96v28l54-30z','#8f5652')}${pa('M34 74q-2 34 6 34t6-28zM88 88q0 40 8 40t6-46z','#d8f5a2','opacity=".85"')}${el(66,62,26,9,'#e9fac8','opacity=".8"')}`,
bananaN:`${pa('M28 18q-2 78 88 92 12-2 10-14Q62 82 48 14z','#ffd43b')}${ln('M36 20q2 66 78 86','#fab005',4)}${pa('M26 8h22v12H28z','#7a4b2a')}`,
bananaO:`${pa('M28 18q-2 78 88 92 12-2 10-14Q62 82 48 14z','#9c6b1f')}${pa('M26 8h22v12H28z','#3b2412')}${[[44,46,9],[58,72,11],[84,92,10],[106,100,7]].map(([x,y,r])=>el(x,y,r,r*.6,'#4a2c10')).join('')}`,
nasi:`${pa('M6 90l64-48 64 48-64 36z','#2b8a3e')}${ln('M20 90l50-36 50 36','#40c057',4)}${el(70,80,36,22,'#fff')}${ci(46,96,11,'#fff')}${ci(46,96,5,'#ffc93c')}${el(94,92,16,9,'#c92a2a')}`,
chiliF:chil('#e5484d','#ff8787'),chiliD:chil('#a5211f','#5c0f0e',1),
mushF:mush('#a8703a','#ffe8cc',[[44,48,8],[74,38,9],[100,56,7]].map(([x,y,r])=>el(x,y,r,r*.7,'#d9a066')).join('')),
mushD:mush('#5c3d22','#b99a72',ln('M34 60L52 36M58 70L68 28M88 70L80 30M110 62L96 38','#2f1d0e',4)),
shrF:shr('#c5d3dd','#7f97a8'),shrD:shr('#ff8a3d','#c2490c'),
soup:bowl('#1c7ed6','#ffd43b',[[44,60],[70,56],[96,62],[60,68]].map(([x,y])=>ci(x,y,7,'#fab005')).join('')+pa('M80 66l16-6 4 10z','#ff922b')+ln('M46 36q8-10 0-20M70 32q8-10 0-20M94 36q8-10 0-20','#adb5bd',5)),
riceC:`${el(70,112,66,18,'#dee2e6')}${el(70,106,62,16,'#fff')}${pa('M40 104q-2-50 40-50t42 50z','#fffdf5')}${spots([[62,76,3],[76,68,3],[88,80,3],[70,90,3],[96,92,3],[82,94,3]],'#dcd6c0')}${pa('M12 100q-6-34 26-36 26 2 22 38z','#e0a050')}${ln('M24 74q10 10 8 26M40 70q8 14 4 30','#b87a30',4)}${el(112,100,14,9,'#8ce99a')}`,
chick:`${pa('M24 84q0-46 46-46t46 46-46 40-46-40z','#ffe0c4')}${pa('M20 78q-18 12-10 32 16 4 26-12zM120 78q18 12 10 32-16 4-26-12z','#f7c79e')}${ln('M52 122l-6 14M88 122l6 14','#f7c79e',9)}${el(58,60,14,9,'#fff','opacity=".6"')}${ln('M70 76v34','#e0a878',4)}`,
dump:[[40,50],[100,50],[70,92]].map(([x,y])=>`${pa(`M${x-32} ${y+20}q2-40 32-40t32 40q-32 14-64 0z`,'#fff8e7','stroke="#e3cfa8" stroke-width="3"')}${ln(`M${x-20} ${y+4}l6-10M${x-6} ${y-2}l3-12M${x+8} ${y-2}l2-12M${x+20} ${y+4}l2-10`,'#e3cfa8',3)}`).join(''),
eggs:`<rect x="6" y="72" width="128" height="42" rx="12" fill="#b8a089"/>${[28,56,84,112].map(x=>pa(`M${x-14} 76q0-34 14-34t14 34z`,'#fff0dc','stroke="#e3c9a5" stroke-width="3"')).join('')}<rect x="6" y="76" width="128" height="10" fill="#9c8468"/>`,
yog:`${pa('M30 44h80l-9 76q-1 10-11 10H50q-10 0-11-10z','#fff','stroke="#dee2e6" stroke-width="3"')}${pa('M33 66h74l-4 34H37z','#f783ac')}${TX(70,91,'酸奶',22,'#fff')}${el(70,44,42,10,'#d0ebff')}`,
tofu:`${pa('M14 62l50-26 62 20v44l-52 28-60-26z','#fff')}${pa('M14 62l60 24v42l-60-26z','#f1ead8')}${pa('M126 56L74 86v42l52-28z','#e6dcc4')}`,
fruit:`<g transform="translate(-4,34) scale(.74)">${appl('#f03e3e','#a51111')}</g>${ci(98,84,34,'#ff922b')}${ci(98,54,4,'#2b8a3e')}${[[52,28],[68,28],[60,42],[76,42],[68,56]].map(([x,y])=>ci(x,y,10,'#9775fa')).join('')}${ln('M62 20V8','#7a4b2a',5)}`,
cuke:`<g transform="rotate(-28 70 70)"><rect x="8" y="46" width="124" height="48" rx="24" fill="#2f9e44"/><rect x="14" y="52" width="112" height="16" rx="8" fill="#69db7c"/>${spots([[34,78,3.5],[58,82,3.5],[82,78,3.5],[106,82,3.5]],'#c0eb75')}</g>`,
pickle:jar('#e9f5b0',[[52,64],[86,72],[58,98],[90,106]].map(([x,y])=>ci(x,y,15,'#51a63e')+ci(x,y,11,'#d3ec9a')).join(''),'#2b8a3e'),
jam:jar('#e8365d',spots([[56,70,5],[80,84,5],[66,104,5],[90,60,5]],'#a51146')+`<rect x="40" y="72" width="60" height="30" rx="6" fill="#fff"/>${TX(70,95,'果酱',21,'#c2255c')}`),
corn,cornP:pkgB(`<g transform="translate(14,16) scale(.8)">${corn}</g>`),
saltf:pkgB([[34],[62],[90]].map(([x])=>`<g transform="translate(${x-22},30) scale(.6) rotate(90 70 70)">${fishy('#c9bd98','#94835a',ci(29,64,5,INK))}</g>`).join('')),
durf:`<rect x="6" y="28" width="128" height="88" rx="14" fill="#343a40"/><rect x="14" y="36" width="112" height="72" rx="10" fill="#212529"/>${seg(48,60)}${seg(92,58)}${seg(70,86,1.1)}<rect x="6" y="28" width="128" height="88" rx="14" fill="#a5d8ff" opacity=".22"/>${ln('M22 44q10 24 0 56','#fff',5,'opacity=".7"')}${flake(114,28,20)}`,
durV:`<rect x="6" y="28" width="128" height="88" rx="14" fill="#343a40"/><rect x="14" y="36" width="112" height="72" rx="10" fill="#212529"/>${seg(48,60)}${seg(92,58)}${seg(70,86,1.1)}<rect x="6" y="28" width="128" height="88" rx="14" fill="#a5d8ff" opacity=".22"/>${ln('M22 44q10 24 0 56','#fff',5,'opacity=".7"')}`,
durian:dur,seg:seg(70,70,2),
powder:tin('#ffc93c',`${TX(70,72,'奶粉',30,'#a51111')}${pa('M40 100q30-26 60 0z','#fff')}`),
sard:tin('#2f9e44',`<g transform="translate(32,58) scale(.54)">${fishy('#74c0fc','#1864ab',ci(29,64,5,INK))}</g>${TX(70,62,'沙丁鱼',22,'#ffe066')}`),
tinO:tin('#dee2e6',''),pine,
noodle:`<rect x="10" y="22" width="120" height="98" rx="10" fill="#e5484d"/>${ln('M10 34h120M10 108h120','#c92a2a',4,'stroke-dasharray="4 5"')}${TX(70,60,'快熟面',28,'#ffe066')}${el(70,88,40,17,'#fff')}${ln('M42 86q7-9 14 0t14 0 14 0 14 0M44 94q7-8 14 0t14 0 14 0 10 0','#fab005',4)}`,
chd:`${jar('#e03131',`<rect x="38" y="70" width="64" height="34" rx="6" fill="#fff"/>${TX(70,95,'辣椒酱',19,'#c92a2a')}`,'#ffc93c')}`,
g1:grm('#94d82d','#4c7a0b',1),g2:grm('#da77f2','#862e9c',1),g3:grm('#ff8787','#c92a2a',1),g4:grm('#4dabf7','#1864ab',1),
nutri:`${pa('M70 12l16 34 38 4-28 26 8 38-34-20-34 20 8-38-28-26 38-4z','#ffd43b','stroke="#f08c00" stroke-width="5" stroke-linejoin="round"')}${TX(70,86,'养',36,'#a34c00')}`,
water:`${pa('M70 10q42 52 42 80a42 42 0 0 1-84 0q0-28 42-80z','#339af0')}${ln('M46 92q2 20 20 24','#fff',8,'opacity=".7"')}${TX(74,100,'水',34,'#fff')}`,
drop:`${pa('M70 10q42 52 42 80a42 42 0 0 1-84 0q0-28 42-80z','#339af0')}${ln('M46 92q2 20 20 24','#fff',8,'opacity=".7"')}`,
waste:`${pa('M30 112q-20-8-10-28 0-18 20-18 4-24 30-24 24 0 30 22 22 0 22 22 6 24-18 26z','#a9b84a','opacity=".85"')}${ln('M54 40q8-12 0-24M80 36q8-12 0-24','#7f8c2a',5)}`,
glove:`${pa('M36 130V74l-16-24q-4-10 6-12 8 0 14 12V22q2-12 14 0v24l2-32q6-10 14 0v32l6-28q8-8 14 2l-4 32 10-18q10-6 12 4L98 88v42z','#4dabf7')}<rect x="32" y="114" width="70" height="18" rx="6" fill="#1c7ed6"/>`,
mask:`${ln('M20 50Q-2 70 20 92M120 50q22 20 0 42','#74c0fc',5)}${pa('M20 44q50-22 100 0v50q-50 30-100 0z','#a5d8ff')}${ln('M28 60q42-12 84 0M28 74q42-8 84 0M30 88q40 8 80 0','#4dabf7',4)}`,
nose:`${pa('M62 14q14-6 18 8 4 34 24 56 10 22-14 30-18 12-44 6-22-10-14-32 26-24 30-68z',SK,'stroke="#eab08e" stroke-width="4"')}${el(56,100,9,6,'#b9785a')}${el(86,100,9,6,'#b9785a')}`,
hand:`${pa('M36 130V74l-16-24q-4-10 6-12 8 0 14 12V22q2-12 14 0v24l2-32q6-10 14 0v32l6-28q8-8 14 2l-4 32 10-18q10-6 12 4L98 88v42z',SK,'stroke="#eab08e" stroke-width="3"')}`,
tongueX:`${ci(70,64,44,SK)}${eyes2(70,52,15,5)}${pa('M48 74h44q0 16-12 18v14q-8 14-20 0V92q-12-4-12-18z','#a51111')}${pa('M58 86h24v18q-10 16-24 0z','#ff8fa3')}${ci(70,70,60,'none','stroke="#e03131" stroke-width="10"')}${ln('M28 28l84 84','#e03131',10)}`,
bin:`${pa('M26 44h88l-8 84H34z','#2b8a3e')}${ln('M50 58l4 56M70 58v56M90 58l-4 56','#51cf66',6)}<rect x="18" y="28" width="104" height="16" rx="6" fill="#40c057"/><rect x="54" y="16" width="32" height="14" rx="5" fill="#2b8a3e"/>`,
cat:`${ln('M34 118Q4 116 14 88','#f08c3a',10)}${pa('M34 126q-6-62 34-62t38 62z','#ffa94d')}${ln('M58 126V98M82 126V98','#f08c3a',9)}${pa('M42 28l2-22 18 12h16L96 6l2 24z','#ffa94d')}${ci(70,44,30,'#ffa94d')}${ln('M62 20v9M70 18v10M78 20v9','#e8772e',4)}${eyes2(70,42,12,5)}${pa('M66 51h8l-4 5z','#ff6b8a')}${smile(70,58,6)}`,
cloudR:`${el(70,72,58,28,'#868e96')}${ci(48,52,24,'#868e96')}${ci(84,48,30,'#939ca5')}${ln('M36 106l-6 18M62 106l-6 18M88 106l-6 18M112 106l-6 18','#339af0',7)}`,
cloudD:`${el(70,72,58,28,'#adb5bd')}${ci(48,52,24,'#adb5bd')}${ci(84,48,30,'#ced4da')}`,
fridge:`<rect x="24" y="4" width="92" height="130" rx="12" fill="#74c0fc"/><rect x="30" y="10" width="80" height="38" rx="7" fill="#e7f5ff"/><rect x="30" y="54" width="80" height="74" rx="7" fill="#fff"/>${ln('M42 20v18M42 66v28','#1c7ed6',6)}${flake(78,29,14)}<g transform="translate(58,72) scale(.36)">${appl('#f03e3e','#a51111')}</g>`,
snow:flake(70,70,56),
saltI:`${pa('M46 40h48l10 80q0 10-10 10H46q-10 0-10-10z','#e7f5ff','stroke="#a5d8ff" stroke-width="4"')}<rect x="44" y="16" width="52" height="26" rx="10" fill="#868e96"/>${spots([[58,26,3],[70,26,3],[82,26,3]],'#343a40')}${TX(70,100,'盐',36,'#1c7ed6')}`,
vine:`${pa('M58 10h24v26q22 10 22 32v50q0 12-12 12H48q-12 0-12-12V68q0-22 22-32z','#fff3bf','stroke="#fcc419" stroke-width="4"')}<rect x="54" y="4" width="32" height="14" rx="4" fill="#e5484d"/><rect x="38" y="74" width="64" height="36" fill="#e5484d"/>${TX(70,102,'醋',30,'#fff')}`,
fan:`${pa('M70 124L8 52q62-60 124 0z','#fcc2d7','stroke="#c2255c" stroke-width="4" stroke-linejoin="round"')}${ln('M70 124L28 34M70 124L52 24M70 124V20M70 124L88 24M70 124l42-90','#c2255c',3)}${ln('M70 122v14','#7a4b2a',9)}`,
brush:`${ln('M98 40L128 10','#a8703a',14)}${pa('M46 74l22-22 34 0 0 14-24 28q-14 26-52 30 22-20 20-50z','#ffe066','stroke="#f08c00" stroke-width="3"')}<rect x="76" y="34" width="34" height="22" rx="4" fill="#adb5bd" transform="rotate(45 93 45)"/>`,
cut:`<rect x="6" y="80" width="128" height="34" rx="9" fill="#d9a066"/><g transform="translate(28,34) scale(.62)">${fishy('#74c0fc','#339af0',ci(29,64,5,INK))}</g>${pa('M80 6l12-4 14 72-16 2z','#dee2e6','stroke="#868e96" stroke-width="3"')}<rect x="72" y="0" width="24" height="16" rx="4" fill="#343a40"/>`,
fill:`${tin('#dee2e6','')}${pa('M62 0h30v18q-2 10-10 16l-6-2q-12-8-14-14z','#e03131')}${ln('M77 32v12','#e03131',10)}`,
seal:`<rect x="50" y="0" width="40" height="30" fill="#7048e8"/>${pa('M32 30h76l-10 20H42z','#5f3dc4')}<g transform="translate(14,50) scale(.8)">${tin('#dee2e6','')}</g>${arrow(18,84,8,56,'#1c7ed6',5)}${arrow(122,84,132,56,'#1c7ed6',5)}`,
hot:`<g transform="translate(21,-4) scale(.7)">${tin('#dee2e6','')}</g><g transform="translate(14,78) scale(.4)">${IC.fire}</g><g transform="translate(43,82) scale(.4)">${IC.fire}</g><g transform="translate(74,78) scale(.4)">${IC.fire}</g>`,
cool:`<g transform="translate(20,0) scale(.7)">${tin('#dee2e6','')}</g>${pa('M4 84q17-12 33 0t33 0 33 0 33 0v50H4z','#4dabf7','opacity=".85"')}${flake(70,110,18,'#fff')}`,
lcan:tin('#dee2e6',''),
therm:`<rect x="56" y="8" width="28" height="94" rx="14" fill="#fff" stroke="#adb5bd" stroke-width="5"/>${ci(70,112,22,'#e5484d')}<rect x="64" y="40" width="12" height="70" rx="6" fill="#e5484d"/>`,
sun2:IC.sun,
truck:`${el(70,118,62,6,'#0002')}<rect x="4" y="28" width="86" height="76" rx="6" fill="#12b886"/><rect x="12" y="38" width="70" height="40" rx="4" fill="#96f2d7"/>${pa('M94 48h22q6 0 9 6l11 24v26H94z','#ffd43b')}${pa('M102 56h12l9 20h-21z','#d3f1ff')}<rect x="4" y="100" width="132" height="8" fill="#495057"/>${wheel(28,110,14)}${wheel(62,110,14)}${wheel(114,110,14)}`,
cow:`${ln('M38 92v34M56 96v30M88 96v30M104 92v34','#f1f3f5',12)}${el(70,76,48,32,'#fff','stroke="#ced4da" stroke-width="3"')}${el(56,64,15,11,'#343a40')}${el(92,86,13,10,'#343a40')}${el(74,106,14,8,'#ffa8c5')}${ci(116,48,21,'#fff','stroke="#ced4da" stroke-width="3"')}${el(122,60,14,9,'#ffc9d6')}${eyes2(116,44,8,4)}${ln('M100 30l-8-12M130 30l8-12','#d9a066',6)}`,
box:cardbox(16,34,108,88)
});
IC.label=IC.sard;
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);

/* ---------- 背景与场景 ---------- */
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c',PUR='#7048e8',PNK='#c2255c';
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#32204a',z);
const cloud=(x,y,s=1)=>el(x,y,54*s,16*s,'#fff')+el(x-16*s,y-13*s,28*s,18*s,'#fff')+el(x+16*s,y-9*s,24*s,15*s,'#fff');
Object.assign(BG,{
kit:`<rect width="600" height="450" fill="#ffe8d6"/>${Array.from({length:7},(_,i)=>ln(`M${i*100} 0V300`,'#ffd8bd',4)).join('')}${ln('M0 100h600M0 200h600','#ffd8bd',4)}<rect y="300" width="600" height="150" fill="#c98f50"/><rect y="300" width="600" height="18" fill="#e0b27a"/>`,
yard:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(120,60)}${cloud(440,110)}${pa('M0 260q150-50 300-16t300-20v226H0z','#a9dd7c')}${pa('M0 340q300-40 600 0v110H0z','#f2d8a8')}`,
cold:`<rect width="600" height="450" fill="#d0ebff"/>${[[60,60,26],[540,90,30],[90,380,24],[520,390,26],[300,40,18]].map(([x,y,r])=>flake(x,y,r,'#a5d8ff')).join('')}`,
fac:`<rect width="600" height="450" fill="#e5dbff"/>${ln('M0 90h600','#d0bfff',18)}<rect y="330" width="600" height="34" rx="6" fill="#495057"/>${Array.from({length:12},(_,i)=>ci(25+i*50,347,12,'#adb5bd')).join('')}<rect y="364" width="600" height="86" fill="#b197fc"/>`,
room:`<rect width="600" height="450" fill="#fff0f6"/><rect y="350" width="600" height="100" fill="#fcc2d7"/>`,
road:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(120,60)}${cloud(460,54)}${pa('M0 230q200-60 600-10v90H0z','#8bcf5f')}<rect y="290" width="600" height="110" fill="#5c6470"/>${ln('M10 345h590','#fff',7,'stroke-dasharray="44 30"')}<rect y="400" width="600" height="50" fill="#8bcf5f"/>`});
const clk=(x,y,r,h,m)=>`${ci(x,y,r,'#e5484d')}${ci(x,y,r*.85,'#fff')}${ring(12,a=>`<g transform="rotate(${a} ${x} ${y})">${ln(`M${x} ${y-r*.76}v${r*.1}`,'#343a40',r*.05)}</g>`)}<g transform="rotate(${(h%12+m/60)*30} ${x} ${y})">${ln(`M${x} ${y}v${-r*.42}`,'#343a40',r*.1)}</g><g transform="rotate(${m*6} ${x} ${y})">${ln(`M${x} ${y}v${-r*.64}`,'#1c7ed6',r*.07)}</g>${ci(x,y,r*.08,'#343a40')}`;
const panel=(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="#0001" stroke-width="4"/>`;
const sv=h=>svg('0 0 600 450',h,'class="scene"');
const kid=o=>man({c:'#4dabf7',...o}),mum=o=>man({c:'#ffc93c',p:'#c2255c',g:1,...o}),gma=o=>man({c:'#f783ac',p:'#495057',h:'#adb5bd',...o});
const cell=(k,x,y,s,n,c)=>at(x-70*s,y-70*s,s,IC[k])+T(x,y+70*s+16,n,c,22);
const thermo=(x,y,h,f,c,lo,hi,t1,t2)=>`<rect x="${x-22}" y="${y}" width="44" height="${h}" rx="22" fill="#fff" stroke="#868e96" stroke-width="6"/><rect x="${x-14}" y="${y+h*(1-hi)}" width="28" height="${h*(hi-lo)}" fill="#8ce99a"/><rect x="${x-8}" y="${y+h*(1-f)}" width="16" height="${h*f}" rx="8" fill="${c}"/>${ci(x,y+h+12,32,c,'stroke="#868e96" stroke-width="6"')}${t2?TX(x+34,y+h*(1-hi)+8,t2,22,GRN,'start'):''}${t1?TX(x+34,y+h*(1-lo)+8,t1,22,GRN,'start'):''}`;
const store=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#b0714a"/>${[0,1,2].map(r=>`<rect x="${x+10}" y="${y+10+r*(h-20)/3}" width="${w-20}" height="${(h-20)/3-8}" fill="#fff3d6"/>`+['sard','jam','powder','pickle','noodle'].map((k,i)=>at(x+16+i*(w-36)/5,y+14+r*(h-20)/3,((h-20)/3-16)/140,IC[k])).join('')).join('')}`;
const ART={
seA:()=>sv(BG.kit+at(60,160,1.3,kid({arms:[[34,60],[96,40]],sad:1}))+at(260,190,1.15,IC.milkM)+at(420,160,1.3,gma({arms:[[40,50],[104,84]],sad:1}))+T(300,60,'糟糕！食物变质了',PNK,34)+T(300,410,'保存不当，或者放得太久',null,26)),
seB:()=>sv(BG.soft+at(40,90,1.7,IC.breadN)+arrow(290,220,340,220,ORG,10)+at(340,90,1.7,IC.breadM)+T(300,50,'发霉',GRN,36)+T(300,400,'灰色、白色、黑色、绿色的斑点',null,28)),
seC:()=>sv(BG.soft+[['cakeM','味道：变酸',PNK],['milkM','气味：变臭',BLU],['fishM','质地：变软、有黏液',ORG]].map(([k,n,c],i)=>panel(14+i*196,60,182,320)+at(35+i*196,110,1,IC[k])+n.split('：').map((s,j)=>j?s.split('、').map((q,m)=>TX(105+i*196,308+m*32,q,24)).join(''):T(105+i*196,84,s,c,26)).join('')).join('')),
seD:()=>sv(BG.soft+T(300,34,'外观和颜色会改变',PUR,30)+[['appleN','appleO','皮变皱'],['veg','vegM','发黄、枯萎'],['bananaN','bananaO','变褐色']].map(([a,b,n],i)=>at(70,72+i*124,.75,IC[a])+arrow(200,126+i*124,250,126+i*124,ORG,8)+at(270,72+i*124,.75,IC[b])+T(480,126+i*124,n,null,24)).join('')),
seE:()=>sv(BG.soft+[['glove','戴手套',.95],['mask','戴口罩',.95],['nose','用手扇着闻',.95],['tongueX','不要尝！',.95]].map(([k,n,s],i)=>{const x=150+i%2*300,y=120+(i>>1)*210;return panel(x-135,y-100,270,195,i===3?'#ffe3e3':'#fff')+at(x-70*s,y-88,s,IC[k])+T(x,y+70,n,i===3?RED:BLU,24)}).join('')),
snA:()=>sv(BG.kit+at(190,190,1.6,IC.riceC)+[['g1',110,100],['g2',250,60],['g3',380,90],['g4',480,150],['g1',470,40]].map(([k,x,y])=>at(x,y,.55,IC[k],0,'float')).join('')+clk(70,70,50,9,0)+T(300,420,'真菌和细菌飘在空气中',PUR,28)),
snB:()=>sv(BG.kit+at(150,140,2.1,IC.riceC)+at(250,60,1,IC.g1,0,'hop')+at(120,150,.7,IC.g2,0,'hop')+at(400,150,.7,IC.g3,0,'hop')+T(300,40,'这里真舒服！',GRN,32)+T(300,425,'温度和酸度适合生长',null,26)),
snC:()=>sv(BG.soft+panel(20,120,160,200,'#fff9db')+at(50,130,.55,IC.nutri)+at(50,220,.55,IC.water)+TX(150,180,'养分',20)+TX(150,270,'水分',20)+arrow(190,220,240,220,GRN,10)+at(230,130,1.25,IC.g1,0,'wig')+arrow(410,220,455,220,ORG,10)+at(450,150,1,IC.waste,0,'float')+T(520,320,'废物',ORG,26)+T(300,50,'微生物分解食物',PUR,32)+T(300,400,'食物变质了！',RED,32)),
snD:()=>sv(`<rect width="600" height="450" fill="#495057"/>`+at(170,190,1.8,IC.riceC)+[['g1',120,230,.6],['g2',240,170,.6],['g3',330,200,.6],['g4',400,260,.6],['g1',290,290,.5],['g3',200,300,.5]].map(([k,x,y,s])=>at(x,y,s,IC[k],0,'wig')).join('')+at(240,60,.9,IC.waste,0,'float')+clk(80,80,54,7,0)+T(430,60,'阴暗、潮湿、温热',null,26)+T(430,110,'长得特别快！',RED,28)),
snE:()=>sv(BG.kit+[['g2',100],['g3',165],['g4',230]].map(([k,x])=>at(x,220,.6,IC[k])).join('')+at(290,195,.9,IC.g1,0,'hop')+at(430,190,.7,IC.nutri,0,'bob')+at(500,90,.6,IC.water,0,'bob')+T(300,60,'吃养分和水分，越变越多',PUR,30)+T(300,410,'点方向键来移动',null,26)),
drA:()=>sv(BG.yard+at(30,10,.9,IC.sun)+at(110,190,1.3,IC.chiliF)+arrow(300,280,350,280,ORG,10)+at(350,190,1.3,IC.chiliD)+[190,230,270].map((x,i)=>at(x,130-i*20,.28,IC.drop,0,'float')).join('')+T(380,60,'干藏：去除水分',PUR,32)+T(300,420,'没有水分，微生物不能生长',null,26)),
drB:()=>sv(BG.yard+at(250,0,1.1,IC.sun)+[['shrF','shrD','虾米'],['chiliF','chiliD','辣椒干'],['mushF','mushD','香菇干']].map(([a,b,n],i)=>panel(20+i*195,190,175,220,'#fff9db')+at(60+i*195,200,.7,IC[b])+T(107+i*195,340,n,ORG,26)).join('')+T(120,60,'晒干',ORG,28)+T(480,60,'风干',BLU,28)+ln('M420 110q60-20 90 0t60 0M430 136q50-18 80 0t50 0','#74c0fc',7,'class="flow" stroke-dasharray="20 12"')),
drC:()=>sv(BG.kit+`<rect x="150" y="90" width="300" height="270" rx="20" fill="#343a40"/><rect x="170" y="120" width="260" height="225" rx="10" fill="#868e96"/>${[0,1,2,3].map(r=>`<rect x="176" y="${166+r*52}" width="248" height="6" fill="#dee2e6"/>`+[0,1,2,3,4].map(i=>[ci(204+i*48,152+r*52,17,'#ff922b')+ci(204+i*48,152+r*52,11,'#ffd8a8'),el(204+i*48,156+r*52,18,9,'#e5484d'),el(204+i*48,156+r*52,19,8,'#ffd43b'),ci(204+i*48,154+r*52,14,'#69db7c')][r]).join('')).join('')}`+T(300,56,'食品脱水机',PUR,32)+T(300,410,'水果干、蔬菜干、肉干',ORG,28)),
drD:()=>sv(BG.soft+at(20,150,.95,IC.milk)+T(86,310,'1 浓缩',BLU,24)+arrow(158,220,200,220,ORG,9)+panel(210,80,190,250,'#fff3bf')+`<rect x="280" y="70" width="50" height="40" fill="#868e96"/>`+Array.from({length:15},(_,i)=>ci(260+i%5*22,130+(i/5|0)*36+i%2*10,5,'#4dabf7')).join('')+pa('M240 318q65-46 130 0z','#fff','stroke="#e9d9a8" stroke-width="3"')+T(305,356,'2 喷成雾，水分蒸发',ORG,22)+arrow(410,220,450,220,ORG,9)+at(450,140,1,IC.powder)+T(520,310,'3 奶粉',RED,24)+T(300,40,'奶粉是这样做的',PUR,30)),
drE:()=>sv(BG.yard+at(40,10,.8,IC.sun)+at(430,10,1,IC.cloudR)+at(200,190,1.3,IC.chiliF)+at(400,250,1,IC.cat,0,'hop')+T(90,150,'太阳：打开',ORG,24)+T(480,180,'下雨：盖上',BLU,24)+T(300,420,'小猫来了，点一下！',PUR,26)),
heA:()=>sv(BG.kit+at(170,120,1.8,IC.soup)+at(230,330,.6,IC.fire)+at(300,330,.6,IC.fire)+at(60,80,.7,IC.g1,0,'wig')+at(450,90,.7,IC.g3,0,'wig')+ln('M70 90l80 80M150 90l-80 80M460 100l80 80M540 100l-80 80',RED,10)+T(300,46,'煮沸：杀灭部分微生物',RED,30)),
heB:()=>sv(BG.kit+at(170,140,1.8,IC.soup)+[['g1',130,110],['g3',250,80],['g4',370,120],['g2',420,220]].map(([k,x,y])=>at(x,y,.6,IC[k],0,'hop')).join('')+clk(70,80,54,8,0)+T(340,46,'恢复室温，微生物又来了',PUR,28)+T(300,420,'不要放太久！',RED,30)),
heC:()=>sv(BG.soft+at(20,140,1.1,IC.cow)+arrow(175,220,210,220,GRN,9)+ln('M220 220h30v-70h40v140h40v-70','#e03131',22)+ln('M330 220v-70h40v140h40v-70h24','#4dabf7',22)+at(440,130,1.15,IC.milk)+T(280,110,'加热',RED,26)+T(380,340,'冷却',BLU,26)+T(300,50,'巴氏杀菌法：60°C 到 82°C',PUR,30)+T(300,410,'加热后，马上冷却',null,28)),
heD:()=>sv(BG.soft+panel(24,90,266,270,'#ffe3e3')+panel(310,90,266,270,'#d0ebff')+at(97,110,.85,IC.g1)+ln('M100 120l110 100M210 120l-110 100',RED,12)+at(120,230,.55,IC.fire)+at(383,110,.9,IC.milk,0,'bob')+at(500,120,.4,IC.snow)+T(157,60,'加热',RED,30)+T(443,60,'冷却',BLU,30)+T(157,390,'杀灭微生物',null,26)+T(443,390,'保留味道和营养',null,26)),
heE:()=>sv(BG.kit+thermo(180,50,270,.7,'#e5484d',.6,.82,'60°C','82°C')+at(300,120,1.4,IC.milk,0,'bob')+T(430,60,'按住：加热',RED,28)+T(430,400,'放手：降温',BLU,28)),
paA:()=>sv(BG.kit+`<rect x="170" y="20" width="260" height="410" rx="24" fill="#74c0fc"/><rect x="186" y="36" width="228" height="124" rx="14" fill="#a5d8ff"/><rect x="186" y="176" width="228" height="238" rx="14" fill="#fff"/><rect x="186" y="290" width="228" height="7" fill="#a5d8ff"/>${at(196,52,.6,IC.fish)}${at(300,52,.7,IC.chick)}${at(200,192,.62,IC.milk)}${at(300,196,.66,IC.eggs)}${at(200,310,.66,IC.veg)}${at(306,308,.68,IC.fruit)}`+T(90,96,'冷冻室',BLU,28)+T(510,300,'冷藏室',GRN,28)),
paB:()=>sv(BG.cold+at(150,130,1.4,IC.fish)+at(360,130,.95,IC.snow)+at(330,220,.7,IC.g4)+T(300,60,'冷冻室：零下 18°C',BLU,36)+T(300,350,'食物冻结',null,30)+T(300,405,'微生物无法活跃',RED,28)),
paC:()=>sv(BG.cold+[['chick','肉'],['fish','鱼'],['shrF','虾'],['dump','冷冻饺子']].map(([k,n],i)=>cell(k,160+i%2*280,140+(i>>1)*190,.95,n,BLU)).join('')+T(300,34,'放在冷冻室',PUR,30)),
paD:()=>sv(BG.soft+at(60,120,1.5,IC.fridge)+at(330,120,.8,IC.g1)+at(440,140,.6,IC.g1)+TX(480,130,'z z z',34,'#868e96')+T(300,50,'冷藏室：3°C 到 5°C',GRN,34)+T(430,280,'不会冻结',null,28)+T(300,400,'微生物长得比较慢',ORG,28)),
paE:()=>sv(BG.soft+[['milk','牛奶'],['veg','蔬菜'],['fruit','水果'],['yog','酸奶'],['eggs','鸡蛋'],['tofu','豆腐']].map(([k,n],i)=>cell(k,110+i%3*190,136+(i>>1>0&&i>2?1:0)*190,.85,n,GRN)).join('')+T(300,34,'放在冷藏室',PUR,30)),
coA:()=>sv(BG.kit+at(170,170,1.7,IC.fishD)+at(60,40,1,IC.saltI,0,'wig')+Array.from({length:16},(_,i)=>ci(170+i%8*30,150+(i>>3)*26,5,'#fff','stroke="#ced4da"')).join('')+[230,300,370].map(x=>at(x-20,340,.32,IC.drop,0,'float')).join('')+T(370,50,'盐腌',BLU,36)+T(390,100,'水分渗透出来',null,26)),
coB:()=>sv(BG.kit+at(80,150,1.4,IC.pickle)+at(340,130,1.2,IC.vine,-30)+at(420,240,.75,IC.g1)+T(150,60,'腌渍',GRN,36)+T(420,60,'醋的酸度',RED,28)+T(440,390,'抑制微生物生长',null,26)),
coC:()=>sv(`<rect width="600" height="450" fill="#6b4f3a"/>${ln('M60 70h480','#343a40',12)}${[110,240,370].map(x=>ln(`M${x+50} 70v50`,'#adb5bd',5)+at(x-10,110,.9,IC.fishS,90)).join('')}${[120,230,340,440].map((x,i)=>el(x,320-i%2*20,60,22,'#dee2e6','opacity=".6"')).join('')}`+at(200,350,.65,IC.fire)+at(320,350,.65,IC.fire)+T(300,36,'熏制：用烟来熏，水分蒸发',ORG,28)),
coD:()=>sv(BG.soft+at(60,110,1.6,IC.cornP)+arrow(300,200,380,150,BLU,10)+arrow(300,240,380,270,BLU,10)+[[430,120],[480,160],[420,190],[500,240],[440,280]].map(([x,y])=>ci(x,y,14,'#a5d8ff')).join('')+T(300,50,'真空包装',BLU,36)+T(460,340,'空气被抽走',null,26)+T(200,400,'密封起来',PUR,26)),
coE:()=>sv(BG.soft+at(170,90,1.8,IC.appleW)+at(400,60,1,IC.brush,0,'wig')+at(40,150,.7,IC.g3)+at(440,260,.7,IC.g2)+ci(296,216,150,'none','stroke="#ffd43b" stroke-width="8" stroke-dasharray="16 12"')+T(300,34,'上蜡：保护膜隔绝空气',ORG,30)+T(300,415,'微生物难以依附',null,28)),
caA:()=>sv(BG.fac+at(200,110,1.7,IC.sard,0,'bob')+at(20,190,1.1,robotIn.replace('class="rb"','transform="translate(-10,-60) scale(.8)"'))+T(400,60,'沙丁鱼罐头',GRN,34)),
caB:()=>sv(BG.fac+panel(20,90,270,220)+panel(310,90,270,220)+at(75,110,1.15,IC.cut)+at(370,100,1.15,IC.fill)+T(155,60,'1 洗净切块，煮熟',PUR,24)+T(445,60,'2 装罐和调味',PUR,24)+arrow(280,400,340,400,'#fff',10)),
caC:()=>sv(BG.fac+panel(20,90,270,220)+panel(310,90,270,220)+at(75,96,1.15,IC.seal)+at(370,106,1.15,IC.hot)+T(155,60,'3 抽走空气，密封',PUR,24)+T(445,60,'4 高温加热',RED,24)+arrow(280,400,340,400,'#fff',10)),
caD:()=>sv(BG.fac+panel(20,90,270,220)+panel(310,90,270,220)+at(75,100,1.15,IC.cool)+at(370,104,1.15,IC.sard)+T(155,60,'5 冷却',BLU,24)+T(445,60,'6 贴上标签',GRN,24)+T(300,405,'完成！',RED,30)),
caE:()=>sv(BG.kit+at(40,170,1.15,IC.jam)+at(220,160,1.15,IC.juice)+at(400,170,1.15,IC.chd)+T(300,60,'装瓶，也能保存较久',PUR,32)+T(300,400,'果酱、果汁、辣椒酱',ORG,26)),
caF:()=>sv(BG.fac+['cut','fill','seal','hot','cool','label'].map((k,i)=>`<rect x="${40+i%3*180}" y="${50+(i/3|0)*140}" width="160" height="124" rx="18" fill="${i===1?'#ffd43b':'#fff'}"/>${at(68+i%3*180,54+(i/3|0)*140,.8,IC[k])}`).join('')+T(300,405,'看清楚，记住次序！',RED,30)),
roA:()=>sv(BG.soft+at(210,140,1.3,IC.fish)+[['snow','冷冻',90,90,BLU],['fishD','干藏',300,64,ORG],['fishS','熏制',510,90,'#a34c00'],['sard','装罐',110,320,GRN],['saltI','盐腌',490,320,PUR]].map(([k,n,x,y,c])=>at(x-42,y-52,.6,IC[k])+T(x,y+50,n,c,24)).join('')),
roB:()=>sv(BG.kit+at(40,150,1.1,IC.saltf)+at(230,150,1.1,IC.durf)+at(420,140,1.1,IC.powder)+T(300,60,'结合超过一种保存法',PUR,32)+T(300,400,'保存得更久！',RED,32)),
roC:()=>sv(BG.soft+[['saltI','盐腌',BLU],['sun','干藏',ORG],['saltf','真空包装',PUR]].map(([k,n,c],i)=>panel(16+i*196,110,176,230)+at(34+i*196,120,1,IC[k])+T(104+i*196,302,n,c,26)+(i<2?arrow(190+i*196,225,214+i*196,225,RED,8):'')).join('')+T(300,50,'咸鱼：三种保存法',PUR,32)),
roD:()=>sv(BG.soft+at(20,120,1.05,IC.durian)+arrow(172,200,206,200,RED,9)+panel(210,100,170,230)+at(225,110,1,IC.durV)+T(295,300,'真空包装',PUR,24)+arrow(386,200,416,200,RED,9)+panel(420,100,170,230,'#d0ebff')+at(435,110,1,IC.snow)+T(505,300,'冷冻',BLU,26)+T(300,50,'榴梿：两种保存法',ORG,32)),
roE:()=>sv(BG.soft+Array.from({length:15},(_,i)=>`<rect x="${60+i%5*98}" y="${70+(i/5|0)*98}" width="90" height="90" rx="16" fill="#fff"/>`).join('')+ln('M105 115h196v98h98v98h98','#ffc93c',22)+at(64,74,.58,IC.durian)+at(264,76,.56,IC.cornP)+at(362,172,.56,IC.snow)+at(456,270,.6,IC.truck)+T(300,30,'从食物画到货车',PUR,28)+T(300,410,'只经过正确的保存法',RED,28)),
imA:()=>sv(`<rect width="600" height="450" fill="#ced4da"/>`+at(50,90,.9,IC.vegM)+at(230,60,.9,IC.fishM)+at(410,90,.9,IC.milkM)+at(130,210,.9,IC.breadM)+at(320,210,.9,IC.bananaO)+at(240,300,1,kid({sad:1,arms:[[40,50],[100,50]]}))+T(300,34,'如果没有保存技术……',RED,30)),
imB:()=>sv(BG.room+at(30,120,1.1,IC.durian)+at(180,140,1,IC.durf,0,'bob')+at(330,150,1,kid({arms:[[34,50],[106,46]]}),0,'hop')+at(460,150,1,IC.sard)+T(170,60,'季节性的食物',ORG,26)+T(480,60,'更持久保鲜',GRN,26)+T(300,410,'储存起来备用',null,26)),
imC:()=>sv(BG.room+at(20,150,1.05,IC.pine)+at(110,190,.8,IC.pine)+arrow(225,240,270,240,RED,10)+store(290,110,290,230)+T(130,90,'避免浪费',RED,28)+T(436,70,'便于储存，节省空间',PUR,24)),
imD:()=>sv(BG.road+at(210,180,1.6,IC.truck,0,'bob')+at(20,140,.9,IC.box)+at(440,60,.9,IC.noodle)+T(300,60,'便于运输',BLU,34)+T(300,420,'送到各地，也送到灾区',null,28)),
imE:()=>sv(BG.room+`<g transform="translate(120,70)">${[0,1,2,3,4,5].map(i=>`<g transform="translate(${i%3*124+(i===1?14:0)},${(i/3|0)*124+(i===1?-20:0)}) rotate(${i===1?8:0} 60 60)"><rect width="118" height="118" rx="10" fill="${['#ffe066','#8ce99a','#74c0fc','#ffa8a8','#d0bfff','#ffc078'][i]}"/></g>`).join('')}${at(100,20,1.2,IC.pine)}</g>`+T(300,34,'交换拼图块',PUR,30)+T(300,400,'拼好照片，找出重要性',ORG,28)),
clA:()=>sv(`<rect width="600" height="450" fill="#5f3dc4"/><rect x="110" y="30" width="380" height="390" rx="30" fill="#f06595"/><rect x="140" y="80" width="320" height="250" rx="16" fill="#e7f5ff"/>${ln('M300 80v70','#495057',8)}${ln('M300 150l-34 20 10 30M300 150l34 20-10 30','#495057',9)}${ci(300,150,12,'#ffc93c')}`+[['breadN',150],['milk',230],['jam',310],['corn',380]].map(([k,x])=>at(x,240,.6,IC[k])).join('')+T(300,56,'夹娃娃机',null,28)+TX(300,390,'抓！',40,'#fff')),
clB:()=>sv(`<rect width="600" height="450" fill="#5f3dc4"/>`+[['微生物','#ff8787',110],['阳光','#ffd43b',300],['声音','#74c0fc',490]].map(([n,c,x])=>ci(x,300,74,c)+pa(`M${x-74} 300a74 74 0 0 1 148 0z`,'#fff','opacity=".5"')+TX(x,310,n,32)).join('')+ln('M110 0v130','#dee2e6',8)+ln('M110 130l-46 26 12 44M110 130l46 26-12 44','#dee2e6',11)+arrow(190,140,130,180,RED,9)+T(370,70,'移到正确答案上，按“抓”',PNK,26))
};
const ship=()=>svg('0 0 460 330',`${el(230,306,216,22,'#0002')}${at(6,60,.85,IC.appleN,0,'bob')}${at(6,190,.95,IC.sard,0,'wig')}${at(330,190,.95,IC.jam,0,'bob')}<g transform="translate(142,64) scale(.98)">${robotIn}</g>${at(330,50,.85,IC.fridge,0,'bob')}${at(110,262,.4,IC.g1,0,'hop')}`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS};
