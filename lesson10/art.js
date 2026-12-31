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
};
const FT=`font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif"`;
const tag=(x,y,s,c='#fff',f='#32204a',z=22)=>{const w=[...s].reduce((a,q)=>a+(q.charCodeAt()<128?.6:1),0)*z+24;return `<g class="tag"><rect x="${x-w/2}" y="${y-z*.8}" width="${w}" height="${z*1.65}" rx="${z*.82}" fill="${c}"/><text x="${x}" y="${y+z*.38}" text-anchor="middle" font-size="${z}" font-weight="800" fill="${f}" ${FT}>${s}</text></g>`};
const arrow=(x1,y1,x2,y2,c='#32204a',w=7)=>{const a=Math.atan2(y2-y1,x2-x1),p=(t,l)=>`${x2-Math.cos(a+t)*l} ${y2-Math.sin(a+t)*l}`;return ln(`M${x1} ${y1}L${x2} ${y2}M${p(.5,20)}L${x2} ${y2}L${p(-.5,20)}`,c,w,'class="arr"')};
const SK='#ffd9bd',HR='#4a2c3a';
// 全身小人：arms/legs 是手和脚的位置
const man=o=>{const [a1,a2]=o.arms||[[36,84],[104,84]],[l1,l2]=o.legs||[[56,130],[84,130]],c=o.c||'#4dabf7',p=o.p||'#364fc7',h=o.h||HR,hx=o.hx||0;
 return `${ln(`M60 92Q${(60+l1[0])/2-2} 112 ${l1[0]} ${l1[1]}`,p,13)}${ln(`M80 92Q${(80+l2[0])/2+2} 112 ${l2[0]} ${l2[1]}`,p,13)}${el(l1[0]+5,l1[1]+3,11,6,'#e5484d')}${el(l2[0]+5,l2[1]+3,11,6,'#e5484d')}${ln(`M54 66L${a1[0]} ${a1[1]}`,c,11)}<rect x="48" y="58" width="44" height="42" rx="15" fill="${c}"/>${ln(`M86 66L${a2[0]} ${a2[1]}`,c,11)}${ci(a1[0],a1[1],7,SK)}${ci(a2[0],a2[1],7,SK)}<g transform="translate(${hx} 0)">${o.g?ln('M44 30q-14 8-10 26M96 30q14 8 10 26',h,9):''}${ci(70,34,26,SK)}<path d="M43 36a27 27 0 0 1 54 0q-8-13-26-12T43 36z" fill="${h}"/>${eyes2(o.look?76:70,38,9,4)}${o.sad?ln('M64 51q6-6 12 0',INK,2.6)+pa('M95 22q6 9 0 12-6-3 0-12z','#4dabf7'):smile(o.look?75:70,46,6)}${blush(o.look?74:70,45,16)}</g>`};
const TX=(x,y,s,z,f='#32204a',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="900" fill="${f}" ${FT}>${s}</text>`;
const sm=(i,x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${i}</g>`;
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c',PUR='#7048e8';
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#32204a',z);
const cloud=(x,y,s=1)=>el(x,y,54*s,16*s,'#fff')+el(x-16*s,y-13*s,28*s,18*s,'#fff')+el(x+16*s,y-9*s,24*s,15*s,'#fff');
const panel=(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="#0001" stroke-width="4"/>`;
const sv=h=>svg('0 0 600 450',h,'class="scene"');

/* ---------- 天体 ---------- */
const POLY=p=>'M'+p.map(q=>q.map(v=>+v.toFixed(1)).join(' ')).join('L')+'z';
// 太阳：带光芒
const SU=(x,y,r,face=1)=>`<g transform="translate(${x},${y}) scale(${r/50})">${ci(0,0,78,'#ffb300','opacity=".22"')}${ci(0,0,63,'#ffb300','opacity=".35"')}${ci(0,0,50,'#ffc21a')}${ci(-8,-8,38,'#ffd84d','opacity=".8"')}${face?eyes2(0,-4,17,6)+smile(0,12,11)+blush(0,8,29):el(-16,14,10,6,'#ff9f1a','opacity=".6"')+el(18,-14,13,7,'#ff9f1a','opacity=".5"')}</g>`;
const ER=(x,y,r,face=0,dark=0)=>`<g transform="translate(${x},${y}) scale(${r/50})">${ci(0,0,50,'#2f9bf0')}${pa('M-34-30q14-18 34-18 8 6 0 14 10 4 4 14-12 2-16 12-12 2-16-8-10-2-6-14zM8 2q14-8 26 0 10 8 2 20-10 18-20 20-10-8-6-20-8-8-2-20zM-44 4q10-2 12 8 6 12-2 18-10-10-10-26z','#4fc25b')}${pa('M-20-46a50 50 0 0 1 40 0q-20 8-40 0z','#fff')}${ci(-14,-16,24,'#fff','opacity=".12"')}${face?eyes2(0,2,15,6)+smile(0,17,10)+blush(0,14,26):''}${dark?pa('M0-50A50 50 0 0 '+(dark>0?1:0)+' 0 50z','#071233','opacity=".62"'):''}</g>`;
const MN=(x,y,r,face=0,c='#f3e7b8',dark=0)=>`<g transform="translate(${x},${y}) scale(${r/50})">${ci(0,0,50,c)}${el(-18,-20,12,10,'#0000','')}<g opacity=".16">${ci(-20,-18,12,'#000')}${ci(22,-26,7,'#000')}${ci(26,12,11,'#000')}${ci(-12,28,9,'#000')}${ci(4,-2,5,'#000')}${ci(-36,8,5,'#000')}</g>${face?eyes2(0,-2,15,6)+smile(0,14,10)+blush(0,10,27):''}${dark?pa('M0-50A50 50 0 0 '+(dark>0?1:0)+' 0 50z','#071233','opacity=".68"'):''}</g>`;
// 影子：太阳在左 (sx,R)，物体 (bx,r)，影子一直画到 X
const CONE=(sx,y,R,bx,r,X)=>{const D=bx-sx,a=Math.asin((R-r)/D),b=Math.asin((R+r)/D),ux=bx+r*Math.sin(a),uy=r*Math.cos(a),px=bx-r*Math.sin(b),py=r*Math.cos(b),e=Math.max(0,uy-(X-ux)*Math.tan(a)),f=py+(X-px)*Math.tan(b);return {u:[[ux,y-uy],[X,y-e],[X,y+e],[ux,y+uy]],p:[[px,y-py],[X,y-f],[X,y+f],[px,y+py]],e,f}};
const cone=(sx,y,R,bx,r,X)=>{const c=CONE(sx,y,R,bx,r,X);return pa(POLY([[sx,y-R],[bx,y-r],[bx,y+r],[sx,y+R]]),'#ffe066','opacity=".28"')+pa(POLY(c.p),'#8fa8e8','opacity=".42"')+pa(POLY(c.u),'#050a22','opacity=".82"')};
const STARS=(n,w,h,s=7)=>Array.from({length:n},(_,i)=>{const a=(i*s*97.13)%w,b=(i*i*31.7+i*53)%h;return ci(+a.toFixed(0),+b.toFixed(0),1+(i%3)*.8,'#fff',`opacity="${.4+(i%4)*.15}"`)}).join('');
const SPACE=`<rect width="600" height="450" rx="26" fill="#14194a"/>${el(480,60,220,120,'#3b2a7a','opacity=".5"')}${el(80,420,240,110,'#1d3a7a','opacity=".6"')}${STARS(46,600,450)}`;
const NIGHT=`<rect width="600" height="450" rx="26" fill="#1c2358"/>${STARS(34,600,260)}${pa('M0 350q150-50 300-14t300-20v134H0z','#23406b')}${pa('M0 390q200-26 600 0v60H0z','#1a3052')}`;
const DAY=`<rect width="600" height="450" rx="26" fill="#a9e0ff"/>${cloud(110,80)}${cloud(500,60,.9)}${pa('M0 340q150-40 300-14t300-16v140H0z','#a9dd7c')}${pa('M0 390q200-26 600 0v60H0z','#8bcf5f')}`;
const DUSK=`<rect width="600" height="450" rx="26" fill="#2b2a5e"/>${STARS(12,600,230,5)}<rect y="250" width="600" height="110" fill="#7a4a6a" opacity=".7"/>${pa('M0 350q150-40 300-14t300-16v130H0z','#3c5a4a')}`;
// 天空中的太阳：k= total part ring full
const ECL=(x,y,r,k,dk='#10132e')=>k==='total'?`${ring(16,a=>`<g transform="rotate(${a+7} ${x} ${y})">${pa(`M${x-r*.2} ${y-r*.9}L${x} ${y-r*(a%90?1.55:2)}L${x+r*.2} ${y-r*.9}z`,'#fff','opacity=".45"')}</g>`)}${ci(x,y,r*1.32,'#fff','opacity=".55"')}${ci(x,y,r*1.12,'#fff')}${ci(x,y,r,'#10132e')}`:k==='ring'?`${ci(x,y,r*1.25,'#ffb300','opacity=".3"')}${ci(x,y,r,'#ffc21a')}${ci(x,y,r*.86,'#10132e')}`:k==='part'?`${ci(x,y,r*1.2,'#ffb300','opacity=".3"')}${ci(x,y,r,'#ffc21a')}${`<clipPath id="ec${x|0}${y|0}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#ec${x|0}${y|0})">${ci(x+r*.55,y-r*.25,r,dk)}</g>`}`:SU(x,y,r,0);
const torch=(x,y,s=1,r=0)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-92" y="-17" width="70" height="34" rx="8" fill="#e5484d"/>${pa('M-24-18L4-32v64l-28-14z','#c92a2a')}<rect x="0" y="-34" width="12" height="68" rx="5" fill="#ffd43b"/><rect x="-66" y="-23" width="22" height="9" rx="4" fill="#ffd43b"/></g>`;
const cupS=(x,y,ball,r,c)=>`${pa(`M${x-24} ${y}h48l-7 54h-34z`,'#fff','stroke="#ced4da" stroke-width="3"')}${ln(`M${x} ${y}v-28`,'#d9a066',5)}${ci(x,y-28-r,r,c)}${el(x-r*.35,y-28-r*1.4,r*.3,r*.2,'#fff','opacity=".5"')}`;
const specs=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})">${ln('M-46-4l-14-6M46-4l14-6','#e8590c',6)}<rect x="-48" y="-18" width="96" height="34" rx="9" fill="#ff922b"/><rect x="-40" y="-11" width="34" height="20" rx="4" fill="#111"/><rect x="6" y="-11" width="34" height="20" rx="4" fill="#111"/></g>`;
const rk=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})">${pa('M-14 50q14 40 28 0z','#ff922b','class="wig"')}${pa('M-26 26l-20 30 22-6zM26 26l20 30-22-6z','#e5484d')}<path d="M0-64q28 30 26 70l-8 46h-36l-8-46q-2-40 26-70z" fill="#fff" stroke="#ced4da" stroke-width="3"/>${pa('M0-64q17 18 23 40h-46q6-22 23-40z','#e5484d')}${ci(0,2,13,'#1c7ed6')}${ci(-3,-1,6,'#a5d8ff')}</g>`;
/* 孩子的五种观看方法 */
const face=(ex,c='#4dabf7',h=HR,s='#ffd9bd')=>`<path d="M24 138q0-34 46-34t46 34z" fill="${c}"/><circle cx="70" cy="66" r="40" fill="${s}"/><path d="M29 64a41 41 0 0 1 82 0q-14-18-41-17T29 64z" fill="${h}"/>${ex}`;
const open=ln('M58 88q12 12 24 0',INK,3.5)+blush(70,82,27);
Object.assign(IC,{
sunP:SU(70,70,42,0),sunZ:SU(70,70,42),moonZ:MN(70,70,50,1),fullZ:`${ci(70,70,60,'#f3e7b8','opacity=".25"')}${MN(70,70,50)}`,moonP:MN(70,70,66),globe:ER(70,70,56),globeF:ER(70,70,56,1),earthP:ER(70,70,68),
newZ:`${ci(70,70,52,'#2b3166')}${ci(70,70,52,'none','stroke="#8fa8e8" stroke-width="4" stroke-dasharray="10 9"')}<g opacity=".25">${ci(50,52,12,'#000')}${ci(92,84,11,'#000')}${ci(58,98,8,'#000')}</g>`,
redZ:MN(70,70,54,0,'#d2502c'),corZ:`<rect x="4" y="4" width="132" height="132" rx="26" fill="#10132e"/>${ECL(70,70,30,'total')}`,ringZ:`<rect x="4" y="4" width="132" height="132" rx="26" fill="#10132e"/>${ECL(70,70,44,'ring')}`,
torchZ:torch(104,46,.95,0)+pa('M12 96','none')+ln('M20 90h100M20 110h100','#ffb300',7)+ln('M108 80l14 10-14 10M108 100l14 10-14 10','#ffb300',6),
specZ:specs(70,72,1.05),lineZ:SU(26,70,17,0)+ER(74,70,19)+MN(118,70,11)+ln('M4 104h132','#7048e8',5,'stroke-dasharray="4 10"'),
umbZ:`${pa('M50 20L136 36v68L50 120z','#050a22','opacity=".85"')}${ER(48,70,44)}${MN(108,70,16,0,'#d2502c')}`,
nightZ:`<rect x="4" y="4" width="132" height="132" rx="26" fill="#2b2a5e"/>${ECL(88,52,18,'total')}${[[30,30],[46,66],[28,100],[116,108],[74,112]].map(([x,y])=>pa(`M${x} ${y-9}l3 6 6 3-6 3-3 6-3-6-6-3 6-3z`,'#ffe066')).join('')}`,
cat:`${pa('M34 128q-4-52 22-62l-4-34 16 14h14l16-14-4 34q24 14 20 62z','#ff922b')}${ln('M112 120q22-6 14-34','#ff922b',11)}${eyes2(75,58,10,4.5)}${pa('M71 66h8l-4 5z','#e5484d')}`,
star:pa('M70 12l17 38 41 5-30 28 8 41-36-20-36 20 8-41-30-28 41-5z','#ffd43b','stroke="#e29a00" stroke-width="3" stroke-linejoin="round"'),
rocket:rk(70,66,.86),
lamp:`${el(66,128,40,8,'#495057')}${ln('M66 126V84','#868e96',10)}${pa('M34 40l54-22v96L34 92z','#e5484d')}${el(88,66,13,48,'#ffe066')}${el(90,66,7,32,'#fff')}`,
ufo:`${pa('M8 72h22v20L14 98zM8 72','#e5484d')}${pa('M22 50q44-34 96 20-52 54-96 20z','#fff','stroke="#ced4da" stroke-width="3"')}${pa('M92 50q14 8 26 20-12 12-26 20z','#e5484d')}${ci(70,70,16,'#1c7ed6')}${ci(65,65,7,'#a5d8ff')}${pa('M50 44q-2-22-22-26l6 30zM50 96q-2 22-22 26l6-30z','#ff922b')}`,
plane:`${pa('M62 60L36 8h16l40 52zM62 80L36 132h16l40-52z','#74c0fc')}${pa('M14 70q10-16 40-16h52q26 4 28 16-2 12-28 16H54q-30 0-40-16z','#fff','stroke="#ced4da" stroke-width="3"')}${pa('M26 64L10 38h14l22 22zM26 76l-16 26h14l22-22z','#ff922b')}${pa('M104 58q16 2 22 10h-18z','#1c7ed6')}${[60,74,88].map(x=>ci(x,66,4,'#1c7ed6')).join('')}`,
bare:face(eyes2(70,64,15,7)+ln('M44 48l16 4M96 48l-16 4',HR,4)+open),
sung:face(`<rect x="38" y="54" width="29" height="22" rx="10" fill="#343a40"/><rect x="73" y="54" width="29" height="22" rx="10" fill="#343a40"/>${ln('M66 62h8M38 60l-8-4M102 60l8-4','#343a40',4)}${ln('M45 60l7-2M80 60l7-2','#fff',3)}`+open,'#ff8787','#212529'),
tele:face(eye(56,64,6)+`<g transform="rotate(-38 88 60)"><rect x="80" y="50" width="26" height="20" rx="4" fill="#495057"/><rect x="104" y="45" width="34" height="30" rx="5" fill="#7048e8"/></g>`+open,'#63e6be','#6b3e26','#f3c39a'),
ecl:face(specs(70,65,.82)+open,'#ffd43b','#4a2c3a'),
proj:face(ln('M50 70q6 5 12 0M78 70q6 5 12 0',INK,4)+smile(70,88,9)+blush(70,82,27)+`<rect x="82" y="96" width="50" height="40" rx="4" fill="#fff" stroke="#adb5bd" stroke-width="3"/>${pa('M112 106a11 11 0 1 0 0 20 9 9 0 1 1 0-20z','#ff922b')}`,'#b197fc','#212529','#e0a77c'),
specsI:specs(70,70,1.05),
milk:`<rect x="34" y="34" width="72" height="92" rx="12" fill="#fff9db" stroke="#e8d9a0" stroke-width="4"/><rect x="30" y="16" width="80" height="24" rx="8" fill="#e5484d"/><rect x="40" y="62" width="60" height="38" rx="6" fill="#fff"/><text x="70" y="89" text-anchor="middle" font-size="24" font-weight="900" fill="#32204a" ${FT}>奶粉</text>`,
jug:`${ln('M104 50q26 4 20 34-4 18-22 18','#74c0fc',9)}${pa('M30 26h72l-8 98q-1 6-7 6H45q-6 0-7-6z','#e7f5ff','stroke="#74c0fc" stroke-width="4"')}${pa('M34 62h65l-5 60q-1 5-6 5H45q-5 0-6-5z','#4dabf7','opacity=".75"')}`
});

/* ---------- 讲解画面 600x450 ---------- */
const W_=(x,y,s,c='#fff',z=22)=>TX(x,y,s,z,c);
const jar=(x,y,c,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-44" y="-70" width="88" height="140" rx="16" fill="#e7f5ff" opacity=".5"/><rect x="-40" y="-44" width="80" height="110" rx="12" fill="${c}"/><rect x="-44" y="-70" width="88" height="140" rx="16" fill="none" stroke="#a5d8ff" stroke-width="5"/>${ln('M-28-50v90','#fff',6,'opacity=".6"')}</g>`;
// 地球影子的正面图，月球在 pts 的位置
const shadowMap=(x,y,k,pts,hi)=>{const P=104*k,U=58*k,r=22*k;return `${ci(x,y,P,'#5a6690')}${ci(x,y,U,'#070b24')}${pts.map(([a,b],i)=>{const d=Math.hypot(a,b)*1,id='sm'+Math.round(x+y+a*7+b*13+k*100);return `${ci(x+a*k,y+b*k,r,'#f3e7b8')}<clipPath id="${id}"><circle cx="${x+a*k}" cy="${y+b*k}" r="${r}"/></clipPath><g clip-path="url(#${id})">${ci(x,y,P,'#3a3a20','opacity=".35"')}${ci(x,y,U,d+22<=58?'#c23b1e':'#3a0f0a',d+22<=58?'':'opacity=".9"')}</g>`}).join('')}`};
const lineup=(k,y=225,lab=1)=>{const L=k==='L';return L?SU(80,y,62)+cone(80,y,62,330,40,600)+ER(330,y,40,0,1)+MN(490,y,15,0,'#d2502c')+(lab?T(80,y+100,'太阳')+T(330,y+74,'地球')+T(490,y+62,'月球'):''):SU(80,y,62)+cone(80,y,62,330,17,455)+MN(330,y,17,0,'#f3e7b8',1)+ER(490,y,46,0,1)+el(449,y,7,17,'#050a22','opacity=".45"')+el(447,y,3,5,'#050a22','opacity=".9"')+(lab?T(80,y+100,'太阳')+T(330,y+62,'月球')+T(490,y+80,'地球'):'')};
const ART={
puA:()=>sv(DAY+SU(520,80,38)+pa('M150 400q90-30 214 16l-20 14q-110-34-190-22z','#1d3a2a','opacity=".45"')+`<g transform="translate(70,190) scale(1.55)">${man({arms:[[36,60],[104,50]],c:'#ff6b6b'})}</g>`+T(430,360,'影子怎么来的？',PUR,28)),
puB:()=>sv(NIGHT+at(20,150,1.25,IC.lamp)+[176,206,234,262,304].map(y=>ln(`M150 ${y}H${y>200&&y<285?322:560}`,'#ffe066',6,'stroke-dasharray="14 10" class="flow"')).join('')+at(306,184,.8,IC.star)+T(210,70,'光沿直线传播',ORG,30)+T(420,350,'不透明的物体挡住了光',null,26)),
puC:()=>sv(NIGHT+pa('M130 230L470 80v300z','#ffe066','opacity=".35"')+at(20,150,1.2,IC.lamp)+at(210,162,.95,IC.cat)+`<rect x="440" y="50" width="140" height="350" rx="12" fill="#fff3bf"/><g style="filter:brightness(0)" opacity=".85">${at(436,150,1.12,IC.cat)}</g>`+T(280,340,'小猫')+T(510,84,'影子',PUR)),
puD:()=>sv(SPACE+SU(70,130,56)+cone(70,130,56,330,38,590)+ER(330,130,38,1)+SU(70,330,56)+cone(70,330,56,330,18,480)+MN(330,330,18)+T(470,60,'地球的影子',BLU)+T(470,390,'月球的影子',PUR)),
puE:()=>sv(NIGHT+pa('M130 230L470 90v280z','#ffe066','opacity=".3"')+at(20,150,1.2,IC.lamp)+`<g class="push">${at(220,162,.9,IC.rocket)}</g>`+arrow(200,340,330,340,ORG,10)+arrow(330,340,200,340,ORG,10)+`<rect x="440" y="50" width="140" height="350" rx="12" fill="#fff3bf"/><rect x="456" y="142" width="108" height="170" rx="10" fill="none" stroke="#e5484d" stroke-width="5" stroke-dasharray="12 9"/><g style="filter:brightness(0)" opacity=".8">${at(440,158,1,IC.rocket)}</g>`),
zoA:()=>sv(SPACE+SU(80,225,72)+cone(80,225,72,330,52,600)+ER(330,225,52,1)+T(490,120,'地球的影子',PUR,28)),
zoB:()=>sv(SPACE+SU(60,225,76)+cone(60,225,76,290,58,600)+ER(290,225,58,0,1)+T(500,225,'本影区','#32204a',28)+T(510,95,'半影区',BLU,28)+T(510,356,'半影区',BLU,28)),
zoC:()=>sv(SPACE+SU(40,150,60)+cone(40,150,60,240,46,600)+ER(240,150,46,0,1)+at(385,104,.65,IC.ufo,0,'bob')+panel(330,250,240,170,'#0b0f2c')+ci(450,325,52,'#1a2150')+T(450,400,'太阳全部被挡住','#32204a',20)+T(160,350,'本影区：完全黑暗','#32204a',28)),
zoD:()=>sv(SPACE+SU(40,150,60)+cone(40,150,60,240,46,600)+ER(240,150,46,0,1)+at(440,10,.65,IC.ufo,0,'bob')+panel(330,250,240,170,'#0b0f2c')+ECL(450,322,46,'part')+T(450,400,'太阳只剩一部分',BLU,20)+T(160,350,'半影区：半明半暗',BLU,28)),
zoE:()=>sv(SPACE+SU(40,225,60)+cone(40,225,60,240,46,600)+ER(240,225,46,0,1)+`<g class="hop">${at(400,30,.9,IC.ufo)}</g>`+arrow(450,150,450,210,ORG,10)+T(300,410,'拖动飞船，看窗口，按“报告”',PUR,28)),
orA:()=>sv(`<rect width="600" height="450" rx="26" fill="#39406e"/><rect y="250" width="600" height="200" fill="#4c5588"/>`+pa('M150 236L560 130v230L150 260z','#ffe066','opacity=".22"')+torch(140,246,1.25)+cupS(320,270,0,34,'#4dabf7')+cupS(480,270,0,15,'#ced4da')+T(110,340,'太阳',ORG,28)+T(320,370,'地球',BLU,28)+T(480,370,'月球',null,28)),
orB:()=>sv(SPACE+SU(76,225,62)+`<circle cx="400" cy="225" r="140" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" opacity=".8"/>`+ER(400,225,50,1)+MN(400,85,24,1)+arrow(330,78,290,110,ORG,8)+T(400,400,'月球绕着地球运转',null,26)),
orC:()=>sv(SPACE+lineup('L')+T(300,60,'月食：地球在中间',ORG,34)),
orD:()=>sv(NIGHT+`<g class="glow">${ci(300,170,110,'#f3e7b8','opacity=".18"')}</g>`+MN(300,170,86,1)+T(300,330,'满月：农历十五至十六',ORG,32)+T(300,394,'月食发生在满月',PUR,28)),
orE:()=>sv(SPACE+lineup('S')+T(300,50,'日食：月球在中间',ORG,34)+T(300,410,'新月：农历初一',PUR,28)),
orF:()=>sv(SPACE+SU(76,225,58)+`<circle cx="400" cy="225" r="140" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" opacity=".8"/>`+ER(400,225,48)+[20,65,110,155,200,245].map(a=>at(400+140*Math.cos(a*Math.PI/180)-25,225-140*Math.sin(a*Math.PI/180)-25,.36,IC.star)).join('')+MN(496,327,26,1)+arrow(536,310,556,258,ORG,9)),
trA:()=>sv(SPACE+shadowMap(300,225,1.6,[])+W_(300,228,'本影区','#fff',30)+W_(300,100,'半影区','#fff',28)+MN(560,150,32,1)+arrow(510,150,450,160,ORG,9)),
trB:()=>sv(SPACE+shadowMap(300,215,1.5,[[130,-8],[80,-4],[0,3],[-80,10],[-130,14]])+arrow(520,330,80,350,'#fff',5)+T(300,410,'月全食',RED,32)),
trC:()=>sv(SPACE+shadowMap(300,215,1.5,[[130,38],[82,43],[0,50],[-82,57],[-130,62]])+arrow(520,370,80,388,'#fff',5)+T(300,46,'月偏食',ORG,32)),
trD:()=>sv(SPACE+shadowMap(300,235,1.5,[[120,-88],[60,-84],[0,-81],[-60,-77],[-120,-74]])+T(300,424,'半影月食：很难看出来',BLU,30)),
trE:()=>sv(SPACE+SU(46,225,36)+ER(330,225,30)+pa('M334 195L590 202v46L334 255z','#050a22','opacity=".75"')+ln('M60 225H590','#ffe066',3,'stroke-dasharray="8 10"')+`<ellipse cx="330" cy="225" rx="190" ry="36" transform="rotate(-14 330 225)" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/>`+MN(514,179,15)+MN(146,271,15)+T(300,60,'月球的轨道稍微倾斜',ORG,30)+T(300,390,'月球从影子上面经过，没有月食',null,25)+W_(490,350,'（图中的倾斜画得比较大）','#cfd8ff',17)),
trF:()=>sv(SPACE+shadowMap(290,225,1.4,[])+ln('M20 250L580 200','#ffd43b',7,'stroke-dasharray="16 12"')+MN(550,203,31,1)+`<g class="hop">${arrow(130,190,130,110,ORG,12)}${arrow(130,290,130,370,ORG,12)}</g>`+T(440,390,'上下移动轨道',PUR,28)),
miA:()=>sv(NIGHT+`<g class="glow">${ci(300,180,120,'#ff6b3d','opacity=".2"')}</g>`+MN(300,180,96,1,'#d2502c')+T(300,350,'红月亮！',RED,38)),
miB:()=>sv(SPACE+SU(60,225,54)+ci(290,225,76,'#74c0fc','opacity=".4"')+ER(290,225,56)+[-66,66].map(d=>ln(`M110 ${225+d*.7}L290 ${225+d}`,'#fff3bf',9)+ln(`M290 ${225+d}L500 ${225+d*.22}`,'#ff5a36',9)+[[-20,d>0?70:-70],[20,d>0?76:-76],[50,d>0?60:-60]].map(([a,b])=>ln(`M290 ${225+d}l${a} ${b}`,'#4dabf7',6,'stroke-dasharray="3 11"')).join('')).join('')+MN(520,225,26,0,'#d2502c')+T(290,50,'大气层',BLU,26)+T(500,300,'红光到达月球',RED,24)),
miC:()=>sv(`<rect width="600" height="450" rx="26" fill="#fff3bf"/><rect y="330" width="600" height="120" fill="#d9a066"/>`+at(50,170,1.2,IC.milk)+jar(330,268,'#dff1ff',1.05)+[[318,190],[338,206],[326,222],[346,180]].map(([x,y])=>ci(x,y,5,'#fff','stroke="#d9c27a" stroke-width="2"')).join('')+arrow(220,170,286,176,ORG,10)+T(300,60,'奶粉 ＝ 空气中的粒子',PUR,30)+T(480,230,'清水',BLU)),
miD:()=>sv(`<rect width="600" height="450" rx="26" fill="#1c2358"/><rect y="350" width="600" height="100" fill="#5b3c22"/>`+[['#fff6d8','#fff0b0',80],['#ffd08a','#ff9a3c',210],['#c98a5a','#c23b1e',340]].map(([a,b,x],i)=>torch(120,96+i*115,.7)+ln(`M134 ${96+i*115}H400`,b,16,'opacity=".55"')+jar(260,96+i*115,a,.62)+ci(470,96+i*115,40,b)).join('')+T(470,40,'投射出来的光',null,22)+W_(262,440,'奶粉越来越多','#fff',24)),
miE:()=>sv(`<rect width="600" height="450" rx="26" fill="#1c2358"/>`+panel(40,60,230,250,'#2b3270')+MN(155,190,70,0,'#e8803a')+T(155,86,'样本',ORG)+panel(330,60,230,250,'#2b3270')+MN(445,190,70,0,'#ffe9a8')+T(445,86,'你的月亮',PUR)+at(170,315,.85,IC.milk)+at(320,315,.85,IC.jug)),
chA:()=>sv(SPACE+lineup('S')+T(300,50,'月球的影子落在地球上',ORG,30)),
chB:()=>sv(DUSK+ECL(300,140,52,'total')+at(120,270,1.05,IC.ecl)+at(330,270,1.05,IC.ecl)+T(300,420,'本影区：日全食','#32204a',30)),
chC:()=>sv(DAY+ECL(300,140,58,'part','#a9e0ff')+at(120,270,1.05,IC.ecl)+at(330,270,1.05,IC.ecl)+T(300,420,'半影区：日偏食',BLU,30)),
chD:()=>sv(SPACE+ER(300,215,180)+ci(330,190,72,'#050a22','opacity=".45"')+ci(330,190,18,'#050a22','opacity=".95"')+arrow(480,60,350,176,'#fff',6)+T(480,46,'本影区','#32204a',26)+arrow(120,60,280,150,'#fff',6)+T(120,46,'半影区',BLU,26)+T(300,424,'影子很小，只盖住一部分地区',PUR,26)),
chE:()=>sv(`<rect width="600" height="450" rx="26" fill="#4dabf7"/>`+pa('M60 120q90-60 170 0 60 80-30 130-120 30-160-40zM360 260q110-50 190 30 10 90-90 110-120-20-100-140z','#69db7c')+ci(330,210,120,'#050a22','opacity=".4"')+ci(330,210,38,'#050a22','opacity=".9"')+arrow(400,210,540,190,ORG,11)+at(150,170,1,IC.plane,0,'bob')+T(300,50,'跟着影子飞！',PUR,34)),
snA:()=>sv(DAY.replace('#a9e0ff','#6b8fd6')+pa('M90 380L540 60M90 380L470 220','none')+ln('M80 372L395 78M112 372L545 192','#fff',4,'stroke-dasharray="6 10"')+SU(470,136,76)+MN(265,250,26,1)+at(30,310,.9,IC.kid)+T(470,250,'很大，很远',ORG)+T(330,320,'比较小，比较近',PUR)+T(200,60,'看起来差不多大',null,28)),
snB:()=>sv(`<rect width="600" height="450" rx="26" fill="#10132e"/>`+STARS(20,600,450)+ECL(280,220,88,'total')+arrow(500,110,398,170,ORG,9)+T(500,84,'日冕',ORG,32)+T(290,424,'日全食',RED,32)),
snC:()=>sv(`<rect width="600" height="450" rx="26" fill="#2b3a7a"/>`+ECL(300,200,110,'part')+T(300,410,'日偏食',ORG,34)),
snD:()=>sv(`<rect width="600" height="450" rx="26" fill="#10132e"/>`+ECL(300,130,84,'ring')+SU(70,330,34,0)+MN(290,330,13)+ER(520,330,28)+arrow(340,378,490,378,'#ffd43b',6)+arrow(490,378,340,378,'#ffd43b',6)+T(415,416,'月球比较远',BLU,24)+T(300,260,'日环食',ORG,30)),
snE:()=>sv(`<rect width="600" height="450" rx="26" fill="#2b3a7a"/>`+SU(260,200,92,0)+`<g class="push">${ci(340,170,90,'#10132e')}</g>`+arrow(120,350,60,350,ORG,11)+arrow(400,350,460,350,ORG,11)+T(260,350,'左右移动')+panel(480,70,90,220,'#fff')+W_(525,110,'近','#32204a',28)+W_(525,272,'远','#32204a',28)+ln('M525 128v108','#adb5bd',10)+ci(525,170,16,ORG)+T(300,415,'按“拍照”！',RED,28)),
guA:()=>sv(DAY+SU(460,110,60,0)+ln('M400 160L290 230M420 190L300 262','#ffb300',9,'stroke-dasharray="14 10" class="flow"')+at(110,180,1.7,IC.bare)+X_(420,330,40)+T(420,410,'别用肉眼直视太阳！',RED,26)),
guB:()=>sv(DAY+panel(30,60,260,300)+panel(310,60,260,300)+at(75,90,1.2,IC.sung)+at(355,90,1.2,IC.tele)+T(160,300,'太阳眼镜')+T(440,300,'普通望远镜')+X_(160,390,24)+X_(440,390,24)),
guC:()=>sv(DAY+ECL(470,100,46,'part','#a9e0ff')+at(90,120,1.9,IC.ecl)+OK_(440,280,44)+T(440,370,'日食眼镜',GRN,32)),
guD:()=>sv(DAY+SU(520,70,36,0)+ln('M480 100L250 250','#ffb300',7,'stroke-dasharray="12 9" class="flow"')+`<rect x="280" y="150" width="20" height="120" fill="#8a5a3a" transform="rotate(32 290 210)"/>`+at(30,190,1.5,IC.proj)+OK_(430,280,40)+T(430,370,'看纸上的影像',GRN,30)),
guE:()=>sv(DAY+ECL(300,80,42,'part','#a9e0ff')+at(40,190,1.1,IC.bare)+at(230,190,1.1,IC.proj)+at(420,190,1.1,IC.sung)+`<g class="hop">${specs(120,170,.7)}${specs(498,170,.7)}</g>`+T(300,410,'点一点，丢眼镜！',PUR,32)),
swA:()=>sv(SPACE+MN(150,190,84,1)+SU(450,190,74)+TX(300,212,'VS',60,'#ffd43b')+T(170,350,'月食',PUR,34)+T(430,350,'日食',ORG,34)),
swB:()=>sv(NIGHT+MN(110,110,56,1,'#d2502c')+[['夜晚',96],['满月',166],['地球在中间',236]].map(([s,y])=>T(390,y,s,PUR,34)).join('')+sm(SU(40,60,30,0)+ER(170,60,24)+MN(262,60,11,0,'#d2502c'),150,300,1)+T(110,210,'月食',null,30)),
swC:()=>sv(DAY+ECL(110,110,54,'part','#a9e0ff')+[['白天',96],['新月',166],['月球在中间',236]].map(([s,y])=>T(390,y,s,ORG,34)).join('')+panel(130,300,340,120,'#14194a')+sm(SU(60,60,30,0)+MN(180,60,11)+ER(280,60,24),130,300,1)+T(110,220,'日食',null,30)),
swD:()=>sv(SPACE+shadowMap(160,150,1.05,[[0,4]])+ER(440,150,105)+ci(450,140,40,'#050a22','opacity=".45"')+ci(450,140,10,'#050a22')+T(160,300,'月全食',PUR,30)+T(160,356,'可以多过1小时',null,26)+T(440,300,'日全食',ORG,30)+T(440,356,'短短几分钟',null,26)),
swE:()=>sv(SPACE+ln('M20 170H580','#ffe066',6,'stroke-dasharray="14 12" class="flow"')+SU(90,170,56)+ER(330,170,40,1)+MN(500,170,24,1)+T(300,310,'三个天体排成直线',GRN,32)+T(300,380,'光沿直线传播',ORG,32)),
swF:()=>sv(SPACE+`<g class="bob">${panel(200,130,200,220,'#fff')}${at(230,160,1,IC.corZ)}</g>`+arrow(180,240,90,240,PUR,13)+arrow(420,240,510,240,ORG,13)+arrow(300,116,300,60,GRN,13)+T(80,300,'月食',PUR,30)+T(520,300,'日食',ORG,30)+T(440,50,'两个都对',GRN,28)),
stA:()=>sv(SPACE+MN(470,90,64,1)+ER(130,560,220)+`<g class="hop">${rk(180,240,1.3)}</g>`+ln('M210 150Q300 70 390 80','#ffd43b',6,'stroke-dasharray="4 16"')+T(420,340,'飞上月球！',ORG,34)),
stB:()=>sv(SPACE+ln('M60 40H540','#ffd43b',14)+`<g class="chase1">${ln('M260 46v70','#adb5bd',5)}<rect x="205" y="116" width="110" height="60" rx="8" fill="#74c0fc"/></g>`+`<rect x="225" y="330" width="110" height="60" rx="8" fill="#ff8787"/><rect x="225" y="270" width="110" height="60" rx="8" fill="#ffd43b"/><rect x="170" y="390" width="220" height="60" fill="#868e96"/>`+arrow(280,196,280,252,ORG,10)+T(470,290,'看准再放！',PUR,28)),
stC:()=>sv(SPACE+MN(480,90,60,1)+[0,1,2,3,4].map(i=>`<rect x="150" y="${350-i*56}" width="100" height="56" rx="6" fill="${['#ff8787','#ffd43b','#74c0fc','#63e6be','#b197fc'][i]}"/>`).join('')+pa('M150 126q50-90 100 0z','#e5484d')+pa('M150 350l-40 60h40zM250 350l40 60h-40z','#e5484d')+OK_(380,280,50)+T(400,390,'整整齐齐！',GRN,32))
};
const X_=(x,y,r)=>ln(`M${x-r} ${y-r}l${r*2} ${r*2}M${x+r} ${y-r}l${-r*2} ${r*2}`,RED,r*.55),OK_=(x,y,r)=>ln(`M${x-r} ${y}l${r*.7} ${r*.7} ${r*1.2}-${r*1.4}`,'#12b886',r*.55);
const ship=()=>svg('0 0 460 330',`${el(230,306,216,22,'#0002')}${sm(SU(0,0,50),70,110,1)}${sm(MN(0,0,38,1,'#f0a070'),396,96,1)}<g transform="translate(142,64) scale(.98)">${robotIn}</g>${at(20,220,.75,IC.globeF,0,'bob')}${at(340,210,.75,IC.ufo,-20,'bob')}`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS};
