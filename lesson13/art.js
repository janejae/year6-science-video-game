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
const tag=(x,y,s,c='#fff',f='#12304a',z=22)=>{const w=[...s].reduce((a,q)=>a+(q.charCodeAt()<128?.6:1),0)*z+24;return `<g class="tag"><rect x="${x-w/2}" y="${y-z*.8}" width="${w}" height="${z*1.65}" rx="${z*.82}" fill="${c}"/><text x="${x}" y="${y+z*.38}" text-anchor="middle" font-size="${z}" font-weight="800" fill="${f}" ${FT}>${s}</text></g>`};
const arrow=(x1,y1,x2,y2,c='#12304a',w=7)=>{const a=Math.atan2(y2-y1,x2-x1),p=(t,l)=>`${x2-Math.cos(a+t)*l} ${y2-Math.sin(a+t)*l}`;return ln(`M${x1} ${y1}L${x2} ${y2}M${p(.5,20)}L${x2} ${y2}L${p(-.5,20)}`,c,w,'class="arr"')};
const SK='#ffd9bd',HR='#4a2c3a';
// 全身小人：arms/legs 是手和脚的位置
const man=o=>{const [a1,a2]=o.arms||[[36,84],[104,84]],[l1,l2]=o.legs||[[56,130],[84,130]],c=o.c||'#4dabf7',p=o.p||'#364fc7',h=o.h||HR,hx=o.hx||0;
 return `${ln(`M60 92Q${(60+l1[0])/2-2} 112 ${l1[0]} ${l1[1]}`,p,13)}${ln(`M80 92Q${(80+l2[0])/2+2} 112 ${l2[0]} ${l2[1]}`,p,13)}${el(l1[0]+5,l1[1]+3,11,6,'#e5484d')}${el(l2[0]+5,l2[1]+3,11,6,'#e5484d')}${ln(`M54 66L${a1[0]} ${a1[1]}`,c,11)}<rect x="48" y="58" width="44" height="42" rx="15" fill="${c}"/>${ln(`M86 66L${a2[0]} ${a2[1]}`,c,11)}${ci(a1[0],a1[1],7,SK)}${ci(a2[0],a2[1],7,SK)}<g transform="translate(${hx} 0)">${o.g?ln('M44 30q-14 8-10 26M96 30q14 8 10 26',h,9):''}${ci(70,34,26,SK)}<path d="M43 36a27 27 0 0 1 54 0q-8-13-26-12T43 36z" fill="${h}"/>${eyes2(o.look?76:70,38,9,4)}${o.sad?ln('M64 51q6-6 12 0',INK,2.6)+pa('M95 22q6 9 0 12-6-3 0-12z','#4dabf7'):smile(o.look?75:70,46,6)}${blush(o.look?74:70,45,16)}</g>`};
const finger=(x,y,r=0,s=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-150" y="-20" width="76" height="40" rx="8" fill="#4dabf7"/><rect x="-84" y="-16" width="34" height="32" fill="${SK}"/><rect x="-64" y="-24" width="40" height="48" rx="17" fill="${SK}"/>${ln('M-34-8H-8',SK,17)}${ln('M-36 10h12','#eab08e',4)}</g>`;
const TX=(x,y,s,z,f='#12304a',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="900" fill="${f}" ${FT}>${s}</text>`;
const sm=(i,x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${i}</g>`;

const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const f1=v=>Math.round(v*10)/10;
const rr=(x,y,w,h,r,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const wheel=(x,y,r)=>ci(x,y,r,'#343a40')+ci(x,y,r*.5,'#ced4da');
const car=(c,d,x='')=>`${el(70,112,60,6,'#0002')}${pa('M8 78q2-14 18-16l16-22q6-8 16-8h26q12 0 20 10l14 20q14 2 14 16v18q0 6-6 6H12q-6 0-6-6z',c)}${pa('M34 62l12-17q4-5 10-5h10v22zM72 40h12q8 0 13 7l10 15H72z','#d3f1ff')}${rr(6,84,126,8,3,d)}${el(128,76,5,6,'#fff3bf')}${x}${wheel(36,102,14)}${wheel(104,102,14)}`;
const win=(x,y,nx,ny,dx,dy,w,h,c,o='')=>Array.from({length:nx*ny},(_,i)=>rr(x+(i%nx)*dx,y+(i/nx|0)*dy,w,h,2,c,o)).join('');
const plant=(x,y,s=1,c='#40c057')=>`<g transform="translate(${x},${y}) scale(${s})">${pa('M0 0q-16-2-18-18 14 0 18 12 2-18 0-26 12 10 4 26 8-10 18-10-4 16-22 16z',c)}</g>`;
const bolt=(x,y,s,c='#ffd43b')=>`<g transform="translate(${x},${y}) scale(${s})">${pa('M6-22L-14 4H-1L-6 22 14-5H2z',c)}</g>`;
const sunny=(x,y,r)=>ci(x,y,r*1.5,'#ffe066','opacity=".35"')+ci(x,y,r,'#ffd43b');
const box3=(x,y,w,h)=>rr(x,y,w,h,4,'#d9a066')+rr(x+w*.4,y,w*.2,h,0,'#f0c48a')+ln(`M${x} ${y+h*.3}h${w}`,'#b9803f',2);
Object.assign(IC,{
book:`${pa('M70 34Q44 16 10 24v88q34-8 60 10z','#fff','stroke="#1c7ed6" stroke-width="5"')}${pa('M70 34q26-18 60-10v88q-34-8-60 10z','#e7f5ff','stroke="#1c7ed6" stroke-width="5"')}${ln('M24 46q18-4 32 4M24 64q18-4 32 4M24 82q18-4 32 4','#adb5bd',4)}${ci(100,62,14,'#ffd43b')}${ln('M94 82h12M96 89h8','#868e96',4)}`,
cropY:[[20,60],[56,48],[96,58],[36,104],[80,98],[118,106]].map(([x,y])=>plant(x,y+18,1.25,'#d6b93a')).join(''),
cropG:[[20,60],[56,48],[96,58],[36,104],[80,98],[118,106]].map(([x,y])=>plant(x,y+18,1.75,'#2b8a3e')+ci(x,y-14,5,'#ffd43b')).join(''),
fork:`${el(70,124,60,6,'#0002')}${ln('M104 20v96','#495057',8)}${ln('M104 112h32','#495057',6)}${box3(108,74,28,34)}${rr(20,72,72,38,8,'#ff922b')}${ln('M34 74V30h42l12 42','#495057',6)}${rr(26,24,54,8,4,'#495057')}${ci(52,52,10,SK)}${pa('M41 51a11 11 0 0 1 22 0z','#ffd43b')}${rr(42,62,20,14,5,'#1c7ed6')}${wheel(38,112,13)}${wheel(80,112,13)}`,
micro:`${el(70,128,46,6,'#0002')}${rr(28,112,84,14,7,'#343a40')}${ln('M92 112q24-34-6-62','#495057',13)}${rr(34,90,56,9,4,'#868e96')}<g transform="rotate(-24 70 52)">${rr(58,16,24,58,6,'#1c7ed6')}${rr(61,4,18,16,4,'#343a40')}${rr(63,72,14,14,3,'#ced4da')}</g>${ci(64,88,5,'#ffd43b')}${ci(96,78,8,'#ffc93c')}`,
calc:`${rr(30,8,80,124,14,'#495057')}${rr(40,18,60,30,6,'#c3fae8')}<text x="94" y="42" text-anchor="end" font-size="22" font-weight="900" fill="#0b7285">8763</text>${Array.from({length:12},(_,i)=>rr(41+(i%3)*21,56+(i/3|0)*18,16,13,4,i===11?'#ff922b':'#e9ecef')).join('')}`,
hsr:`${ln('M0 118h140','#868e96',5)}${pa('M0 44h70q42 4 64 48 4 14-8 16H0z','#fff','stroke="#adb5bd" stroke-width="3"')}${pa('M0 86h132q0 18-8 22H0z','#1c7ed6')}${pa('M82 54q22 8 34 26H88z','#343a40')}${[6,30,54].map(x=>rr(x,56,18,18,4,'#74c0fc')).join('')}${wheel(24,112,8)}${wheel(56,112,8)}${wheel(98,112,8)}`,
bino:`${rr(22,30,38,30,8,'#343a40')}${rr(80,30,38,30,8,'#343a40')}${pa('M20 58h42l6 52H12z','#495057')}${pa('M78 58h42l8 52H72z','#495057')}${rr(56,56,28,20,5,'#868e96')}${el(40,110,27,14,'#74c0fc','stroke="#343a40" stroke-width="5"')}${el(100,110,27,14,'#74c0fc','stroke="#343a40" stroke-width="5"')}`,
tab:`${rr(18,14,104,112,12,'#343a40')}${rr(26,24,88,88,4,'#e7f5ff')}${[[36,30],[54,46],[72,22],[90,58]].map(([x,h],i)=>rr(x,96-h,13,h,2,['#1c7ed6','#12b886','#ff922b','#e64980'][i])).join('')}${ln('M34 100h72','#495057',3)}${ci(70,119,4,'#adb5bd')}`,
therm:`<g transform="rotate(40 70 70)">${rr(56,2,28,100,14,'#fff','stroke="#adb5bd" stroke-width="4"')}${rr(61,28,18,40,4,'#c3fae8')}<text x="70" y="53" text-anchor="middle" font-size="13" font-weight="900" fill="#c92a2a" transform="rotate(-90 70 48)">38.5</text>${rr(63,100,14,34,7,'#ced4da')}</g>`,
horn:`${pa('M34 56L104 22v88L34 80z','#ff6b6b')}${rr(18,54,24,28,6,'#c92a2a')}${pa('M44 82h20l6 34H50z','#c92a2a')}${el(104,66,9,44,'#ffc9c9')}${ln('M120 46l12-8M124 66h14M120 86l12 8','#ff922b',6)}`,
call:`${rr(6,6,128,128,30,'#40c057')}${pa('M42 36q8-8 14 0l8 14q3 7-4 13 6 16 20 22 6-8 14-4l12 8q8 6 0 14-14 14-40-6T36 62q-8-18 6-26z','#fff')}`,
cam2:`${rr(6,6,128,128,30,'#495057')}${rr(26,46,88,56,12,'#fff')}${rr(52,36,36,14,5,'#fff')}${ci(70,74,20,'#495057')}${ci(70,74,12,'#74c0fc')}`,
map:`${rr(6,6,128,128,30,'#e7f5ff')}${pa('M6 96L134 60v44q0 30-30 30H36Q6 134 6 104z','#b2f2bb')}${ln('M20 120Q60 70 120 30','#ffd43b',12)}${pa('M84 96Q58 66 58 50a26 26 0 0 1 52 0q0 16-26 46z','#e5484d')}${ci(84,50,10,'#fff')}`,
pay:`${rr(6,6,128,128,30,'#1c7ed6')}${rr(28,28,84,84,8,'#fff')}${[[36,36],[82,36],[36,82]].map(([x,y])=>rr(x,y,22,22,3,'#1b2a41')+rr(x+5,y+5,12,12,1,'#fff')+rr(x+8,y+8,6,6,0,'#1b2a41')).join('')}${[[66,40],[66,54],[72,66],[84,68],[96,66],[84,84],[96,92],[68,86],[70,98],[40,68],[52,70],[92,80]].map(([x,y])=>rr(x,y,8,8,0,'#1b2a41')).join('')}`,
cls:`${rr(6,6,128,128,30,'#7048e8')}${rr(24,34,92,62,8,'#fff')}${ci(56,58,11,'#ffd9bd')}${pa('M38 88q0-18 18-18t18 18z','#e64980')}${ln('M84 52h20M84 66h20M84 80h12','#7048e8',5)}${rr(48,102,44,8,4,'#d0bfff')}`,
bank:`${rr(6,6,128,128,30,'#0c8599')}${pa('M70 26l48 26H22z','#fff')}${[34,54,74,94].map(x=>rr(x,58,12,36,2,'#fff')).join('')}${rr(24,98,92,12,3,'#fff')}`,
shop:`${rr(6,6,128,128,30,'#ff922b')}${ln('M26 38h14l14 46h44l12-34H46','#fff',9)}${ci(62,102,8,'#fff')}${ci(92,102,8,'#fff')}`,
game:`${rr(6,6,128,128,30,'#e64980')}${rr(24,46,92,50,25,'#fff')}${ln('M46 60v22M35 71h22','#e64980',8)}${ci(86,78,6,'#e64980')}${ci(100,64,6,'#e64980')}`,
phone:`${rr(36,6,68,128,14,'#343a40')}${rr(42,18,56,98,4,'#e7f5ff')}${['#40c057','#1c7ed6','#ff922b','#e64980','#7048e8','#0c8599'].map((c,i)=>rr(48+(i%2)*24,28+(i/2|0)*26,18,18,5,c)).join('')}${ci(70,125,4,'#adb5bd')}`,
brickp:`${rr(42,22,56,112,8,'#495057')}${rr(84,0,8,30,3,'#343a40')}${rr(50,34,40,20,3,'#96f2d7')}${Array.from({length:12},(_,i)=>rr(51+(i%3)*14,62+(i/3|0)*16,10,10,2,'#ced4da')).join('')}`,
gran:`${pa('M20 136q0-38 50-38t50 38z','#e64980')}${ci(70,60,36,SK)}${ci(70,22,15,'#dee2e6')}${pa('M32 62a38 38 0 0 1 76 0q-10-24-38-24T32 62z','#dee2e6')}${ci(56,64,11,'none','stroke="#495057" stroke-width="3"')}${ci(84,64,11,'none','stroke="#495057" stroke-width="3"')}${ln('M67 64h6','#495057',3)}${eyes2(70,64,14,4)}${smile(70,80,9)}${blush(70,78,26)}`,
teach:`${pa('M20 136q0-38 50-38t50 38z','#12b886')}${pa('M30 100Q24 26 70 22q46 4 40 78z','#4a2c3a')}${ci(70,62,34,SK)}${pa('M36 58q8-28 34-26 26-2 34 26-18-14-34-14T36 58z','#4a2c3a')}${eyes2(70,64,13,5)}${smile(70,78,9)}`,
spy:`${pa('M18 136q0-38 52-38t52 38z','#343a40')}${ci(70,66,34,SK)}${pa('M30 50h80l-10-30H40z','#212529')}${rr(20,46,100,10,5,'#212529')}${rr(40,60,60,14,7,'#212529')}${ci(56,67,4,'#fff')}${ci(84,67,4,'#fff')}${ln('M58 86q12-8 24 0',INK,3.5)}`,
farmer:`${man({c:'#2b8a3e',p:'#8a5a3a',arms:[[34,70],[106,60]]})}${el(70,20,44,8,'#e0b27a')}${pa('M50 18Q70-12 90 18z','#d9a066')}`,
doc:`${pa('M18 136q0-40 52-40t52 40z','#fff')}${ln('M56 98l14 20 14-20','#74c0fc',6)}${ci(70,58,34,SK)}${pa('M36 54a34 34 0 0 1 68 0q-12-14-34-14T36 54z','#4a2c3a')}${ci(70,28,9,'#e9ecef','stroke="#868e96" stroke-width="3"')}${eyes2(70,60,13,5)}${smile(70,74,8)}`,
drone:`${ln('M34 44L70 66 106 44M34 44v-8M106 44v-8','#495057',7)}<g class="flap">${el(34,32,30,5,'#74c0fc','opacity=".8"')}${el(106,32,30,5,'#74c0fc','opacity=".8"')}</g>${rr(44,52,52,24,12,'#fff','stroke="#adb5bd" stroke-width="3"')}${ci(70,64,7,'#e5484d')}${rr(50,76,40,22,6,'#40c057')}${ln('M58 98v10M82 98v10','#495057',6)}`,
jar:`${rr(38,30,64,100,14,'#d3f9ff','opacity=".85" stroke="#74c0fc" stroke-width="4"')}${rr(34,14,72,20,6,'#fff','stroke="#adb5bd" stroke-width="3"')}${rr(42,100,56,26,8,'#ffe8a3')}${plant(68,102,1.7)}${ln('M62 104q-4 10-8 14M70 104v16M78 104q4 8 8 12','#fff',3)}`,
cow:`${ln('M38 92v34M56 96v30M88 96v30M104 92v34','#c0703a',12)}${el(70,76,48,30,'#d9864a')}${ci(116,50,21,'#d9864a')}${el(122,62,14,9,'#ffc9a6')}${eyes2(116,46,8,4)}${ln('M100 32l-8-10M130 32l8-10','#f1e3c8',6)}`,
fish:`${pa('M94 70l32-24-6 24 6 24z','#1c7ed6')}${el(62,70,44,26,'#74c0fc')}${eye(34,64,6)}${smile(24,76,5)}`,
fishD:`${pa('M94 70l32-24-6 24 6 24z','#868e96')}${el(62,70,44,26,'#ced4da')}${ln('M28 58l12 12M40 58L28 70',INK,4)}${ln('M22 84q6-5 12 0',INK,3)}`,
riceB:`${ln('M70 130Q66 80 80 40M70 130Q50 90 40 60M70 130q30-30 34-62','#94b13c',6)}${[[80,38],[86,50],[78,56],[90,64],[40,58],[34,70],[44,74],[104,66],[108,80],[98,82],[82,28],[38,46]].map(([x,y])=>el(x,y,6,9,'#ffd43b')).join('')}`,
scope:`${ln('M10 120Q20 60 70 70T118 24','#343a40',12)}${rr(2,104,34,30,8,'#495057')}${ci(118,22,14,'#495057')}${ci(118,22,8,'#74c0fc')}${ln('M126 12l10-8M132 22h8M126 32l8 6','#ffd43b',5)}`,
vac:`<g transform="rotate(40 70 70)">${rr(56,34,28,62,5,'#e7f5ff','stroke="#74c0fc" stroke-width="4"')}${rr(60,58,20,34,2,'#74c0fc')}${rr(64,8,12,28,2,'#adb5bd')}${rr(52,4,36,9,4,'#868e96')}${rr(64,96,12,8,2,'#868e96')}${ln('M70 104v30','#868e96',3)}</g>`,
pillb:`${rr(24,40,52,90,10,'#ff922b')}${rr(20,24,60,20,6,'#fff','stroke="#ced4da" stroke-width="3"')}${rr(30,64,40,34,4,'#fff')}${ln('M50 70v22M39 81h22','#e5484d',7)}<g transform="rotate(-30 104 104)">${rr(82,92,44,22,11,'#e5484d')}${pa('M104 92h11a11 11 0 0 1 0 22h-11z','#fff3bf')}</g>`,
cell:`${ci(70,70,56,'#ffc9d6')}${ci(70,70,56,'none','stroke="#f783ac" stroke-width="6"')}${ci(66,72,22,'#e64980')}${ci(60,66,7,'#ffdeeb')}${spots([[38,50,5],[100,46,6],[104,90,5],[44,104,6]],'#fff')}`,
rsur:`${rr(52,4,36,18,6,'#adb5bd')}${ln('M58 22L30 56l22 40M82 22l28 34-22 40M70 22v72','#e9ecef',11)}${ln('M52 96l12 26M88 96L76 122M70 94v26','#495057',4)}${[[30,56],[110,56],[70,58]].map(([x,y])=>ci(x,y,8,'#1c7ed6')).join('')}${rr(20,122,100,12,6,'#12b886')}`,
brick:`${rr(8,40,124,60,8,'#e8704a')}${rr(8,40,124,16,8,'#ff9a76')}${spots([[34,76,4],[80,84,5],[108,70,4]],'#c2502c')}`,
bot:`${rr(34,54,72,60,16,'#ffc93c')}${rr(46,8,48,42,14,'#1c7ed6')}${rr(52,18,36,20,8,'#e7f5ff')}${eyes2(70,28,8,4)}${ln('M34 70L12 92M106 70l22 22','#868e96',10)}${rr(24,112,92,20,10,'#343a40')}${ci(42,122,6,'#ced4da')}${ci(70,122,6,'#ced4da')}${ci(98,122,6,'#ced4da')}${ln('M70 8V0','#ffc93c',4)}`,
arm:`${rr(30,112,80,20,6,'#343a40')}${rr(48,92,44,24,8,'#e8590c')}${ln('M70 92L44 52','#ff922b',20)}${ln('M44 52L98 30','#ff922b',16)}${ci(44,52,11,'#495057')}${ci(70,94,10,'#495057')}${ci(98,30,9,'#495057')}${ln('M98 38v18M88 70V58h20v12','#495057',7)}`,
tower:`${el(70,132,50,5,'#0002')}${pa('M44 130V46Q60 6 92 4l4 126z','#74c0fc')}${pa('M44 130V46Q52 24 66 14v116z','#a5d8ff')}${Array.from({length:10},(_,i)=>ln(`M48 ${50+i*8}h44`,'#e7f5ff',3)).join('')}${bolt(112,40,.8)}${ln('M104 70a14 14 0 0 1 16 0M98 62a22 22 0 0 1 28 0','#7048e8',4)}${ci(112,78,4,'#7048e8')}`,
gem:`${el(70,130,46,5,'#0002')}${pa('M8 44h124L98 126H42z','#20c997')}${pa('M8 44h124l-6 14H14z','#96f2d7')}${ln('M22 74h96M32 92h76M42 110h56M52 58l8 68M88 58l-8 68','#c3fae8',3)}${pa('M40 44q30-28 60 0z','#ffe8a3')}`,
lrt:`${ln('M0 120h140','#868e96',5)}${rr(4,36,130,72,16,'#fff','stroke="#adb5bd" stroke-width="3"')}${rr(4,82,130,12,0,'#e5484d')}${[12,40,68].map(x=>rr(x,48,22,26,4,'#74c0fc')).join('')}${pa('M98 48h22q10 2 12 26H98z','#343a40')}${wheel(32,112,9)}${wheel(104,112,9)}`,
evc:car('#20c997','#0c8599',bolt(66,78,.75)),hybc:car('#339af0','#1864ab'),carR:car('#e5484d','#a51111'),
cargo:`${pa('M4 84h132l-18 36H22z','#e5484d')}${[0,1,2,3].map(i=>[0,1].map(j=>rr(12+i*21,48+j*18,20,17,2,['#ff922b','#1c7ed6','#40c057','#ffd43b','#7048e8'][(i*2+j)%5])).join('')).join('')}${rr(102,34,24,50,4,'#fff')}${rr(106,42,16,10,2,'#74c0fc')}${rr(108,18,10,18,2,'#495057')}${pa('M0 112q18-10 35 0t35 0 35 0 35 0v24H0z','#4dabf7')}`,
cruise:`${pa('M2 84h136l-16 34H20z','#fff','stroke="#adb5bd" stroke-width="3"')}${rr(18,62,102,24,4,'#e7f5ff')}${rr(28,44,82,20,4,'#fff')}${rr(40,28,56,18,4,'#e7f5ff')}${rr(80,10,14,20,3,'#e5484d')}${win(24,68,9,1,11,0,7,8,'#1c7ed6')}${win(34,49,7,1,11,0,7,8,'#1c7ed6')}${ln('M10 96h120','#1c7ed6',5)}${pa('M0 112q18-10 35 0t35 0 35 0 35 0v24H0z','#4dabf7')}`,
sub:`${el(70,84,64,24,'#495057')}${rr(54,38,30,34,8,'#495057')}${ln('M72 38V16h16','#343a40',6)}${[38,64,90].map(x=>ci(x,82,8,'#ffe066','stroke="#343a40" stroke-width="3"')).join('')}${pa('M8 70L-2 56v52l12-12z','#343a40')}${spots([[116,40,5],[124,24,7],[108,20,4]],'#d0ebff')}`,
jet:`${pa('M8 66L2 30h16l24 30z','#e5484d')}${pa('M6 66q50-14 98-10 30 4 34 18-6 12-34 14-54 4-88-8-12-6-10-14z','#fff','stroke="#adb5bd" stroke-width="3"')}${pa('M64 78l-28 44h18l44-44z','#1c7ed6')}${pa('M72 60l-14-24h12l28 22z','#74c0fc')}${spots([[50,66,3.6],[62,65,3.6],[74,64,3.6],[86,64,3.6],[98,65,3.6]],'#1c7ed6')}${pa('M112 62q14 2 20 10h-18z','#74c0fc')}`,
rocket:`<g transform="rotate(38 70 70)">${pa('M52 108q18 40 36 0z','#ff922b')}${pa('M60 108q10 24 20 0z','#ffe066')}${pa('M44 84L24 112l26-6zM96 84l20 28-26-6z','#e64980')}${pa('M70 6q34 34 26 102H44Q36 40 70 6z','#f8f9fa')}${pa('M70 6q14 14 21 34H49Q56 20 70 6z','#e64980')}${ci(70,62,15,'#1c7ed6')}${ci(70,62,10,'#a5d8ff')}</g>`,
rover:`${rr(28,58,84,26,6,'#d9a066')}${ln('M92 58V26','#868e96',6)}${rr(78,14,30,16,5,'#e9ecef')}${ci(88,22,4,INK)}${ci(99,22,4,INK)}${ln('M36 84l-8 20M70 84v20M104 84l8 20','#868e96',6)}${wheel(28,112,14)}${wheel(70,112,14)}${wheel(112,112,14)}${ln('M36 58L20 40','#868e96',4)}${el(18,38,12,6,'#ced4da')}`,
dbus:`${el(70,120,58,6,'#0002')}${rr(12,26,116,84,18,'#ffc93c')}${rr(20,38,60,42,6,'#a5d8ff')}${rr(86,38,34,62,6,'#d3f1ff')}${ln('M103 38v62','#ffc93c',4)}${rr(56,14,28,12,5,'#343a40')}${ln('M58 8a18 18 0 0 1 24 0','#7048e8',4)}${wheel(36,110,13)}${wheel(104,110,13)}`,
pdrone:`${ln('M16 44h108','#495057',6)}${[16,52,88,124].map(x=>el(x,36,18,4,'#74c0fc','opacity=".8"')+ln(`M${x} 44v-8`,'#495057',4)).join('')}${pa('M34 74q4-26 38-26 34 2 40 30 0 20-24 20H52q-20 0-18-24z','#fff','stroke="#adb5bd" stroke-width="3"')}${pa('M70 52q32 2 36 26H70z','#74c0fc')}${ln('M50 98l-6 16M94 98l6 16M32 114h28M86 114h28','#495057',5)}`,
steam:`${el(70,130,60,5,'#0002')}${rr(12,66,84,44,20,'#c98f50')}${ln('M34 66v44M74 66v44','#8a5a3a',4)}${rr(22,18,16,50,3,'#495057')}<g class="bob">${ci(30,8,9,'#dee2e6')}${ci(46,2,6,'#dee2e6')}</g>${ci(108,76,26,'none','stroke="#e5484d" stroke-width="8"')}${ln('M108 50v52M82 76h52','#e5484d',4)}${ci(108,76,6,'#343a40')}${ln('M66 60h42v16','#495057',6)}${rr(16,108,108,16,4,'#343a40')}`,
line2:`${rr(0,88,140,18,9,'#495057')}${[14,42,70,98,126].map(x=>ci(x,97,6,'#ced4da')).join('')}<g transform="translate(4,38) scale(.46)">${car('#e5484d','#a51111')}</g><g transform="translate(72,38) scale(.46)">${car('#339af0','#1864ab')}</g>${bolt(70,24,1)}${ln('M20 106v24M120 106v24','#868e96',8)}`,
cloudn:`${el(70,56,46,24,'#7048e8')}${ci(50,44,22,'#7048e8')}${ci(82,38,26,'#7048e8')}${ln('M38 78v20M70 80v28M102 78v20','#7048e8',5,'stroke-dasharray="2 9"')}${ci(38,110,13,'#ff922b')}${ci(70,122,13,'#12b886')}${ci(102,110,13,'#1c7ed6')}${ln('M56 50a18 18 0 0 1 28 0M62 58a10 10 0 0 1 16 0','#fff',5)}`,
hand:`${pa('M36 132V84L22 62q-4-10 6-10l18 16V20q0-9 9-9t9 9v34h4V24q0-9 9-9t9 9v34h4V36q0-8 8-8t8 8v60q0 20-12 36z',SK,'stroke="#e8b48c" stroke-width="4"')}`,
toy:car('#e5484d','#a51111'),
vfarm:`${el(70,132,54,5,'#0002')}${rr(26,10,88,120,8,'#d3f9ff','stroke="#22b8cf" stroke-width="5"')}${[0,1,2,3].map(j=>rr(32,34+j*28,76,6,2,'#868e96')+[44,62,80,98].map(x=>plant(x,34+j*28,.62)).join('')).join('')}`,
hydroh:`${el(70,132,60,5,'#0002')}${pa('M8 62Q70 6 132 62v68H8z','#d3f9d8','stroke="#40c057" stroke-width="5"')}${rr(20,86,100,12,4,'#fff','stroke="#adb5bd" stroke-width="2"')}${[34,58,82,106].map(x=>plant(x,87,.95)+ln(`M${x-3} 98v14M${x+3} 98v18`,'#c0a080',2.4)).join('')}${rr(20,108,100,18,4,'#74c0fc','opacity=".7"')}`,
solarc:`${el(70,112,62,6,'#0002')}${pa('M4 84q40-26 128-10 6 18-6 24H12q-12-4-8-14z','#fff','stroke="#adb5bd" stroke-width="3"')}${pa('M22 78q40-14 92-6l4 12H20z','#1864ab')}${ln('M44 73l-4 11M68 71v13M92 72l4 12','#74c0fc',3)}${pa('M56 70q14-20 34-2z','#a5d8ff')}${wheel(34,100,11)}${wheel(106,100,11)}${sunny(116,28,13)}`,
smart:`${el(70,132,44,5,'#0002')}${rr(34,22,72,110,8,'#4dabf7')}${win(42,32,4,7,15,13,10,8,'#fff3bf')}${ln('M70 22V6','#495057',4)}${ln('M58 10a16 16 0 0 1 24 0','#7048e8',4)}${rr(60,120,20,12,2,'#1864ab')}`,
portb:`${rr(0,112,140,24,0,'#4dabf7')}${ln('M20 112V28h104M54 112V28M20 60h34','#e5484d',8)}${ln('M100 28v32','#495057',3)}${rr(84,58,32,20,3,'#ff922b')}${pa('M66 92h70l-8 22H74z','#1c7ed6')}${rr(76,80,16,12,1,'#40c057')}${rr(94,80,16,12,1,'#ffd43b')}`,
green:`${el(70,132,54,5,'#0002')}${rr(22,46,96,86,8,'#96f2d7')}${win(32,58,4,3,21,22,14,13,'#fff')}${pa('M18 46h104l-8-12H26z','#40c057')}${[36,56,84,104].map(x=>plant(x,36,.8)).join('')}<g transform="rotate(-14 70 18)">${rr(50,10,40,16,2,'#1864ab')}${ln('M63 10v16M76 10v16','#74c0fc',2)}</g>${[34,76].map(x=>plant(x,128,.9,'#2b8a3e')).join('')}`,
hosp:`${el(70,132,56,5,'#0002')}${rr(20,38,100,94,8,'#fff','stroke="#ced4da" stroke-width="4"')}${rr(48,12,44,40,8,'#e5484d')}${ln('M70 20v24M58 32h24','#fff',9)}${win(30,62,2,2,64,26,18,16,'#74c0fc')}${rr(56,92,28,40,4,'#a5d8ff')}<g transform="translate(52,62) scale(.26)">${rr(34,54,72,60,16,'#ffc93c')}${rr(46,8,48,42,14,'#1c7ed6')}</g>`,
evs:`${el(70,132,56,5,'#0002')}${rr(12,30,42,100,8,'#12b886')}${rr(20,40,26,24,4,'#e7f5ff')}${bolt(33,88,1)}${ln('M54 76q18 0 14 22t14 16','#343a40',5)}<g transform="translate(58,48) scale(.6)">${car('#fff','#adb5bd')}</g>`,
kidA:man({c:'#e64980',p:'#364fc7',arms:[[34,60],[106,60]]}),kidB:man({c:'#20c997',p:'#7048e8',g:1,look:1,arms:[[36,84],[112,44]]}),kidS:man({c:'#ff922b',p:'#495057',sad:1,arms:[[42,92],[98,92]]}),
coal:`${pa('M20 110L40 60l30-20 34 14 20 50-24 20H40z','#343a40')}${pa('M40 60l30-20 8 34-24 10z','#5c6470')}${pa('M104 54l20 50-30-14-16-16z','#495057')}`,
veg:`${el(70,84,44,42,'#69db7c')}${pa('M70 126Q20 110 30 60q24 4 40 66zM70 126q50-16 40-66-24 4-40 66z','#40c057')}${ln('M70 124V60','#d8f5a2',6)}`,
egg:`${el(70,78,38,48,'#ffe8cc','stroke="#f0c48a" stroke-width="4"')}${el(56,60,8,14,'#fff','opacity=".7"')}`,bread:`${pa('M20 60q0-30 50-30t50 30q0 14-10 16v44H30V76q-10-2-10-16z','#f0b266')}${pa('M32 62q0-20 38-20t38 20q0 8-8 10v36H40V72q-8-2-8-10z','#ffe0b0')}`,sock:`${pa('M44 14h44v62l30 24q10 24-14 26-20 0-34-14L44 88z','#e64980')}${rr(42,14,48,16,4,'#fff')}`,
ball:`${ci(70,70,56,'#fff','stroke="#343a40" stroke-width="5"')}${pa('M70 42l26 19-10 31H54L44 61z','#343a40')}${ln('M70 42V16M96 61l26-10M86 92l16 24M54 92l-16 24M44 61L18 51','#343a40',5)}`,
coinP:`${ci(70,70,60,'#ffc93c')}${ci(70,70,49,'#ffe066')}${ln('M70 44v52M44 70h52','#2b8a3e',16)}`,coinN:`${ci(70,70,60,'#868e96')}${ci(70,70,49,'#ced4da')}${ln('M44 70h52','#c92a2a',16)}`,
stump:`${rr(40,70,60,56,6,'#8a5a3a')}${el(70,70,32,13,'#e0b27a')}${el(70,70,18,7,'none','stroke="#b98a52" stroke-width="3"')}`,smoke:`${ci(44,80,28,'#868e96')}${ci(76,60,34,'#939ca5')}${ci(102,86,26,'#868e96')}${ci(70,96,26,'#868e96')}`,
});
IC.robo=`<g transform="translate(14,0) scale(.56)">${robotIn}</g>`;
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);

/* ---------- 讲解画面 600x450 ---------- */
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c',PUR='#7048e8',PNK='#c2255c',TEA='#0c8599';
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#12304a',z);
const panel=(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="#0001" stroke-width="4"/>`;
let scN=0;const sv=h=>{const c='sc'+(++scN);return svg('0 0 600 450',`<clipPath id="${c}"><rect width="600" height="450" rx="24"/></clipPath><g clip-path="url(#${c})">${h}</g>`,'class="scene"')};
const cloud=(x,y,s=1)=>`<g opacity=".95">${el(x,y,48*s,15*s,'#fff')}${el(x-18*s,y-11*s,24*s,16*s,'#fff')}${el(x+16*s,y-9*s,20*s,14*s,'#fff')}</g>`;
const starsS=(w,h,n,seed)=>{const r=rng(seed);return Array.from({length:n},()=>ci(f1(r()*w),f1(r()*h),f1(.8+r()*2),'#fff',`opacity="${f1(.4+r()*.6)}"`)).join('')};
const blocks=(y,a,o=1)=>a.map(([x,h,w,c])=>rr(x,y-h,w,h,5,c)+win(x+9,y-h+12,Math.max(1,(w-10)/22|0),Math.max(1,(h-14)/26|0),22,26,12,15,'#fff',`opacity="${.7*o}"`)).join('');
const TOWN=[[10,120,66,'#a5d8ff'],[84,170,60,'#b2f2bb'],[152,110,70,'#ffd8a8'],[230,190,62,'#d0bfff'],[300,130,72,'#99e9f2'],[380,176,60,'#ffc9c9'],[448,120,66,'#b2f2bb'],[522,160,70,'#a5d8ff']];
const BG={
soft:`<rect width="600" height="450" fill="#e7f5ff"/>${ci(80,380,130,'#d0ebff')}${ci(540,70,120,'#d0ebff')}`,
town:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(110,60)}${cloud(470,46)}${blocks(320,TOWN)}<rect y="318" width="600" height="132" fill="#adb5bd"/><rect y="318" width="600" height="12" fill="#dee2e6"/>`,
farm:`<rect width="600" height="450" fill="#c5ecff"/>${cloud(120,66)}${cloud(450,56)}${pa('M0 230q150-50 300-16t300-20v256H0z','#a9dd7c')}${Array.from({length:7},(_,i)=>ln(`M${-60+i*110} 450Q${120+i*60} 330 ${230+i*22} 250`,'#7fbf4d',10)).join('')}`,
room:`<rect width="600" height="450" fill="#fff3d6"/><rect y="340" width="600" height="110" fill="#e0b27a"/>${ln('M0 342h600','#c98f50',5)}${rr(420,40,130,110,8,'#a9e0ff','stroke="#fff" stroke-width="10"')}`,
lab:`<rect width="600" height="450" fill="#d3f9f1"/><rect y="350" width="600" height="100" fill="#96f2d7"/>${ln('M0 352h600','#63e6be',6)}${rr(30,40,120,70,8,'#fff','opacity=".7"')}${rr(450,40,120,70,8,'#fff','opacity=".7"')}`,
sea:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(200,60)}${cloud(450,46)}${pa('M0 240q75-16 150 0t150 0 150 0 150 0v210H0z','#339af0')}${pa('M0 320q75-16 150 0t150 0 150 0 150 0v130H0z','#1c7ed6')}`,
sky:`<rect width="600" height="450" fill="#8fd3ff"/>${cloud(100,90,1.2)}${cloud(480,70,1.3)}${cloud(310,390,1.6)}${cloud(80,320,1.1)}`,
fact:`<rect width="600" height="450" fill="#ffe8cc"/>${[0,1,2,3].map(i=>rr(30+i*146,40,104,70,6,'#a9e0ff','stroke="#fff" stroke-width="7"')).join('')}<rect y="340" width="600" height="110" fill="#c98f50"/>${ln('M0 342h600','#a87339',6)}`,
night:`<rect width="600" height="450" fill="#0b2545"/>${starsS(600,220,60,7)}${ci(520,70,30,'#fff3bf')}${blocks(360,TOWN.map(([x,h,w])=>[x,h,w,'#1d4470']),.9)}<rect y="358" width="600" height="92" fill="#12304a"/>`,
};
const X_=(x,y,r)=>ln(`M${x-r} ${y-r}l${r*2} ${r*2}M${x+r} ${y-r}l${-r*2} ${r*2}`,RED,r*.55),OK_=(x,y,r)=>ln(`M${x-r} ${y}l${r*.7} ${r*.7} ${r*1.2}-${r*1.4}`,'#12b886',r*.55);
const G3=(x,y,s,k,c='')=>at(x,y,s,IC[k],0,c);
const bub=(x,y,w,h,t,z=24)=>rr(x,y,w,h,22,'#fff','stroke="#ced4da" stroke-width="4"')+TX(x+w/2,y+h/2+z*.36,t,z,'#12304a');
const two=(a,b,ta,tb,ca,cb)=>panel(20,50,272,330)+panel(308,50,272,330)+G3(46,90,1.55,a,'bob')+G3(334,90,1.55,b,'bob')+T(156,346,ta,ca,24)+T(444,346,tb,cb,24);
const plus=(x,y,r)=>ci(x,y,r,'#2b8a3e')+ln(`M${x} ${y-r*.5}v${r}M${x-r*.5} ${y}h${r}`,'#fff',r*.32),minus=(x,y,r)=>ci(x,y,r,'#c92a2a')+ln(`M${x-r*.5} ${y}h${r}`,'#fff',r*.32);
const vm=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${rr(0,0,220,300,20,'#e64980')}${rr(14,16,140,230,10,'#e7f5ff')}${SHOP.map(([k],i)=>sm(IC[k],22+(i%2)*66,20+(i/2|0)*56,.4)).join('')}${rr(164,24,44,60,8,'#fff')}${Array.from({length:6},(_,i)=>ci(175+(i%2)*22,40+(i/2|0)*16,7,'#1c7ed6')).join('')}${rr(24,256,120,32,8,'#12304a')}${rr(170,110,32,10,4,'#12304a')}</g>`;
const face=(k,c,x)=>panel(x,70,180,270)+G3(x+20,100,1,k,'bob')+T(x+90,300,c,null,26);
const cross=(x,y,k,t,c)=>panel(x,y,170,190)+G3(x+22,y+8,.9,k)+T(x+85,y+160,t,c,21);
const pcs=(a)=>a.map(([k,x,y,s,t,c])=>G3(x,y,s,k,'bob')+(t?T(x+70*s,y+140*s+18,t,c,22):'')).join('');
const ART={
veA:()=>sv(BG.room+G3(30,200,1.3,'kidS')+box3(230,180,170,170)+TX(315,280,'重!',44,'#8a5a3a')+ln('M210 250l-20-8M212 280h-24','#e5484d',7)+ci(490,280,70,'#fff','stroke="#adb5bd" stroke-width="6"')+`<g class="hop">${ci(490,280,3,'#12b886')}</g>`+T(490,390,'太小了，看不见',ORG,22)+T(300,60,'人类的能力有极限',PUR,30)),
veB:()=>sv(BG.soft+G3(40,130,1.5,'book','bob')+arrow(260,235,330,235,ORG,14)+G3(360,110,1.6,'robo','bob')+T(150,380,'科学知识',BLU,28)+T(470,380,'工艺产品',ORG,28)+T(300,60,'工艺：克服能力的极限',PUR,30)),
veC:()=>sv(BG.town+G3(20,240,1.35,'fork')+G3(330,170,1.75,'hsr','bob')+T(300,60,'克服体力的极限',ORG,32)),
veD:()=>sv(BG.room+G3(180,90,1.8,'tab')+T(100,150,'记忆',PUR,28)+T(500,190,'计算',PUR,28)+T(110,260,'处理资料',PUR,28)+T(300,405,'克服脑力的极限',PUR,32)),
veE:()=>sv(BG.lab+G3(90,110,1.7,'micro')+ci(440,210,100,'#fff','stroke="#12304a" stroke-width="10"')+G3(380,140,.6,'cell','wig')+G3(440,200,.6,'cell','wig')+T(300,405,'克服视力的极限',TEA,32)),
veF:()=>sv(BG.town+vm(190,40,1.25)+G3(10,250,1.3,'kidS')+G3(465,260,1.2,'kidB')),
phA:()=>sv(BG.room+G3(50,110,1.8,'kidA')+G3(320,100,1.8,'brickp','wig')+T(300,405,'最初的手机：只能通话',ORG,30)),
phB:()=>sv(BG.soft+G3(150,50,2.2,'phone')+[['cam2',30,70],['map',30,230],['pay',450,70],['cls',450,230]].map(([k,x,y])=>G3(x,y,.85,k,'bob')).join('')+T(300,410,'现在：许多应用程序',BLU,30)),
phC:()=>sv(`<rect width="600" height="450" fill="#0b2545"/>${starsS(600,450,60,3)}`+ci(300,250,130,'#339af0')+pa('M210 190q50-60 90-30 20 40-40 60-20 40-50-30zM310 270q70-20 80 10-20 60-60 60-20-30-20-70z','#51cf66')+G3(40,40,.9,'tower')+G3(440,30,.9,'phone','bob')+G3(30,290,.9,'kidA')+G3(450,290,.9,'kidB')+ln('M130 130Q300-30 470 130M130 340Q300 500 470 340','#ffd43b',6,'stroke-dasharray="4 16" class="flow"')+T(300,250,'即时，全球化',ORG,30)),
phD:()=>sv(BG.soft+face('cls','网课',16)+face('bank','网上银行',210)+face('shop','网络购物',404)+T(300,400,'通信工艺的发展',PUR,30)),
phE:()=>sv(BG.town+G3(170,40,2.2,'phone','bob')+finger(380,190,-150,1.1)+T(300,410,'打开正确的应用程序！',ORG,30)),
drA:()=>sv(BG.farm+G3(200,120,1.9,'farmer','sway')+ln('M360 210l40 80','#8a5a3a',8)+T(300,410,'用手施肥，又累又慢',ORG,30)),
drB:()=>sv(BG.farm+G3(200,60,1.7,'drone','bob')+[0,1,2,3].map(i=>ln(`M${270+i*16} ${250+i%2*8}v40`,'#4dabf7',5,'stroke-dasharray="3 12" class="flow"')).join('')+G3(20,240,1.2,'farmer')+[260,330,400,470].map(x=>plant(x,360,1.6)).join('')+T(300,415,'智能化农机：无人机',GRN,30)),
drC:()=>sv(BG.lab+G3(50,110,1.7,'jar','bob')+G3(320,120,1.7,'cow')+T(170,395,'改良品种',GRN,28)+T(440,395,'改良饲料',ORG,28)),
drD:()=>sv(BG.farm+pa('M0 300q75-14 150 0t150 0 150 0 150 0v150H0z','#7f9f4f')+ln('M30 330q20-8 40 0t40 0M450 340q20-8 40 0t40 0M280 420q20-8 40 0t40 0','#b7cc86',5)+pa('M250 220q40 40 14 84h64q14-46-26-84z','#a88a3c')+G3(100,320,.9,'fishD','bob')+G3(360,330,.9,'fishD','bob')+T(300,110,'过度施肥，污染水源',RED,32)),
drE:()=>sv(BG.farm+panel(110,60,380,250,'#8a5a3a')+[0,1,2,3,4,5].map(i=>rr(128+(i%3)*118,78+(i/3|0)*112,106,100,10,i===4?'#74b816':'#d9c26a')+plant(180+(i%3)*118,160+(i/3|0)*112,1.5,i===4?'#2b8a3e':'#c9b037')).join('')+G3(230,30,.9,'drone','bob')+rr(120,340,360,34,17,'#fff')+rr(330,340,80,34,0,'#40c057')+arrow(370,420,370,384,GRN,10)+T(200,412,'到绿色就放手！',GRN,24)),
scA:()=>sv(BG.lab+G3(60,130,1.8,'kidS')+G3(330,110,1.9,'doc')+`<g class="hop">${TX(300,150,'?',110,'#e5484d')}</g>`+T(300,410,'身体里面看不见，怎么办？',PNK,28)),
scB:()=>sv(BG.lab+ci(180,210,110,'#fff','stroke="#adb5bd" stroke-width="12"')+ci(180,210,52,'#495057')+rr(150,220,140,24,10,'#74c0fc')+G3(340,90,1.6,'scope','bob')+T(170,390,'断层扫描仪',BLU,26)+T(450,390,'内窥镜',PNK,28)),
scC:()=>sv(BG.lab+G3(320,70,1.9,'rsur')+G3(40,120,1.7,'doc')+T(300,405,'切口小，疼痛少，康复快',GRN,30)),
scD:()=>sv(BG.lab+two('vac','pillb','疫苗：预防','药物：治疗',GRN,ORG)),
scE:()=>sv(BG.lab+G3(40,130,1.2,'cell','bob')+arrow(225,215,285,215,ORG,12)+[[310,90],[420,90],[310,210],[420,210]].map(([x,y])=>G3(x,y,.85,'cell','wig')).join('')+T(300,405,'干细胞：培育新的细胞',PNK,30)),
scF:()=>sv(`<rect width="600" height="450" fill="#7a1f3d"/>`+[230,180,130,84,44].map((r,i)=>ci(300+i*8,220-i*4,r,['#a61e4d','#c2255c','#d6336c','#e64980','#4a0d22'][i])).join('')+ci(180,170,18,'#ff2222','stroke="#ffe066" stroke-width="7" class="glow2"')+finger(230,200,-150,1)+ci(332,204,60,'none','stroke="#fff" stroke-width="5" stroke-dasharray="12 10"')+T(300,412,'留在通道中间',PNK,30)),
coA:()=>sv(BG.town+[['brick','砖块',30],['pillar','钢铁',220],['mix','混凝土',410]].map(([k,n,x])=>panel(x,90,160,220)+(k==='brick'?G3(x+10,110,1,'brick'):k==='pillar'?ln(`M${x+40} 130v110M${x+80} 130v110M${x+120} 130v110M${x+28} 160h104M${x+28} 210h104`,'#868e96',10):pa(`M${x+30} 240q50-120 100 0z`,'#adb5bd')+spots([[x+70,220,5],[x+90,200,4],[x+100,228,5]],'#868e96'))+T(x+80,280,n,ORG,26)).join('')+T(300,405,'坚固，平稳',BLU,32)),
coB:()=>sv(BG.town+Array.from({length:18},(_,i)=>rr(270+(i%6)*52-(i/6|0)%2*20,320-(i/6|0)*36,48,32,4,'#e8704a')).join('')+G3(60,150,1.6,'bot','bob')+arrow(260,170,330,230,PUR,10)+G3(320,170,.5,'brick','bob')+T(300,410,'用人工智能操作',PUR,30)),
coC:()=>sv(BG.town+G3(190,70,1.9,'tower')+G3(20,260,1.1,'kidA')+T(300,405,'智能建筑',BLU,34)),
coD:()=>sv(BG.town+G3(170,120,1.9,'gem')+plant(120,345,2)+plant(480,345,2)+T(300,60,'节能，减少污染',GRN,30)+T(300,415,'绿色建筑（钻石大厦）',GRN,28)),
coE:()=>sv(BG.soft+panel(40,60,300,250)+['→','→','↓','放'].map((t,i)=>rr(60+(i%2)*136,84+(i/2|0)*104,120,88,16,['#1c7ed6','#1c7ed6','#7048e8','#ff922b'][i])+TX(120+(i%2)*136,146+(i/2|0)*104,t,46,'#fff')).join('')+arrow(355,190,400,190,ORG,12)+G3(410,110,1.2,'bot','bob')+T(300,390,'排好指令，再执行',PUR,32)),
moA:()=>sv(BG.town+G3(20,190,1.9,'lrt')+G3(310,190,1.9,'hsr')+T(300,60,'陆路：避开交通阻塞',ORG,30)),
moB:()=>sv(BG.town+G3(20,220,1.4,'evc')+G3(215,220,1.4,'hybc')+G3(410,205,1.4,'dbus','bob')+T(300,60,'节约石油，减低污染',GRN,30)+T(118,425,'电动汽车',null,20)+T(312,425,'混合动力汽车',null,20)+T(506,425,'无人驾驶',null,20)),
moC:()=>sv(BG.sea+G3(20,110,1.5,'cruise','bob')+G3(330,110,1.6,'cargo','bob')+G3(200,300,1.2,'sub','bob')+T(300,50,'水路交通工具',BLU,30)),
moD:()=>sv(BG.sky+G3(30,90,1.6,'jet','bob')+G3(230,170,1.5,'rocket','bob')+G3(410,110,1.4,'pdrone','bob')+G3(30,290,1,'rover')+T(400,410,'航空交通工具',BLU,30)),
moE:()=>sv(BG.town+G3(30,180,1.3,'lrt','bob')+arrow(230,270,290,270,ORG,14)+G3(300,170,1.4,'jet','bob')+TX(510,250,'变!',70,'#e64980')+T(300,410,'选最适合的交通工具！',ORG,30)),
glA:()=>sv(BG.soft+two('coinP','coinN','正面影响','负面影响',GRN,RED)),
glB:()=>sv(BG.farm+panel(20,60,272,310)+panel(308,60,272,310)+G3(52,110,1.5,'riceB','sway')+G3(340,110,1.5,'fishD','bob')+plus(56,96,24)+minus(344,96,24)+T(156,340,'产量增加',GRN,26)+T(444,340,'污染水源',RED,26)+T(300,415,'农业',null,28)),
glC:()=>sv(BG.lab+panel(20,60,272,310)+panel(308,60,272,310)+G3(52,110,1.5,'gran','bob')+G3(340,110,1.5,'pillb')+plus(56,96,24)+minus(344,96,24)+T(156,340,'健康长寿',GRN,26)+T(444,340,'滥用药物',RED,26)+T(300,415,'医药',null,28)),
glD:()=>sv(BG.soft+panel(20,60,272,310)+panel(308,60,272,310)+G3(52,110,1.5,'phone','bob')+G3(340,110,1.5,'spy','bob')+plus(56,96,24)+minus(344,96,24)+T(156,340,'快捷便利',GRN,26)+T(444,340,'资料被偷',RED,26)+T(300,415,'通信',null,28)),
glE:()=>sv(BG.town+panel(20,60,272,310)+panel(308,60,272,310)+G3(52,110,1.5,'jet','bob')+G3(330,150,1.2,'carR')+G3(450,110,.9,'smoke','bob')+plus(56,96,24)+minus(344,96,24)+T(156,340,'快速到达',GRN,26)+T(444,340,'塞车，废气',RED,26)+T(300,415,'交通',null,28)),
glF:()=>sv(BG.town+panel(20,60,272,310)+panel(308,60,272,310)+ln('M40 250h230M156 250V110M156 116L50 250M156 116l106 134M156 160L90 250M156 160l66 90','#1c7ed6',7)+[330,410,480].map((x,i)=>G3(x,150+i%2*20,.75,'stump')).join('')+plus(56,96,24)+minus(344,96,24)+T(156,340,'桥梁和公路',GRN,26)+T(444,340,'森林被破坏',RED,26)+T(300,415,'建筑',null,28)),
glG:()=>sv(BG.sky+[0,1,2].map(i=>rr(110+i*30,320-i*90,170-i*22,66,10,'#d3f9ff','stroke="#22b8cf" stroke-width="5" opacity=".9"')+rr(320-i*8,320-i*90,170-i*22,66,10,'#d3f9ff','stroke="#22b8cf" stroke-width="5" opacity=".9"')).join('')+G3(130,190,1.1,'kidB','hop')+X_(400,265,28)+T(300,420,'跳到正确的玻璃上！',TEA,30)),
ruA:()=>sv(BG.town+[[10,210],[170,210],[330,210],[470,210],[80,310],[250,310],[410,310]].map(([x,y],i)=>G3(x,y,.95,['carR','hybc','evc'][i%3])).join('')+G3(430,120,.9,'smoke','bob')+T(300,60,'车子太多，塞车了！',RED,32)),
ruB:()=>sv(BG.town+G3(180,150,1.8,'dbus','bob')+G3(20,270,1,'kidA')+G3(450,270,1,'kidB')+T(300,60,'多搭公共交通工具',GRN,32)),
ruC:()=>sv(BG.room+G3(60,120,1.7,'kid')+G3(330,110,1.6,'phone')+ci(440,150,44,'#fff','stroke="#e5484d" stroke-width="9"')+ln('M440 150v-26M440 150l18 10','#12304a',7)+T(300,405,'不要沉迷，保护眼睛',ORG,30)),
ruD:()=>sv(BG.soft+G3(30,190,1.4,'kidA')+G3(390,190,1.4,'kidB')+bub(120,60,200,80,'你做得真好！')+bub(300,160,170,70,'谢谢你！')+T(300,410,'有礼貌，慎重留言',PUR,30)),
ruE:()=>sv(BG.soft+panel(110,40,380,320,'#868e96')+rr(140,150,130,54,14,'#20c997')+rr(290,70,54,130,14,'#e5484d')+rr(370,220,110,54,14,'#339af0')+rr(150,240,54,100,14,'#ffc93c')+arrow(280,177,540,177,GRN,12)+arrow(317,60,317,20,RED,10)+T(300,405,'移开挡路的车子！',ORG,32)),
plA:()=>sv(BG.fact+G3(60,150,1.6,'kidA')+G3(260,220,1,'hand','wig')+G3(400,220,1.1,'toy')+T(300,410,'手工：一件一件做，很慢',ORG,28)),
plB:()=>sv(BG.fact+G3(180,110,1.8,'steam')+T(300,60,'工业 1.0',ORG,34)+T(300,410,'机器代替手工',ORG,30)),
plC:()=>sv(BG.fact+G3(150,90,2.1,'line2')+T(300,60,'工业 2.0',BLU,34)+T(300,410,'采用电力，大规模生产',BLU,30)),
plD:()=>sv(BG.fact+G3(60,130,1.6,'arm','bob')+G3(330,130,1.5,'tab')+arrow(326,240,286,240,PUR,10)+T(300,60,'工业 3.0',PUR,34)+T(300,410,'运用电脑，自动化生产',PUR,30)),
plE:()=>sv(BG.fact+ln('M300 200L110 160M300 200L490 160M300 200L130 330M300 200L470 330','#7048e8',7,'stroke-dasharray="4 14" class="flow"')+G3(230,110,1,'cloudn')+G3(40,90,.9,'arm')+G3(440,90,.9,'toy')+G3(60,260,.9,'kidA')+G3(410,260,.9,'tab')+T(300,50,'工业 4.0',GRN,34)+T(300,420,'全部连接在一起',GRN,30)),
plF:()=>sv(BG.fact+['手工','1.0','2.0','3.0','4.0'].map((t,i)=>rr(40+i*108,300-i*46,96,60+i*46,8,['#ced4da','#ff922b','#1c7ed6','#7048e8','#2b8a3e'][i])+TX(88+i*108,340-i*46,t,28,'#fff')).join('')+G3(30,170,.9,'toy','hop')+T(300,412,'把工厂升级！',ORG,32)),
ciA:()=>sv(BG.night+G3(150,140,1.1,'kidA')+G3(290,140,1.1,'kidB')+`<g class="hop">${TX(300,120,'?',90,'#ffd43b')}</g>`+T(300,410,'未来的城市',ORG,34)),
ciB:()=>sv(BG.sea+G3(230,60,2.1,'portb')+G3(20,130,1.3,'cargo','bob')+T(300,410,'智能港口，彼此互联',BLU,30)),
ciC:()=>sv(BG.town+G3(30,150,1.8,'solarc')+G3(320,150,1.8,'evs')+T(170,60,'太阳能汽车',ORG,26)+T(450,60,'电动汽车',GRN,26)),
ciD:()=>sv(BG.farm+G3(40,110,1.7,'hydroh')+G3(330,90,1.8,'vfarm')+T(160,395,'水耕法',TEA,28)+T(455,395,'垂直农耕',GRN,28)),
ciE:()=>sv(BG.night+[['vfarm',20],['smart',160],['hosp',300],['green',440]].map(([k,x])=>G3(x,220,1,k)).join('')+G3(200,60,1,'pdrone','bob')+T(300,412,'建造未来城市！',PUR,32)),
};
const ship=()=>svg('0 0 460 330',`<g class="bob">${sm(IC.drone,10,0,.9)}</g><g class="bob" style="animation-delay:-1s">${sm(IC.pdrone,330,20,.9)}</g>${el(230,312,190,14,'#0003')}${sm(IC.vfarm,8,170,1)}${sm(IC.smart,318,166,1.02)}<g transform="translate(130,58) scale(1.02)">${robotIn}</g>${sm(IC.evc,40,238,.6)}${sm(IC.solarc,336,240,.62)}`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS,ship};
