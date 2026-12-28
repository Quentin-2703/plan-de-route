/* Plan de route: ranks, missions, monthly passes, avatar and landscapes. All artwork here is drawn in code. */
(function(){
/* ---------- ranks: from = level at which the rank starts ---------- */
const RANKS=[
 {name:'Trail',from:1,line:'Every road starts with a path.',jacket:['#3F7D5C','#2C5C43'],accent:'#FFC72C',lens:['#8FD6FF','#2B6CB0'],glow:'#8FD9B0'},
 {name:'Country road',from:6,line:'You know the way out now.',jacket:['#3B6FD1','#28509E'],accent:'#FF9F5A',lens:['#FFD9A0','#E2723B'],glow:'#FFC58A'},
 {name:'Main road',from:15,line:'You keep a steady pace.',jacket:['#2C3A6B','#1D2750'],accent:'#FF7A6B',lens:['#FFB3A7','#B53A6D'],glow:'#FF9DB0'},
 {name:'Highway',from:28,line:'Nothing slows you down.',jacket:['#3C2F73','#271D52'],accent:'#5CE1E6',lens:['#A8F4FF','#3A5BE0'],glow:'#8AA6FF'},
 {name:'Summit',from:42,line:'Look back at the road.',jacket:['#F2F5FC','#B9C6E6'],accent:'#FFC72C',lens:['#FFF0B8','#E8930C'],glow:'#FFE08A'}];
const rankOf=l=>{let r=0;RANKS.forEach((x,i)=>{if(l>=x.from)r=i});return r};

/* ---------- missions: lo at level 1, hi at level 42 ---------- */
const M=(id,stat,name,unit,lo,hi,step,art)=>({id,stat,name,unit,lo,hi,step,art});
const MISSIONS=[
 M('pushup','strength','push-ups','reps',30,100,5,'m_pushup'),M('walk','energy','minutes of walking','min',10,40,5,'m_walk'),M('read','mind','pages of a book','pages',10,30,5,'book'),
 M('squat','strength','squats','reps',40,120,5,'m_squat'),M('dutch','mind','minutes of Dutch','min',5,20,5,'speech'),M('plank','strength','seconds of plank','sec',60,180,10,'plank-1'),
 M('stretch','energy','minutes of stretching','min',5,15,1,'m_stretch'),M('crunch','strength','crunches','reps',30,100,5,'m_crunch'),M('breathe','mind','minutes of quiet breathing','min',3,10,1,'wind'),
 M('screens','energy','minutes without screens before bed','min',15,60,5,'moon')];
const SHOOT=[M('breathe','mind','minutes of quiet breathing','min',3,5,1,'wind'),M('squat','strength','squats','reps',20,40,5,'m_squat'),M('stretch','energy','minutes of stretching','min',4,5,1,'m_stretch'),M('pushup','strength','push-ups','reps',15,40,5,'m_pushup'),M('read','mind','pages of a book','pages',3,5,1,'book')];
const TIPS={reps:'In as many sets as you like',min:'In one go or split up',sec:'Add up several holds',pages:'Any book counts'};
const amount=(m,lv)=>Math.round((m.lo+(m.hi-m.lo)*Math.min(1,(lv-1)/41))/m.step)*m.step;
function missionFor(id,swap,lv,shoot){
  const pool=shoot?SHOOT:MISSIONS,[y,mo,d]=id.split('-').map(Number),n=Math.round(Date.UTC(y,mo-1,d)/864e5);
  const m=pool[(n*3+3+(swap||0))%pool.length];return{...m,n:amount(m,lv),tip:TIPS[m.unit]}}

/* ---------- one pass a month, in order of altitude ---------- */
const PASSES=[['Signal de Botrange',694],['Col de la Schlucht',1139],['Ballon d’Alsace',1171],['Col de Peyresourde',1569],['Col d’Aubisque',1709],['Mont Ventoux',1909],['Col du Tourmalet',2115],['Furka Pass',2429],['Great St Bernard',2469],['Col du Galibier',2642],['Stelvio Pass',2757],['Col de l’Iseran',2764]];

/* ---------- icons ---------- */
const I=p=>'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const ICON={
 book:I('<path d="M24 13c-4-3.4-10-4-16-3v26c6-1 12-.4 16 3 4-3.4 10-4 16-3V10c-6-1-12-.4-16 3zM24 13v26M13 17c2.6-.2 4.8.2 6.500 1M13 23c2.600-.2 4.800.2 6.500 1M35 17c-2.600-.2-4.800.2-6.500 1M35 23c-2.600-.2-4.800.2-6.500 1"/>'),
 speech:I('<path d="M8 10h26a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H20l-8 7v-7H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4zM12 17h18M12 23h11"/>'),
 wind:I('<path d="M6 18h22a5 5 0 1 0-5-5M6 25h31a5 5 0 1 1-5 5M6 32h15a4 4 0 1 1-4 4"/>'),
 moon:I('<path d="M37 28A15 15 0 1 1 20 10a12 12 0 0 0 17 18zM33 8v6M30 11h6M40 17v4M38 19h4"/>'),
 lock:I('<rect x="12" y="22" width="24" height="17" rx="4"/><path d="M17 22v-5a7 7 0 0 1 14 0v5"/>')};

/* ---------- avatar: a road traveller, gear grows with the rank ---------- */
let uid=0;
function avatar(r){
  const k=RANKS[r],u='a'+(++uid),[j1,j2]=k.jacket,hood=r>=2,fur=r>=3;
  const furPts=Array.from({length:23},(_,i)=>{const a=Math.PI*(.86+i/22*1.28);return`<circle cx="${(100+Math.cos(a)*47).toFixed(1)}" cy="${(93+Math.sin(a)*52).toFixed(1)}" r="8.500"/>`}).join('');
  return`<svg viewBox="0 0 200 200" role="img" aria-label="Your traveller, ${k.name} rank"><defs>
  <linearGradient id="${u}j" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${j1}"/><stop offset="1" stop-color="${j2}"/></linearGradient>
  <linearGradient id="${u}l" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${k.lens[0]}"/><stop offset="1" stop-color="${k.lens[1]}"/></linearGradient>
  <clipPath id="${u}c"><rect x="60" y="74" width="80" height="36" rx="18"/></clipPath></defs>
  ${r===4?`<circle cx="100" cy="92" r="86" fill="${k.accent}" opacity=".16"/><circle cx="100" cy="92" r="70" fill="${k.accent}" opacity=".18"/>`:''}
  <path d="M14 200C16 166 42 150 74 142H126C158 150 184 166 186 200Z" fill="url(#${u}j)"/>
  <path d="M14 200C16 166 42 150 74 142L88 200Z" fill="#fff" opacity=".07"/>
  ${r>=1?`<path d="M52 150C46 166 46 184 48 200H62C60 182 61 162 67 144ZM148 150C154 166 154 184 152 200H138C140 182 139 162 133 144Z" fill="${r===4?'#14265E':k.accent}"/>`:''}
  <path d="M100 156V200" stroke="${r===4?'#7F90BF':'#ffffff66'}" stroke-width="3"/>
  ${hood?`<path d="M100 18C54 18 38 58 42 96C44 128 66 152 100 158C134 152 156 128 158 96C162 58 146 18 100 18Z" fill="url(#${u}j)"/>
   <path d="M100 18C54 18 38 58 42 96C44 128 66 152 100 158C70 142 58 124 57 94C56 62 70 34 100 18Z" fill="#fff" opacity=".1"/>`
   :`<path d="M66 138C66 126 78 122 100 122S134 126 134 138L128 160H72Z" fill="${j2}"/>`}
  ${fur?`<g fill="${r===4?'#fff':'#CFC6F2'}">${furPts}</g>`:''}
  <ellipse cx="100" cy="93" rx="${hood?44:41}" ry="${hood?49:46}" fill="${hood?'#0B1533':'#1C2A55'}"/>
  <path d="M62 92C62 126 78 141 100 141S138 126 138 92Z" fill="#26356B"/>
  <path d="M62 108C66 134 80 143 100 143S134 134 138 108C124 116 76 116 62 108Z" fill="${k.accent}"/>
  <path d="M76 122C84 126 116 126 124 122M82 131C90 134 110 134 118 131" stroke="#00000030" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${hood?'':`<path d="M57 82C55 48 74 30 100 30S145 48 143 82C120 74 80 74 57 82Z" fill="${r?k.accent:'#E9EDF8'}"/><path d="M55 84C54 76 56 72 60 71C84 64 116 64 140 71C144 72 146 76 145 84C118 76 82 76 55 84Z" fill="${r?'#D97A38':'#C5CEE6'}"/>${r?'':'<circle cx="100" cy="28" r="10" fill="#FFC72C"/>'}`}
  ${r===1?'<rect x="86" y="50" width="28" height="18" rx="7" fill="#14265E"/><circle cx="100" cy="59" r="6.500" fill="#FFF3C4"/>':''}
  <rect x="55" y="69" width="90" height="46" rx="23" fill="${r===4?'#14265E':'#0B1533'}"/><rect x="55" y="69" width="90" height="46" rx="23" fill="none" stroke="${r===4?k.accent:'#fff'}" stroke-width="3" opacity="${r===4?1:.85}"/>
  <g clip-path="url(#${u}c)"><rect x="60" y="74" width="80" height="36" fill="url(#${u}l)"/><circle cx="${84+r*8}" cy="85" r="6" fill="#fff" opacity=".85"/>
   <path d="M56 112L78 88L90 100L106 82L144 114Z" fill="#14265E" opacity=".72"/><path d="M106 82L99 90L105 92L109 89L114 92Z" fill="#fff" opacity=".9"/>
   <path d="M66 72L82 72L64 112L48 112Z" fill="#fff" opacity=".3"/></g></svg>`}

/* ---------- landscapes, one per rank ---------- */
const SKY=[['#123C4A','#3E8E86','#F3D9A4'],['#24407F','#E08A5B','#FFD79A'],['#1D1F57','#A6476F','#FF9F7A'],['#070D2B','#1E2F7A','#4B63D6'],['#081238','#2B4FA8','#B7D3FF']];
const HILL=[['#5FA08F','#2E6F63','#174A45'],['#B07A7C','#5C5F92','#2F3F78'],['#7A3F74','#41306D','#231F52'],['#22358A','#17246A','#0E184B'],['#8FB0EC','#4C74C8','#1C3278']];
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function scene(r){
  const u='s'+(++uid),[a,b,c]=SKY[r],[h1,h2,h3]=HILL[r],q=rnd(r*97+13);let x='';
  const stars=r>=3?Array.from({length:46},()=>`<circle cx="${(q()*390).toFixed(0)}" cy="${(q()*130).toFixed(0)}" r="${(q()*1.2+.4).toFixed(1)}" opacity="${(q()*.6+.35).toFixed(2)}"/>`).join(''):'';
  const pine=(px,py,s,f)=>`<path d="M${px} ${py-34*s}L${px+9*s} ${py-18*s}H${px+5*s}L${px+13*s} ${py-6*s}H${px+7*s}L${px+16*s} ${py+6*s}H${px-16*s}L${px-7*s} ${py-6*s}H${px-13*s}L${px-5*s} ${py-18*s}H${px-9*s}Z" fill="${f}"/>`;
  const poplar=(px,py,s,f)=>`<path d="M${px} ${py}V${py-10*s}" stroke="${f}" stroke-width="2.500"/><ellipse cx="${px}" cy="${py-24*s}" rx="${6*s}" ry="${18*s}" fill="${f}"/>`;
  const far=['M0 172L48 128L82 150L132 96L176 142L226 104L282 152L328 118L390 164V300H0Z','M0 170C60 130 120 168 180 142S300 128 390 158V300H0Z','M0 160L60 136L110 152L170 112L220 148L290 122L390 156V300H0Z','M0 176H390V300H0Z','M0 178L54 112L88 148L150 46L204 128L244 86L304 150L346 106L390 158V300H0Z'][r];
  if(r===3){let bx=0;while(bx<390){const w=14+q()*20,h=26+q()*70*(1-Math.abs(bx-250)/420);x+=`<rect x="${bx.toFixed(0)}" y="${(178-h).toFixed(0)}" width="${(w+1).toFixed(0)}" height="${h.toFixed(0)}" fill="#14206091"/>`;for(let y=184-h;y<172;y+=9)for(let z=bx+3;z<bx+w-3;z+=6)if(q()>.62)x+=`<rect x="${z.toFixed(0)}" y="${y.toFixed(0)}" width="2.500" height="3.500" fill="#FFD98A" opacity=".85"/>`;bx+=w}}
  const snow=r===4?'<path d="M150 46L122 93L138 86L150 98L163 84L181 95ZM244 86L226 105L240 102L250 109L262 105ZM54 112L40 129L54 126L66 128Z" fill="#fff"/><path d="M150 46L163 84L181 95Z" fill="#C9DAFB"/>':r===0?'<path d="M132 96L114 115L128 112L138 119L150 115Z" fill="#E9F4EC" opacity=".8"/>':'';
  // la route : large devant, fine à l'horizon
  const road=r===0?['M250 300C300 262 222 236 262 212S286 190 280 182L284 182C294 194 292 204 282 216S352 262 330 300Z','#D9B98A']:['M214 300C262 256 246 226 270 204S284 186 281 178H287C292 190 296 200 292 210S352 262 390 300Z',r===4?'#F2F6FF':'#1A2140'];
  const dash=r===0?'':`<path d="M300 300C304 256 268 232 279 208S288 190 284 179" fill="none" stroke="${r===4?'#4C74C8':'#FFD35C'}" stroke-width="4" stroke-dasharray="16 13"/>`;
  const lights=r===3?'<path d="M236 300C276 256 256 226 275 204S285 188 282 179" fill="none" stroke="#FF5A5A" stroke-width="3.500" opacity=".9"/><path d="M362 300C326 256 288 226 288 206S289 190 286 179" fill="none" stroke="#FFF3C4" stroke-width="3.500" opacity=".95"/>':'';
  const sun=[['302','104',24,'#FFE9BD'],['300','124',32,'#FFE3A6'],['290','116',38,'#FFC79A'],['318','54',15,'#EEF2FF'],['316','56',17,'#FFF6D6']][r];
  const extra=r===0?[[18,232,1.7],[52,214,1.1],[84,222,1.3],[120,206,.9],[204,212,1],[346,214,1.3],[374,236,1.8]].map(p=>pine(...p,'#0F3733')).join('')
   :r===1?[[196,210,.8],[212,206,.7],[330,214,.9],[350,222,1.1],[374,232,1.4]].map(p=>poplar(...p,'#22315F')).join('')
   :r===2?[[222,240,44],[318,222,30],[356,250,54]].map(([px,py,h])=>`<path d="M${px} ${py}V${py-h}H${px+(px<280?h/3:-h/3)}" stroke="#14163F" stroke-width="3" fill="none"/><circle cx="${px+(px<280?h/3:-h/3)}" cy="${py-h+3}" r="3.500" fill="#FFE9A8"/>`).join(''):'';
  const aurora=r===4?'<path d="M0 60C70 10 130 74 210 34S330 30 390 8V40C330 62 280 56 214 74S80 62 0 104Z" fill="#7CF0C4" opacity=".28"/><path d="M0 40C90 6 150 50 230 18S340 20 390 0V18C330 40 290 34 226 50S90 40 0 76Z" fill="#A9B8FF" opacity=".3"/>':'';
  return`<svg viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset=".68" stop-color="${c}"/></linearGradient></defs>
  <rect width="390" height="300" fill="url(#${u})"/><g fill="#fff">${stars}</g>${aurora}<circle cx="${sun[0]}" cy="${sun[1]}" r="${sun[2]*1.9}" fill="${sun[3]}" opacity=".2"/><circle cx="${sun[0]}" cy="${sun[1]}" r="${sun[2]}" fill="${sun[3]}"/>
  <path d="${far}" fill="${h1}"/>${snow}${x}<path d="M0 206C70 176 130 198 200 186S330 176 390 192V300H0Z" fill="${h2}"/><path d="M0 238C80 206 170 224 240 206S350 206 390 220V300H0Z" fill="${h3}"/>${extra}
  <path d="${road[0]}" fill="${road[1]}"/>${dash}${lights}</svg>`}

/* ---------- monthly pass: p = progress 0..1 ---------- */
function climb(i,p){
  const u='c'+(++uid),[,alt]=PASSES[i],top=150-(alt/2764)*98-14; // plus le col est haut, plus la montagne l'est
  const pts=[[0,168],[60,168-(168-top)*.16],[104,168-(168-top)*.3],[146,168-(168-top)*.44],[196,168-(168-top)*.68],[232,168-(168-top)*.8],[272,top]];
  let len=0;const seg=pts.slice(1).map((q,k)=>{const l=Math.hypot(q[0]-pts[k][0],q[1]-pts[k][1]);len+=l;return l});
  let left=len*Math.min(1,p),done=[pts[0]];for(let k=0;k<seg.length;k++){const A=pts[k],B=pts[k+1];if(left>=seg[k]){done.push(B);left-=seg[k]}else{done.push([A[0]+(B[0]-A[0])*left/seg[k],A[1]+(B[1]-A[1])*left/seg[k]]);break}}
  const L=a=>a.map((q,k)=>(k?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(''),me=done.at(-1);
  return`<svg viewBox="0 0 340 190" role="img" aria-label="${Math.round(p*100)}% of the climb"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5C8AF0"/><stop offset="1" stop-color="#223A8C"/></linearGradient></defs>
  <path d="M120 190L300 ${top+34}L340 ${top+58}V190Z" fill="#2F4FA8" opacity=".5"/><path d="${L(pts)}L306 ${top+42}L340 ${top+62}V190H0Z" fill="url(#${u})"/>
  ${alt>1000?`<path d="M272 ${top}L252 ${top+(168-top)*.1}L262 ${top+22}L274 ${top+15}L284 ${top+25}L291 ${top+23}Z" fill="#fff"/>`:''}
  <path d="${L(pts)}" fill="none" stroke="#0B1533" stroke-opacity=".45" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="${L(done)}" fill="none" stroke="#FFC72C" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M272 ${top}V${top-26}" stroke="#fff" stroke-width="2.500"/><path d="M272 ${top-26}L292 ${top-20}L272 ${top-13}Z" fill="${p>=1?'#4FCB93':'#fff'}"/>
  <circle cx="${me[0]}" cy="${me[1]}" r="9" fill="#fff"/><circle cx="${me[0]}" cy="${me[1]}" r="5" fill="#14265E"/></svg>`}
window.PDR_GAME={RANKS,rankOf,missionFor,PASSES,ICON,avatar,scene,climb};
})();
