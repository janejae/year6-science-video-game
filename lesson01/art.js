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
/* ---------- 第1课的小图 ---------- */
// 橡皮筋动力船（侧面）：瓶子、竹筷、螺旋桨
const boatIn=(ang=0)=>`${ln('M58 62H8M58 90H8','#d9b26a',5)}${ln('M22 60v32','#2b8a3e',4)}<g transform="translate(22 76) rotate(${ang})">${rr(-19,-5,38,10,3,'#74c0fc','stroke="#1c7ed6" stroke-width="2.500"')}${rr(-5,-19,10,38,3,'#a5d8ff','stroke="#1c7ed6" stroke-width="2.500"')}</g>${pa('M50 52h50q16 2 20 14v20q-4 12-20 14H50q-8 0-8-8V60q0-8 8-8z','#d3f1ff','stroke="#4dabf7" stroke-width="4"')}${rr(118,66,16,20,4,'#fff','stroke="#adb5bd" stroke-width="3"')}${ln('M56 62h54','#fff',5,'opacity=".9"')}${ln('M62 52v48M92 52v48','#e64980',4)}`;
const BIG4=(c1,c2)=>`${pa('M0 0C-10-14-16-44 2-54 20-48 16-16 0 0z',c1,`stroke="${c2}" stroke-width="3"`)}`;
const propIn=(c1='#74c0fc',c2='#1c7ed6')=>`<g transform="translate(70 70)">${[0,90,180,270].map(a=>`<g transform="rotate(${a})">${BIG4(c1,c2)}</g>`).join('')}${ci(0,0,10,c2)}</g>`;
const jarIn=(wrap,lid=1,lv=.7)=>`${el(70,132,44,5,'#0002')}${rr(32,30,76,100,16,'#e7f9ff','stroke="#74c0fc" stroke-width="5"')}${rr(38,124-86*lv,64,86*lv-0,10,'#ff9f6b','opacity=".75"')}${wrap||''}${lid?rr(36,14,68,20,7,'#e5484d'):''}`;
const thermoIn=(h=.6,c='#e5484d')=>`${rr(56,6,28,104,14,'#fff','stroke="#adb5bd" stroke-width="4"')}${rr(65,14+84*(1-h),10,84*h+14,5,c)}${ci(70,114,18,c,'stroke="#adb5bd" stroke-width="4"')}${[24,40,56,72,88].map(y=>ln(`M88 ${y}h10`,'#868e96',3)).join('')}`;
const slope=(h,x0=10)=>`${pa(`M${x0} 118L126 ${118-h}V118z`,'#e9d8b8')}${ln(`M${x0} 116L126 ${116-h}`,'#8a5a3a',7)}<g transform="translate(${x0+44} ${117-h*.4}) rotate(${-Math.atan2(h,126-x0)*57.3})">${rr(-14,-30,30,26,3,'#c2773a','stroke="#8a5a3a" stroke-width="3"')}${rr(26,-23,34,13,5,'#74c0fc','stroke="#1c7ed6" stroke-width="3"')}${ln('M16-17h10M60-17h12','#495057',4)}</g>`;
const animal=(c,c2,ears)=>`${ears}${ci(70,74,44,c)}${el(70,92,20,14,c2)}${eyes2(70,70,17,6)}${pa('M63 84h14l-7 8z','#e64980')}${smile(70,94,8)}${blush(70,86,32)}`;
Object.assign(IC,{
brick:`${rr(8,40,124,60,8,'#e8704a')}${rr(8,40,124,16,8,'#ff9a76')}${spots([[34,76,4],[80,84,5],[108,70,4]],'#c2502c')}`,
hand:`${pa('M36 132V84L22 62q-4-10 6-10l18 16V20q0-9 9-9t9 9v34h4V24q0-9 9-9t9 9v34h4V36q0-8 8-8t8 8v60q0 20-12 36z',SK,'stroke="#e8b48c" stroke-width="4"')}`,
teach:`${pa('M20 136q0-38 50-38t50 38z','#12b886')}${pa('M30 100Q24 26 70 22q46 4 40 78z','#4a2c3a')}${ci(70,62,34,SK)}${pa('M36 58q8-28 34-26 26-2 34 26-18-14-34-14T36 58z','#4a2c3a')}${eyes2(70,64,13,5)}${smile(70,78,9)}`,
kidA:man({c:'#e64980',p:'#364fc7',arms:[[34,60],[106,60]]}),kidB:man({c:'#20c997',p:'#7048e8',g:1,look:1,arms:[[36,84],[112,44]]}),kidS:man({c:'#ff922b',p:'#495057',sad:1,arms:[[42,92],[98,92]]}),
boat:boatIn(20),prop:propIn(),
twist:`${propIn()}${ln('M22 40Q44 4 88 14','#e8590c',9)}${pa('M84-2l24 20-26 12z','#e8590c')}`,
dist:`${rr(6,78,128,34,5,'#ffd43b','stroke="#d99a00" stroke-width="4"')}${Array.from({length:9},(_,i)=>ln(`M${18+i*13} 80v${i%2?9:16}`,'#8a5a00',3)).join('')}${ln('M16 60h100','#e5484d',6)}${pa('M112 46l20 14-20 14z','#e5484d')}${pa('M28 74L14 60 28 46z','#e5484d')}`,
depth:`${pa('M12 36v88h116V36','#fff')}${pa('M12 58q15-8 29 0t29 0 29 0 29 0v66H12z','#4dabf7')}${ln('M12 30v94h116V30','#e8590c',9)}${ln('M70 70v40','#fff',6)}${pa('M58 76l12-16 12 16zM58 104l12 16 12-16z','#fff')}`,
planks:`<g transform="rotate(-22 70 70)">${rr(6,56,128,26,4,'#d9a066','stroke="#8a5a3a" stroke-width="4"')}${ln('M20 64h60M50 74h70','#b9803f',3)}</g>`,
spring:`${ln('M70 4v18','#495057',6)}${rr(50,20,40,70,10,'#74c0fc','stroke="#1c7ed6" stroke-width="4"')}${rr(60,30,20,50,4,'#fff')}${ln('M62 40h8M62 50h8M62 60h8M62 70h8','#868e96',3)}${ln('M58 58h24','#e5484d',4)}${ln('M70 90v14q14 2 12 14-4 12-16 6','#495057',6)}`,
wrap:jarIn(rr(26,50,88,62,12,'#e64980')+ln('M34 60v44M50 60v44M66 60v44M82 60v44M98 60v44','#ffb3c9',4,'stroke-dasharray="5 7"')),
jar:jarIn(''),thermo:thermoIn(),
vol:`${pa('M30 22h72l-6 104H36z','#e7f9ff','stroke="#74c0fc" stroke-width="5"')}${pa('M34 68h62l-3 55H38z','#ff9f6b','opacity=".8"')}${ln('M102 40q28 0 24 28-4 24-28 26','#74c0fc',8)}${ln('M36 50h16M37 68h22M38 86h16M39 104h22','#495057',4)}`,
towel:`${rr(18,24,104,92,12,'#e64980')}${rr(18,84,104,14,0,'#ffb3c9')}${ln('M34 36v40M52 36v40M70 36v40M88 36v40M106 36v40','#ffb3c9',4,'stroke-dasharray="4 8"')}${ln('M22 118v8M38 118v8M54 118v8M70 118v8M86 118v8M102 118v8M118 118v8','#e64980',5)}`,
news:`<g transform="rotate(-6 70 70)">${rr(24,12,92,116,4,'#f8f9fa','stroke="#868e96" stroke-width="4"')}${TX(70,40,'日报',26,'#343a40')}${ln('M36 52h68','#343a40',4)}${rr(36,62,30,30,2,'#adb5bd')}${ln('M74 66h30M74 78h30M74 90h30M36 102h68M36 114h50','#adb5bd',5)}</g>`,
rainc:`${pa('M46 34q24-34 48 0l32 32-16 20-14-10v52H44V76L30 86 14 66z','#ffd43b','stroke="#e2a900" stroke-width="4"')}${pa('M52 36q18-20 36 0-4 20-18 20T52 36z','#e2a900')}${ln('M70 58v68','#e2a900',4)}${[74,94,114].map(y=>ci(78,y,4,'#e2a900')).join('')}`,
tentb:`${pa('M40 34q30 14 60 0 32 40 20 82-50 20-100 0-12-42 20-82z','#5c8d5a','stroke="#3f6b3d" stroke-width="4"')}${pa('M42 32l-10-18q38 12 76 0L98 32z','#74a771')}${ln('M42 34q28 12 56 0','#ffe8cc',5)}${ln('M98 36q20 20 14 50','#ffe8cc',4)}`,
rain:`${el(70,40,46,22,'#adb5bd')}${ci(48,34,22,'#ced4da')}${ci(82,28,26,'#ced4da')}${ln('M42 70l-6 18M66 70l-6 18M90 70l-6 18M112 68l-6 18','#339af0',7)}${el(70,118,54,10,'#74c0fc')}`,
cupc:`${pa('M34 34h66l-6 88q-2 8-10 8H50q-8 0-10-8z','#20c997')}${rr(28,22,78,16,7,'#0c8599')}${rr(40,60,54,34,8,'#c3fae8')}${TX(67,86,'冷',28,'#1c7ed6')}${ln('M118 40v28M106 47l24 14M130 47l-24 14','#4dabf7',5)}`,
bell:`${pa('M34 26h56l-6 62q-22 18-44 0z','#e7f9ff','stroke="#74c0fc" stroke-width="5"')}${pa('M37 58h50l-3 28q-22 16-44 0z','#74c0fc','opacity=".7"')}${ln('M62 98v26M42 128h40','#74c0fc',6)}${ln('M134 12L98 46','#8a5a3a',8)}${ln('M12 30q-8 14 0 28M22 36q-5 8 0 16','#ffa94d',5)}`,
barrow:`${pa('M30 48h76l-14 40H46z','#40c057')}${rr(44,26,20,20,3,'#e8704a')}${rr(66,30,22,18,3,'#d9582f')}${rr(54,12,22,16,3,'#ff9a76')}${ln('M92 86L134 56M50 88l-12 26','#495057',7)}${wheel(36,110,18)}${ln('M84 88l8 32','#495057',6)}`,
bottleP:`${pa('M38 52q0-14 14-20V22h36v10q14 6 14 20v70q0 10-10 10H48q-10 0-10-10z','#d3f1ff','stroke="#4dabf7" stroke-width="5"')}${rr(50,6,40,18,5,'#fff','stroke="#adb5bd" stroke-width="4"')}${ln('M50 60v56','#fff',7)}`,
chops:`${ln('M34 128L84 12','#e0b27a',10)}${ln('M62 130L104 14','#d9a066',10)}`,
thread:`${rr(34,14,72,16,5,'#e0b27a')}${rr(34,110,72,16,5,'#e0b27a')}${rr(42,30,56,80,4,'#fff','stroke="#ced4da" stroke-width="4"')}${[42,54,66,78,90].map(y=>ln(`M44 ${y+6}L96 ${y}`,'#ced4da',4)).join('')}${ln('M96 100q30 4 26 30','#ced4da',4)}`,
bandI:`${ln('M40 46q30-32 62 0 24 40-18 60-46 10-58-22-4-22 14-38z','#2b8a3e',9)}${ln('M56 60q20-16 40 2 12 24-14 34-28 4-32-14-2-14 6-22z','#e5484d',7)}`,
scis:`${ln('M44 96L104 14','#ced4da',14)}${ln('M96 96L36 14','#adb5bd',14)}${ci(70,58,5,'#495057')}${ci(34,112,19,'none','stroke="#e5484d" stroke-width="11"')}${ci(106,112,19,'none','stroke="#e5484d" stroke-width="11"')}`,
sheetP:`${rr(16,28,108,84,10,'#a5e8f5','stroke="#22b8cf" stroke-width="5"')}${ln('M70 32v76','#0c8599',4,'stroke-dasharray="8 8"')}`,
lens:`${ln('M88 88l38 38','#8a5a3a',16)}${ci(58,58,44,'#e7f9ff','stroke="#495057" stroke-width="10"')}${ln('M34 52q4-20 22-22','#fff',7)}`,
eyeI:`${pa('M8 70Q70 4 132 70 70 136 8 70z','#fff','stroke="#4a2c3a" stroke-width="6"')}${ci(70,70,28,'#8a5a3a')}${ci(70,70,14,'#2b2440')}${ci(80,60,7,'#fff')}`,
earI:`${pa('M44 82Q20 20 74 14q48 4 36 56-8 22-22 32-4 28-28 26-22-8-16-46z',SK,'stroke="#e8b48c" stroke-width="5"')}${ln('M56 58q2-28 28-24 18 8 8 34M70 66q14 6 2 24','#e8a27c',6)}`,
noseI:`${pa('M62 14q-4 44-26 72-8 20 14 24 20 14 40 0 22-4 14-24-22-28-26-72z',SK,'stroke="#e8b48c" stroke-width="5"')}${el(54,102,7,5,'#c98a66')}${el(86,102,7,5,'#c98a66')}`,
clock:`${rr(60,4,20,16,4,'#495057')}${ci(70,76,52,'#fff','stroke="#495057" stroke-width="9"')}${pa('M70 76V36A40 40 0 0 1 105 57z','#ffd43b')}${ln('M70 76V40M70 76l28-16','#e5484d',6)}${ci(70,76,6,'#343a40')}`,
rulerI:`<g transform="rotate(-30 70 70)">${rr(2,50,136,38,6,'#ffd43b','stroke="#d99a00" stroke-width="4"')}${Array.from({length:10},(_,i)=>ln(`M${12+i*13} 52v${i%2?10:18}`,'#8a5a00',3.500)).join('')}</g>`,
chart:`${rr(8,12,124,116,12,'#fff','stroke="#ced4da" stroke-width="4"')}${rr(30,76,20,36,3,'#1c7ed6')}${rr(60,54,20,58,3,'#ff922b')}${rr(90,30,20,82,3,'#e64980')}${ln('M22 22v92h96','#495057',5)}`,
bulb:`${ci(70,56,44,'#ffd43b')}${pa('M50 90h40v18H50z','#ffd43b')}${rr(50,104,40,10,4,'#adb5bd')}${rr(54,116,32,10,4,'#868e96')}${ln('M56 58l8 14 6-12 6 12 8-14','#e8590c',5)}${ln('M34 44q6-16 20-20','#fff',7)}`,
bug:`${ln('M34 60L10 48M34 80H8M36 98L14 114M106 60l24-12M106 80h26M104 98l22 16','#7048e8',7)}${el(70,80,40,44,'#9775fa')}${ci(70,40,26,'#7048e8')}${eyes2(70,38,11,7)}${ln('M58 18L46 4M82 18L94 4','#7048e8',5)}${spots([[54,74,7],[86,80,8],[66,102,7]],'#e5dbff')}${ln('M62 54q8-6 16 0','#fff',3)}`,
rock:`${pa('M8 124Q2 70 40 38q36-30 68 0 34 34 26 86z','#868e96')}${pa('M20 110Q22 70 50 48','none','stroke="#adb5bd" stroke-width="9" stroke-linecap="round"')}${spots([[70,70,7],[98,90,9],[56,100,6]],'#6c757d')}`,
wrench:`<g transform="rotate(45 70 70)">${rr(59,34,22,96,10,'#adb5bd')}${pa('M42 36q-6-26 16-34v26l12 8 12-8V2q22 8 16 34-10 22-28 22T42 36z','#ced4da','stroke="#868e96" stroke-width="3"')}${rr(65,56,10,60,5,'#868e96')}</g>`,
glassW:`${pa('M34 12h72l-6 62q-30 22-60 0z','#e7f9ff','stroke="#74c0fc" stroke-width="5"')}${pa('M38 44h64l-3 28q-29 20-58 0z','#4dabf7','opacity=".75"')}${ln('M70 88v32M44 126h52','#74c0fc',7)}`,
tent:`${pa('M8 118L70 22l62 96z','#339af0')}${pa('M70 22l62 96H96z','#1c7ed6')}${pa('M70 58l26 60H46z','#0b3c6b')}${ln('M4 120h132','#8a5a3a',5)}`,
duckc:`${pa('M4 62h126q6 0 4 8-6 26-22 28H26Q10 94 4 62z','#ffd43b')}${pa('M10 82q12-8 24 0t24 0 24 0 24 0 18-2l-10 16q-8 4-12 4H26q-10-4-16-18z','#1c7ed6')}${pa('M18 26h92l6 10H14z','#e5484d')}${ln('M24 36v26M52 36v26M80 36v26M108 36v26','#fff',6)}${wheel(38,98,16)}${wheel(98,98,16)}${ci(38,52,8,SK)}${ci(66,52,8,SK)}${ci(94,52,8,SK)}`,
cat:animal('#ffa94d','#fff3e0',pa('M30 50L28 10l34 24zM110 50l2-40-34 24z','#ffa94d')),
rab:animal('#f1f3f5','#fff',el(50,26,12,30,'#f1f3f5')+el(90,26,12,30,'#f1f3f5')+el(50,26,6,20,'#ffc9d6')+el(90,26,6,20,'#ffc9d6')),
tur:`${el(66,92,52,30,'#8a5a3a')}${pa('M14 92Q20 40 66 40t52 52z','#2b8a3e')}${ln('M42 90l8-28h32l8 28M50 62L36 52M82 62l14-10','#69db7c',5)}${ci(118,70,20,'#8ce99a')}${eye(124,66,5)}${smile(124,76,5)}${el(36,118,12,8,'#8ce99a')}${el(92,118,12,8,'#8ce99a')}`,
pup:animal('#c98f50','#ffe8cc',el(28,64,14,30,'#8a5a3a','transform="rotate(14 28 64)"')+el(112,64,14,30,'#8a5a3a','transform="rotate(-14 112 64)"')),
rampA:slope(30),rampB:slope(56),rampC:slope(92,30),
kidW:man({c:'#ff922b',p:'#495057',h:'#ffc93c',look:1,arms:[[112,72],[112,78]]}),
sci:man({c:'#fff',p:'#364fc7',arms:[[30,60],[110,46]]})+`${ln('M62 72h16','#4dabf7',4)}`,
note:`${ci(44,108,18,'#e64980')}${ci(104,94,18,'#e64980')}${ln('M58 106V32l60-14v74','#e64980',9)}`,
star5:`${pa('M70 10l19 40 44 6-32 31 8 44-39-21-39 21 8-44L7 56l44-6z','#ffd43b','stroke="#e29a00" stroke-width="4"')}`,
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
};
const X_=(x,y,r)=>ln(`M${x-r} ${y-r}l${r*2} ${r*2}M${x+r} ${y-r}l${-r*2} ${r*2}`,RED,r*.55),OK_=(x,y,r)=>ln(`M${x-r} ${y}l${r*.7} ${r*.7} ${r*1.2}-${r*1.4}`,'#12b886',r*.55);
const G3=(x,y,s,k,c='')=>at(x,y,s,IC[k],0,c);
Object.assign(BG,{
lake:`<rect width="600" height="450" fill="#c3f0ff"/>${cloud(120,56)}${cloud(470,70)}${pa('M0 220Q60 90 160 170 240 60 340 160 430 70 600 190V260H0z','#51a860')}${pa('M0 240Q90 160 200 220 330 150 430 215 520 170 600 220V270H0z','#2f8f4e')}<rect y="250" width="600" height="200" fill="#38a3c4"/>${ln('M40 300q20-8 40 0t40 0M380 290q20-8 40 0t40 0M200 420q20-8 40 0t40 0M480 400q20-8 40 0t40 0','#8fdcf0',5)}`,
beach:`<rect width="600" height="450" fill="#a5e0ff"/>${cloud(140,60)}${cloud(460,50)}${pa('M0 250Q80 200 170 240T360 236t240 0v60H0z','#40a34a')}<rect y="284" width="600" height="166" fill="#ffe3a8"/>${ln('M60 400q30-8 60 0M420 410q30-8 60 0','#e8c37c',5)}`,
night:`<rect width="600" height="450" fill="#2b1a5e"/>${starsS(600,330,70,7)}${ci(520,70,30,'#fff3bf')}${pa('M0 370q150-30 300-8t300-10v98H0z','#20124d')}`,
tank:`<rect width="600" height="450" fill="#fff3d6"/>${ci(80,60,90,'#ffe8b0')}<rect x="20" y="230" width="560" height="150" rx="12" fill="#ff922b"/><rect x="36" y="214" width="528" height="126" rx="6" fill="#4dabf7"/>${ln('M50 236q20-8 40 0t40 0M300 250q20-8 40 0t40 0M470 236q20-8 40 0t40 0','#a5d8ff',5)}`,
});
const chip=(x,y,k,t,c,w=170)=>panel(x,y,w,190)+G3(x+w/2-58,y+8,.83,k,'bob')+T(x+w/2,y+162,t,c,21);
const say2=(x,y,w,t,c='#12304a')=>rr(x,y,w,58,24,'#fff','stroke="#ced4da" stroke-width="4"')+TX(x+w/2,y+38,t,24,c);
const vars=(a,b,c,hl)=>[['操纵性变数',a,ORG],['反应性变数',b,BLU],['固定性变数',c,GRN]].map(([n,k,cc],i)=>`<g opacity="${hl===undefined||hl===i?1:.35}">${chip(18+i*192,120,k,n,cc,180)}</g>`).join('');
const jarW=(x,y,s,k,c)=>G3(x,y,s,'jar')+(k?`<rect x="${x+24*s}" y="${y+52*s}" width="${92*s}" height="${62*s}" rx="${12*s}" fill="${c}"/>`:'');
const steps=(a,on=99)=>a.map((t,i)=>{const x=150+(i%2)*300,y=70+(i/2|0)*86;return rr(x-134,y-30,268,60,30,i<on?'#d3f9d8':'#f1f3f5','stroke="#69db7c" stroke-width="4"')+ci(x-104,y,19,GRN)+TX(x-104,y+9,i+1,24,'#fff')+TX(x+20,y+9,t,24)}).join('');
const ART={
puA:()=>sv(BG.lake+G3(40,220,1.3,'boat','bob')+G3(360,250,1.5,'duckc','bob')+say2(40,60,240,'怎样更快？')+say2(320,120,250,'怎样保温？')),
puB:()=>sv(BG.soft+chip(20,40,'eyeI','看',BLU)+chip(215,40,'earI','听',PNK)+chip(410,40,'noseI','闻',ORG)+G3(230,250,1,'hand','wig')+T(300,412,'观察：用感官收集资料',BLU,30)),
puC:()=>sv(BG.lab+G3(60,110,1.7,'vol')+G3(340,110,1.7,'kidS')+ci(170,220,120,'none','stroke="#e5484d" stroke-width="18"')+ln('M88 136l164 168',RED,18)+T(300,405,'实验室的东西不可以尝！',RED,30)),
puD:()=>sv(BG.room+G3(50,130,1.7,'sci')+`<g class="bob">${rr(300,60,260,190,60,'#fff','stroke="#ced4da" stroke-width="5"')}${TX(430,180,'因为…',56,'#e8590c')}</g>`+ci(290,270,14,'#fff')+ci(270,300,9,'#fff')+T(300,405,'推断：说出合理的原因',ORG,30)),
puE:()=>sv(BG.soft+panel(20,50,272,300)+panel(308,50,272,300)+pa('M60 220q90-50 190 0-10 50-96 50t-94-50z','#74c0fc')+el(130,216,26,8,'#d0ebff')+G3(350,90,1.35,'rain','bob')+T(156,320,'地面湿：观察',BLU,24)+T(444,320,'下过雨：推断',ORG,24)+arrow(262,200,340,200,GRN,12)+T(300,405,'推断要再检验',PUR,30)),
puF:()=>sv(BG.soft+panel(40,70,520,280,'#e7f9ff')+ln('M300 74v272','#ff8787',7)+ci(300,210,52,'none','stroke="#4dabf7" stroke-width="6"')+rr(40,140,24,140,6,BLU)+rr(536,140,24,140,6,ORG)+ci(300,210,26,'#343a40')+ci(210,250,38,'#e64980')+ci(210,250,18,'#ffc9d9')+arrow(330,195,440,160,'#868e96',8)+T(120,120,'观察',BLU,26)+T(480,120,'推断',ORG,26)+T(300,405,'把冰球撞进球门！',PUR,30)),
grA:()=>sv(BG.soft+ci(300,220,92,PNK)+TX(300,210,'科学程序',36,'#fff')+TX(300,252,'技能',36,'#fff')+Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180,x=300+Math.cos(a)*230,y=220+Math.sin(a)*150;return ln(`M${300+Math.cos(a)*98} ${220+Math.sin(a)*94}L${x} ${y}`,'#f783ac',4)+ci(x,y,30,'#fff','stroke="#f783ac" stroke-width="5"')+TX(x,y+11,i+1,30,PNK)}).join('')+T(300,418,'十二种科学程序技能',PNK,28)),
grB:()=>sv(BG.soft+chip(20,90,'eyeI','观察',BLU,180)+chip(210,90,'thread','分类',GRN,180)+chip(400,90,'rain','推断',ORG,180)+T(300,370,'看一看，分一分，想原因',PUR,28)),
grC:()=>sv(BG.soft+chip(20,90,'rulerI','长度',BLU,180)+chip(210,90,'clock','时间',ORG,180)+chip(400,90,'thermo','温度',RED,180)+T(300,370,'测量和应用数目',PUR,32)),
grD:()=>sv(BG.soft+panel(20,60,272,290)+panel(308,60,272,290)+ln('M60 270L120 210 180 170','#1c7ed6',9)+ln('M180 170l60-46',ORG,9,'stroke-dasharray="4 16"')+ci(244,120,16,ORG)+TX(244,128,'?',22,'#fff')+G3(350,90,1.35,'chart','bob')+T(156,322,'预测',ORG,26)+T(444,322,'沟通',GRN,26)+T(300,405,'说出将来，告诉别人',PUR,30)),
grE:()=>sv(BG.tank+G3(30,180,.8,'boat')+G3(200,180,.8,'boat')+G3(400,180,.8,'boat','bob')+arrow(60,150,540,150,RED,9)+T(86,110,'0 秒',null,24)+T(256,110,'1 秒',null,24)+T(456,110,'3 秒',null,24)+T(300,412,'空间与时间的关系',PUR,30)),
grF:()=>sv(BG.soft+chip(20,60,'bulb','假设',ORG,180)+chip(210,60,'spring','操作性定义',BLU,180)+chip(400,60,'depth','控制变数',GRN,180)+T(300,350,'只改变一个，其他相同',PUR,30)),
grG:()=>sv(BG.lab+G3(50,130,1.6,'sci','bob')+G3(330,100,1.7,'chart','bob')+T(300,405,'诠释资料，动手实验',PUR,30)),
grH:()=>sv(BG.soft+panel(120,40,360,310)+[...'天观察风水实星验分类鱼月'].map((c,i)=>{const x=165+(i%4)*90,y=100+(i/4|0)*96,h=[1,2].includes(i),v=[5,7].includes(i)&&0;return (h||v?rr(x-40,y-42,h?(i===1?130:80):80,80,18,'#ffd43b'):'')+TX(x,y+16,c,48,h?'#c2255c':'#495057')}).join('')+finger(355,160,-150,.8)+T(300,412,'从第一个字拖到最后一个字',PUR,28)),
maA:()=>sv(BG.lake+`<g transform="translate(180 90) scale(1.7)"><g class="spin">${propIn('#ffd43b','#d99a00')}</g></g>`+arrow(180,210,60,210,BLU,13)+arrow(430,210,550,210,ORG,13)+T(110,160,'水往后',BLU,24)+T(495,160,'船往前',ORG,24)+T(300,412,'螺旋桨',PUR,32)),
maB:()=>sv(BG.room+[['bottleP','塑料瓶'],['chops','竹筷'],['thread','尼龙线'],['bandI','橡皮筋'],['sheetP','塑料片'],['scis','剪刀']].map(([k,n],i)=>panel(20+(i%3)*192,30+(i/3|0)*192,178,180)+G3(62+(i%3)*192,36+(i/3|0)*192,.86,k)+TX(109+(i%3)*192,194+(i/3|0)*192,n,24)).join('')),
maC:()=>sv(BG.room+G3(20,90,1.4,'sheetP')+G3(80,190,.8,'scis','wig')+arrow(232,190,300,190,PNK,13)+`<g transform="translate(330 60) scale(1.8)">${ln('M22 22L118 118','#22b8cf',26)}${ln('M118 22L22 118','#74d5e6',26)}</g>`+T(300,400,'剪出两片，组成叉形',PNK,30)),
maD:()=>sv(BG.room+`<g transform="translate(120 20) scale(2.7)">${boatIn(45)}</g>`+arrow(330,370,330,304,'#e64980',9)+T(400,385,'尼龙线绑竹筷','#e64980',24)+arrow(150,130,172,176,GRN,9)+T(160,96,'橡皮筋套螺旋桨',GRN,24)),
maE:()=>sv(BG.farm+panel(20,40,272,320)+panel(308,40,272,320)+G3(40,60,.85,'chops')+G3(160,60,.85,'bandI')+plant(100,280,2.4)+plant(210,280,2.4)+G3(328,60,.85,'bottleP')+G3(446,60,.85,'thread')+pa('M444 190q42 56 0 84-42-28 0-84z','#343a40')+T(156,328,'来自植物',GRN,26)+T(444,328,'来自石油','#495057',26)+T(300,412,'材料的来源',PUR,28)),
maF:()=>sv(BG.soft+[['植物',GRN,['chops','bandI']],['石油','#495057',['bottleP','thread']],['金属',BLU,['scis']]].map(([n,c,k],i)=>panel(16+i*194,50,180,300)+k.map((q,j)=>G3(50+i*194,60+j*112+(k.length<2?50:0),.8,q,'bob')).join('')+T(106+i*194,322,n,c,26)).join('')+T(300,408,'分类：一组一组分好',PUR,30)),
maG:()=>sv(BG.room+G3(40,60,1,'sheetP')+G3(230,60,1,'prop','wig')+G3(420,60,1,'thread')+finger(280,330,-150,1)+`<g transform="translate(300 200)">${sm(boatIn(45),0,0,1.8)}</g>`+T(300,418,'剪、转、绕、拉！',ORG,32)),
crA:()=>sv(BG.tank+G3(60,120,1.2,'boat','bob')+arrow(260,190,520,190,ORG,12)+`<g class="hop">${TX(300,120,'快慢？　距离？',50,'#7048e8')}</g>`+T(300,415,'提出问题',PUR,32)),
crB:()=>sv(BG.soft+panel(20,80,560,230)+G3(40,120,1,'prop','wig')+arrow(200,190,250,190,ORG,12)+G3(260,120,1,'boat','bob')+arrow(415,190,455,190,ORG,12)+G3(450,120,.9,'dist')+T(110,284,'转得越快',ORG,22)+T(330,284,'船越快',BLU,22)+T(510,284,'越远',GRN,22)+T(300,390,'假设',PUR,34)),
crC:()=>sv(BG.room+G3(50,90,1.7,'twist','wig')+ln('M340 200q12-26 24 0t24 0 24 0 24 0 24 0 24 0 24 0','#2b8a3e',9)+ln('M330 150v100M520 150v100','#d9a066',12)+T(430,300,'橡皮筋收紧',GRN,26)+T(300,405,'圈数越多，转动越快',ORG,30)),
crD:()=>sv(BG.tank+G3(60,20,1,'clock')+T(300,80,'三秒',RED,40)+G3(370,150,1,'boat','bob')+rr(60,350,480,40,6,'#ffd43b')+Array.from({length:13},(_,i)=>ln(`M${76+i*37} 352v${i%2?12:22}`,'#8a5a00',4)).join('')+arrow(70,196,370,196,RED,9)+T(300,424,'操作性定义',PUR,26)),
crE:()=>sv(BG.soft+chip(20,60,'boat','同一艘船',GRN,180)+chip(210,60,'depth','同一个水槽',GRN,180)+chip(400,60,'clock','同样三秒',GRN,180)+G3(150,270,.9,'twist','wig')+T(410,335,'只有圈数不同',ORG,28)+T(300,420,'公平的实验',PUR,28)),
crF:()=>sv(BG.tank+`<g transform="translate(40 20) scale(1.5)">${propIn()}</g>`+ln('M60 130a90 90 0 1 1 60 84',ORG,10,'stroke-dasharray="4 16" class="flow"')+finger(230,200,-150,.9)+G3(390,150,1,'boat','bob')+T(300,415,'转圈，放手，出发！',ORG,32)),
mzA:()=>sv(BG.soft+vars('twist','dist','boat')+T(300,60,'变数有三种',PUR,34)),
mzB:()=>sv(BG.soft+vars('twist','dist','boat',0)+T(300,60,'故意改变',ORG,34)+T(300,390,'扭转螺旋桨的圈数',ORG,28)),
mzC:()=>sv(BG.soft+vars('twist','dist','boat',1)+T(300,60,'测量结果',BLU,34)+T(300,390,'船只移动的距离',BLU,28)),
mzD:()=>sv(BG.soft+vars('twist','dist','boat',2)+T(300,60,'保持相同',GRN,34)+T(300,390,'船的大小，水的深度',GRN,28)),
mzE:()=>sv(BG.tank+G3(60,170,.7,'boat')+T(110,140,'5 圈',null,24)+G3(300,110,1.4,'boat')+T(410,110,'20 圈',null,24)+X_(520,80,34)+T(300,412,'大小也不同，不公平！',RED,30)),
mzF:()=>sv(BG.soft+panel(90,40,420,310,'#5f3dc4')+['0010','1000','0010'].map((r,b)=>[...r].map((c,a)=>rr(104+a*99,54+b*96,92,90,12,c==='1'?'#4527a0':'#e5dbff')).join('')).join('')+G3(110,60,.55,'robo','bob')+G3(310,154,.55,'bug','wig')+G3(410,250,.55,'twist')+G3(110,250,.55,'dist')+T(300,410,'小心迷糊虫！',PUR,32)),
waA:()=>sv(BG.beach+G3(20,150,1.4,'tent')+G3(420,170,1.2,'tent')+G3(230,190,1,'jar')+ln('M270 180q-10-18 0-34M300 176q-10-18 0-34M330 180q-10-18 0-34','#fff',6,'class="bob"')+G3(130,270,1,'kidA')+G3(330,270,1,'kidB')+T(300,50,'让热水保温',ORG,32)),
waB:()=>sv(BG.beach+[['towel','毛巾'],['news','报纸'],['rainc','雨衣'],['tentb','帐篷套']].map(([k,n],i)=>panel(12+i*146,110,138,200)+G3(20+i*146,118,.87,k,'bob')+TX(81+i*146,288,n,26)).join('')+T(300,60,'哪一种隔热效果最好？',ORG,30)),
waC:()=>sv(BG.soft+jarW(60,130,1.5,1,'#e64980')+jarW(330,130,1.5,1,'#ffd43b')+sm(thermoIn(.8),110,30,.9)+sm(thermoIn(.45,'#1c7ed6'),390,30,.9)+T(165,370,'水温高',RED,28)+T(435,370,'水温低',BLU,28)+T(300,424,'操作性定义',PUR,24)),
waD:()=>sv(BG.soft+[['#e64980'],['#ced4da'],['#ffd43b'],['#5c8d5a']].map(([c],i)=>jarW(20+i*142,120,.95,1,c)).join('')+ln('M20 178h560',RED,4,'stroke-dasharray="10 9"')+T(300,60,'水一样多，瓶子一样大',GRN,30)+T(300,330,'只有材料不同',ORG,30)),
waE:()=>sv(BG.beach+`<g transform="translate(210 50) scale(1.6)">${rr(36,26,50,96,10,'#ff922b')}${rr(36,60,50,30,0,'#e8590c')}${rr(40,4,42,26,8,'#fff','stroke="#ced4da" stroke-width="3"')}</g>`+G3(20,240,1.2,'kidA')+G3(420,240,1.2,'kidB')+T(300,405,'减慢热的散失',ORG,32)),
waF:()=>sv(BG.soft+G3(30,110,1.2,'jar')+sm(jarIn('',0,.3),215,111,1.2)+sm(jarIn('',1,.9),390,70,1.5)+ln('M30 196h540',RED,4,'stroke-dasharray="10 9"')+X_(300,90,22)+X_(495,50,22)+T(300,380,'找出不公平的地方！',RED,32)),
leA:()=>sv(BG.room+wheelBig(150,220)+G3(330,150,1.6,'kidS')+`<g class="wig">${sm(IC.wrench,240,60,.9)}</g>`+T(300,408,'螺丝帽太紧了！',ORG,32)),
leB:()=>sv(BG.soft+`<g transform="translate(90 200)">${rr(30,-20,390,40,20,'#adb5bd')}${ci(30,0,56,'#ced4da')}${pa('M30-28l24 14v28l-24 14-24-14v-28z','#495057')}</g>`+G3(430,60,1,'hand','bob')+arrow(490,170,490,190,ORG,10)+ln('M120 290h390',GRN,8)+pa('M126 276l-22 14 22 14zM504 276l22 14-22 14z',GRN)+T(300,330,'越远越省力',GRN,30)+T(120,120,'螺丝帽',null,24)),
leC:()=>sv(BG.farm+lev(520,-8)+T(240,372,'支点',PUR,28)+T(500,150,'动力点',ORG,28)+arrow(500,176,500,214,ORG,11)),
leD:()=>sv(BG.farm+lev(540,-8)+ln('M246 386h290',GRN,8)+T(400,418,'距离越远，力越小',GRN,28)+arrow(540,140,540,186,ORG,8)+T(300,50,'假设',PUR,32)),
leE:()=>sv(BG.farm+lev(400,-8,1)+T(130,120,'重物位置相同',GRN,24)+T(450,150,'只改变动力点',ORG,24)+T(300,418,'公平的实验',PUR,28)),
leF:()=>sv(BG.farm+lev(500,-8)+G3(30,270,.7,'cat','hop')+G3(470,80,.8,'hand','bob')+T(300,60,'拖动小手，再按用力！',ORG,30)),
baA:()=>sv(BG.town+pa('M240 330V280h110v-46h110v-46h140v142z','#868e96')+ln('M60 330L470 180','#d9a066',14)+`<g transform="translate(150 100) rotate(-20 100 100)">${sm(IC.kidW,0,40,1)}${sm(IC.barrow,100,60,.9)}</g>`+T(300,410,'木板长，比较轻松',GRN,30)),
baB:()=>sv(BG.town+panel(20,70,272,270)+panel(308,70,272,270)+pa('M130 270h140V150z','#e9d8b8')+ln('M130 268L270 150','#8a5a3a',10)+pa('M330 270h230v-86z','#e9d8b8')+ln('M330 268L560 184','#8a5a3a',10)+T(156,310,'短木板：费力',RED,24)+T(444,310,'长木板：省力',GRN,24)+T(300,400,'倾斜度越小，力越小',PUR,30)),
baC:()=>sv(BG.soft+['rampA','rampB','rampC'].map((k,i)=>panel(12+i*196,80,184,230)+G3(20+i*196,90,1.2,k)+T(104+i*196,286,['5 牛顿','8 牛顿','12 牛顿'][i],[GRN,ORG,RED][i],24)).join('')+T(300,390,'斜面越陡，拉力越大',PUR,30)),
baD:()=>sv(BG.soft+panel(80,30,440,330)+ln('M140 60v250h350','#495057',7)+rr(180,220,60,88,4,BLU)+rr(280,160,60,148,4,ORG)+rr(380,90,60,218,4,PNK)+T(310,340,'横轴：改变的事项',ORG,20)+T(136,44,'纵轴：测量的结果',BLU,20)+T(300,410,'条形统计图',PUR,32)),
baE:()=>sv(BG.soft+G3(40,100,1.5,'kidA')+G3(230,60,1.2,'chart','bob')+G3(390,100,1.5,'kidB')+T(140,350,'画图：沟通',GRN,24)+T(450,350,'看懂：诠释资料',BLU,24)),
baF:()=>sv(BG.soft+panel(150,30,300,320)+ln('M190 60v250h230','#495057',7)+rr(270,170,80,138,6,ORG)+ci(310,170,20,'#fff','stroke="#e8590c" stroke-width="7"')+arrow(310,140,310,76,ORG,11)+finger(360,190,-150,.8)+T(300,410,'把条形往上拉！',ORG,32)),
muA:()=>sv(BG.room+[0,1,2,3].map(i=>`<g transform="translate(${40+i*135} 130) scale(.95)">${gl(.15+i*.22)}</g>`).join('')+ln('M520 60L450 140','#8a5a3a',10,'class="wig"')+G3(260,20,.7,'note','bob')+T(300,405,'敲一敲，会振动发声',PUR,30)),
muB:()=>sv(BG.room+`<g transform="translate(60 60) scale(1.6)">${gl(.12)}</g><g transform="translate(340 60) scale(1.6)">${gl(.9)}</g>`+T(172,345,'水少：音调高',RED,28)+T(452,345,'水多：音调低',BLU,28)),
muC:()=>sv(BG.soft+vars('glassW','note','glassW')+T(110,370,'水的体积',ORG,23)+T(300,370,'音调高低',BLU,23)+T(492,370,'杯子和力度',GRN,23)),
muD:()=>sv(BG.night+[0,1,2,3,4].map(i=>`<g transform="translate(${20+i*114} 220) scale(.8)">${gl(.9-i*.19)}</g>`).join('')+[[60,70],[300,120],[410,50]].map(([x,y])=>pa(`M${x} ${y}q26 34 0 50-26-16 0-50z`,'#4dabf7','class="bob"')).join('')+G3(480,50,.7,'note','wig')+T(300,412,'音乐会开始！',PUR,32)),
biA:()=>sv(BG.soft+steps(['观察','提出问题','作出假设','控制变数','进行实验','记录结果','诠释资料','作出结论'],3)+T(300,418,'一步一步来',PUR,28)),
biB:()=>sv(BG.soft+steps(['观察','提出问题','作出假设','控制变数','进行实验','记录结果','诠释资料','作出结论'])+T(300,418,'最后，分享实验报告',GRN,28)),
biC:()=>sv(BG.soft+rr(190,40,220,64,32,'#ffd8a8')+TX(300,83,'作出假设',30)+arrow(300,106,300,150,ORG,9)+rr(190,154,220,64,32,'#d0ebff')+TX(300,197,'进行实验',30)+arrow(240,220,170,270,GRN,9)+arrow(360,220,430,270,RED,9)+rr(30,276,240,60,30,'#d3f9d8')+TX(150,316,'假设被接受',27)+rr(330,276,250,60,30,'#ffc9c9')+TX(455,316,'假设不被接受',27)+ln('M520 272Q570 120 420 74',RED,9)+pa('M436 56l-26 16 28 16z',RED)+T(530,160,'重试',RED,26)+T(300,405,'不被接受，也不是失败！',PUR,28)),
biD:()=>sv(BG.room+`<g transform="translate(60 50)">${rr(40,190,120,14,4,'#8a5a3a')}${ln('M54 204v100M146 204v100','#8a5a3a',10)}${sm(IC.bottleP,30,20,1.25)}${rr(82,120,72,60,6,'#4dabf7','opacity=".7"')}${ln('M160 172Q270 180 310 300','#339af0',9)}</g>`+rr(170,358,380,26,4,'#ffd43b')+G3(350,250,.8,'vol')+T(300,420,'设计实验来检验',PUR,28)),
biE:()=>sv(BG.lake+G3(180,130,1.8,'duckc','bob')+['思考','制作','沟通','改良'].map((t,i)=>T(90+i*140,60,t,[ORG,BLU,GRN,PNK][i],28)+(i<3?arrow(135+i*140,60,178+i*140,60,'#495057',6):'')).join('')+T(300,412,'水陆两栖车',PUR,30)),
biF:()=>sv(BG.night+G3(20,90,1.5,'bulb','bob')+panel(280,50,280,280)+Array.from({length:16},(_,i)=>rr(294+(i%4)*64,64+(i/4|0)*64,58,58,10,i%5===0?'#ffd43b':'#e5dbff')).join('')+[0,5,10,15].map(i=>sm(IC.star5,300+(i%4)*64,70+(i/4|0)*64,.33)).join('')+T(300,400,'连成两条线！',PUR,32)),
};
function wheelBig(x,y){return ci(x,y,120,'none','stroke="#343a40" stroke-width="16"')+Array.from({length:10},(_,i)=>ln(`M${x} ${y}L${x+Math.cos(i*.628)*112} ${y+Math.sin(i*.628)*112}`,'#adb5bd',4)).join('')+ci(x,y,24,'#868e96')+pa(`M${x} ${y-15}l13 8v15l-13 8-13-8v-15z`,'#495057')}
function gl(v){const h=78*v,y=92-h;return pa('M22 14h96l-8 74q-40 22-80 0z','#ffffffb0','stroke="#a5d8ff" stroke-width="5"')+`<clipPath id="g${Math.round(v*1000)}"><path d="M26 18h88l-7 68q-37 18-74 0z"/></clipPath><g clip-path="url(#g${Math.round(v*1000)})">${rr(20,y,100,120,0,'#339af0','opacity=".75"')}</g>`+ln('M70 102v26M42 132h56','#a5d8ff',7)}
function lev(hx,deg,mk){return `<g transform="rotate(${deg} 240 320)">${ln('M80 306H560','#8a5a3a',16)}${sm(IC.rock,60,170,1)}${mk?[320,400,480].map(x=>ci(x,306,9,'#ffd43b')).join(''):''}${ci(hx,306,13,ORG)}</g>${pa('M240 316l34 44h-68z','#5f3dc4')}`}
const ship=()=>svg('0 0 460 330',`<g class="bob">${sm(IC.lens,16,10,.8)}</g><g class="bob" style="animation-delay:-1s">${sm(IC.bulb,336,14,.86)}</g>${el(230,312,190,14,'#0003')}${sm(IC.jar,8,186,.92)}${sm(IC.chart,322,176,.98)}<g transform="translate(130,58) scale(1.02)">${robotIn}</g>${sm(IC.boat,44,228,.66)}${sm(IC.clock,318,250,.48)}`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS,ship};
