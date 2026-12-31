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

const cellRow=(n,r=70)=>{ // n 个细胞
 if(n===1)return `<circle cx="100" cy="100" r="${r}" fill="url(#gC)"/><circle cx="100" cy="100" r="${r*.3}" fill="#e8456b" opacity=".75"/>`;
 const k={2:[[-.5,0],[.5,0]],4:[[-.46,-.46],[.46,-.46],[-.46,.46],[.46,.46]]}[n]||Array.from({length:n},(_,i)=>{const a=i*2.39996,q=.8*Math.sqrt((i+.4)/n);return[Math.cos(a)*q,Math.sin(a)*q]});
 const cr={2:.5,4:.45,8:.34,16:.25}[n]||.2;
 return k.map(([x,y])=>`<g transform="translate(${100+x*r},${100+y*r})"><circle r="${cr*r}" fill="url(#gC)" stroke="#f0776d" stroke-width="2"/><circle r="${cr*r*.3}" fill="#e8456b" opacity=".75"/></g>`).join('')};
const cell=n=>`<circle cx="100" cy="100" r="88" fill="url(#gE)"/><circle cx="100" cy="100" r="78" fill="#fffbe9"/>${cellRow(n)}`;
const sperm=(x,y,a,s=1,face=0)=>`<g transform="translate(${x},${y}) rotate(${a}) scale(${s})">${ln('M-14 0q-14-12-26 0t-26 0-22 0','#5b6fd6',5,'class="tail"')}${el(0,0,19,13,'#6f83ea')}${el(-3,-5,10,4,'#fff','opacity=".45"')}${face?'<circle cx="7" cy="-3" r="2.6" fill="#1d1b4c"/><circle cx="7" cy="5" r="2.6" fill="#1d1b4c"/>':''}</g>`;

const P=(id,name,inner)=>`<g class="part" data-p="${id}" data-n="${name}">${inner}</g>`;
const ART={
female:()=>svg('0 0 600 470',`
${P('tube','输卵管',`${ln('M250 118C190 50 90 40 74 150','url(#gU)',24)}${ln('M350 118C410 50 510 40 526 150','url(#gU)',24)}${ln('M250 116C190 50 92 42 76 146','#ffc3cb',7,'opacity=".8"')}${ln('M350 116C410 50 508 42 524 146','#ffc3cb',7,'opacity=".8"')}
${[74,526].map(x=>[-22,-8,8,22].map(d=>ln(`M${x} 146q${d*.4} 14 ${d} 30`,'#e8456b',9)).join('')).join('')}`)}
${P('ovary','卵巢',[118,482].map(x=>`${el(x,214,44,31,'url(#gO)')}${[[-18,-6],[4,-12],[18,4],[-4,10]].map(([a,b])=>`<circle cx="${x+a}" cy="${214+b}" r="7" fill="url(#gE)"/>`).join('')}${el(x-14,196,16,5,'#fff','opacity=".6"')}`).join(''))}
${P('vagina','阴道',`<path d="M262 318h76v116q0 18-18 18h-40q-18 0-18-18z" fill="#d93a64"/><rect x="284" y="312" width="32" height="140" rx="14" fill="url(#gUi)"/>${[345,372,399,426].map(y=>ln(`M288 ${y}q12 6 24 0`,'#e8708a',3)).join('')}`)}
${P('uterus','子宫',`<path d="M300 58c78 0 116 44 100 104-16 62-52 96-60 168h-80c-8-72-44-106-60-168-16-60 22-104 100-104z" fill="url(#gU)"/><path d="M300 104c42 0 62 22 52 56-12 40-36 62-42 146h-20c-6-84-30-106-42-146-10-34 10-56 52-56z" fill="url(#gUi)"/>${ln('M222 104q18-24 52-28','#fff',9,'opacity=".5"')}`)}`),
male:()=>svg('0 0 600 470',`
${ln('M196 286C150 190 214 96 292 96','#f2c14e',11)}${ln('M404 286C450 190 386 96 308 96','#f2c14e',11)}
<path d="M300 190c96 0 158 54 158 130 0 70-66 112-158 112s-158-42-158-112c0-76 62-130 158-130z" fill="#ffdcc2" stroke="#eda880" stroke-width="4"/>
${P('testis','睾丸',[208,392].map(x=>`${el(x,324,46,60,'url(#gU)','stroke="#c93b5f" stroke-width="3"')}${el(x-14,298,12,17,'#fff','opacity=".4"')}`).join(''))}
${P('penis','阴茎',`<path d="M266 120h68v214q0 34-34 34t-34-34z" fill="#f4bd97" stroke="#d99068" stroke-width="4"/><path d="M300 104v258" stroke="#d99068" stroke-width="6" stroke-dasharray="4 11" stroke-linecap="round"/>`)}`),
nerve:()=>svg('0 0 420 560',`
<g fill="url(#gH)"><circle cx="210" cy="82" r="66"/><rect x="190" y="130" width="40" height="50"/><path d="M150 164h120q40 0 44 40l-10 150q-4 26-30 26H146q-26 0-30-26l-10-150q4-40 44-40z"/></g>
<g stroke="url(#gH)" stroke-width="46" fill="none" ${S}><path d="M126 196Q90 270 66 350"/><path d="M294 196Q330 270 354 350"/></g><g stroke="#20688b" stroke-width="58" fill="none" ${S}><path d="M168 370L160 520"/><path d="M252 370L260 520"/></g>
${ln('M160 60q10-28 40-34','#fff',7,'opacity=".25"')}
${P('nerves','周围神经',`<g class="hit" stroke="#000" stroke-opacity="0" stroke-width="44" fill="none"><path d="M205 190Q120 190 66 350M215 190Q300 190 354 350M205 360L160 520M215 360L260 520M140 240h50M230 240h50M150 310h45M225 310h45"/></g><g stroke="#ff9d3c" fill="none" ${S} stroke-width="6"><path d="M210 190Q120 190 66 350M210 190Q300 190 354 350M210 352Q168 372 160 520M210 352Q252 372 260 520"/><path stroke-width="4" d="M210 230q-40-4-66 16M210 230q40-4 66 16M210 262q-40-4-64 16M210 262q40-4 64 16M210 296q-40-4-62 16M210 296q40-4 62 16M210 328q-34-2-54 16M210 328q34-2 54 16M112 246l-22-2M96 280l14 14M80 316l-16-8M308 246l22-2M324 280l-14 14M340 316l16-8M176 420l-18 12M164 460l16 14M160 494l-16 8M244 420l18 12M256 460l-16 14M260 494l16 8M66 350l-12 14M66 350l2 18M354 350l12 14M354 350l-2 18"/></g>`)}
${P('cord','脊髓',`<rect x="188" y="124" width="44" height="236" fill="#000" fill-opacity="0"/><path d="M210 118V356" stroke="#ffd23f" stroke-width="19" ${S}/><path d="M206 124V350" stroke="#fff6c0" stroke-width="5" ${S}/>${[150,175,200,225,250,275,300,325].map(y=>ln(`M202 ${y}h16`,'#e5a100',3)).join('')}`)}
${P('brain','脑',`<path d="M210 32c-14-10-38 0-42 14-20 6-22 32-10 42 0 20 24 32 52 30 28 2 52-10 52-30 12-10 10-36-10-42-4-14-28-24-42-14z" fill="url(#gBr)" stroke="#d9487a" stroke-width="3"/>${ln('M210 34v82M180 50q14 2 12 16M164 74q18-6 26 8M178 104q2-14 18-12M240 50q-14 2-12 16M256 74q-18-6-26 8M242 104q-2-14-18-12','#d9487a',4)}`)}`),
egg:()=>svg('0 0 300 240',`<circle cx="150" cy="120" r="104" fill="#ffe28a" opacity=".4"/><circle cx="150" cy="120" r="86" fill="url(#gE)"/><circle cx="150" cy="120" r="70" fill="#fff6d2"/><circle cx="150" cy="104" r="22" fill="url(#gC)"/><circle cx="126" cy="132" r="6" fill="#2b2440"/><circle cx="174" cy="132" r="6" fill="#2b2440"/>${ln('M140 146q10 10 20 0','#2b2440',4)}${el(112,146,9,5,'#ffb3a7')}${el(188,146,9,5,'#ffb3a7')}${ln('M96 86q14-28 42-34','#fff',8)}`),
race:()=>svg('0 0 420 240',`<circle cx="356" cy="120" r="58" fill="url(#gE)"/><circle cx="356" cy="120" r="46" fill="#fff6d2"/><circle cx="356" cy="120" r="14" fill="url(#gC)"/>${sperm(250,118,0,1.5,1)}${sperm(160,60,8,1.1,1)}${sperm(150,176,-8,1.1,1)}${sperm(92,112,2,.95,1)}${sperm(238,36,16,.8,1)}${sperm(236,208,-16,.8,1)}`),
cells:()=>svg('0 0 560 160',[1,2,4,8].map((n,i)=>`<g transform="translate(${i*140},10) scale(.68)">${cell(n)}</g>${i<3?ln(`M${i*140+137} 78h10m-5-6l6 6-6 6`,'#fff',5):''}`).join('')),
neuron:()=>svg('0 0 560 220',`${ln('M90 110Q180 70 280 110T470 110','#4fd1ff',10)}${[90,280,470].map((x,i)=>`<g transform="translate(${x},110)">${[0,45,90,135,180,225,270,315].map(a=>`<g transform="rotate(${a})">${ln('M20 0Q44 -8 58 4M46 -2l12-10','#4fd1ff',6)}</g>`).join('')}<circle r="34" fill="url(#gB)"/><circle r="13" fill="#ffe28a"/></g>`).join('')}<circle cx="185" cy="90" r="34" fill="url(#gY)"/>${pa('M190 66l-22 28h15l-8 24 24-30h-15z','#fff')}`),
monster:()=>svg('0 0 260 240',`<g class="mon">${el(130,226,70,9,'#0004')}<path d="M130 24c62 0 92 46 88 104-2 40 8 62-6 84-10 12-22-8-34-6s-14 16-28 14-14-14-24-14-14 14-26 14-14-14-26-14-20 16-30 6c-14-22-2-44-4-84-4-58 28-104 90-104z" fill="#8b5bd6"/><path d="M178 44c40 40 26 90 28 130 0 20-8 34-28 32-12 2-14 16-28 14 40-40 50-110 28-176z" fill="#6a3db8"/>${ln('M96 32Q84 4 62 10M164 32q12-28 34-22','#8b5bd6',10)}<circle cx="60" cy="11" r="9" fill="#ff7ab8"/><circle cx="200" cy="11" r="9" fill="#ff7ab8"/><circle cx="100" cy="100" r="26" fill="#fff"/><circle cx="162" cy="100" r="20" fill="#fff"/><path d="M100 100m0-14a14 14 0 1 1-12 20 9 9 0 1 1 10-10" fill="none" stroke="#2b2440" stroke-width="5"/><circle cx="162" cy="102" r="8" fill="#2b2440"/><path d="M88 146q44 34 86 0-4 40-43 40t-43-40z" fill="#3b1c6e"/>${pa('M104 154l10 14 10-10zM140 159l10 10 8-14z','#fff')}<text x="130" y="58" font-size="30" font-weight="900" fill="#ffe28a" text-anchor="middle">?</text></g>`),
};
// 胎儿：m = 月份
function fetusIn(m){
 if(m<=2)return `<g transform="translate(24,20) scale(.78)">${ln('M96 60Q150 90 132 146 116 176 92 160','#f7b48d',34)}<circle cx="84" cy="66" r="44" fill="url(#gS)"/><circle cx="66" cy="70" r="6" fill="#5a3a3f"/>${ln('M124 104l-20 8M118 146l-18-2','#f2a27c',13)}</g>`;
 return `<path d="M104 92c50-10 74 34 60 74-10 28-46 30-66 16z" fill="url(#gS)"/>${ln('M146 172Q104 188 96 152','#f7b48d',24)}${ln('M96 152Q110 176 78 178','#f2a27c',19)}<circle cx="82" cy="70" r="50" fill="url(#gS)"/><path d="M96 22q38 6 36 50-2 20-14 32 8-50-22-82z" fill="#f0a57f" opacity=".6"/>${ln('M52 76q8 7 16 0','#5a3a3f',4)}${ln('M46 94q6 5 12 1','#c96a62',4)}<circle cx="60" cy="90" r="7" fill="#ff9d95" opacity=".7"/>${ln('M106 70q10-8 10 4t-10 8','#e08c6a',4)}${ln('M122 116Q94 132 74 118','#f2a27c',17)}<circle cx="72" cy="117" r="10" fill="#ffd9bd"/>`}
function womb(m,moving){
 const s={2:.42,4:.62,5:.86,6:.8,8:.96,9:1.08}[m]||.9,flip=m>=8;
 return svg('0 0 340 340',`<path d="M150 300h50v36h-50z" fill="#d93a64"/><circle cx="170" cy="164" r="156" fill="url(#gU)"/><circle cx="170" cy="164" r="134" fill="url(#gW)"/>
<path d="M176 30a134 134 0 0 1 122 96q-30 4-46-24-18-36-60-34-22-10-16-38z" fill="#a92346"/>${ln('M198 46q50 8 78 56','#d9506e',6)}
${ln(`M246 88Q286 150 230 176T${flip?190:178} ${flip?150:186}`,'#8d5bc4',11)}${ln(`M246 88Q286 150 230 176T${flip?190:178} ${flip?150:186}`,'#c9a4ee',3,'stroke-dasharray="7 9" class="flow"')}
<g class="bob"><g transform="translate(${flip?172:158},${flip?172:182}) scale(${s}) ${flip?'rotate(180)':''} translate(-106,-104)">${fetusIn(m)}</g></g>${el(96,82,26,12,'#fff','opacity=".45" transform="rotate(-40 96 82)"')}`)}
Object.assign(ART,{womb:()=>womb(5),womb2:()=>womb(2),womb4:()=>womb(4),womb9:()=>womb(9)});

// 小人：关节坐标画出姿势
function fig(o){const c=o.c||'#ff7a59',l=(p,k,w)=>ln('M'+p.map(q=>q.join(' ')).join('L'),k,w);
 const n=o.neck,h=o.hip,hd=o.head||[n[0],n[1]-26];
 return `${(o.legs||[]).map((p,i)=>l([h,...p],i?'#3d4f8f':'#2f3d73',13)).join('')}${o.arms&&o.arms[0]?l([[n[0],n[1]+8],...o.arms[0]],'#eda880',9):''}${l([[n[0],n[1]+8],h],c,26)}${o.arms&&o.arms[1]?l([[n[0],n[1]+8],...o.arms[1]],'#ffcfa8',9):''}
<circle cx="${hd[0]}" cy="${hd[1]}" r="20" fill="#ffd9bd"/><path d="M${hd[0]-20} ${hd[1]}a20 20 0 0 1 40 0q-10-10-20-9t-20 9z" fill="#4a2c3a"/><circle cx="${hd[0]+6}" cy="${hd[1]+3}" r="2.6" fill="#2b2440"/><circle cx="${hd[0]-5}" cy="${hd[1]+3}" r="2.6" fill="#2b2440"/>${ln(`M${hd[0]-4} ${hd[1]+10}q5 4 9 0`,'#c0474f',2.5)}`}
const chair=ln('M34 104V62M34 98h38M40 98v28M70 98v28','#b9764a',7);
const bub=(t,c)=>`<circle cx="70" cy="70" r="52" fill="${c}"/><circle cx="52" cy="50" r="13" fill="#fff" opacity=".5"/><text x="70" y="84" text-anchor="middle" font-size="38" font-weight="800" fill="#fff" font-family="Arial,sans-serif">${t}</text>`;
const plate=`<circle cx="70" cy="70" r="56" fill="#fff"/><circle cx="70" cy="70" r="44" fill="#e9f0f7"/><path d="M70 70V26a44 44 0 0 1 38 66z" fill="#ff8a5c"/><path d="M70 70l38 22a44 44 0 0 1-76 0z" fill="#ffd23f"/><path d="M70 70L32 92A44 44 0 0 1 70 26z" fill="#5fc25a"/>${ln('M84 50q12 4 12 16M50 54q-8 4-6 14M60 96q10 6 20 0','#fff',5,'opacity=".7"')}`;
const helm=`<path d="M18 84a52 52 0 0 1 104 0v10H18z" fill="#e5484d"/><path d="M84 36q38 10 38 48v10H96q6-30-12-58z" fill="#b92d3b"/><path d="M66 62h54q4 10 2 24H72q-10-8-6-24z" fill="#9be4ff"/><rect x="14" y="92" width="112" height="10" rx="5" fill="#3a2a4a"/>${ln('M34 66q8-16 24-20','#fff',7,'opacity=".7"')}`;
const no=ln('M24 24L116 116','#fff',18)+ln('M24 24L116 116','#e5484d',10);
const IC={
o2:bub('O₂','#ff6b6b'),co2:bub('CO₂','#7d8597').replace('font-size="38"','font-size="32"'),food:plate,
waste:`<path d="M34 46h72l-8 72q-1 8-9 8H51q-8 0-9-8z" fill="#8f7d6b"/><rect x="26" y="32" width="88" height="14" rx="7" fill="#6e5f50"/><rect x="56" y="20" width="28" height="14" rx="5" fill="#6e5f50"/>${ln('M56 60l4 50M70 60v50M84 60l-4 50','#c9b8a3',6)}`,
baby:`<g transform="translate(-2,0) scale(.72)">${fetusIn(5)}</g>`,
mother:fig({neck:[70,58],hip:[70,100],legs:[[[62,130]],[[80,130]]],arms:[[[50,84],[62,94]],[[92,84],[80,94]]],c:'#7a5cc9'})+pa('M48 34q0-26 22-26t22 26q4 22-4 34-2-20-6-30-16 4-28-2-4 20-6 32-4-14 0-34z','#4a2c3a')+el(74,90,17,16,'#9a80de'),
heart:`<path d="M70 122C10 82 14 30 46 28q16 0 24 18 8-18 24-18c32 2 36 54-24 94z" fill="#e5484d"/><path d="M104 32c24 14 16 56-34 90 60-40 56-86 34-90z" fill="#b92d3b"/>${ln('M34 50q2-10 12-12','#fff',7,'opacity=".7"')}${ln('M24 78h24l8-16 12 32 10-20 6 4h30','#fff',5)}`,
lungs:`${ln('M70 14v40M70 54L50 68M70 54l20 14','#7aa7d9',10)}<path d="M58 46C28 40 14 84 18 116q18 10 40-4z" fill="#ff8fa3"/><path d="M82 46c30-6 44 38 40 70q-18 10-40-4z" fill="#f2708a"/>${ln('M50 68l-14 22M90 68l14 22M46 78l4 20M94 78l-4 20','#fff',5,'opacity=".7"')}`,
stomach:`<path d="M58 14v26C40 44 24 60 26 86c2 26 30 40 58 34 28-4 34-34 32-50-2-20-20-34-34-28-6 2-8 4-8-2V14z" fill="#ff8a7a"/><path d="M40 84q14 10 32 2t40-2c0 20-10 34-30 37-26 4-48-10-42-37z" fill="#ffd23f"/><circle cx="60" cy="100" r="5" fill="#fff"/><circle cx="84" cy="98" r="4" fill="#fff"/><circle cx="74" cy="110" r="4" fill="#fff"/>`,
gut:`${ln('M26 116V38q0-10 10-10h68q10 0 10 10v78','#e77f6d',18)}${ln('M46 56h46q8 0 8 8t-8 8H54q-8 0-8 8t8 8h36q8 0 8 8t-8 8H72v16','#ffb3a0',12)}`,
dance:fig({neck:[70,54],hip:[68,86],legs:[[[48,104],[36,128]],[[92,98],[108,118]]],arms:[[[44,46],[30,24]],[[98,54],[116,36]]],c:'#ff5fa2'})+pa('M108 14v20a8 6 0 1 1-4-5V10l18-4v8z','#7a5cc9'),
talk:fig({neck:[48,62],hip:[48,100],legs:[[[42,130]],[[56,130]]],arms:[[[30,84]],[[74,82],[84,66]]],c:'#12a594'})+`<path d="M78 14h48q8 0 8 8v22q0 8-8 8h-30l-14 12 2-14q-12-2-12-8V20q0-6 6-6z" fill="#fff"/>${[88,103,118].map(x=>`<circle cx="${x}" cy="33" r="5" fill="#12a594"/>`).join('')}`,
write:`<rect x="22" y="26" width="80" height="98" rx="8" fill="#fff"/>${ln('M36 48h50M36 66h50M36 84h28','#9fb6d6',5)}<g transform="rotate(38 92 84)"><rect x="84" y="28" width="17" height="66" fill="#ffc93c"/><path d="M84 94h17l-8.5 20z" fill="#ffd9bd"/><rect x="84" y="20" width="17" height="12" rx="4" fill="#ff7ab8"/></g>`,
kick:fig({neck:[58,54],hip:[54,86],legs:[[[44,108],[36,130]],[[78,98],[98,106]]],arms:[[[34,66]],[[80,72]]],c:'#2f8fd0'})+`<circle cx="118" cy="108" r="15" fill="#fff" stroke="#2b2440" stroke-width="3"/><path d="M118 100l8 6-3 9h-10l-3-9z" fill="#2b2440"/>`,
stairs:pa('M18 132v-14h30v-20h30V78h30V58h24v74z','#c98f5e')+pa('M18 118h30v6H18zM48 98h30v6H48zM78 78h30v6H78z','#e9b98c')+fig({neck:[58,44],hip:[56,72],legs:[[[52,98]],[[76,70],[80,78]]],arms:[[[42,62]],[[78,56]]],c:'#12a594'}),
helmet:helm,nohelmet:helm+no,
belt:`<rect x="26" y="14" width="88" height="112" rx="20" fill="#4a5a86"/>`+fig({neck:[70,58],hip:[70,98],c:'#ff7a59'})+ln('M50 46L98 112M44 106h54','#ffd23f',9)+'<rect x="88" y="98" width="18" height="16" rx="4" fill="#e5484d"/>',
sit:chair+fig({neck:[52,54],hip:[50,90],legs:[[[80,92],[82,126]]],arms:[[[80,72]]],c:'#12a594'})+ln('M88 78h36M118 78v48','#8a5a3c',7),
slouch:chair+fig({neck:[74,62],head:[92,50],hip:[48,90],legs:[[[80,92],[82,126]]],arms:[[[94,80]]],c:'#8a8fa3'})+ln('M88 84h36M118 84v42','#8a5a3c',7),
lift:fig({neck:[52,54],hip:[44,88],legs:[[[70,96],[62,128]],[[66,100],[52,128]]],arms:[[[84,84]],[[86,80]]],c:'#2f8fd0'})+'<rect x="80" y="70" width="42" height="38" rx="4" fill="#d79a5b"/><rect x="96" y="70" width="10" height="38" fill="#b9764a"/>',
run:fig({neck:[72,50],hip:[62,84],legs:[[[84,98],[72,122]],[[44,100],[22,98]]],arms:[[[50,64],[42,50]],[[92,70],[106,56]]],c:'#ffb020'}),
sleep:`<circle cx="104" cy="32" r="18" fill="#ffe28a"/><circle cx="96" cy="27" r="16" fill="#3b4a8a"/><rect x="14" y="86" width="112" height="34" rx="10" fill="#7f8fe0"/><rect x="18" y="72" width="38" height="22" rx="10" fill="#fff"/><circle cx="46" cy="74" r="17" fill="#ffd9bd"/><path d="M30 68a17 17 0 0 1 30-6q-12-2-18 4t-12 2z" fill="#4a2c3a"/>${ln('M46 78q4 4 8 0','#5a3a3f',3)}<path d="M60 88h66v24H60q-8-12 0-24z" fill="#5b6fd6"/>${ln('M76 44h12l-12 14h12','#fff',4)}`,
wine:`<path d="M56 10h20v30q14 8 14 26v52q0 8-8 8H50q-8 0-8-8V66q0-18 14-26z" fill="#4c8a4a"/><rect x="42" y="72" width="48" height="32" fill="#fff3d6"/><path d="M98 72h30l-4 28q-3 10-11 10t-11-10z" fill="#b92d3b"/>${ln('M113 110v16M102 126h22','#cfdcec',5)}`,
drug:`<g transform="rotate(-35 60 60)"><rect x="22" y="44" width="76" height="32" rx="16" fill="#fff"/><path d="M60 44h22a16 16 0 0 1 0 32H60z" fill="#e5484d"/></g><circle cx="98" cy="96" r="20" fill="#cfd6e6"/>${ln('M86 96h24','#8a94ad',4)}`+no,
shield:`<path d="M70 12l48 16v36q0 42-48 64-48-22-48-64V28z" fill="#12a594"/><path d="M70 12l48 16v36q0 42-48 64z" fill="#0c7f72"/>${ln('M46 70l18 18 32-36','#fff',11)}`,
broken:`<path d="M80 8L30 78h32l-10 54 58-76H76z" fill="#ffd23f"/>${ln('M22 28l96 88','#fff',16)}${ln('M22 28l96 88','#e5484d',9)}`,
ovum:`<circle cx="90" cy="70" r="42" fill="url(#gE)"/><circle cx="90" cy="70" r="13" fill="url(#gC)"/>${sperm(36,70,0,.8,1)}`,
zygote:`<g transform="scale(.7)">${cell(1)}</g>`,embryo:`<g transform="scale(.7)">${cellRow(16,88)}</g>`,
fetus:`<g transform="scale(.7)">${fetusIn(5)}</g>`,
sensor:`<path d="M10 70q60-62 120 0-60 62-120 0z" fill="#fff"/><circle cx="70" cy="70" r="26" fill="#1f8fd0"/><circle cx="70" cy="70" r="12" fill="#2b2440"/><circle cx="79" cy="61" r="6" fill="#fff"/>${ln('M34 34l-8-12M70 24V10M106 34l8-12','#ffd23f',6)}`,
brain:`<g transform="translate(-146,-32) scale(1.03)">${ART.nerve().match(/data-p="brain"[^>]*>([\s\S]*?)<\/g>/)[1]}</g>`,
muscle:`<path d="M20 116V84Q22 34 52 30q14 0 14 14l-10 22q18-18 40-8 26 14 24 44-4 26-40 26H32q-12 0-12-12z" fill="url(#gS)"/><path d="M60 72q28-20 44 8 8 22-14 30-32 6-42-12 4-16 12-26z" fill="#e5484d"/>${ln('M64 84q20-10 34 6M62 98q18-2 30 4','#ff9a8f',4)}`};
IC.eye=IC.sensor;
IC.nerveIn=`<circle cx="30" cy="70" r="20" fill="url(#gB)"/>${ln('M30 50V34M30 90v16M16 56L6 46M16 84L6 94','#4fd1ff',6)}${ln('M50 70h58M94 52l20 18-20 18','#ff9d3c',10)}`;
IC.nerveOut=`<g transform="translate(140,0) scale(-1,1)">${ln('M108 70h-58','#ff9d3c',10)}<circle cx="30" cy="70" r="20" fill="url(#gB)"/>${ln('M30 50V34M30 90v16M16 56L6 46M16 84L6 94','#4fd1ff',6)}${ln('M114 52L96 70l18 18','#ff9d3c',10)}</g>`;
IC.cup=`<path d="M44 26h56l-8 70q-1 8-8 8H60q-7 0-8-8z" fill="#9be4ff"/><path d="M47 52h50l-5 44q-1 8-8 8H60q-7 0-8-8z" fill="#3fb4e6"/>${ln('M6 96q30 4 40-14l54-6M48 92l50-2M52 104l42-1','#ffcfa8',14)}`;
IC.newborn=`<path d="M14 92q56-42 112 0-6 36-56 36T14 92z" fill="#8fd3f4"/><circle cx="70" cy="62" r="38" fill="url(#gS)"/>${ln('M66 24q10-10 12 2','#4a2c3a',5)}${ln('M50 62q6 6 12 0M78 62q6 6 12 0','#5a3a3f',4)}${ln('M62 78q8 7 16 0','#c0474f',4)}<circle cx="46" cy="74" r="7" fill="#ff9d95"/><circle cx="94" cy="74" r="7" fill="#ff9d95"/><path d="M22 96q48-22 96 0-4 32-48 32t-48-32z" fill="#b9e6fa"/>`;

[2,4,6,8,9].forEach(m=>IC['m'+m]=womb(m).replace(/^<svg[^>]*>|<\/svg>$/g,'').replace(/^/,'<g transform="scale(.41)">')+'</g>');
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);
const wide=(...a)=>svg(`0 0 ${a.length*150-10} 140`,a.map((k,i)=>`<g transform="translate(${i*150},0)">${IC[k]}</g>`).join(''));
Object.assign(ART,{
heart:()=>wide('heart','lungs','stomach'),dance:()=>wide('dance','talk'),cup:()=>wide('eye','brain','cup'),
eyeoff:()=>svg('0 0 290 140',`${IC.eye}<g transform="translate(150,0)">${IC.nerveIn}</g>${ln('M205 50l30 40M235 50l-30 40','#e5484d',11)}`),
helmet:()=>wide('helmet','belt'),sit:()=>wide('sit','lift'),run:()=>wide('run','sleep','food'),wine:()=>wide('wine','drug'),
newborn:()=>svg('0 0 140 140',IC.newborn),
family:()=>svg('0 0 300 150',`<g transform="translate(0,8)">${IC.mother}</g><g transform="translate(160,8)">${fig({neck:[70,58],hip:[70,100],legs:[[[60,130]],[[80,130]]],arms:[[[48,86]],[[92,86]]],c:'#2f8fd0'})}</g><g transform="translate(110,62) scale(.62)">${fig({neck:[64,56],hip:[64,96],legs:[[[54,130]],[[74,130]]],arms:[[[30,50]],[[98,50]]],c:'#ffc93c'})}</g>`)});
