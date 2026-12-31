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
const tag=(x,y,s,c='#fff',f='#32204a',z=22)=>{const w=[...s].reduce((a,q)=>a+(q.charCodeAt()<128?.6:1),0)*z+24;return `<g class="tag"><rect x="${x-w/2}" y="${y-z*.8}" width="${w}" height="${z*1.65}" rx="${z*.82}" fill="${c}"/><text x="${x}" y="${y+z*.38}" text-anchor="middle" font-size="${z}" font-weight="800" fill="${f}" ${FT}>${s}</text></g>`};
const arrow=(x1,y1,x2,y2,c='#32204a',w=7)=>{const a=Math.atan2(y2-y1,x2-x1),p=(t,l)=>`${x2-Math.cos(a+t)*l} ${y2-Math.sin(a+t)*l}`;return ln(`M${x1} ${y1}L${x2} ${y2}M${p(.5,20)}L${x2} ${y2}L${p(-.5,20)}`,c,w,'class="arr"')};
const SK='#ffd9bd',HR='#4a2c3a';
// 全身小人：arms/legs 是手和脚的位置
const man=o=>{const [a1,a2]=o.arms||[[36,84],[104,84]],[l1,l2]=o.legs||[[56,130],[84,130]],c=o.c||'#4dabf7',p=o.p||'#364fc7',h=o.h||HR,hx=o.hx||0;
 return `${ln(`M60 92Q${(60+l1[0])/2-2} 112 ${l1[0]} ${l1[1]}`,p,13)}${ln(`M80 92Q${(80+l2[0])/2+2} 112 ${l2[0]} ${l2[1]}`,p,13)}${el(l1[0]+5,l1[1]+3,11,6,'#e5484d')}${el(l2[0]+5,l2[1]+3,11,6,'#e5484d')}${ln(`M54 66L${a1[0]} ${a1[1]}`,c,11)}<rect x="48" y="58" width="44" height="42" rx="15" fill="${c}"/>${ln(`M86 66L${a2[0]} ${a2[1]}`,c,11)}${ci(a1[0],a1[1],7,SK)}${ci(a2[0],a2[1],7,SK)}<g transform="translate(${hx} 0)">${o.g?ln('M44 30q-14 8-10 26M96 30q14 8 10 26',h,9):''}${ci(70,34,26,SK)}<path d="M43 36a27 27 0 0 1 54 0q-8-13-26-12T43 36z" fill="${h}"/>${eyes2(o.look?76:70,38,9,4)}${o.sad?ln('M64 51q6-6 12 0',INK,2.6)+pa('M95 22q6 9 0 12-6-3 0-12z','#4dabf7'):smile(o.look?75:70,46,6)}${blush(o.look?74:70,45,16)}</g>`};
const finger=(x,y,r=0,s=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-150" y="-20" width="76" height="40" rx="8" fill="#4dabf7"/><rect x="-84" y="-16" width="34" height="32" fill="${SK}"/><rect x="-64" y="-24" width="40" height="48" rx="17" fill="${SK}"/>${ln('M-34-8H-8',SK,17)}${ln('M-36 10h12','#eab08e',4)}</g>`;
const TX=(x,y,s,z,f='#32204a',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="900" fill="${f}" ${FT}>${s}</text>`;
const sm=(i,x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${i}</g>`;

/* ---------- 星系画法：用固定的随机数，每次画出来都一样 ---------- */
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const f1=v=>Math.round(v*10)/10;
const dots=(n,seed,f)=>{const r=rng(seed);let h='';for(let i=0;i<n;i++){const p=f(r,i);if(p)h+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(p[2])}" fill="${p[3]}"${p[4]?` opacity="${p[4]}"`:''}/>`}return h};
const PAL=['#fff','#d0ebff','#ffe8a3','#ffc9de','#b197fc'];
const rg=(id,a)=>`<radialGradient id="${id}">${a.map(([o,c,p])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${p}"/>`).join('')}</radialGradient>`;
// 螺旋星系：arms 条旋臂，R 半径，中心 (70,70)
const ARMP=(k,n,t,R)=>{const a=k*Math.PI*2/n+t*3.6;return [Math.cos(a)*R*(.12+.86*t),Math.sin(a)*R*(.12+.86*t)]};
const armPath=(k,n,R)=>'M'+Array.from({length:22},(_,i)=>ARMP(k,n,i/21,R).map(v=>f1(70+v)).join(' ')).join('L');
const spiral=(n=4,R=62,m=260,id='gs')=>`<defs>${rg(id,[[0,'#fff8e1',1],[.18,'#ffe08a',.95],[.45,'#b197fc',.4],[1,'#5f3dc4',0]])}</defs><circle cx="70" cy="70" r="${R*1.06}" fill="url(#${id})"/>${Array.from({length:n},(_,k)=>`${Array.from({length:22},(_,i)=>{const t=i/21,p=ARMP(k,n,t,R);return ci(f1(70+p[0]),f1(70+p[1]),f1(R*(.15-.1*t)),i%2?"#91a7ff":"#d0bfff",`opacity="${f1(.32-.14*t)}"`)}).join('')}<path d="${armPath(k,n,R*.93)}" fill="none" stroke="#e5dbff" stroke-width="${f1(R*.045)}" stroke-linecap="round" opacity=".45"/>`).join('')}${dots(m,77,(r,i)=>{const t=Math.sqrt(r()),p=ARMP(i%n,n,t,R),w=R*.17*(1.1-t*.4);return [70+p[0]+(r()+r()-1)*w,70+p[1]+(r()+r()-1)*w,.5+r()*1.4,PAL[r()*5|0]]})}${dots(60,9,r=>{const a=r()*7,d=r()*r()*R*.3;return [70+Math.cos(a)*d,70+Math.sin(a)*d,.6+r()*1.5,'#fff3bf']})}`;
const side=(id='gd')=>`<defs>${rg(id,[[0,'#fff8e1',1],[.4,'#ffd8a8',.9],[1,'#ff922b',0]])}</defs>${el(70,70,66,7,'#b197fc','opacity=".55"')}${el(70,70,60,3.4,'#e5dbff','opacity=".9"')}<ellipse cx="70" cy="70" rx="25" ry="17" fill="url(#${id})"/>${el(70,70,15,9,'#fff3bf')}${ln('M8 71h124','#5c3d2e',2,'opacity=".6"')}${dots(70,5,r=>[70+(r()+r()-1)*62,70+(r()-.5)*8,.5+r()*1.1,PAL[r()*5|0]])}`;
const ellip=(rx=54,ry=40,id='ge')=>`<defs>${rg(id,[[0,'#fffbe6',1],[.25,'#ffe8a3',.95],[.6,'#ffc078',.45],[1,'#e8590c',0]])}</defs><ellipse cx="70" cy="70" rx="${rx}" ry="${ry}" fill="url(#${id})"/>${dots(110,21,r=>{const a=r()*7,d=Math.pow(r(),1.4);return [70+Math.cos(a)*d*rx*.95,70+Math.sin(a)*d*ry*.95,.5+r()*1,'#fff3bf',.8]})}`;
const irre=(id='gi')=>`<defs>${rg(id,[[0,'#d0ebff',.9],[.5,'#74c0fc',.45],[1,'#1864ab',0]])}</defs><ellipse cx="56" cy="64" rx="42" ry="30" fill="url(#${id})" transform="rotate(-24 56 64)"/><ellipse cx="92" cy="84" rx="32" ry="24" fill="url(#${id})"/><ellipse cx="86" cy="40" rx="20" ry="16" fill="url(#${id})"/>${dots(150,33,(r,i)=>{const c=[[54,64,38,22],[92,86,28,20],[86,42,17,14]][i%3],a=r()*7,d=Math.sqrt(r());return [c[0]+Math.cos(a)*d*c[2],c[1]+Math.sin(a)*d*c[3],.5+r()*1.4,PAL[r()*5|0]]})}${[[40,84],[104,96],[92,36],[62,50]].map(([x,y])=>ci(x,y,4.5,'#f783ac','opacity=".85"')).join('')}`;
const star5=(x,y,r,f,o='')=>`<path d="M${Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.46:r;return f1(x+Math.cos(a)*q)+' '+f1(y+Math.sin(a)*q)}).join('L')}z" fill="${f}" stroke-linejoin="round" ${o}/>`;
const clu=()=>`<defs>${rg('gc',[[0,'#fff',.95],[.4,'#74c0fc',.5],[1,'#1c7ed6',0]])}</defs>${ci(70,70,62,'url(#gc)')}${dots(46,14,r=>{const a=r()*7,d=Math.pow(r(),.8)*52;return [70+Math.cos(a)*d,70+Math.sin(a)*d,2+r()*3.4,['#fff','#ffe066','#a5d8ff'][r()*3|0]]})}${star5(70,68,19,'#fff')}${star5(38,50,12,'#ffe066')}${star5(102,54,13,'#d0ebff')}${star5(54,102,12,'#d0ebff')}${star5(94,98,12,'#ffe066')}`;
const nebu=()=>`<defs>${rg('gn1',[[0,'#ffc9de',1],[.6,'#f06595',.75],[1,'#a61e4d',0]])}${rg('gn2',[[0,'#c5f6fa',1],[.6,'#22b8cf',.7],[1,'#0b7285',0]])}</defs>${ci(50,58,42,'url(#gn1)')}${ci(92,54,38,'url(#gn2)')}${ci(74,92,42,'url(#gn1)')}${ci(104,88,28,'url(#gn2)')}${pa('M44 92q12-26 26-16 4-20 18-14 6 14-6 22 12 14-6 20-20 6-32-12z','#5f1a37','opacity=".55"')}${[[40,44],[98,40],[62,60],[110,80],[80,104],[30,72]].map(([x,y])=>star5(x,y,6,'#fff')).join('')}`;
const planet=(x,y,r,c,d,rg_)=>`${rg_?`<ellipse cx="${x}" cy="${y}" rx="${r*1.9}" ry="${r*.5}" fill="none" stroke="${d}" stroke-width="${r*.26}" transform="rotate(-14 ${x} ${y})"/>`:''}${ci(x,y,r,c)}${pa(`M${x-r} ${y}a${r} ${r} 0 0 0 ${r*2} 0q-${r} ${r*.5}-${r*2} 0z`,d,'opacity=".6"')}${rg_?`<path d="M${x-r*1.84} ${y+r*.46}Q${x} ${y+r*.8} ${x+r*1.84} ${y-r*.46}" fill="none" stroke="${d}" stroke-width="${r*.26}"/>`:''}`;
const earth=(x,y,r)=>`${ci(x,y,r,'#339af0')}${pa(`M${x-r*.7} ${y-r*.4}q${r*.4}-${r*.5} ${r*.8}-${r*.3}q${r*.1} ${r*.4}-${r*.3} ${r*.5}t-${r*.1} ${r*.6}q-${r*.5}-${r*.3}-${r*.4}-${r*.8}z`,'#51cf66')}${pa(`M${x+r*.3} ${y-r*.1}q${r*.5}-${r*.2} ${r*.5} ${r*.2}t-${r*.5} ${r*.5}q-${r*.2}-${r*.3} 0-${r*.7}z`,'#51cf66')}${ci(x-r*.32,y-r*.42,r*.3,'#fff','opacity=".28"')}`;
const PLN=[['#adb5bd','#868e96',2.4],['#ffd8a8','#e8a15a',3.4],['e'],['#ff8a65','#c2410c',2.8],['#e8c39e','#b07d4f',8],['#ffe3a3','#c9a15a',6.6,1],['#99e9f2','#3bc9db',5],['#5c7cfa','#364fc7',5]];
// 太阳系：8 颗行星（大小和距离不按比例）
const solar=(cx,cy,R,fl=.42)=>`${PLN.map((_,i)=>`<ellipse cx="${cx}" cy="${cy}" rx="${f1(R*(.2+.115*i))}" ry="${f1(R*(.2+.115*i)*fl)}" fill="none" stroke="#fff" stroke-width="${f1(R*.008)}" opacity=".45"/>`).join('')}${ci(cx,cy,R*.105,'#ffd43b')}${ci(cx,cy,R*.075,'#fff3bf')}${PLN.map((p,i)=>{const a=[.6,2.4,4.2,5.6,1.2,3.3,5,.2][i],d=R*(.2+.115*i),x=f1(cx+Math.cos(a)*d),y=f1(cy+Math.sin(a)*d*fl),s=R/100;return p[0]==='e'?earth(x,y,f1(3.6*s)):planet(x,y,f1(p[2]*s),p[0],p[1],p[3])}).join('')}`;
const houseS=(on,c='#f783ac',r='#7048e8')=>`${el(70,132,54,6,'#0003')}<rect x="24" y="60" width="92" height="72" rx="6" fill="${on?c:'#343a40'}"/>${pa('M12 66L70 16l58 50z',on?r:'#212529')}<rect x="58" y="92" width="24" height="40" rx="4" fill="${on?'#fff3bf':'#1a1d21'}"/><rect x="32" y="76" width="20" height="20" rx="3" fill="${on?'#ffe066':'#1a1d21'}"/><rect x="88" y="76" width="20" height="20" rx="3" fill="${on?'#ffe066':'#1a1d21'}"/>${on?ci(70,46,9,'#ffe066'):ci(70,46,9,'#1a1d21')}`;
const alien=(c='#8ce99a',d='#2b8a3e')=>`${ln('M48 34L36 12M92 34l12-22',d,6)}${ci(36,11,8,'#ffd43b')}${ci(104,11,8,'#ffd43b')}${el(70,122,34,14,c)}<rect x="40" y="74" width="60" height="50" rx="22" fill="${c}"/>${el(70,62,46,36,c)}${ci(52,58,14,'#fff')}${ci(88,58,14,'#fff')}${ci(54,60,7,INK)}${ci(86,60,7,INK)}${ci(56,57,2.5,'#fff')}${ci(88,57,2.5,'#fff')}${ln('M56 80q14 12 28 0',INK,4)}${el(34,72,7,4,'#f783ac','opacity=".6"')}${el(106,72,7,4,'#f783ac','opacity=".6"')}`;
Object.assign(IC,{
gal:spiral(),gal2:`<g transform="translate(70,70) scale(1,.52) rotate(20) translate(-70,-70)">${spiral(3,62,200,'gs2')}</g>`,
galtop:spiral(4,66,420,'gs3'),gside:side(),gell:ellip(),gell2:ellip(46,46,'ge2'),girr:irre(),clus:clu(),neb:nebu(),
star:`${ci(70,70,58,'#ffd43b','opacity=".25"')}${star5(70,72,50,'#ffd43b','stroke="#f08c00" stroke-width="5"')}${eyes2(70,70,13,5)}${smile(70,82,8)}`,
dust:`${dots(34,8,r=>{const a=r()*7,d=Math.sqrt(r())*50;return [70+Math.cos(a)*d,70+Math.sin(a)*d*.8,4+r()*9,['#d9a066','#b08968','#e6ccb2'][r()*3|0]]})}`,
gas:`<defs>${rg('gg',[[0,'#fcc2d7',1],[.7,'#f06595',.7],[1,'#e64980',0]])}</defs>${ci(48,78,38,'url(#gg)')}${ci(92,74,40,'url(#gg)')}${ci(70,48,36,'url(#gg)')}${ln('M42 78q10-12 20 0t20 0 20 0','#fff',6,'opacity=".8"')}`,
sat:`<g transform="rotate(-18 70 70)"><rect x="4" y="54" width="42" height="32" fill="#1c7ed6" stroke="#fff" stroke-width="3"/><rect x="94" y="54" width="42" height="32" fill="#1c7ed6" stroke="#fff" stroke-width="3"/>${ln('M18 54v32M32 54v32M108 54v32M122 54v32M46 70h48','#a5d8ff',3)}<rect x="50" y="42" width="40" height="56" rx="8" fill="#e9ecef"/><rect x="58" y="52" width="24" height="16" rx="3" fill="#ffd43b"/>${ln('M70 42V26M56 24q14-14 28 0','#e9ecef',5)}</g>`,
rock:`<g transform="rotate(38 70 70)">${pa('M52 108q18 40 36 0z','#ff922b')}${pa('M60 108q10 24 20 0z','#ffe066')}${pa('M44 84L24 112l26-6zM96 84l20 28-26-6z','#e64980')}${pa('M70 6q34 34 26 102H44Q36 40 70 6z','#f8f9fa')}${pa('M70 6q14 14 21 34H49Q56 20 70 6z','#e64980')}${ci(70,62,15,'#7048e8')}${ci(70,62,10,'#a5d8ff')}</g>`,
earth:earth(70,70,56)+eyes2(70,72,15,6)+smile(70,88,9),
sunb:`${ci(70,70,62,'#ffe066','opacity=".3"')}${ci(70,70,48,'#ffd43b')}${ci(70,70,38,'#ffe98a')}${eyes2(70,66,14,6)}${smile(70,80,10)}${blush(70,78,26)}`,
sol:`<g transform="translate(0,6)">${solar(70,64,66,.6)}</g>`,
tele:`${ln('M70 78L40 132M70 78l30 54M70 78v54','#868e96',8)}<g transform="rotate(-32 70 66)"><rect x="18" y="48" width="84" height="32" rx="8" fill="#e64980"/><rect x="96" y="42" width="24" height="44" rx="6" fill="#ffd43b"/><rect x="6" y="54" width="18" height="20" rx="5" fill="#495057"/></g>${ci(70,80,9,'#495057')}`,
hOn:houseS(1),hOn2:houseS(1,'#74c0fc','#e8590c'),hOn3:houseS(1,'#ffd8a8','#0c8599'),hOff:houseS(0),
alien:alien(),alien2:alien('#d0bfff','#7048e8'),alien3:alien('#ffc078','#d9480f'),
flag:`${el(70,130,30,7,'#0003')}${ln('M58 128V14','#868e96',8)}${pa('M60 16q28-10 58 6-14 14 0 34-30-14-58-4z','#e64980')}`,
coin:`${ci(70,70,56,'#ced4da')}${ci(70,70,47,'#f1f3f5')}<circle cx="70" cy="70" r="47" fill="none" stroke="#adb5bd" stroke-width="4"/><text x="70" y="84" text-anchor="middle" font-size="42" font-weight="900" fill="#495057">50</text><text x="70" y="103" text-anchor="middle" font-size="15" font-weight="700" fill="#868e96">SEN</text>`,
chalk:`<g transform="rotate(40 70 70)"><rect x="54" y="16" width="32" height="104" rx="8" fill="#fff" stroke="#dee2e6" stroke-width="4"/><rect x="54" y="84" width="32" height="36" rx="8" fill="#d0bfff"/></g>`,
cloudD:`<defs>${rg('cd',[[0,'#e6ccb2',1],[.75,'#b08968',.95],[1,'#7f5539',.5]])}</defs>${ci(40,78,34,'url(#cd)')}${ci(74,58,38,'url(#cd)')}${ci(104,82,32,'url(#cd)')}${ci(70,92,34,'url(#cd)')}`,
starY:`${ci(70,70,60,'#ffd43b','opacity=".25"')}${star5(70,72,54,'#ffd43b','stroke="#f08c00" stroke-width="6"')}`,
cam:`<rect x="10" y="38" width="120" height="84" rx="16" fill="#343a40"/><rect x="42" y="24" width="50" height="22" rx="7" fill="#343a40"/>${ci(70,80,32,'#ced4da')}${ci(70,80,24,'#1c7ed6')}${ci(62,72,8,'#fff','opacity=".7"')}${ci(114,54,6,'#ff6b6b')}`,
kidA:man({c:'#e64980',p:'#364fc7',arms:[[34,60],[106,60]]}),kidB:man({c:'#20c997',p:'#7048e8',g:1,look:1,arms:[[36,84],[112,44]]}),
});
IC.robo=`<g transform="translate(14,0) scale(.56)">${robotIn}</g>`;
const icon=(k,c='')=>svg('0 0 140 140',IC[k],`class="ic ${c}"`);

/* ---------- 讲解画面 600x450 ---------- */
const RED='#e5484d',GRN='#2b8a3e',BLU='#1c7ed6',ORG='#e8590c',PUR='#7048e8',PNK='#c2255c',TEA='#0c8599';
const T=(x,y,s,c,z=26)=>tag(x,y,s,c||'#fff',c?'#fff':'#32204a',z);
const panel=(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="#0001" stroke-width="4"/>`;
let scN=0;const sv=h=>{const c='sc'+(++scN);return svg('0 0 600 450',`<clipPath id="${c}"><rect width="600" height="450" rx="24"/></clipPath><g clip-path="url(#${c})">${h}</g>`,'class="scene"')};
const skyS=(w,h,n,seed)=>dots(n,seed,r=>[r()*w,r()*h,.8+r()*2.2,PAL[r()*5|0],f1(.4+r()*.6)]);
const mwBand=(w,h)=>`<g transform="rotate(-24 ${w/2} ${h/2})"><ellipse cx="${w/2}" cy="${h*.36}" rx="${w*.75}" ry="${h*.13}" fill="#b197fc" opacity=".3"/><ellipse cx="${w/2}" cy="${h*.36}" rx="${w*.7}" ry="${h*.07}" fill="#e5dbff" opacity=".38"/>${dots(260,61,r=>[r()*w*1.2-w*.1,h*.36+(r()+r()+r()-1.5)*h*.16,.6+r()*1.9,PAL[r()*5|0]])}${ln(`M${w*.1} ${h*.37}q${w*.2}-16 ${w*.36} 0t${w*.4}-4`,'#2b1055',9,'opacity=".45"')}</g>`;
const BG={
sp:`<rect width="600" height="450" fill="#2b1055"/>${ci(90,390,170,'#7b2cbf','opacity=".35"')}${ci(540,60,170,'#0c8599','opacity=".3"')}${skyS(600,450,90,3)}`,
soft:`<rect width="600" height="450" rx="30" fill="#ffffff90"/>`,
night:`<rect width="600" height="450" fill="#1b0b3b"/>${mwBand(600,450)}${skyS(600,330,60,12)}${pa('M0 350q150-60 300-20t300-20v140H0z','#12301f')}${pa('M0 396q200-30 600 0v54H0z','#1d4a2f')}`,
city:`<rect width="600" height="450" fill="#5a4a78"/><ellipse cx="300" cy="330" rx="420" ry="190" fill="#ffc078" opacity=".55"/>${[[20,130,90],[120,90,80],[214,150,96],[330,100,84],[430,140,70],[512,80,80]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${320-y+60}" fill="#3b2f5c"/>${Array.from({length:10},(_,k)=>`<rect x="${x+12+(k%2)*(w-42)}" y="${y+14+(k>>1)*42}" width="20" height="24" rx="3" fill="#ffe066"/>`).join('')}`).join('')}<rect y="370" width="600" height="80" fill="#2b2440"/>`,
hall:`<rect width="600" height="450" fill="#fff3d6"/><rect y="0" width="600" height="110" fill="#c2255c"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${i*75+30}" width="18" height="110" fill="#a61e4d"/>`).join('')}<rect y="110" width="600" height="340" fill="#e9b777"/>${[0,1,2,3,4,5].map(i=>ln(`M0 ${160+i*56}h600`,'#d9a066',3)).join('')}`,
moon:`<rect width="600" height="450" fill="#103c46"/>${skyS(600,220,50,41)}${ci(500,80,44,'#ffc078')}${pa('M0 210q160-46 320-10t280-14v264H0z','#3bc9a5')}${pa('M0 300q200-26 600 0v150H0z','#20a584')}`,
};
const hole=(x,y,s=1)=>el(x,y,64*s,20*s,'#0b5a49')+el(x,y+3*s,54*s,14*s,'#063b31');
const board=(x,y,s,t,c='#fff')=>`<g transform="translate(${x},${y})"><rect x="${-s*t.length*.62-10}" y="${-s*.9}" width="${s*t.length*1.24+20}" height="${s*1.8}" rx="10" fill="${c}" stroke="#32204a" stroke-width="4"/>${TX(0,s*.36,t,s)}</g>`;
const X_=(x,y,r)=>ln(`M${x-r} ${y-r}l${r*2} ${r*2}M${x+r} ${y-r}l${-r*2} ${r*2}`,RED,r*.55),OK_=(x,y,r)=>ln(`M${x-r} ${y}l${r*.7} ${r*.7} ${r*1.2}-${r*1.4}`,'#12b886',r*.55);
const G3=(x,y,s,k,c='')=>at(x,y,s,IC[k],0,c),bigGal=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><g class="slowr">${sm(IC.galtop,-70,-70,1)}</g></g>`;
const galS=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})">${sm(IC.galtop,-70,-70,1)}</g>`,SUNP=ARMP(0,4,(2/3-.12)/.86,66),sunAt=(x,y,s)=>[f1(x+SUNP[0]*s),f1(y+SUNP[1]*s)];
const kids2=G3(150,300,1,'kidA')+G3(290,300,1,'kidB');
const grid3=(x,y,u,m)=>`<rect x="${x}" y="${y}" width="${u*3}" height="${u*3}" rx="20" fill="#ffffffe8"/>${ln(`M${x+u} ${y+12}v${u*3-24}M${x+u*2} ${y+12}v${u*3-24}M${x+12} ${y+u}h${u*3-24}M${x+12} ${y+u*2}h${u*3-24}`,'#c5b3e6',8)}${m.map((k,i)=>k?sm(IC[k],x+(i%3)*u+u*.12,y+(i/3|0)*u+u*.12,u*.76/140):'').join('')}`;
const ART={
grA:()=>sv(BG.sp+G3(30,30,1.1,'gal','bob')+G3(400,40,1,'gell')+G3(420,260,1.1,'girr','bob')+G3(60,260,.9,'gal2')+G3(220,150,1.25,'gal2','bob')+G3(300,20,.5,'gside')+G3(230,350,.5,'gell2')+T(300,410,'至少有两万亿个星系！',PUR,30)),
grB:()=>sv(BG.sp+bigGal(190,220,2.4)+G3(410,20,.75,'star','bob')+G3(410,150,.75,'dust','bob')+G3(410,280,.75,'gas','bob')+T(545,74,'恒星',ORG,26)+T(545,204,'尘埃','#8a5a3a',26)+T(545,334,'气体',PNK,26)+T(190,410,'庞大的天体系统',PUR,28)),
grC:()=>sv(BG.sp+bigGal(300,225,1.3)+[[70,50,'star'],[450,40,'gas'],[40,270,'gas'],[470,270,'star'],[250,330,'dust'],[260,-10,'dust']].map(([x,y,k])=>G3(x,y,.72,k)).join('')+arrow(170,130,216,166,'#ffe066',10)+arrow(440,120,386,160,'#ffe066',10)+arrow(160,310,212,280,'#ffe066',10)+arrow(456,320,392,284,'#ffe066',10)+T(300,410,'引力把它们聚在一起',ORG,28)),
grD:()=>sv(BG.sp+`<g class="glow2">${ci(210,220,170,'#ffe066','opacity=".28"')}</g>`+G3(70,80,2,'sunb')+G3(420,120,.9,'earth','bob')+arrow(364,200,416,196,'#ffe066',9)+T(210,410,'太阳：恒星，会发光',ORG,28)+T(484,290,'地球：被照亮',BLU,24)),
grE:()=>sv(BG.sp+`<g class="glow2">${ci(280,230,92,'none','stroke="#ffe066" stroke-width="8" stroke-dasharray="20 14"')}</g>`+finger(290,236,-130,1.15)+G3(60,60,.75,'star')+G3(80,260,.75,'gas')+G3(420,250,.75,'dust')+arrow(166,140,210,176,'#ffe066',9)+arrow(180,300,216,280,'#ffe066',9)+G3(430,40,.95,'sat','wig')+X_(496,106,40)+T(496,204,'别吸我！',RED,24)),
scA:()=>sv(BG.sp+[['gal','螺旋星系',PUR],['gell','椭圆星系',ORG],['girr','不规则星系',TEA]].map(([k,n,c],i)=>panel(16+i*194,70,180,290,'#ffffff20')+G3(22+i*194,110,1.2,k,'bob')+T(106+i*194,320,n,c,25)).join('')),
scB:()=>sv(BG.sp+bigGal(300,200,2.6)+arrow(330,180,456,110,'#ffe066',9)+T(300,405,'螺旋星系：弯弯的旋臂',PUR,30)),
scC:()=>sv(BG.sp+G3(20,80,1.7,'gell2','bob')+G3(300,70,1.9,'gell','bob')+T(300,405,'椭圆星系：没有旋臂',ORG,30)),
scD:()=>sv(BG.sp+G3(130,20,2.4,'girr','bob')+T(300,405,'不规则星系：没有固定形状',TEA,30)),
scE:()=>sv(BG.sp+`<rect x="130" y="50" width="340" height="300" rx="26" fill="#ced4da"/>${pa('M170 130q60-60 120-20t120-10q40 60-10 100t-120 30-100 40q-60-80-10-140z','#1b0b3b')}<g>${sm(IC.gal,210,86,1.35)}</g>`+finger(400,240,-140,1.1)+T(300,404,'刮一刮，猜一猜',PNK,32)),
liA:()=>sv(BG.night+G3(130,290,1.1,'kidA')+G3(250,290,1.1,'kidB')+`${pa('M400 400l70-120 90 120z','#e64980')}${pa('M452 400l20-60 26 60z','#2b1055')}`+T(130,60,'银河',PUR,32)),
liB:()=>sv(BG.night+G3(60,280,1.1,'tele')+T(330,400,'像一条银白色的河',PUR,30)),
liC:()=>sv(BG.city+G3(240,300,1,'kidq')+T(300,50,'光害：灯光盖住了星光',RED,30)),
liD:()=>sv(BG.sp+galS(210,225,2.5)+`<circle cx="270" cy="318" r="34" fill="none" stroke="#ffe066" stroke-width="8"/>`+arrow(312,318,392,270,'#ffe066',9)+panel(400,150,180,140,'#1b0b3b')+`<svg x="404" y="154" width="172" height="132" viewBox="0 0 600 450">${BG.night}</svg>`+T(490,320,'看到的银河',null,24)+T(210,412,'银河系',PUR,28)),
liE:()=>sv(BG.night+G3(40,220,1.15,'hOn')+G3(220,220,1.15,'hOn2')+G3(400,220,1.15,'hOn3')+finger(300,250,-60,1)+arrow(210,400,150,400,'#ffe066',9)+arrow(390,400,450,400,'#ffe066',9)+T(300,60,'点一间，隔壁也会变！',PUR,30)),
maA:()=>sv(BG.sp+bigGal(300,210,2.7)+T(300,410,'我们住在银河系里！',PUR,32)),
maB:()=>sv(BG.sp+[['star','恒星',ORG],['clus','星团',BLU],['neb','星云',PNK]].map(([k,n,c],i)=>panel(16+i*194,60,180,240,'#ffffff20')+G3(28+i*194,80,1.12,k,'bob')+T(106+i*194,268,n,c,30)).join('')+T(300,370,'一千亿至四千亿颗恒星',PUR,30)),
maC:()=>sv(BG.sp+G3(130,20,2.45,'clus')+T(300,408,'星团：恒星的群体',BLU,32)),
maD:()=>sv(BG.sp+G3(130,20,2.45,'neb','bob')+T(300,408,'星云：气体和尘埃',PNK,32)),
maE:()=>sv(BG.soft+panel(90,50,420,280,'#e5dbff')+[['clus',0,0],['star',1,0],['neb',2,0],['star',0,1],['neb',1,1],['star',2,1]].map(([k,x,y])=>`<rect x="${110+x*130}" y="${66+y*126}" width="118" height="118" rx="18" fill="#2b1055"/>`+sm(IC[k],116+x*130,72+y*126,.76)).join('')+arrow(300,150,300,214,ORG,14)+arrow(300,214,300,150,ORG,14)+T(300,392,'交换，三个连成一线！',ORG,30)),
spA:()=>sv(BG.sp+bigGal(230,220,2.8)+`<g class="hop">${TX(500,190,'?',150,'#ffe066')}</g>`+T(300,412,'银河系是螺旋星系',PUR,30)),
spB:()=>sv(BG.sp+bigGal(170,200,2)+G3(330,90,1.75,'gside')+arrow(460,120,456,186,'#ffe066',9)+T(456,96,'中心略厚',ORG,26)+T(170,390,'像一个圆盘',PUR,28)),
spC:()=>sv(BG.sp+galS(300,215,2.8)+`<path d="M300 215${armPath(0,4,180).slice(armPath(0,4,180).indexOf('L')).replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,a,b)=>f1(+a-70+300)+' '+f1(+b-70+215))}" fill="none" stroke="#ffe066" stroke-width="9" stroke-linecap="round" class="grow"/>`+T(300,412,'旋臂从中心向外散开',PUR,30)),
spD:()=>sv(BG.sp+G3(40,-40,3.7,'gside')+T(300,90,'中心鼓起来',ORG,28)+T(300,390,'从侧面看，扁扁的',PUR,30)),
spE:()=>sv(BG.sp+ci(300,220,180,'#1b0b3b')+`<circle cx="300" cy="220" r="180" fill="none" stroke="#b197fc" stroke-width="7"/>`+bigGal(300,220,1.6)+arrow(500,120,520,190,'#ffe066',11)+arrow(100,320,80,250,'#ffe066',11)+finger(330,240,-150,1.1)+T(300,424,'从中心慢慢向外画',ORG,28)),
brA:()=>sv(BG.sp+`<g class="glow2">${ci(300,200,130,'#ffe066','opacity=".5"')}</g>`+G3(180,80,1.7,'gell2')+G3(20,280,1.05,'kidA')+G3(440,280,1.05,'kidB')+`<g class="hop">${TX(300,130,'?',110,'#fff')}</g>`+T(300,400,'银河系的中心',PUR,30)),
brB:()=>sv(BG.sp+G3(330,70,1.7,'gell2')+G3(240,40,1.25,'cloudD','bob')+G3(280,180,1.35,'cloudD','bob')+G3(220,130,1.2,'cloudD','bob')+G3(20,190,1.25,'tele')+ln('M170 210L250 190','#ffe066',8,'stroke-dasharray="4 16"')+T(330,400,'气体和尘埃的厚云团','#8a5a3a',28)),
brC:()=>sv(BG.sp+G3(40,120,1.9,'tele')+G3(360,60,1.4,'sat','bob')+G3(330,250,1,'gal')+T(300,410,'观测技术不断进步',TEA,28)),
brD:()=>sv(BG.sp+[0,1,2,3,4].map(i=>G3(30+i*108,20,.8,'cloudD')).join('')+[0,1,2,3].map(i=>G3(84+i*108,90,.8,'cloudD')).join('')+`${ci(330,250,17,'#ffe066')}${ln('M330 250l-60 116','#ffe066',6,'stroke-dasharray="4 14"')}<rect x="190" y="370" width="170" height="26" rx="13" fill="#e64980"/>${ci(275,370,20,'#a5d8ff')}`+arrow(170,384,100,384,'#fff',10)+arrow(380,384,450,384,'#fff',10)),
haA:()=>sv(BG.hall+kids2+T(300,230,'太阳系在哪里？',PUR,34)),
haB:()=>sv(BG.hall+el(300,300,200,96,'#f6d3a2')+G3(216,130,1.2,'flag')+T(300,390,'旗子 = 银河系的中心',PNK,28)),
haC:()=>sv(BG.hall+`<ellipse cx="300" cy="280" rx="220" ry="120" fill="#ffffff50" stroke="#fff" stroke-width="9" stroke-dasharray="16 12"/>`+G3(250,170,.8,'flag')+ln('M300 272L512 250','#7048e8',7)+G3(470,180,.75,'chalk','bob')+T(400,220,'25 米',PUR,28)+T(300,425,'大圆 = 银河系',PUR,28)),
haD:()=>sv(BG.hall+G3(20,130,1,'flag')+ln('M86 260H560','#7048e8',8)+[86,244,402,560].map(x=>ln(`M${x} 244v32`,'#32204a',6)).join('')+G3(358,180,.62,'coin','hop')+T(244,320,'三分之二',ORG,32)+ln('M90 292H398',ORG,7)+T(402,160,'50 仙 = 太阳系',BLU,26)),
haE:()=>{const [x,y]=sunAt(300,205,2.8);return sv(BG.sp+galS(300,205,2.8)+`${ln(`M300 205L${x} ${y}`,'#ffe066',6,'stroke-dasharray="3 13"')}${ci(x,y,13,'#ffe066','stroke="#fff" stroke-width="4"')}`+T(x-96,y+30,'太阳系',ORG,28)+T(300,418,'在旋臂上，离中心三分之二',PUR,26))},
haF:()=>sv(BG.hall+G3(40,190,1.1,'flag')+G3(180,200,1.05,'chalk','bob')+G3(320,210,.95,'coin','bob')+G3(450,220,1.05,'kidA')+T(300,400,'自己动手试一试！',ORG,32)),
zoA:()=>sv(BG.sp+solar(300,220,280,.5)+T(300,412,'太阳系有八颗行星',ORG,30)),
zoB:()=>{const [x,y]=sunAt(400,205,2.4);return sv(BG.sp+galS(400,205,2.4)+panel(20,60,210,170,'#1b0b3b')+`<rect x="20" y="60" width="210" height="170" rx="24" fill="none" stroke="#ffe066" stroke-width="6"/>`+solar(125,145,96,.55)+ln(`M222 72L${x} ${y}M40 226L${x} ${y}`,'#ffe066',4)+ci(x,y,6,'#ffe066')+T(125,270,'太阳系',ORG,26)+T(400,412,'银河系',PUR,28))},
zoC:()=>sv(BG.sp+G3(90,-30,3,'gside')+arrow(300,300,96,300,'#ffe066',9)+arrow(300,300,504,300,'#ffe066',9)+T(300,350,'直径约 10 万光年',ORG,32)+T(300,410,'光年：光走一年的距离',null,24)),
zoD:()=>sv(BG.sp+G3(210,130,1.35,'gal')+G3(40,40,1,'gal2','bob')+G3(420,40,.9,'gell','bob')+G3(60,270,.9,'girr','bob')+G3(420,260,1,'gal2','bob')+`<circle cx="300" cy="215" r="208" fill="none" stroke="#ffe066" stroke-width="6" stroke-dasharray="18 14"/>`+T(300,425,'星系群',PUR,30)),
zoE:()=>sv(BG.sp+G3(200,40,1.5,'cam')+T(150,330,'放大 +',GRN,34)+T(450,330,'缩小 −',BLU,34)+T(300,404,'找到目标，拍照！',PNK,30)),
whA:()=>sv(BG.moon+[[120,280],[300,340],[480,280]].map(([x,y])=>hole(x,y,1.1)).join('')+G3(56,140,.92,'alien','hop')+G3(236,200,.92,'alien2','hop')+G3(416,140,.92,'alien3','hop')),
whB:()=>sv(BG.moon+hole(300,350,1.5)+G3(196,140,1.5,'alien')+board(300,120,40,'恒星')+OK_(440,130,34)+finger(420,240,-150,1)),
whC:()=>sv(BG.moon+hole(300,350,1.5)+G3(196,140,1.5,'alien3')+board(300,120,40,'椰子')+X_(450,116,34)+T(300,420,'错的不要点',RED,28)),
whD:()=>sv(BG.moon+[[110,'恒星','alien'],[300,'尘埃','alien2'],[490,'气体','alien3']].map(([x,t,k])=>hole(x,330,1)+G3(x-68,190,.97,k,'hop')+board(x,166,30,t)+OK_(x,90,22)).join('')+T(300,410,'三个都要找到！',PUR,30)),
ttA:()=>sv(BG.sp+G3(20,140,1.5,'robo')+G3(380,140,1.5,'alien','bob')+T(300,220,'比赛！',RED,40)),
ttB:()=>sv(BG.sp+grid3(150,60,100,['starY',0,'alien',0,'starY',0,0,0,0])+finger(360,330,-140,1)+T(76,110,'答对',GRN,28)+sm(IC.starY,34,140,.6)+T(520,110,'答错',RED,28)+sm(IC.alien,480,140,.6)),
ttC:()=>sv(BG.sp+grid3(150,50,116,['starY',0,'alien',0,'starY','alien',0,0,'starY'])+ln('M176 76L472 372','#e64980',14,'opacity=".8"')+T(324,424,'三颗连成一线！',PNK,30)),
};
const ship=()=>svg('0 0 460 330',`<g transform="translate(230,70) scale(1)"><g class="slowr" opacity=".9">${sm(IC.galtop,-210,-210,3)}</g></g><g class="bob">${pa('M60 230q170-60 340 0-30 70-170 70T60 230z','#e64980')}${pa('M60 230q170-60 340 0-170 40-340 0z','#ff8fab')}${[110,190,270,350].map(x=>ci(x,262-Math.abs(x-230)*.06,11,'#ffe066')).join('')}<g transform="translate(142,20) scale(.88)">${robotIn}</g>${pa('M100 222q130 40 260 0-130 26-260 0z','#c2255c')}<path d="M112 226Q104 40 230 34q126 6 118 192-118 34-236 0z" fill="#a5d8ff" opacity=".28" stroke="#fff" stroke-width="5"/></g>`,'class="ship"');
if(typeof module!=='undefined')module.exports={IC,ART,DEFS,ship};
