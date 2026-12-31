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

// 迷你飞船
const ship=()=>svg('0 0 420 330',`<g class="float">
${pa('M352 168l66-40v110z','#ffe28a','opacity=".45" class="beam"')}
<g transform="translate(108,2) scale(.86)">${robotIn}</g>
${pa('M74 172a120 120 0 0 1 240 0z','#cdf5ff','opacity=".28"')}${ln('M74 172a120 120 0 0 1 240 0','#fff',6,'opacity=".9"')}${ln('M100 138q14-44 52-62','#fff',9,'opacity=".8"')}
${pa('M24 172h330q14 4 10 26-18 92-150 94h-52Q56 290 26 216q-8-30-2-44z','#ff6f61')}
${pa('M24 172h330q14 4 10 26l-1 6H26q-6-18-2-32z','#ffc93c')}
${pa('M40 240q40 50 122 52h52q100-2 136-58-50 34-160 32-90 0-150-26z','#c93b52','opacity=".7"')}
${[110,194,278].map(x=>`<circle cx="${x}" cy="230" r="21" fill="#fff"/><circle cx="${x}" cy="230" r="14" fill="url(#gW)"/>`).join('')}
<circle cx="356" cy="182" r="15" fill="#fff8d6" stroke="#fff" stroke-width="5"/>
<g class="prop">${el(14,196,8,30,'#ffe28a')}${el(14,248,8,26,'#f7b94c')}</g></g>`,'class="ship"');

// 小人：关节坐标画出姿势
function fig(o){const c=o.c||'#ff7a59',l=(p,k,w)=>ln('M'+p.map(q=>q.join(' ')).join('L'),k,w);
 const n=o.neck,h=o.hip,hd=o.head||[n[0],n[1]-26];
 return `${(o.legs||[]).map((p,i)=>l([h,...p],i?'#3d4f8f':'#2f3d73',13)).join('')}${o.arms&&o.arms[0]?l([[n[0],n[1]+8],...o.arms[0]],'#eda880',9):''}${l([[n[0],n[1]+8],h],c,26)}${o.arms&&o.arms[1]?l([[n[0],n[1]+8],...o.arms[1]],'#ffcfa8',9):''}
<circle cx="${hd[0]}" cy="${hd[1]}" r="20" fill="#ffd9bd"/><path d="M${hd[0]-20} ${hd[1]}a20 20 0 0 1 40 0q-10-10-20-9t-20 9z" fill="#4a2c3a"/><circle cx="${hd[0]+6}" cy="${hd[1]+3}" r="2.6" fill="#2b2440"/><circle cx="${hd[0]-5}" cy="${hd[1]+3}" r="2.6" fill="#2b2440"/>${ln(`M${hd[0]-4} ${hd[1]+10}q5 4 9 0`,'#c0474f',2.5)}`}
const bub=(t,c)=>`<circle cx="70" cy="70" r="52" fill="${c}"/><circle cx="52" cy="50" r="13" fill="#fff" opacity=".5"/><text x="70" y="84" text-anchor="middle" font-size="38" font-weight="800" fill="#fff" font-family="Arial,sans-serif">${t}</text>`;

const P=(id,name,inner)=>`<g class="part" data-p="${id}" data-n="${name}">${inner}</g>`;
const at=(x,y,s,inner,r=0)=>`<g transform="translate(${x},${y}) scale(${s}) rotate(${r},70,70)">${inner}</g>`;
const eyes=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><circle cx="-9" r="5.500" fill="#2b2440"/><circle cx="9" r="5.500" fill="#2b2440"/><circle cx="-7" cy="-2" r="2" fill="#fff"/><circle cx="11" cy="-2" r="2" fill="#fff"/>${ln('M-5 9q5 6 10 0','#2b2440',3)}</g>`;
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n,i)).join('');
const rod=(x,y,r,c,d)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-30" y="-13" width="60" height="26" rx="13" fill="${d}"/><rect x="-30" y="-13" width="60" height="19" rx="9.500" fill="${c}"/>${ln('M-18-6h20','#fff',4,'opacity=".7"')}</g>`;
const corona=(c,d,k)=>ring(12,a=>`<g transform="rotate(${a} 70 70)">${ln('M70 32V20',d,5)}<circle cx="70" cy="16" r="7" fill="${k}"/></g>`)+`<circle cx="70" cy="70" r="40" fill="${d}"/><circle cx="67" cy="66" r="36" fill="${c}"/>${el(54,50,11,7,'#fff','opacity=".55" transform="rotate(-30 54 50)"')}${eyes(70,72)}`;
const paramIn=(face=1)=>`${ring(26,a=>{const r=a*Math.PI/180,x=70+Math.cos(r)*56,y=70+Math.sin(r)*32;return ln(`M${x} ${y}l${Math.cos(r)*10+4} ${Math.sin(r)*11}`,'#7cc4f5',3.500)})}<path d="M14 70c0-24 28-34 58-32 32 0 56 12 56 32s-26 32-58 32C40 104 14 94 14 70z" fill="#1c7ed6"/><path d="M19 68c2-20 26-27 53-25 28 0 50 9 51 25s-24 25-52 25-52-9-52-25z" fill="#74c0fc"/>${el(58,74,14,10,'#4c6ef5')}<circle cx="34" cy="62" r="7" fill="#d0ebff"/><circle cx="82" cy="84" r="5" fill="#d0ebff"/>${face?eyes(100,64,.8):''}`;
const mouldSpots=(a)=>a.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7d5d"/><circle cx="${x-r*.2}" cy="${y-r*.2}" r="${r*.6}" fill="#9fc7a6"/>`).join('');
const slice=(spots='')=>`<path d="M22 46q-6-28 24-28h48q30 0 24 28-4 8-6 10v58q0 8-8 8H36q-8 0-8-8V56q-2-2-6-10z" fill="#b9763f"/><path d="M31 46q-6-20 16-20h46q22 0 16 20-4 7-6 8v54q0 5-5 5H42q-5 0-5-5V54q-2-1-6-8z" fill="#ffe3b3"/>${[[52,60],[84,48],[68,84],[90,94],[50,100]].map(([x,y])=>el(x,y,5,3.500,'#f0c386')).join('')}${spots}`;
const jar=(fill,label='')=>`<rect x="34" y="34" width="72" height="92" rx="14" fill="#e7f5ff"/><path d="M40 58h60v52q0 10-10 10H50q-10 0-10-10z" fill="${fill}"/><rect x="30" y="18" width="80" height="20" rx="7" fill="#ff922b"/>${ln('M46 48v56','#fff',5,'opacity=".8"')}${label}`;
const kid=(o={})=>`<path d="M24 136q0-38 46-38t46 38z" fill="${o.c||'#4dabf7'}"/><circle cx="70" cy="62" r="42" fill="${o.skin||'#ffd9bd'}"/><path d="M27 62a43 43 0 0 1 86 0q-14-22-42-20T27 62z" fill="#4a2c3a"/>${o.eye||'<circle cx="54" cy="66" r="5" fill="#2b2440"/><circle cx="86" cy="66" r="5" fill="#2b2440"/>'}${o.m||ln('M58 82q12 10 24 0','#c0474f',4)}<circle cx="42" cy="78" r="6" fill="#ff9d95" opacity=".7"/><circle cx="98" cy="78" r="6" fill="#ff9d95" opacity=".7"/>${o.x||''}`;
const sad=ln('M56 88q14-12 28 0','#c0474f',4);
const tiny=(x,y,c='#69a83c')=>`<g transform="translate(${x},${y})">${ring(6,a=>`<g transform="rotate(${a})">${ln('M6 0h6',c,3)}</g>`)}<circle r="8" fill="${c}"/><circle cx="-3" cy="-1" r="1.600" fill="#fff"/><circle cx="3" cy="-1" r="1.600" fill="#fff"/></g>`;
const shoe=(x='')=>`<path d="M20 58q22 10 40-8 16 26 48 30 18 4 16 24H20q-6-24 0-46z" fill="#8b5a3c"/><path d="M16 102h110v12q0 4-4 4H20q-4 0-4-4z" fill="#4a2f22"/>${ln('M58 64l10-8M68 73l10-8M80 80l8-8','#fff',4)}${x}`;
const plant=(s=1)=>`<g transform="translate(70,92) scale(${s})">${ln('M0 0V-54','#2b8a3e',7)}${pa('M0-26q-34 2-40-26 34-6 40 26z','#51cf66')}${pa('M0-40q34 2 42-26-36-6-42 26z','#40c057')}${pa('M0-54q-14-14 0-32 14 18 0 32z','#69db7c')}</g>`;
const soil=(c='#8d5b3a')=>pa('M8 92h124v30q0 8-8 8H16q-8 0-8-8z',c)+pa('M8 92q16-8 31 0t31 0 31 0 31 0v10H8z','#a9714a');
const dots=c=>[[28,112],[56,118],[88,112],[114,120],[42,104],[102,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join('');
const roots=ln('M70 92v26M70 100l-20 18M70 100l20 18M70 108l-8 16M70 108l9 16','#e8c39a',4);
const leafDead=(x,y,r)=>`<g transform="translate(${x},${y}) rotate(${r})">${pa('M-22 0q22-20 44 0-22 20-44 0z','#d9822b')}${ln('M-26 0h44','#9c5514',3)}</g>`;
const yeastCells=n=>{const r={1:46,2:33,4:27,8:19,16:14,32:10,64:7.500}[n]||8;return Array.from({length:n},(_,i)=>{const a=i*2.39996,q=n===1?0:n===2?30:n===4?38:68*Math.sqrt((i+.5)/n),b=n===2?i*Math.PI:n===4?i*Math.PI/2+.7:a;return `<g transform="translate(${100+Math.cos(b)*q},${100+Math.sin(b)*q})">${el(0,0,r,r*.9,'#c98f2b')}${el(-r*.06,-r*.08,r*.88,r*.76,'#ffe08a')}${n<=8?eyes(0,-r*.06,r/34):`<circle r="${r*.25}" fill="#c98f2b"/>`}</g>`}).join('')};
const co2=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><circle r="19" fill="#fff" opacity=".9"/><text y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#5f6b85" font-family="Arial,sans-serif">CO₂</text></g>`;
const doughIn=s=>`<g transform="translate(150,196) scale(${s}) translate(-150,-196)">${pa('M62 196c-18-60 34-104 88-104s106 44 88 104q-88 16-176 0z','#e3b478')}${pa('M68 188c-12-52 34-88 82-88s92 34 82 82q-80 16-164 6z','#ffe5b8')}${eyes(150,130,1.700)}${[[100,140],[204,150],[126,122],[182,120]].map(([x,y])=>el(x,y,8,5,'#eec58c')).join('')}</g>`;
const bowl=pa('M34 186h232q-6 66-74 66h-84q-68 0-74-66z','#4dabf7')+pa('M28 176h244v18q0 6-6 6H34q-6 0-6-6z','#74c0fc');
// 实验瓶：up 为 true 时气球胀起来
const CON={'酵母菌':'#c98f2b','白糖':'#fff','温水':'#74c0fc','冰水':'#a5d8ff','很多白醋':'#fff3bf','没有水':0,'没有白糖':0};
function bottle(list,up){const water=list.find(x=>/水|醋/.test(x)&&!/没有/.test(x)),c=water?CON[water]:0;
 return svg('0 0 220 330',`<g class="balloon ${up?'up':''}">${up?`<path d="M110 128c-46-14-66-44-66-72 0-34 30-52 66-52s66 18 66 52c0 28-20 58-66 72z" fill="#ff6b81"/>${el(82,40,12,20,'#fff','opacity=".55" transform="rotate(24 82 40)"')}${eyes(110,62,1.500)}`:`<path d="M98 128c0-20-24-22-34-8-10 16 4 34 14 26M98 128h24v-14q-14-10-24 14z" fill="#ff6b81"/>${ln('M100 126q-10-16-26-8','#c92a4b',4)}`}</g>
 <path d="M92 126h36v34q42 14 42 54v90q0 18-18 18H68q-18 0-18-18v-90q0-40 42-54z" fill="#e7f5ff" stroke="#adcdea" stroke-width="5"/>${c?`<path d="M54 226q14-8 28 0t28 0 28 0 28 0v76q0 16-16 16H70q-16 0-16-16z" fill="${c}"/>`:''}
 ${list.includes('冰水')?'<rect x="70" y="222" width="26" height="24" rx="5" fill="#fff" opacity=".9" transform="rotate(12 83 234)"/><rect x="122" y="226" width="26" height="24" rx="5" fill="#fff" opacity=".9" transform="rotate(-14 135 238)"/>':''}
 ${[[78,300],[100,306],[124,302],[144,306],[112,292],[90,290]].map(([x,y])=>el(x,y,8,6,'#c98f2b')).join('')}${list.includes('白糖')?[[72,310],[92,314],[116,314],[136,312],[132,292]].map(([x,y])=>`<rect x="${x-4}" y="${y-4}" width="9" height="9" rx="2" fill="#fff" stroke="#c9d6e4" stroke-width="1.500"/>`).join(''):''}
 ${up?[[82,270],[112,250],[138,272],[100,232]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff" opacity=".85"/>`).join(''):''}<rect x="88" y="118" width="44" height="14" rx="7" fill="#c92a4b"/>${ln('M66 220v64','#fff',6,'opacity=".8"')}`)}

const IC={
shield:`<path d="M70 12l48 16v36q0 42-48 64-48-22-48-64V28z" fill="#12a594"/><path d="M70 12l48 16v36q0 42-48 64z" fill="#0c7f72"/>${ln('M46 70l18 18 32-36','#fff',11)}`,
heart:`<path d="M70 122C10 82 14 30 46 28q16 0 24 18 8-18 24-18c32 2 36 54-24 94z" fill="#e5484d"/><path d="M104 32c24 14 16 56-34 90 60-40 56-86 34-90z" fill="#b92d3b"/>${ln('M34 50q2-10 12-12','#fff',7,'opacity=".7"')}${ln('M24 78h24l8-16 12 32 10-20 6 4h30','#fff',5)}`,
/* 细菌 */
vibrio:[[44,48,-20],[92,60,30],[60,98,10]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})">${ln('M22 8q14 10 24 0','#c2571a',3.500)}${ln('M-22 10Q0-20 22 8','#c2571a',19)}${ln('M-22 8Q0-20 21 6','#ff922b',13)}</g>`).join(''),
pneumo:[[30,96],[52,78],[74,62],[98,48]].map(([x,y],i)=>`<circle cx="${x+3}" cy="${y+3}" r="17" fill="#b02a4a"/><circle cx="${x}" cy="${y}" r="16" fill="#ff8787"/>${el(x-5,y-6,5,3.500,'#fff','opacity=".7"')}`).join(''),
lacto:rod(48,42,-25,'#ffa94d','#d9630f')+rod(92,70,20,'#ffa94d','#d9630f')+rod(50,100,-8,'#ffa94d','#d9630f'),
rhizo:ln('M8 20q50 20 60 50t60 50','#e8c39a',12)+[[44,42],[78,82],[104,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="21" fill="#c2571a"/><circle cx="${x-2}" cy="${y-2}" r="17" fill="#ffc078"/>`).join('')+eyes(76,80,.8),
methano:`${rod(70,92,0,'#69db7c','#2b8a3e')}<g transform="translate(70,40)">${pa('M0-30c4 16 22 22 18 42-2 12-10 18-18 18s-18-6-18-18c0-10 8-14 8-22 4 2 6 6 6 10 4-8 6-18 4-30z','#339af0')}${pa('M0 0c2 8 9 10 8 18-1 6-4 9-8 9s-8-3-8-9c0-6 6-10 8-18z','#d0ebff')}</g>`,
/* 真菌 */
yeast:`${el(58,78,42,38,'#c98f2b')}${el(56,75,38,33,'#ffe08a')}${el(102,46,24,22,'#c98f2b')}${el(100,44,20,18,'#ffe08a')}${el(112,104,14,13,'#c98f2b')}${el(111,103,11,10,'#ffe08a')}${eyes(56,76,1.100)}`,
mucor:ln('M16 122q30-10 54 0t56-2M40 120V62M72 120V40M104 120V70','#cdb4ea',7)+[[40,50,17],[72,28,20],[104,58,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#5b3a94"/><circle cx="${x-4}" cy="${y-4}" r="${r*.55}" fill="#9c72d6"/>`).join('')+eyes(72,30,.65),
asper:ln('M70 128V66','#c3e0c0',11)+ring(9,(a,i)=>`<g transform="translate(70,58) rotate(${-120+i*30})">${ln('M0-14V-24','#c3e0c0',6)}${[30,39,47].map((y,j)=>`<circle cy="${-y}" r="${6-j*.8}" fill="${j%2?'#4f9d8f':'#2f7d70'}"/>`).join('')}</g>`)+`<circle cx="70" cy="58" r="19" fill="#74b8a8"/>${eyes(70,57,.8)}`,
penic:ln('M70 130V84M70 96L42 66M70 90V58M70 96l28-30','#c3d9f0',9)+[42,70,98].map((x,i)=>[0,1,2,3].map(j=>`<circle cx="${x+(i-1)*j*4}" cy="${[56,48,56][i]-j*12}" r="${8-j*.7}" fill="${j%2?'#4dabf7':'#1c7ed6'}"/>`).join('')).join(''),
mush:`<path d="M54 78h32v34q0 16-16 16t-16-16z" fill="#fff3dc"/><path d="M12 80q2-56 58-56t58 56q-58 14-116 0z" fill="#e5484d"/>${[[44,50,9],[76,40,11],[100,62,8],[66,68,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}${eyes(70,102,.75)}`,
muer:`<path d="M16 86c-8-30 22-36 30-24 6-26 48-28 52-2 26-6 36 26 18 40-8 22-88 24-100-14z" fill="#3a2a35"/>${ln('M34 82q16-16 26 2 14-22 32-2M52 100q20-12 38 0','#7a5b6c',6)}`,
lingzhi:`${ln('M74 128q-8-24 0-48','#7a3a1e',13)}<path d="M12 76q8-40 60-40t56 40q-56 20-116 0z" fill="#a8431f"/><path d="M26 68q12-22 46-22t42 22q-42 12-88 0z" fill="#d9702f"/><path d="M42 62q12-10 30-10t28 10q-28 7-58 0z" fill="#ffc078"/>`,
/* 病毒 */
covid:corona('#ff8787','#c92a4b','#ffd43b'),flu:corona('#b197fc','#6741d9','#63e6be'),
tmv:[[42,54,-28],[92,84,-28]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-11" y="-46" width="22" height="92" rx="5" fill="#a61e6b"/>${[-40,-30,-20,-10,0,10,20,30].map(k=>`<rect x="-13" y="${k}" width="26" height="8" rx="4" fill="#f783ac"/>`).join('')}</g>`).join(''),
/* 原生动物 */
param:paramIn(),
amoeba:`<path class="ooze" d="M66 18c14-2 16 16 26 18s26-8 32 4-10 18-10 30 14 20 6 32-24 0-36 6-16 22-30 16 0-22-8-32-26-2-32-16 16-14 22-24 14-32 30-34z" fill="#c2255c"/><path d="M66 25c10-2 12 14 24 17s22-7 27 1-9 16-9 27 11 17 5 25-20-1-33 5-14 18-23 14 2-20-8-31-23-4-27-13 13-12 20-22 14-21 24-23z" fill="#faa2c1"/>${el(80,82,14,12,'#a61e4d')}<circle cx="96" cy="58" r="6" fill="#fff0f6"/><circle cx="50" cy="82" r="5" fill="#fff0f6"/>${eyes(68,56)}`,
euglena:`${ln('M112 44q14-6 10-20 14 2 10-14','#2b8a3e',4)}<path d="M10 112q18-50 60-76 40-16 50 8 0 34-46 54-34 14-64 14z" fill="#2b8a3e"/><path d="M20 106q18-42 54-64 32-12 38 4 0 26-40 46-26 12-52 14z" fill="#8ce99a"/>${[[50,86],[68,68],[84,78],[62,90]].map(([x,y])=>el(x,y,7,4.500,'#37a34a','transform="rotate(-35 '+x+' '+y+')"')).join('')}<circle cx="104" cy="44" r="5" fill="#e03131"/>${eyes(88,54,.7)}`,
/* 藻类 */
spiro:[34,70,106].map((x,i)=>`<rect x="${x-14}" y="10" width="28" height="120" rx="8" fill="#d3f9d8" stroke="#40c057" stroke-width="3"/>${ln(`M${x} 18q18 12 0 24t0 24 0 24 0 24`,'#2f9e44',6)}${ln(`M${x-13} 50h26M${x-13} 90h26`,'#40c057',3)}`).join(''),
noct:`<circle cx="70" cy="70" r="58" fill="#15aabf" opacity=".25"/><circle cx="70" cy="70" r="46" fill="#22b8cf"/><circle cx="68" cy="67" r="40" fill="#99e9f2"/>${ln('M70 70L38 46M70 70l34-24M70 70l-10 36M70 70l30 24','#e3fafc',4)}${ln('M92 104q8 20 26 14','#0c8599',6)}<circle cx="70" cy="70" r="13" fill="#0c8599"/>${eyes(70,94,.8)}`,
phyto:ring(8,a=>`<g transform="translate(46,48) rotate(${a})">${ln('M20 0h10','#2f9e44',4)}</g>`)+`<circle cx="46" cy="48" r="23" fill="#2f9e44"/><circle cx="45" cy="46" r="18" fill="#8ce99a"/><path d="M78 96q24-34 52-10-20 34-52 10z" fill="#5c940d"/><path d="M84 94q20-22 40-8-16 22-40 8z" fill="#c0eb75"/>${[96,108].map(x=>ln(`M${x} 84v18`,'#5c940d',3)).join('')}<rect x="24" y="92" width="34" height="34" rx="9" fill="#2b8a3e"/><rect x="29" y="97" width="24" height="24" rx="6" fill="#69db7c"/>${eyes(45,46,.7)}`,
/* 守护与捣蛋 */
germ:tiny(0,0).replace('translate(0,0)','translate(70,70) scale(4)'),
washI:`${ln('M70 8v26M44 14h52','#adb5bd',12)}${ln('M70 44v24','#74c0fc',11,'class="flow" stroke-dasharray="8 12"')}${ln('M22 96q24-26 50-12l34 8M118 84q-20-18-44-4','#ffcfa8',22)}${[[40,72,10],[100,62,12],[58,112,9],[92,112,11],[118,108,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e7f5ff" stroke="#a5d8ff" stroke-width="2"/>`).join('')}`,
maskI:kid({m:'',x:`<path d="M44 74q26-10 52 0v18q-26 20-52 0z" fill="#e7f5ff" stroke="#74c0fc" stroke-width="3"/>${ln('M44 78L29 68M96 78l15-10','#74c0fc',3)}${ln('M52 84h36','#a5d8ff',3)}`}),
coverI:kid({c:'#ffa94d',m:'',eye:ln('M48 66l12 4M92 66l-12 4','#2b2440',5),x:`${ln('M14 128L60 88l34 4','#ffa94d',24)}<path d="M54 78h38l6 24-44 4z" fill="#fff"/>`}),
brushI:kid({c:'#63e6be',m:`<path d="M52 78q18-6 36 0-2 18-18 18t-18-18z" fill="#fff" stroke="#c0474f" stroke-width="3"/>`,x:`${ln('M78 88l46 18','#4dabf7',8)}<rect x="66" y="74" width="20" height="12" rx="3" fill="#e7f5ff" transform="rotate(20 76 80)"/>${[[60,98],[82,100],[70,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#e7f5ff"/>`).join('')}`}),
nobrushI:kid({c:'#868e96',eye:ln('M48 66h12M80 66h12','#2b2440',5),m:`<path d="M50 78q20-6 40 0-2 20-20 20t-20-20z" fill="#7d2438"/><path d="M54 78h32v8H54z" fill="#ffe8a3"/>`,x:tiny(58,96)+tiny(88,94)+ln('M108 18h12l-12 14h12','#fff',4)}),
fridgeI:`<rect x="28" y="8" width="84" height="122" rx="12" fill="#a5d8ff"/><rect x="34" y="14" width="72" height="36" rx="7" fill="#e7f5ff"/><rect x="34" y="56" width="72" height="68" rx="7" fill="#e7f5ff"/>${ln('M44 24v16M44 66v26','#4dabf7',6)}${ln('M78 22v20M69 27l18 10M87 27l-18 10','#4dabf7',3.500)}<circle cx="70" cy="106" r="11" fill="#ff6b6b"/><path d="M84 116q0-26 14-26v26z" fill="#ffd43b"/>`,
sunI:`<circle cx="104" cy="30" r="17" fill="#ffc93c"/>${ring(8,a=>`<g transform="rotate(${a} 104 30)">${ln('M104 6V1','#ffc93c',5)}</g>`)}<g transform="translate(0,16) scale(.88)">${shoe()}</g>`,
eatmouldI:kid({c:'#868e96',m:'<ellipse cx="70" cy="86" rx="12" ry="9" fill="#7d2438"/>',x:`<g transform="translate(60,70) scale(.5)">${slice(mouldSpots([[56,56,12],[88,80,14],[56,98,10]]))}</g>`}),
dirtyI:`<circle cx="70" cy="96" r="40" fill="#fff"/><circle cx="70" cy="96" r="30" fill="#e9f0f7"/>${el(70,96,22,14,'#ffa94d')}${ln('M8 34q36 4 54 48M132 34q-36 4-54 48','#e0a37c',20)}${tiny(30,46)}${tiny(108,46)}${tiny(50,66)}`,
sneezeI:`<g transform="translate(-22,14) scale(.86)">${kid({c:'#868e96',eye:ln('M48 62l12 6M92 62l-12 6','#2b2440',5),m:'<ellipse cx="80" cy="86" rx="13" ry="11" fill="#7d2438"/>'})}</g>${[[88,74],[104,62],[104,92],[122,74],[124,104]].map(([x,y],i)=>i%2?tiny(x,y):`<circle cx="${x}" cy="${y}" r="6" fill="#74c0fc"/>`).join('')}`,
wetshoeI:`<rect x="8" y="6" width="124" height="128" rx="8" fill="#a9714a"/><rect x="16" y="14" width="108" height="112" fill="#5c3a26"/><g transform="translate(20,30) scale(.72)">${shoe(mouldSpots([[44,78,9],[86,92,8]]))}</g>${[[34,34],[70,28],[104,38]].map(([x,y])=>pa(`M${x} ${y}q8 12 0 16-8-4 0-16z`,'#74c0fc')).join('')}`,
/* 益处 */
breadI:`${el(48,84,40,32,'#c77f3c')}${el(46,78,36,26,'#f0ac5f')}${ln('M30 70l12 14M46 64l12 14','#ffe3b3',6)}${el(98,58,34,28,'#e9ecef')}${el(96,54,31,24,'#fff')}${ln('M94 40q6 8 0 16','#dee2e6',4)}`,
yogurtI:`<path d="M12 48h54l-7 68q-1 8-9 8H28q-8 0-9-8z" fill="#fff"/><path d="M12 48h54l-2 18H14z" fill="#f783ac"/>${el(39,48,28,8,'#fff5f7')}<g transform="translate(50,14) scale(.82)">${jar('#ffe066',`${[[56,74],[82,82],[60,100],[84,106]].map(([x,y])=>el(x,y,10,6,'#69db7c')).join('')}`)}</g>`,
beanI:soil()+plant(.95)+roots+[[52,114],[88,114],[70,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#ffc078" stroke="#c2571a" stroke-width="2"/>`).join(''),
gasI:`<rect x="14" y="88" width="112" height="38" rx="10" fill="#495057"/><circle cx="40" cy="108" r="8" fill="#ced4da"/><circle cx="100" cy="108" r="8" fill="#ced4da"/><rect x="36" y="78" width="68" height="10" rx="4" fill="#868e96"/>${[48,70,92].map((x,i)=>`<g transform="translate(${x},${i%2?46:54}) scale(${i%2?1:.8})">${pa('M0-32c4 18 16 24 14 44-2 12-8 16-14 16s-14-4-14-16c0-16 12-24 14-44z','#339af0')}${pa('M0 2c1 8 6 10 5 18-1 4-3 6-5 6s-5-2-5-6c0-8 4-10 5-18z','#d0ebff')}</g>`).join('')}`,
pillI:`<g transform="rotate(-35 56 60)"><rect x="8" y="42" width="92" height="36" rx="18" fill="#fff"/><path d="M54 42h28a18 18 0 0 1 0 36H54z" fill="#ff6b6b"/></g><circle cx="98" cy="98" r="24" fill="#ffe8cc"/>${ln('M84 98h28','#fd9a4a',5)}${ln('M26 74q4-14 16-22','#ced4da',5)}`,
vaccI:`<g transform="rotate(45 70 70)"><rect x="50" y="30" width="40" height="66" rx="6" fill="#e7f5ff" stroke="#74a9d8" stroke-width="4"/><rect x="54" y="56" width="32" height="36" fill="#38d9a9"/>${ln('M70 98v34','#868e96',4)}${ln('M70 30V6M52 6h36','#74a9d8',7)}${ln('M50 44h12M50 58h12M50 72h12','#74a9d8',3)}</g>`,
waterI:`<path d="M70 10q46 54 46 80a46 40 0 0 1-92 0q0-26 46-80z" fill="#339af0"/><path d="M66 32q34 42 34 58a32 28 0 0 1-60 8z" fill="#74c0fc"/>${eyes(70,88,1.200)}`,
oilI:`${pa('M4 60q17-12 33 0t33 0 33 0 33 0v66H4z','#339af0')}${pa('M22 60q30-18 66 0t30 8q-20 24-54 14T22 60z','#343a40')}${rod(52,96,-14,'#ffa94d','#d9630f')}${rod(100,104,16,'#ffa94d','#d9630f')}`,
/* 步骤 */
y1:`${ln('M88 22l-10 26','#74c0fc',9,'class="flow" stroke-dasharray="8 10"')}<path d="M84 8h42v20q-16 14-42 2z" fill="#ff6b6b"/><g transform="translate(-8,36) scale(.8)"><rect x="34" y="18" width="72" height="104" rx="14" fill="#e7f5ff" stroke="#a5d8ff" stroke-width="5"/>${ln('M50 38v56','#fff',6)}${ln('M84 60l4 8 8 4-8 4-4 8-4-8-8-4 8-4z','#ffd43b',3)}</g>${ln('M20 30q8-8 0-18M38 30q8-8 0-18','#dee2e6',5)}`,
y2:`<path d="M20 50h84v44q0 14-14 14H34q-14 0-14-14z" fill="#868e96"/>${el(62,50,42,11,'#fff')}${ln('M104 62h28','#495057',10)}${[42,62,82].map(x=>pa(`M${x} 108q10 14 0 22-10-8 0-22z`,'#ff922b')).join('')}<rect x="50" y="16" width="12" height="12" rx="2" fill="#fff" stroke="#ced4da" stroke-width="2"/><rect x="68" y="24" width="12" height="12" rx="2" fill="#fff" stroke="#ced4da" stroke-width="2"/>`,
y3:`<path d="M14 58h78v44q0 14-14 14H28q-14 0-14-14z" fill="#868e96"/>${el(53,58,39,10,'#fff')}<rect x="104" y="12" width="20" height="82" rx="10" fill="#fff" stroke="#adb5bd" stroke-width="4"/><circle cx="114" cy="104" r="17" fill="#ff6b6b" stroke="#adb5bd" stroke-width="4"/>${ln('M114 102V62','#ff6b6b',8)}${ln('M36 18v18M28 30l8 10 8-10M66 18v18M58 30l8 10 8-10','#339af0',6)}`,
y4:`<rect x="30" y="46" width="80" height="82" rx="14" fill="#e7f5ff"/><path d="M36 66h68v44q0 12-12 12H48q-12 0-12-12z" fill="#fff"/>${ln('M96 14L72 84','#adb5bd',8)}${el(70,92,14,10,'#ffd6e4')}${rod(54,106,10,'#ffa94d','#d9630f').replace('rotate(10)','rotate(10) scale(.45)')}${rod(88,104,-20,'#ffa94d','#d9630f').replace('rotate(-20)','rotate(-20) scale(.45)')}`,
y5:`<g transform="translate(-14,6) scale(.9)">${jar('#fff')}<path d="M26 66q44 14 88 0v46q0 14-14 14H40q-14 0-14-14z" fill="#f783ac"/>${ln('M30 84q40 12 80 0M30 102q40 12 80 0','#fff',5,'opacity=".7"')}</g><circle cx="110" cy="34" r="24" fill="#fff" stroke="#5f3dc4" stroke-width="5"/>${ln('M110 20v14l-10 8','#5f3dc4',5)}`,
c1:soil()+ln('M112 90V20M112 44L90 28M112 56l-20-8','#8d5b3a',8)+leafDead(48,30,25)+leafDead(28,60,-30)+leafDead(66,82,8),
c2:soil()+leafDead(38,84,8)+leafDead(88,82,-12)+`<g transform="translate(36,16) scale(.42)">${rod(60,60,-20,'#ffa94d','#d9630f')}${rod(110,90,20,'#ffa94d','#d9630f')}</g>`+ln('M108 90V56','#cdb4ea',6)+'<circle cx="108" cy="48" r="13" fill="#5b3a94"/>'+tiny(64,60,'#e8590c'),
c3:soil()+dots('#ffd43b')+ln('M42 42v36M32 66l10 14 10-14M98 42v36M88 66l10 14 10-14','#ffd43b',8),
c4:soil()+dots('#ffd43b')+roots+plant(.6),
c5:soil()+plant(1.050)+`<g transform="translate(-30,14) scale(.8)">${plant(.7)}</g><g transform="translate(52,14) scale(.8)">${plant(.7)}</g><circle cx="112" cy="20" r="11" fill="#ffc93c"/>`,
dropI:`<path d="M70 10q40 50 40 74a40 38 0 0 1-80 0q0-24 40-74z" fill="#4dabf7"/>${ln('M46 84q2 16 16 20','#fff',7,'opacity=".7"')}`,
airI:ln('M12 48h70q18 0 18-16t-18-14M12 72h100q18 0 18 16t-18 16M12 96h56q14 0 14 13t-14 13','#74c0fc',10),
sugarI:`<path d="M20 56h100l-10 58q-2 10-12 10H42q-10 0-12-10z" fill="#ff922b"/>${[[46,46],[68,38],[90,46],[56,30],[80,26]].map(([x,y])=>`<rect x="${x-10}" y="${y-10}" width="20" height="20" rx="4" fill="#fff" stroke="#ced4da" stroke-width="2"/>`).join('')}`,
tempI:`<rect x="56" y="8" width="28" height="86" rx="14" fill="#fff" stroke="#adb5bd" stroke-width="5"/><circle cx="70" cy="106" r="24" fill="#ff6b6b" stroke="#adb5bd" stroke-width="5"/>${ln('M70 100V44','#ff6b6b',12)}${ln('M92 30h12M92 48h12M92 66h12','#adb5bd',4)}`,
acidI:`<circle cx="70" cy="70" r="54" fill="#fab005"/><circle cx="70" cy="70" r="46" fill="#fff9db"/>${ring(8,a=>`<g transform="rotate(${a} 70 70)">${pa('M70 64L56 32q14-8 28 0z','#ffd43b')}</g>`)}`,
};
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);
const wide=(...a)=>svg(`0 0 ${a.length*150-10} 140`,a.map((k,i)=>`<g transform="translate(${i*150},0)">${IC[k]}</g>`).join(''));
const T5=(x,y,s,c='#32204a')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="19" font-weight="800" fill="${c}" font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif">${s}</text>`;
const labelled=(...a)=>svg(`0 0 ${a.length*150-10} 180`,a.map(([k,n],i)=>`<g transform="translate(${i*150},0)">${IC[k]}<rect x="${70-n.length*10.500-9}" y="146" width="${n.length*21+18}" height="32" rx="16" fill="#fff"/>${T5(70,169,n)}</g>`).join(''));
const hit=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".13"/>`;

const ART={
scope:()=>svg('0 0 460 300',`<circle cx="330" cy="140" r="118" fill="#0b7285"/><circle cx="330" cy="140" r="104" fill="#c5f6fa"/>${at(250,60,.62,IC.param)}${at(336,48,.55,IC.lacto)}${at(284,142,.6,IC.yeast)}${at(362,132,.52,IC.noct)}
<g transform="translate(20,14)">${pa('M20 250h170q8 0 8 10v12H12v-12q0-10 8-10z','#3b2a6b')}${ln('M150 250q46-84-26-140','#5f3dc4',24)}<rect x="34" y="186" width="104" height="14" rx="6" fill="#3b2a6b"/><rect x="60" y="180" width="50" height="6" fill="#99e9f2"/><g transform="rotate(-24 100 90)"><rect x="80" y="26" width="42" height="104" rx="10" fill="#7950f2"/><rect x="86" y="4" width="30" height="26" rx="6" fill="#3b2a6b"/><rect x="88" y="130" width="26" height="28" rx="5" fill="#ffc93c"/></g><circle cx="150" cy="172" r="15" fill="#ffc93c"/></g>${ln('M190 60q30-30 50-20','#fff',6,'stroke-dasharray="4 12"')}`),
field:()=>svg('0 0 600 470',`<circle cx="300" cy="235" r="228" fill="#0b7285"/><circle cx="300" cy="235" r="214" fill="#d3f9f5"/><circle cx="300" cy="235" r="214" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>
${P('bacteria','细菌',hit(190,150,76)+at(112,104,.62,IC.vibrio)+at(190,84,.56,IC.pneumo)+at(180,150,.6,IC.lacto))}
${P('fungi','真菌',hit(384,136,76)+at(312,70,.66,IC.yeast)+at(392,72,.56,IC.asper)+at(364,136,.56,IC.mucor))}
${P('virus','病毒',hit(300,252,46)+at(262,204,.5,IC.covid)+at(290,240,.4,IC.flu))}
${P('protozoa','原生动物',hit(192,318,78)+at(116,250,.74,IC.param)+at(192,296,.6,IC.amoeba)+at(122,330,.52,IC.euglena))}
${P('algae','藻类',hit(406,316,78)+at(334,264,.62,IC.spiro)+at(412,268,.52,IC.noct)+at(384,334,.55,IC.phyto))}`),
house:()=>{const box=(x,y,c)=>`<rect x="${x}" y="${y}" width="180" height="196" rx="22" fill="#fff"/><rect x="${x+8}" y="${y+8}" width="164" height="180" rx="16" fill="${c}"/>`;return svg('0 0 600 430',`
${P('disease','引发疾病',box(8,8,'#d0ebff')+at(26,34,1.050,kid({c:'#74c0fc',skin:'#ffc2b0',m:ln('M56 88q14-10 28 0','#c0474f',4)+ln('M78 88L104 74','#fff',7)+ln('M96 78l12-6','#ff6b6b',7),x:'<path d="M38 36q32-14 64 0v12q-32-12-64 0z" fill="#e7f5ff"/>'}))+tiny(34,40,'#e03131')+tiny(164,60,'#e03131')+tiny(30,150,'#e03131'))}
${P('food','食物霉变',box(210,8,'#ffe8cc')+at(228,28,1.030,slice(mouldSpots([[54,52,11],[84,66,15],[56,94,14],[90,100,9],[70,40,7]]))))}
${P('poison','食物中毒',box(412,8,'#d3f9d8')+at(430,34,1.050,kid({c:'#69db7c',skin:'#dff0c2',eye:ln('M48 60l12 7-12 7M92 60l-12 7 12 7','#2b2440',4),m:sad,x:ln('M30 132q20-22 40-8M110 132q-20-22-40-8','#dff0c2',15)}))+ln('M560 40l-10 14 12 4-10 16','#f59f00',6))}
${P('tooth','蛀牙',box(108,220,'#ffdeeb')+`<path d="M150 270c0-26 26-34 48-20 22-14 48-6 48 20 0 30-12 40-14 72-2 26-20 26-22 4-2-18-22-18-24 0-2 22-20 22-22-4-2-32-14-42-14-72z" fill="#fff" stroke="#e5b8c8" stroke-width="4"/>${pa('M212 262q22-10 24 12-2 22-18 14-16-10-6-26z','#5c3a26')}${ln('M176 300q12-8 22 0','#c0474f',4)}<circle cx="172" cy="282" r="5" fill="#2b2440"/><circle cx="198" cy="282" r="5" fill="#2b2440"/>`+tiny(248,250)+tiny(256,300))}
${P('mould','物品发霉',box(310,220,'#e5dbff')+at(330,240,1,shoe(mouldSpots([[36,80,11],[62,90,14],[94,92,10]]))))}`)},
gBac:()=>labelled(['vibrio','霍乱弧菌'],['pneumo','肺炎链球菌'],['lacto','乳酸杆菌']),
gFun:()=>labelled(['yeast','酵母菌'],['mucor','毛霉菌'],['asper','烟曲霉']),
gVir:()=>labelled(['covid','冠状病毒'],['flu','流感病毒'],['tmv','烟草花叶']),
gPro:()=>labelled(['param','草履虫'],['amoeba','变形虫'],['euglena','眼虫'],['spiro','水绵'],['noct','夜光藻']),
mush:()=>labelled(['mush','蘑菇'],['muer','木耳'],['lingzhi','灵芝']),
param:()=>svg('-20 0 180 140',IC.param),amoeba:()=>svg('0 0 140 140',IC.amoeba),
chase:()=>svg('0 0 420 160',at(250,10,1,IC.param)+at(20,20,.95,IC.amoeba)+`<g transform="translate(372,30) scale(.5)">${rod(50,40,20,'#ffa94d','#d9630f')}${rod(40,130,-20,'#ffa94d','#d9630f')}</g>`),
dough:()=>svg('0 0 300 260',doughIn(.72)+bowl),dough2:()=>svg('0 0 300 260',doughIn(1.080)+bowl+co2(56,70)+co2(246,56,1.100)+co2(150,22,.85)),
mould:()=>svg('0 0 460 140',[[],[[60,60,7]],[[54,56,12],[84,80,14],[60,98,11],[90,48,8]]].map((m,i)=>`<g transform="translate(${i*160},0)">${slice(mouldSpots(m))}</g>${i<2?ln(`M${i*160+136} 70h14m-6-7l7 7-7 7`,'#fff',6):''}`).join('')),
five:()=>labelled(['dropI','水'],['airI','空气'],['sugarI','养分'],['tempI','温度'],['acidI','酸度']),
bottle:()=>svg('0 0 460 330',[0,1].map(i=>`<g transform="translate(${i*240},0)">${bottle(['酵母菌','白糖','温水'],i).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`).join('')+ln('M218 210h22m-9-10l10 10-10 10','#fff',7)),
spread:()=>wide('sneezeI','dirtyI','dropI'),wash:()=>wide('washI','maskI','coverI'),fridge:()=>wide('fridgeI','sunI'),
aFood:()=>wide('yeast','breadI','lacto','yogurtI'),aPlant:()=>wide('rhizo','beanI'),aGas:()=>wide('methano','gasI'),aMed:()=>wide('penic','pillI','covid','vaccI'),aClean:()=>wide('waterI','oilI'),
yogurt:()=>wide('y1','y2','y3','y4','y5'),leafcycle:()=>wide('c1','c2','c3','c4','c5'),
monster:()=>svg('0 0 260 240',`<g class="mon">${el(130,226,70,9,'#0004')}<path d="M130 26c50-6 92 34 90 96-2 36 14 66-6 82-12 10-20-6-34-4s-14 16-26 14-14-12-26-12-14 14-28 12-14-14-26-12-22 10-32-2c-16-20 0-46-2-82-2-56 38-88 90-92z" fill="#5c940d"/><path d="M176 42c42 34 32 86 34 128 0 22-8 36-28 32-14 0-14 14-30 14 42-36 48-110 24-174z" fill="#3f6b09"/>${ln('M92 36L78 12M130 28V6M168 36l14-24','#5c940d',9)}${[[76,12],[130,8],[184,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#4f7d5d"/><circle cx="${x-3}" cy="${y-3}" r="7" fill="#9fc7a6"/>`).join('')}${mouldSpots([[66,70,11],[196,82,9],[70,176,12],[184,180,10],[130,56,7]])}<circle cx="98" cy="104" r="25" fill="#fff"/><circle cx="162" cy="104" r="25" fill="#fff"/><circle cx="102" cy="108" r="11" fill="#2b2440"/><circle cx="158" cy="108" r="11" fill="#2b2440"/>${ln('M70 74l36 14M190 74l-36 14','#2f4d06',9)}<path d="M84 146q46 26 92 0-4 44-46 44t-46-44z" fill="#2f4d06"/>${pa('M100 152l10 15 11-11zM140 157l11 11 9-16z','#fff')}</g>`),
};
