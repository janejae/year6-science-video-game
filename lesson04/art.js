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

/* 坐着的小动物：正面、大头 */
function beast(o){const c=o.c,d=o.d||c,l=o.l||'#fff3dc',e=o.ear||'round';
 const ears={round:ci(42,34,14,d)+ci(98,34,14,d)+ci(42,35,8,o.in||'#ffc9b8')+ci(98,35,8,o.in||'#ffc9b8'),
  point:pa('M36 50L36 12 64 32zM104 50L104 12 76 32z',d)+pa('M42 40L42 22 55 32zM98 40L98 22 85 32z',o.in||'#ffc9b8'),
  long:`<g transform="rotate(-38 40 42)">${el(40,28,9,20,d)}${el(40,29,5,13,o.in||'#ffc9b8')}</g><g transform="rotate(38 100 42)">${el(100,28,9,20,d)}${el(100,29,5,13,o.in||'#ffc9b8')}</g>`}[e];
 return `${el(70,133,40,5,'#0002')}${o.tail||ln('M100 118q24 2 20-24',d,8)}${el(70,106,33,28,c)}${el(70,112,19,20,l)}${o.body||''}${el(50,129,14,8,d)}${el(90,129,14,8,d)}${o.mane||''}${ears}${o.horn||''}${el(70,62,37,34,c)}${o.face||''}${el(70,77,o.mw||19,o.mh||13,l)}${eyes2(70,60,16,6.5)}${pa('M63 69q7-4 14 0-2 8-7 8t-7-8z',o.nose||INK)}${ln('M70 77v4M60 82q5 5 10-1 5 6 10 1',INK,2.6)}${blush(70,74,28)}${o.top||''}`}
const stripes=(c)=>ln('M70 30v14M57 32l4 12M83 32l-4 12M34 58l12 3M34 70l11-1M106 58l-12 3M106 70l-11-1',c,5)+ln('M40 98l12 3M39 110l12 0M100 98l-12 3M101 110l-12 0',c,5);
/* 侧面的鱼，头朝右 */
function fish(o){const c=o.c,d=o.d;return `<g class="swim">${pa('M34 70L8 44q-4 26 0 52z',d)}${pa(o.top||'M48 46q20-24 48-8l-8 16z',d)}${pa('M62 92q8 22 24 18l0-20z',d)}${pa(o.b||'M26 70q18-36 56-36 34 2 48 36-14 34-48 36-38 0-56-36z',c)}${o.in||''}${el(82,86,24,9,'#fff','opacity=".25"')}${eye(110,62,6.5)}${ln('M118 80q-6 5-12 2',INK,3)}${pa('M70 72q-14 2-16 16 14 2 22-8z',d)}</g>`}
/* 侧面的鸟，头朝右 */
function bird(o){const c=o.c,d=o.d;return `${o.legs===0?'':ln('M64 116v16M78 116v16M58 132h12M72 132h12',o.bc,4)}${pa(o.tail||'M34 88L6 112q18 6 38-4z',d)}${o.crest||''}${el(66,88,38,30,c)}${el(74,98,24,18,o.l||'#fff')}${ci(90,54,25,o.h||c)}${o.head||''}${o.beak||pa('M110 48l24 8-24 10z',o.bc)}${eye(97,50,6)}${pa('M34 78q24-14 44 4-8 26-36 20-10-8-8-24z',d)}${o.wing||ln('M44 88q10 8 22 4',c,3)}`}
const leaf=(x,y,r,s,c,v)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${pa('M0 0q14-22 0-52-14 30 0 52z',c)}${ln('M0-4V-42',v||'#2b8a3e',2)}</g>`;
const trunk=pa('M46 140q8-40 0-140h48q-8 80 2 140z','#8a5a3a')+ln('M60 8q4 60-2 120M80 14q-4 50 2 110','#6e4429',3);

const lionI=beast({c:'#f4b95a',d:'#e39a35',mane:ring(12,a=>`<g transform="rotate(${a} 70 62)">${el(70,24,13,17,'#a8571f')}</g>`)+ci(70,62,40,'#c06a26'),tail:ln('M100 118q26 0 22-26','#e39a35',7)+ci(122,90,8,'#a8571f')});
const tentacles=(n,c1,c2,h=64)=>Array.from({length:n},(_,i)=>{const x=16+i*108/(n-1),b=(x-70)*.35,q=h+((i*37)%5)*5;return `<g class="tent" style="animation-delay:${-i*.23}s">${ln(`M${70+(x-70)*.62} 112Q${x} ${112-q*.5} ${x+b} ${112-q}`,i%2?c1:c2,12)}${ci(x+b,112-q,7.5,i%2?'#ffd6f0':'#f3c4ff')}</g>`}).join('');

const IC={
heart:`<path d="M70 122C10 82 14 30 46 28q16 0 24 18 8-18 24-18c32 2 36 54-24 94z" fill="#e5484d"/>${ln('M34 50q2-10 12-12','#fff',7,'opacity=".7"')}`,
/* 哺乳动物 */
lion:lionI,
tiger:beast({c:'#ff9f45',d:'#e87e1f',face:stripes('#4a2c2a'),tail:ln('M100 118q26 0 22-26','#e87e1f',8)+ln('M121 98l-8 2M114 114l-4-6','#4a2c2a',4)}),
cheetah:beast({c:'#f7c969',d:'#e6ab3f',face:spots([[52,40],[70,34],[88,40],[42,54],[98,54],[60,44,3],[80,44,3]],'#4a2c2a')+ln('M56 66q-4 10 0 18M84 66q4 10 0 18','#4a2c2a',3.5),body:spots([[44,100],[96,100],[42,114],[98,114],[50,92,3],[90,92,3]],'#4a2c2a')}),
leopard:beast({c:'#e9b04e',d:'#c98a2b',face:[[52,38],[70,32],[88,38],[42,54],[98,54]].map(([x,y])=>ci(x,y,5.5,'#4a2c2a')+ci(x,y,2.4,'#c98a2b')).join(''),body:[[44,98],[96,98],[41,113],[99,113]].map(([x,y])=>ci(x,y,6,'#4a2c2a')+ci(x,y,2.6,'#c98a2b')).join('')}),
hyena:beast({c:'#b59a7a',d:'#7d6650',l:'#8d745c',ear:'round',nose:'#2b2440',mane:ln('M50 34l8-14M62 28l4-16M78 28l2-16M90 34l-2-14','#5d4a3a',7),face:spots([[42,52],[98,52],[54,42,3],[86,42,3]],'#5d4a3a'),body:spots([[44,100],[96,100],[42,112],[98,112],[52,94,3],[88,94,3]],'#5d4a3a')}),
jackal:beast({c:'#d9a066',d:'#a86f3c',ear:'point',mw:15,tail:ln('M100 120q28-2 22-30','#a86f3c',14)+ci(121,88,8,'#4a3426'),face:pa('M58 34q12 14 24 0l-4 26H62z','#b97f49')}),
cat:beast({c:'#adb5bd',d:'#868e96',ear:'point',face:ln('M70 30v12M58 32l3 10M82 32l-3 10','#5f6770',5),top:ln('M44 76L20 72M44 81L22 86M96 76l24-4M96 81l22 5','#5f6770',2.5)}),
deer:beast({c:'#d08c52',d:'#a9683a',ear:'long',mw:15,horn:ln('M54 32Q44 18 48 4M48 16L36 8M86 32Q96 18 92 4M92 16l12-8','#7a4b28',5.5),face:spots([[60,40,3],[80,40,3],[70,46,3]],'#fff3dc'),body:spots([[46,98],[94,98],[43,110],[97,110]],'#fff3dc'),tail:' '}),
zebra:beast({c:'#fff',d:'#dfe3ea',l:'#c9cdd6',ear:'long',mane:pa('M56 34q14-32 28 0z',INK),face:ln('M70 30v16M58 32l6 14M82 32l-6 14M34 56l14 5M35 70l12 0M106 56l-14 5M105 70l-12 0',INK,5),body:ln('M40 96l14 5M38 110l14 0M100 96l-14 5M102 110l-14 0',INK,5),tail:ln('M100 118q20 4 20-14','#dfe3ea',6)}),
elephant:`${el(70,133,46,5,'#0002')}${el(70,104,40,32,'#8f9bb3')}${el(50,129,15,9,'#74819c')}${el(90,129,15,9,'#74819c')}${el(26,58,23,30,'#74819c')}${el(114,58,23,30,'#74819c')}${el(28,60,14,20,'#f3b6c0')}${el(112,60,14,20,'#f3b6c0')}${el(70,54,34,32,'#9eabc4')}${pa('M58 66q-2 30 2 44 4 12 16 10 10-4 6-10-8 2-8-6 0-20 6-38z','#9eabc4')}${ln('M62 86h13M62 96h12','#74819c',3)}${ln('M52 76q-4 12 2 20M88 76q4 12-2 20','#fff',7)}${eyes2(70,54,17,6)}${blush(70,66,24)}`,
kid:`<path d="M24 136q0-38 46-38t46 38z" fill="#4dabf7"/><circle cx="70" cy="62" r="42" fill="#ffd9bd"/><path d="M27 62a43 43 0 0 1 86 0q-14-22-42-20T27 62z" fill="#4a2c3a"/>${eyes2(70,66,16,5.5)}${smile(70,82,10)}${blush(70,78,28)}`,
monkey:beast({c:'#a8693e',d:'#8a5330',l:'#ffdcb8',ear:'round',mw:24,mh:16,face:el(57,58,14,13,'#ffdcb8')+el(83,58,14,13,'#ffdcb8'),tail:ln('M100 118q34 0 24-28-8-12-14 0','#8a5330',7)}),
/* 爬行、两栖、鸟、虫 */
croc:`${el(70,122,60,6,'#0002')}${pa('M8 104Q30 74 66 80l58 4q14 4 12 12l-46 6q-10 18-40 18-30-2-42-16z','#4f9d4a')}${pa('M84 92l52 4q-2 14-22 14H84z','#7fc46b')}${pa('M88 94l5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-7z','#fff')}${pa('M22 88l8-12 8 6 8-12 8 7 8-9 6 10z','#387a36')}${ci(78,74,12,'#4f9d4a')}${ci(78,72,8,'#fff')}${ci(80,72,4.5,INK)}${ln('M36 116v12M66 118v10','#387a36',10)}`,
lizard:`<g class="swim">${ln('M20 112Q-4 84 22 76q26-6 14 18','#5aa83e',8)}${pa('M34 98Q44 62 84 64q34-6 44 14-10 18-38 18-30 14-56 2z','#7cc44e')}${ln('M52 102l-6 18M84 98l8 18','#5aa83e',7)}${spots([[58,80],[72,74],[70,88],[88,78]],'#4b8f33')}${eye(112,74,6)}${ln('M126 82q-10 6-18 2',INK,2.6)}</g>`,
frog:`${el(70,126,46,6,'#0002')}${el(34,112,20,14,'#5a9e3a')}${el(106,112,20,14,'#5a9e3a')}${el(70,92,40,34,'#78c850')}${el(70,104,27,20,'#eaf7c6')}${ci(46,52,16,'#78c850')}${ci(94,52,16,'#78c850')}${ci(46,50,10,'#fff')}${ci(94,50,10,'#fff')}${ci(48,51,5.5,INK)}${ci(92,51,5.5,INK)}${ln('M46 80q24 18 48 0',INK,3.5)}${blush(70,84,32)}`,
hornbill:bird({c:'#2d2a3e',d:'#1f1c2e',h:'#ffe08a',bc:'#8a6a2a',l:'#fff',tail:'M36 84L2 122q24 4 44-14z',wing:ln('M42 86q14 10 30 2','#ffd43b',5),beak:pa('M104 42q34 0 34 34-14-14-34-10z','#ffa726')+pa('M88 34q10-20 38-14 8 6 2 14-20-4-34 4z','#f76707')}),
eagle:bird({c:'#6b4226',d:'#4d2d18',h:'#fff',bc:'#ffb300',l:'#7d5233',beak:pa('M110 46q22 0 20 20-6-6-20-4z','#ffb300'),head:ln('M88 42l16 4','#4d2d18',4)}),
eagleFly:`<g class="flap">${pa('M62 66Q30 10 2 26q6 10 4 18 8 2 10 10 10 0 14 8 14 0 32 14z','#4d2d18')}${pa('M78 66q32-56 60-40-6 10-4 18-8 2-10 10-10 0-14 8-14 0-32 14z','#6b4226')}</g>${pa('M58 98l-10 26h44l-10-26z','#fff')}${el(70,78,19,30,'#6b4226')}${ci(70,48,18,'#fff')}${eyes2(70,46,7,4.5)}${pa('M64 52h12l-6 14z','#ffb300')}${ln('M62 108v10M78 108v10','#ffb300',5)}`,
chicken:bird({c:'#fff4e0',d:'#f0c68c',h:'#fff4e0',bc:'#ff922b',l:'#fff',tail:'M36 88L10 58q-2 34 22 50z',crest:ci(82,28,8,'#e5484d')+ci(92,24,9,'#e5484d')+ci(102,29,7,'#e5484d'),head:el(108,72,6,9,'#e5484d'),beak:pa('M110 48l18 8-18 8z','#ff922b')}),
tit:bird({c:'#8aa04a',d:'#5c7a8c',h:INK,bc:'#4a4a5a',l:'#ffe066',head:el(98,60,13,10,'#fff'),beak:pa('M112 50l12 5-12 5z','#4a4a5a')}),
woodpecker:bird({c:'#2b2a38',d:'#14131f',h:'#2b2a38',bc:'#6b6b7a',l:'#f3efe6',head:el(96,58,14,10,'#fff')+el(72,44,9,8,'#e5484d'),beak:pa('M112 48l28 7-28 7z','#6b6b7a'),wing:ln('M44 84l20 6M46 94l14 4','#fff',5),tail:'M36 90L16 124l22-4z',crest:el(52,112,14,8,'#e5484d')}),
spider:`${[[-1,1],[1,1]].map(([k])=>[[34,30],[18,56],[18,92],[34,116]].map(([x,y])=>ln(`M70 72Q${70+k*30} ${y-14} ${70+k*(70-x)} ${y}`,INK,5)).join('')).join('')}${el(70,86,26,30,'#ffd43b')}${ln('M48 76h44M45 88h50M50 101h40',INK,7)}${ci(70,52,19,'#7a6a58')}${eyes2(70,50,8,5)}${smile(70,59,5)}`,
bee:`<g class="flap">${el(54,40,17,25,'#d0ebff','opacity=".9" transform="rotate(-24 54 40)"')}${el(84,38,17,25,'#d0ebff','opacity=".9" transform="rotate(18 84 38)"')}</g>${el(66,82,42,30,'#ffd43b')}${pa('M42 58q-8 24 0 48l12 4q-8-28 0-56zM66 52q-8 30 0 60h12q-8-30 0-60z',INK)}${pa('M24 82L8 78l16 14z',INK)}${ci(100,76,21,'#ffd43b')}${eye(106,72,6)}${smile(106,84,5)}${ln('M100 56q4-14 14-14M110 58q8-10 16-6',INK,3.5)}`,
mantis:`${ln('M58 128l10-34M84 126L74 94M44 118l22-28','#4f9d2f',5)}${pa('M22 118Q40 80 78 70l6 14Q60 104 22 118z','#69b83c')}${ln('M82 76L96 48','#7ccf4a',13)}${ln('M88 66l26 4 6-24M84 74l28 12 12-20','#4f9d2f',6)}${pa('M82 30q18-14 36 0-4 22-18 26-14-4-18-26z','#8fdc5a')}${eye(88,33,6.5)}${eye(112,33,6.5)}${ln('M94 22L84 6M106 22l12-16','#4f9d2f',3)}${smile(100,46,4)}`,
cicada:`${el(48,88,17,38,'#cfe8f5','opacity=".9" transform="rotate(18 48 88)"')}${el(92,88,17,38,'#cfe8f5','opacity=".9" transform="rotate(-18 92 88)"')}${el(70,84,19,36,'#7a5c3e')}${ln('M56 80h28M56 92h28M60 104h20','#53391f',4)}${el(70,46,28,18,'#94734f')}${ci(46,42,8,'#e5484d')}${ci(94,42,8,'#e5484d')}${ci(47,41,3,INK)}${ci(93,41,3,INK)}${smile(70,50,6)}`,
centipede:`${Array.from({length:8},(_,i)=>{const x=20+i*13,y=86+Math.sin(i*.9)*16;return ln(`M${x} ${y-9}l-4-14M${x} ${y+9}l-4 14`,'#d9480f',4)+ci(x,y,11,i%2?'#e8590c':'#c2410c')}).join('')}${ci(118,74,16,'#e8590c')}${eye(122,70,5.5)}${ln('M116 60q-2-16 8-22M126 62q8-12 14-10','#c2410c',3.5)}${smile(122,80,4)}`,
flea:`${ln('M54 92l-20 34M72 98l-8 32M88 92l14 34M96 82l20 20','#6e3413',5)}${pa('M18 76q6-38 52-40 40 0 50 30-6 26-40 34-50 8-62-24z','#a8571f')}${ln('M46 42q-10 26-2 54M64 37q-10 28-2 62M82 38q-8 28 0 58','#7d3d14',4)}${eye(104,60,6)}${ln('M116 72l8 14','#6e3413',4)}${smile(100,74,5)}`,
worm:`${ln('M20 104q-6-60 28-58 26 4 20 34t22 32q26-2 26-40','#e8a9a0',18)}${ln('M20 100q-4-52 28-50 24 4 18 32','#f7cfc7',6)}${ci(116,66,14,'#f0b8ae')}${eye(112,62,4)}${eye(122,62,4)}${smile(117,70,4)}`,
/* 海里 */
fish:fish({c:'#74c0fc',d:'#339af0',in:ln('M58 54q8 14 0 32M74 50q8 18 0 40','#4dabf7',4)}),
clown:fish({c:'#ff7a1a',d:'#e85d04',in:pa('M92 35q-12 34 0 70l-13 1q-12-36 0-72zM58 40q-8 30 2 60l-11-6q-8-24-1-48z','#fff')+ln('M92 35q-12 34 0 70M79 34q-12 36 0 72M59 40q-8 30 2 60','#2b2440',2.5)}),
butter:fish({c:'#ffd43b',d:'#f59f00',top:'M36 54q26-40 66-20l-6 20z',b:'M28 70q14-42 54-42 30 6 42 42l14 2-14 6q-14 32-42 34-40-2-54-42z',in:pa('M112 40q-12 28 0 62l-12 6q-12-38 2-74z',INK)+ln('M52 46q10 24 0 50M70 38q12 32 0 66','#e08e00',4)}),
big:fish({c:'#7a8a5c',d:'#56633f',in:spots([[52,60,6],[66,84,7],[72,54,5],[44,76,5],[86,70,5]],'#56633f')+pa('M130 72l-26 4 22 10z','#a03a3a')}),
shark:`<g class="swim">${pa('M30 74L4 40q-2 36 4 62z','#5c7590')}${pa('M62 48l12-36q18 14 18 34z','#5c7590')}${pa('M22 74q24-34 66-32 38 4 50 30-14 28-54 30-40 0-62-28z','#7b95b0')}${pa('M40 86q40 18 92-6-12 20-48 22-28 0-44-16z','#eef4fa')}${pa('M72 92l-6 26q18-4 24-24z','#5c7590')}${ln('M92 58v14M85 58v14','#5c7590',3)}${eye(114,62,5.5)}${ln('M126 82q-8 4-18 3',INK,3)}</g>`,
remora:`<g class="swim">${pa('M22 72L4 54q-2 20 0 36z','#4a5d73')}${pa('M14 72q36-18 84-16 26 2 34 14-6 14-34 16-50 2-84-14z','#8fa6bd')}${ln('M20 72h96','#3c4c5e',6)}${pa('M84 50h40q6 4 4 10H80q-2-6 4-10z','#5c7590')}${ln('M90 50v9M99 50v9M108 50v9M117 50v9','#dfe9f2',2.5)}${eye(118,70,5)}${ln('M130 78q-6 4-12 3',INK,2.5)}</g>`,
anemone:`${tentacles(9,'#c05cc9','#e07fd6')}${pa('M30 104q40-14 80 0l-8 30H38z','#8e3b9e')}${eyes2(70,116,12,5)}${smile(70,124,6)}`,
shrimp:`${ln('M96 62Q124 40 134 12M96 64Q130 60 138 40','#fff',2.5)}${ln('M44 98l-8 24M58 102l-4 24M72 102l2 24M86 96l8 22','#ffc9c9',4)}${pa('M14 96q-8-8-4-20 14 4 18 12 10-34 42-36 34 2 40 22-10 22-40 26-34 4-56-4z','#fa5252')}${ln('M30 90Q46 56 98 62','#fff',6)}${eye(102,66,5.5)}${smile(98,76,4)}`,
eel:`${pa('M0 130Q-4 70 40 52q50-16 92 6 12 12 0 22l-46 6Q46 96 52 140H0z','#b8a23c')}${spots([[30,80,5],[48,66,4],[20,104,5],[62,60,4],[38,104,4],[78,70,4],[34,122,4]],'#6e5f1c')}${ln('M134 72q-24 10-44 6',INK,3.5)}${eye(98,58,7)}`,
hermit:`${pa('M20 92q-8-54 40-66 44 0 48 52-10 34-50 34-32 0-38-20z','#f1dcb8')}${ln('M34 92q-2-40 28-48 26 2 26 30-6 20-24 18-14-4-10-18','#c9a36b',6)}${ln('M76 108l-6 20M92 108l2 20M106 102l12 18','#e8590c',7)}${ci(104,88,20,'#ff7a3d')}${ln('M98 72l-2-16M112 72l4-16','#e8590c',4)}${eye(96,54,6)}${eye(116,54,6)}${smile(105,92,6)}${pa('M118 96q18-8 18 10-10 10-20-2z','#e8590c')}${at(28,-18,.42,tentacles(7,'#c05cc9','#e07fd6'))}`,
/* 植物 */
grass:ln('M70 128Q66 80 44 50M70 128Q72 70 72 34M70 128Q78 84 100 52M58 130Q50 104 26 90M84 130q8-26 32-38','#51a83c',9),
seed:`${ln('M70 128V84','#2b8a3e',7)}${leaf(70,100,-52,.9,'#69db7c')}${leaf(70,92,50,.9,'#51cf66')}`,
crop:`${ln('M70 132V30','#2b8a3e',8)}${leaf(70,118,-62,1,'#51cf66')}${leaf(70,106,60,1,'#69db7c')}${leaf(70,84,-54,1,'#69db7c')}${leaf(70,72,52,1,'#51cf66')}${leaf(70,50,-36,.9,'#51cf66')}${leaf(70,44,34,.9,'#8ce99a')}${leaf(70,36,0,.7,'#8ce99a')}`,
wilt:`${ln('M70 130q2-34-16-50','#9c7a3a',6)}${leaf(60,98,-110,.7,'#c9a24a','#8a6a2a')}${leaf(66,108,120,.7,'#d8b45c','#8a6a2a')}${leaf(54,82,-150,.6,'#c9a24a','#8a6a2a')}`,
nestfern:`${ring(1,()=>[-78,-56,-36,-16,6,26,46,66,84].map((r,i)=>`<g transform="translate(70,112) rotate(${r}) scale(1 1.75)">${pa('M0 0q15-22 0-56-15 34 0 56z',i%2?'#51b848':'#7bd05c')}${ln('M0-4V-46','#3c8f35',2.5)}</g>`).join(''))}${el(70,114,22,13,'#6e4a2c')}${ln('M58 122l-4 12M70 124v12M82 122l4 12','#4a3220',4)}`,
moss:`${ln('M8 26Q70 10 132 28','#7a5236',14)}${Array.from({length:13},(_,i)=>ln(`M${16+i*9} 26q${i%2?8:-8} 24 0 44t${i%3-1} ${26+(i*29)%34}`,i%2?'#b7c4b0':'#94a78f',5)).join('')}`,
staghorn:`${[-64,-34,-6,22,50,76].map((r,i)=>`<g transform="translate(70,58) rotate(${180+r*1.05})">${ln('M0 0Q4-30 0-44M0-40L-14-66M0-40L14-68M-10-58l-8-2',i%2?'#5cb85c':'#7bd05c',11)}</g>`).join('')}${el(70,48,34,26,'#a8c66c')}${el(70,48,20,15,'#8a6a3a')}`,
orchid:`${ln('M70 128Q30 120 20 138M72 128q34-4 48 10M70 126v14','#cfd8c0',5)}${leaf(66,126,-60,1.3,'#51a83c')}${leaf(74,126,56,1.3,'#69b83c')}${ln('M70 124Q64 80 84 44','#4f8f36',5)}${[[86,38,1],[64,72,.8],[96,82,.75]].map(([x,y,s])=>`<g transform="translate(${x},${y}) scale(${s})">${ring(5,a=>`<g transform="rotate(${a})">${el(0,-19,9,17,'#fff')}</g>`)}${ring(5,a=>`<g transform="rotate(${a})">${ln('M0-10v-12','#e0c3f0',2)}</g>`)}${el(0,5,9,11,'#ffd43b')}</g>`).join('')}`,
rafflesia:`${el(70,126,60,8,'#0002')}${ring(5,a=>`<g transform="rotate(${a} 70 76)">${el(70,34,27,30,'#c9302c')}${spots([[60,28,5],[78,24,5],[70,42,5],[56,44,4],[84,42,4]],'#ffb8a8')}</g>`)}${ci(70,76,30,'#e8590c')}${ci(70,76,21,'#5c1a14')}${ci(70,80,12,'#ffb27a')}${spots([[66,78,2],[74,78,2],[70,84,2]],'#c2410c')}`,
dodder:`${ln('M70 138V6','#6aa84f',13)}${ln('M46 128q50-6 44-22t-44-16q-6-14 40-18t-34-22q0-14 34-18t-14-22','#f5c211',7)}${ln('M52 128Q20 110 26 80M88 60q28 6 30 34M56 44Q30 40 24 20','#e0a800',5)}${spots([[92,104,6],[46,88,6],[90,70,5],[52,48,5]],'#fff3bf')}`,
ivy:`${trunk}${ln('M72 140Q50 112 74 90T66 44t10-40','#3c8f35',6)}${[[60,116,-40],[82,100,50],[84,78,20],[56,66,-60],[60,44,-30],[82,30,40],[70,14,0]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})">${pa('M0 12L-13 4-10-8 0-17 10-8 13 4z','#3fa34d')}${ln('M0 10v-20','#c3f0ca',2)}</g>`).join('')}`,
cactus:`${el(70,134,40,5,'#0002')}${ln('M34 56v20q0 16 26 16M106 40v22q0 18-26 18','#3f9d5a',17)}<rect x="52" y="14" width="36" height="122" rx="18" fill="#51b86c"/>${ln('M62 26v100M78 26v100','#2f8049',3)}${eyes2(70,62,9,5)}${smile(70,74,6)}${ci(70,14,8,'#ff8fb1')}`,
saxaul:`${el(70,134,40,5,'#0002')}${ln('M70 134q-14-26 4-46 6-14-4-30M72 92Q50 80 44 60M74 86q20-8 26-28','#b0875a',10)}${[[70,40],[42,46],[102,42],[56,26],[88,24],[28,60],[114,60]].map(([x,y])=>ring(9,a=>`<g transform="translate(${x},${y}) rotate(${a})">${ln('M0 0q3-10 0-20','#7f9d4e',4)}</g>`)).join('')}`,
tree:`${el(70,134,40,5,'#0002')}${pa('M58 136q6-30 0-60h24q-6 30 2 60z','#8a5a3a')}${ci(70,46,34,'#40a34a')}${ci(40,60,24,'#51b848')}${ci(100,60,24,'#379140')}${ci(60,36,18,'#6fcf5a')}`,
/* 东西 */
meat:`${pa('M26 78q-6-46 42-50 48 2 48 42-6 40-46 40-38-2-44-32z','#c9302c')}${pa('M36 76q-2-34 32-36 36 4 36 30-6 28-34 28-30 0-34-22z','#ff8787')}${ci(72,68,14,'#fff')}${ci(72,68,7,'#f1c9b4')}`,
drop:`${pa('M70 10q42 52 42 80a42 42 0 0 1-84 0q0-28 42-80z','#339af0')}${ln('M46 92q2 20 20 24','#fff',8,'opacity=".7"')}`,
mate:`${pa('M70 122C10 82 14 30 46 28q16 0 24 18 8-18 24-18c32 2 36 54-24 94z','#ff6b9a')}${ln('M34 50q2-10 12-12','#fff',7,'opacity=".7"')}`,
land:`${pa('M8 118Q70 84 132 118v14H8z','#7ac74f')}${ln('M46 112V26','#8a5a3a',7)}${pa('M48 24h58l-14 18 14 18H48z','#ff922b')}${pa('M70 118q2-32 28-32t28 32z','#8a6a4a')}${pa('M84 118q0-18 14-18t14 18z','#4a3426')}`,
sun:`${ring(10,a=>`<g transform="rotate(${a} 70 70)">${ln('M70 20V6','#ffb300',9)}</g>`)}${ci(70,70,38,'#ffd43b')}${eyes2(70,66,13,5)}${smile(70,78,9)}`,
space:`${ln('M12 118h116M22 104L8 118l14 14M118 104l14 14-14 14','#7048e8',7)}${at(4,-18,.5,`${ln('M70 128V84','#2b8a3e',9)}${leaf(70,100,-52,1.2,'#69db7c')}${leaf(70,92,50,1.2,'#51cf66')}`)}${at(66,-18,.5,`${ln('M70 128V84','#2b8a3e',9)}${leaf(70,100,-52,1.2,'#69db7c')}${leaf(70,92,50,1.2,'#51cf66')}`)}${ln('M70 30v54','#7048e8',4,'stroke-dasharray="6 9"')}`,
food:`${pa('M8 88q62-26 124 0v44H8z','#8d5b3a')}${spots([[30,104,7],[56,116,7],[84,102,7],[108,116,7],[70,92,5]],'#ffd43b')}${at(35,-10,.5,`${ln('M70 210V84','#2b8a3e',9)}${leaf(70,100,-52,1.2,'#69db7c')}${leaf(70,92,50,1.2,'#51cf66')}`)}`,
cup:`${pa('M38 20h64v30q0 34-32 34T38 50z','#ffc93c')}${ln('M38 30H18q0 28 24 30M102 30h20q0 28-24 30','#ffc93c',8)}<rect x="62" y="82" width="16" height="24" fill="#e29a00"/><rect x="42" y="104" width="56" height="18" rx="6" fill="#8a5a3a"/>${ln('M50 28v22','#fff',7,'opacity=".7"')}`,
lens:`${ln('M92 92l34 34','#7048e8',16)}${ci(60,60,46,'#7048e8')}${ci(60,60,35,'#d3f1ff')}${ln('M42 48q8-12 22-12','#fff',7)}`
};
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);
const FT=`font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif"`;
const tag=(x,y,s,c='#fff',f='#32204a',z=22)=>{const w=[...s].reduce((a,q)=>a+(q.charCodeAt()<128?.6:1),0)*z+24;return `<g class="tag"><rect x="${x-w/2}" y="${y-z*.8}" width="${w}" height="${z*1.65}" rx="${z*.82}" fill="${c}"/><text x="${x}" y="${y+z*.38}" text-anchor="middle" font-size="${z}" font-weight="800" fill="${f}" ${FT}>${s}</text></g>`};
const FACE=[c=>ci(70,70,60,'#51cf66')+eyes2(70,58,20,8)+pa('M38 78h64q-6 32-32 32T38 78z','#2b2440')+pa('M50 100q20-12 40 0-8 10-20 10t-20-10z','#ff8787'),
 c=>ci(70,70,60,'#ffd43b')+eyes2(70,60,20,8)+ln('M46 92h48',INK,8),
 c=>ci(70,70,60,'#ff8787')+eyes2(70,62,20,8)+ln('M38 42l22 8M102 42l-22 8',INK,6)+ln('M46 102q24-24 48 0',INK,8)+pa('M106 66q12 18 0 24-12-6 0-24z','#4dabf7')];
const FN=['获益','不受影响','受害'];
const face=(k,c='')=>svg('0 0 140 140',FACE[k](),`class="ic ${c}"`);
const arrow=(x1,y1,x2,y2,c='#32204a',w=7)=>{const a=Math.atan2(y2-y1,x2-x1),p=(t,l)=>`${x2-Math.cos(a+t)*l} ${y2-Math.sin(a+t)*l}`;return ln(`M${x1} ${y1}L${x2} ${y2}M${p(.5,20)}L${x2} ${y2}L${p(-.5,20)}`,c,w,'class="arr"')};

/* ---------- 背景 ---------- */
const BG={
forest:`<rect width="600" height="450" fill="#c9f2d4"/>${pa('M0 0h600v110q-60 40-130 6T330 116 190 110 60 120 0 100z','#5fb86a')}${pa('M0 0h600v60q-80 34-160 6T270 70 120 64 0 70z','#3f9d5a')}${[[60,44],[500,52]].map(([x,w])=>pa(`M${x} 80h${w}q-8 160 10 300h-${w+20}q18-140 10-300z`,'#a9764e')).join('')}${pa('M0 360q150-40 300-10t300-10v110H0z','#6fc36a')}${pa('M0 404q160-30 320-6t280-8v60H0z','#4aa657')}`,
sav:`<rect width="600" height="450" fill="#cfefff"/>${ci(510,76,40,'#ffd43b')}${pa('M0 210q120-60 260-20t340-30v80H0z','#c9d98a')}${pa('M0 236q200-40 600 0v214H0z','#f0cd74')}${pa('M0 350q200-40 600-6v106H0z','#e0b354')}${ln('M90 236V160','#8a5a3a',10)}${el(90,146,64,20,'#7fae4a')}${ln('M30 390l-6-20M40 392l2-24M560 400l-6-20M570 402l4-24','#a8863a',4)}`,
sea:`<rect width="600" height="450" fill="#38b6e0"/>${pa('M0 0h600v150Q300 210 0 150z','#74d4f2')}${pa('M80 0h50L70 330H10zM260 0h60l-20 300h-60zM440 0h50l40 320h-60z','#fff','opacity=".13"')}${pa('M0 390q100-34 220-8t200-4 180 4v70H0z','#f2dca0')}${ln('M40 420q-20-50 6-90M66 420q14-40-4-76','#2f9e6e',10)}${ln('M560 420q24-50-4-100M534 422q-14-40 6-70','#2f9e6e',10)}${[[150,90,8],[164,60,5],[430,120,9],[446,88,6],[330,50,6]].map(([x,y,r])=>ci(x,y,r,'#fff','opacity=".55" class="float"')).join('')}`,
pond:`<rect width="600" height="450" fill="#d8f5e4"/>${pa('M0 0h600v130q-150 40-300 10T0 130z','#8fd6a0')}${pa('M0 190q300-60 600 0v260H0z','#58bcd6')}${[[110,390,80],[480,400,90],[300,250,60]].map(([x,y,r])=>el(x,y,r,r*.3,'#4aa657')).join('')}`,
sky:`<rect width="600" height="450" fill="#a9e0ff"/>${[[110,90],[430,70],[300,150]].map(([x,y])=>el(x,y,60,18,'#fff')+el(x-20,y-14,30,20,'#fff')+el(x+18,y-10,26,16,'#fff')).join('')}${pa('M0 340q150-20 300 0t300 0v110H0z','#339ad0')}${pa('M0 372q150-20 300 0t300 0v78H0z','#2684b8')}`,
desert:`<rect width="600" height="450" fill="#ffe8b8"/>${ci(500,70,42,'#ff922b')}${pa('M0 170q160-70 320-10t280-30v90H0z','#f3c676')}<rect y="205" width="600" height="245" fill="#d99a52"/>${pa('M0 205h600v16q-150 14-300 2T0 224z','#f0bf72')}${[[60,330,20],[540,300,24],[90,410,14],[500,400,16]].map(([x,y,r])=>el(x,y,r*1.5,r,'#b87838')).join('')}`,
field:`<rect width="600" height="450" fill="#c5ecff"/>${el(120,70,56,17,'#fff')}${el(96,58,28,18,'#fff')}${pa('M0 250q150-50 300-16t300-20v236H0z','#a9dd7c')}${pa('M0 330q200-30 600 0v120H0z','#8bcf5f')}`,
soft:`<rect width="600" height="450" rx="30" fill="#ffffff80"/>`
};
const sc=(bg,items,extra='')=>svg('0 0 600 450',BG[bg]+items.map(([k,x,y,s,c='',r=0,f=0])=>at(x-70*s,y-70*s,s,f?flip(IC[k]):IC[k],r,c)).join('')+extra,'class="scene"');
const pot=(x,y,s,n,big,lab)=>`<g transform="translate(${x},${y}) scale(${s})">${Array.from({length:n},(_,i)=>{const w=n>2?116:60,q=n>1?-w/2+i*w/(n-1):0,h=big?(n>2?.42:1):.32;return `<g transform="translate(${q-70*h},${-138*h}) scale(${h})">${big&&n<=2?IC.crop:big&&i%3===1?IC.wilt:IC.seed}</g>`}).join('')}${pa('M-76-4H76L56 96q-2 10-12 10h-88q-10 0-12-10z','#d9693a')}<rect x="-84" y="-10" width="168" height="24" rx="8" fill="#ec8450"/>${lab?tag(0,58,lab,'#fff','#32204a',24):''}</g>`;
const twoF=(a,b)=>`<g transform="translate(92,298) scale(.72)">${FACE[a]()}</g><g transform="translate(408,298) scale(.72)">${FACE[b]()}</g>`+tag(142,424,FN[a])+tag(458,424,FN[b]);
const chainT=(d,cap)=>sc('forest',[],[['grass','草',150],['deer','鹿',300],['tiger','老虎',450]].map(([k,n,x],j)=>{const c=d[j];return Array.from({length:c},(_,i)=>at(x-62+(i%3)*44,318-Math.floor(i/3)*62-(c>6?0:0),.36,IC[k],0,'pop1')).join('')+tag(x,400,`${n} ${c>6?'太多':c<3?'很少':'适中'}`,c>6||c<3?'#e5484d':'#fff',c>6||c<3?'#fff':'#32204a',20)}).join('')+(cap?tag(300,60,cap,'#ffc93c','#32204a',26):''));

const ART={
eco:()=>sc('forest',[['hornbill',170,120,.8,'bob'],['tiger',430,310,1,'bob'],['deer',290,330,.8,'bob'],['frog',130,370,.7,'hop'],['nestfern',524,170,.7]],tag(300,40,'生态环境','#ffc93c','#32204a',26)),
three:()=>sc('soft',[['eagle',110,130,1,'bob'],['fish',110,265,.65],['lion',262,130,.78,'bob'],['lion',350,130,.78,'bob',0,1],['meat',305,265,.55],['clown',500,130,.95,'bob'],['anemone',500,255,.8]],tag(108,350,'捕食关系','#e5484d','#fff',26)+tag(304,350,'竞争关系','#f08c00','#fff',26)+tag(498,350,'共生关系','#2b8a3e','#fff',26)),
iPred:()=>sc('forest',[['hornbill',240,210,1.7,'peck'],['lizard',420,196,.7,'wig']],tag(230,370,'犀鸟')+tag(420,280,'蜥蜴')),
iComp:()=>sc('sav',[['lion',210,280,1.5,'push'],['lion',390,280,1.5,'push2',0,1],['land',300,120,.8]],tag(300,410,'这是我的地盘！','#fff','#e5484d',26)),
iSym:()=>sc('sea',[['anemone',300,300,2.1],['clown',250,190,.95,'bob'],['clown',390,170,.7,'bob',0,1]],tag(180,120,'小丑鱼')+tag(480,360,'海葵')),
chain:()=>sc('forest',[['grass',90,250,.8],['deer',300,250,1.1,'bob'],['tiger',505,250,1.2,'bob']],arrow(140,250,212,250)+arrow(382,250,422,250)+tag(90,340,'草')+tag(300,350,'鹿')+tag(505,350,'老虎')+tag(300,60,'食物链：箭头指向吃它的动物','#ffc93c','#32204a',24)),
pp:()=>sc('sav',[['cheetah',190,280,1.5,'chase1'],['deer',430,290,1.2,'chase2']],tag(190,120,'捕食者','#e5484d','#fff',28)+tag(430,130,'猎物','#1c7ed6','#fff',28)+tag(190,406,'猎豹')+tag(430,406,'鹿')),
pp2:()=>sc('sky',[['eagleFly',160,170,1.4,'bob'],['fish',160,390,.7,'wig'],['spider',450,150,1.1,'bob'],['bee',450,320,.8,'wig']],ln('M350 40L550 260M550 40L350 260M450 20V280M330 150H570M380 70Q450 110 520 70M370 230Q450 190 530 230','#fff',2.5,'opacity=".8"')+tag(160,280,'老鹰 捕食 鱼')+tag(450,410,'蜘蛛 捕食 蜜蜂')),
pp3:()=>sc('forest',[['mantis',210,250,1.7,'peck'],['cicada',430,260,1.1,'wig']],tag(210,400,'螳螂：捕食者','#e5484d','#fff')+tag(430,400,'蝉：猎物','#1c7ed6','#fff')),
compete:()=>sc('sav',[['zebra',130,290,1.1,'bob'],['elephant',300,270,1.3,'bob'],['lion',475,290,1.1,'bob']],el(300,404,110,22,'#58bcd6')+tag(300,110,'水越来越少，大家抢着喝！','#ffc93c','#32204a',26)),
four:()=>sc('soft',[['meat',90,170,.9,'bob'],['drop',230,170,.9,'bob'],['mate',370,170,.9,'bob'],['land',510,170,.9,'bob']],tag(90,280,'食物')+tag(230,280,'水源')+tag(370,280,'配偶')+tag(510,280,'地盘庇护所','#fff','#32204a',20)+tag(300,370,'同类动物竞争的四样东西','#f08c00','#fff',26)),
cFood:()=>sc('sav',[['eagle',90,110,.8,'push'],['eagle',230,110,.8,'push2',0,1],['fish',160,60,.4],['elephant',370,130,.9,'push'],['elephant',500,130,.9,'push2',0,1],['lion',90,300,.9,'push'],['lion',220,300,.9,'push2',0,1],['zebra',380,300,.9,'push'],['zebra',505,300,.9,'push2',0,1]],tag(160,196,'争食物','#e5484d','#fff')+tag(436,222,'争水源','#1c7ed6','#fff')+tag(156,396,'争地盘','#f08c00','#fff')+tag(442,396,'争配偶','#d6336c','#fff')),
diff:()=>sc('sav',[['hyena',90,220,1,'push'],['leopard',250,220,1,'push2',0,1],['meat',170,140,.5],['lion',370,220,1,'push'],['elephant',520,210,1.1,'push2',0,1]],el(446,320,80,16,'#58bcd6')+tag(90,320,'鬣狗')+tag(250,320,'豹')+tag(300,410,'不同类动物也会竞争','#ffc93c','#32204a',26)),
nomate:()=>sc('soft',[['meat',100,150,.9],['drop',235,150,.9],['land',370,150,.9],['mate',510,150,.9]],tag(100,255,'食物')+tag(235,255,'水源')+tag(370,255,'地盘庇护所','#fff','#32204a',19)+tag(510,255,'配偶')+ln('M462 100l96 100M558 100l-96 100','#e5484d',14)+tag(300,350,'不同类的动物，不争夺配偶！','#e5484d','#fff',26)),
sym3:()=>svg('0 0 600 450',BG.soft+[['互利共生',0,0,'#2b8a3e'],['共栖',0,1,'#f08c00'],['寄生',0,2,'#e5484d']].map(([n,a,b,c],i)=>`<g transform="translate(0,${22+i*142})">${tag(120,66,n,c,'#fff',30)}<g transform="translate(250,8) scale(.72)">${FACE[a]()}</g><g transform="translate(430,8) scale(.72)">${FACE[b]()}</g>${tag(300,122,FN[a],'#fff','#32204a',18)}${tag(480,122,FN[b],'#fff','#32204a',18)}</g>`).join(''),'class="scene"'),
sMut:()=>sc('sea',[['eel',160,180,1.7],['shrimp',420,190,1.2,'bob',0,1]],twoF(0,0)+tag(120,58,'海鳗')+tag(420,80,'清洁虾')+tag(300,30,'互利共生','#2b8a3e','#fff',28)),
sMut2:()=>sc('forest',[['tit',150,190,1.2,'hop'],['woodpecker',430,190,1.2,'peck']],twoF(0,0)+tag(120,90,'山雀')+tag(470,90,'啄木鸟')+tag(300,34,'互利共生','#2b8a3e','#fff',28)),
sCom:()=>sc('sea',[['shark',400,160,2,'bob'],['remora',200,230,.9,'bob']],twoF(0,1)+tag(150,170,'䲟鱼')+tag(470,70,'鲨鱼')+tag(150,40,'共栖','#f08c00','#fff',28)),
sPar:()=>sc('field',[['flea',150,190,1.1,'hop'],['cat',440,180,1.4,'wig']],twoF(0,2)+tag(150,96,'跳蚤：寄生物')+tag(500,60,'猫：宿主')+tag(290,36,'寄生','#e5484d','#fff',28)),
sMutC:()=>sc('sea',[['anemone',300,290,2.2],['clown',300,210,1,'bob']],tag(460,190,'触手有毒','#d6336c','#fff')+tag(150,140,'小丑鱼很安全')),
butter:()=>sc('sea',[['anemone',160,310,1.5],['clown',290,220,1.1,'push'],['butter',460,190,1.1,'push2',0,1]],tag(290,120,'走开！','#fff','#e5484d',28)+tag(470,300,'蝴蝶鱼')),
hermitS:()=>sc('sea',[['hermit',300,250,2.2,'bob']],tag(300,60,'寄居蟹背着海葵')),
plantTwo:()=>sc('field',[['crop',110,230,1,'sway'],['crop',190,230,.8,'sway'],['tree',400,200,1.4],['nestfern',420,240,.5]],tag(150,370,'竞争关系','#f08c00','#fff',28)+tag(420,370,'共生关系','#2b8a3e','#fff',28)),
fourP:()=>sc('soft',[['sun',90,170,.9,'bob'],['space',230,170,.85],['drop',370,170,.85,'bob'],['food',510,170,.85]],tag(90,280,'阳光')+tag(230,280,'空间')+tag(370,280,'水分')+tag(510,280,'养料')+tag(300,370,'植物竞争的四样东西','#f08c00','#fff',26)),
pots:()=>svg('0 0 600 450',BG.field+at(450,-10,.9,IC.sun)+pot(170,260,1.1,2,0,'2棵')+pot(420,260,1.1,10,0,'10棵')+tag(300,60,'第1步：阳光和水都一样多','#ffc93c','#32204a',24),'class="scene"'),
pots2:()=>svg('0 0 600 450',BG.field+pot(170,290,1.1,2,1,'2棵')+pot(420,290,1.1,10,1,'10棵')+tag(300,50,'第2步：两个星期后','#ffc93c','#32204a',24)+tag(170,428,'又高又壮','#2b8a3e','#fff')+tag(420,428,'又矮又小','#e5484d','#fff'),'class="scene"'),
paddy:()=>sc('field',[0,1,2,3].flatMap(i=>[0,1].map(j=>['crop',110+i*126,250+j*110,.62,'sway'])),tag(300,70,'保持距离，竞争就少','#ffc93c','#32204a',26)),
climb:()=>sc('forest',[['sun',300,70,.8,'bob'],['ivy',86,240,1.6],['nestfern',524,190,1,'sway']],tag(120,400,'常春藤')+tag(490,400,'鸟巢蕨')),
desert:()=>sc('desert',[['cactus',300,130,1.05]],ln('M300 206Q200 214 60 250M300 206Q220 240 110 290M300 206q100 8 240 40M300 206q80 34 190 78M300 206Q290 240 260 290M300 206q10 34 44 84','#ffe3b3',8,'class="grow"')+tag(300,390,'仙人掌：根又长又广')),
desert2:()=>sc('desert',[['saxaul',300,126,1.1]],ln('M300 206Q290 300 306 412M300 220Q240 270 220 400M300 230q60 60 80 170M300 260q-90 20-130 80M302 280q80 10 130 70','#ffe3b3',9,'class="grow"')+pa('M0 400q150-16 300 0t300 0v50H0z','#339af0')+tag(480,250,'梭梭树：根很深')+tag(110,424,'地下水','#1c7ed6','#fff')),
twoTree:()=>sc('field',[['tree',160,200,1.8],['tree',440,200,1.8],['nestfern',160,170,.7],['dodder',440,160,.9]],tag(160,390,'朋友？','#fff','#2b8a3e',28)+tag(440,390,'小偷？','#fff','#e5484d',28)),
epi:()=>sc('forest',[['nestfern',86,200,1.15,'sway'],['orchid',522,200,1.15,'sway'],['sun',300,110,.8,'bob']],tag(110,320,'鸟巢蕨')+tag(490,320,'野生胡姬')+tag(300,405,'共栖：自己进行光合作用','#2b8a3e','#fff',26)),
epi2:()=>sc('forest',[['moss',190,190,1.4,'sway'],['staghorn',470,200,1.3,'sway']],tag(190,330,'松萝凤梨')+tag(470,330,'鹿角蕨')+tag(300,405,'共栖：不伤害大树','#2b8a3e','#fff',26)),
para:()=>sc('forest',[['rafflesia',170,232,1.35],['dodder',440,210,1.6,'sway']],tag(170,356,'莱佛士花')+tag(440,340,'菟丝子')+tag(300,410,'寄生：吸取宿主的养料','#e5484d','#fff',26)),
para2:()=>sc('field',[['tree',300,190,2],['dodder',240,170,1],['dodder',360,160,1]],`<g transform="translate(446,190) scale(.8)">${FACE[2]()}</g>`+tag(500,330,'宿主受害','#e5484d','#fff')),
bal:()=>chainT([5,5,4],'平衡的大自然'),fall1:()=>chainT([5,9,0],'第1步：没有老虎，鹿变多'),fall2:()=>chainT([0,9,0],'第2步：草被吃光'),fall3:()=>chainT([0,1,0],'第3步：鹿也饿死了'),
imp:()=>svg('0 0 600 450',BG.soft+[['clown','确保物种的延续','#2b8a3e'],['tiger','控制生物的数量','#f08c00'],['drop','维持天然资源','#1c7ed6'],['tree','保持自然界的平衡','#7048e8']].map(([k,n,c],i)=>{const x=155+(i%2)*290,y=100+(i>>1)*205;return at(x-63,y-70,.9,IC[k],0,'bob')+tag(x,y+88,n,c,'#fff',24)}).join(''),'class="scene"'),
boardI:()=>sc('forest',[['monkey',430,260,1.4,'hop'],['cup',300,110,1,'bob']],`<g transform="translate(90,190) scale(.9)">${robotIn}</g>`+tag(300,410,'谁先到终点？','#ffc93c','#32204a',28)),
boardK:()=>svg('0 0 600 450',BG.soft+[['互利共生','你前进，猴子也前进',0,0,'#2b8a3e'],['共栖','你前进，猴子不动',0,1,'#f08c00'],['寄生','你后退两步',2,null,'#e5484d']].map(([n,t,a,b,c],i)=>`<g transform="translate(0,${22+i*142})">${tag(120,40,n,c,'#fff',28)}${tag(150,94,t,'#fff','#32204a',20)}<g transform="translate(330,14) scale(.72)">${FACE[a]()}</g>${b===null?'':`<g transform="translate(460,14) scale(.72)">${FACE[b]()}</g>`}</g>`).join(''),'class="scene"')
};
/* 望远镜大场景 1000x600 */
const scanScene=()=>{const L=at;return `<rect width="1000" height="600" fill="#bdeaff"/>${pa('M0 0h520v220q-120 60-260 10T0 240z','#5fb86a')}${pa('M0 0h460v90q-120 40-230 6T0 110z','#3f9d5a')}${[[510,40,50],[530,110,42],[500,180,54],[470,240,40]].map(([x,y,r])=>ci(x,y,r,'#5fb86a')).join('')}${pa('M60 60h56q-10 150 12 260H40q30-110 20-260zM380 60h44q-6 140 14 250h-76q26-110 18-250z','#a9764e')}
${pa('M0 290q200-40 420-10t580-20v130H0z','#f0cd74')}${pa('M0 330q300-30 1000-10v90H0z','#e6bd60')}${ln('M640 290v-70','#8a5a3a',9)}${el(640,212,58,17,'#7fae4a')}${ln('M560 320l-5-16M570 322l3-18M900 330l-5-16M910 332l3-18','#a8863a',4)}
${pa('M0 400q180-30 420 0 20 100-10 200H0z','#7cc9a0')}${pa('M20 430q160-34 370 0 10 90-10 170H20z','#58bcd6')}${el(205,520,120,34,'#4aa657')}${el(90,460,50,14,'#4aa657')}${ln('M30 470q-8-40 4-70M46 474q10-34 0-64M372 474q-8-40 6-66','#3c8f35',7)}
${pa('M420 400q290-30 580 0v200H410q30-110 10-200z','#2aa3d4')}${pa('M420 400q290-30 580 0v26q-290-26-580 0z','#8fdcf5')}${pa('M414 570q200-30 586 0v30H410z','#f2dca0')}${ln('M970 580q16-50-6-90M950 580q-14-30 4-60','#2f9e6e',9)}${el(880,60,60,17,'#fff')}${el(856,46,30,18,'#fff')}`};
const SCAN={horn:[230,170,g=>at(-90,-80,1.1,IC.hornbill,0,'peck')+at(38,-40,.45,IC.lizard,0,'wig')],osprey:[770,150,g=>at(-70,-90,1,IC.eagleFly,0,'bob')+at(-32,18,.45,IC.fish,0,'wig')],lions:[780,320,g=>at(-110,-70,.9,IC.lion,0,'push')+at(-16,-70,.9,flip(IC.lion),0,'push2')],frogs:[205,495,g=>at(-100,-60,.8,IC.frog,0,'push')+at(-10,-60,.8,flip(IC.frog),0,'push2')],clown:[560,488,g=>at(-80,-60,1.1,IC.anemone)+at(-32,-78,.55,IC.clown,0,'bob')],shark:[820,480,g=>at(-80,-90,1.3,IC.shark,0,'bob')+at(-60,8,.55,IC.remora,0,'bob')]};
/* 小医生的树 */
const hostTree=(kind)=>`${BG.forest}${pa('M262 450q30-120 6-330h64q-24 210 10 330z','#9a6a42')}${ln('M290 190Q220 150 120 176M312 230q90-50 180-30','#9a6a42',22)}${ci(300,60,86,'#4fae57')}${ci(210,84,62,'#5fbf62')}${ci(392,84,62,'#43a04b')}${ci(110,110,42,'#5fbf62')}${ci(500,120,44,'#43a04b')}${kind==='vine'?ln('M40 420Q180 440 250 380T420 410t170-30M330 400Q380 260 350 130','#6f8f3a',13):''}`;

const ship=()=>svg('0 0 460 330',`${el(230,306,216,22,'#0002')}${at(18,150,1.05,IC.lion,0,'bob')}${at(318,150,1.05,IC.tiger,0,'bob')}<g transform="translate(142,64) scale(.98)">${robotIn}</g>${at(8,30,.85,IC.hornbill,0,'bob')}${at(330,20,.85,IC.clown,0,'bob')}${at(84,224,.62,IC.frog,0,'hop')}${at(290,218,.62,IC.rafflesia)}`,'class="ship"');
