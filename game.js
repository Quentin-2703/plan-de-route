/* Plan de route: ranks, missions, monthly flights, avatar and landscapes. All artwork here is drawn in code. */
(function(){
/* ---------- ranks: from = level at which the rank starts ---------- */
const RANKS=[
 {name:'Launch pad',from:1,line:'Every trip starts on the ground.',suit:['#FF9F5A','#D96A2B'],helmet:['#F2F5FC','#B9C6E6'],strap:'#fff',ring:'#8A97BA',ear:'#D96A2B',rim:'#14265E',lens:['#7FB4FF','#0C1A4C'],accent:'#FFC72C',glow:'#FFC28A'},
 {name:'Orbit',from:6,line:'You left the ground.',suit:['#4F83E8','#28509E'],helmet:['#F2F5FC','#B9C6E6'],strap:'#FFC72C',ring:'#C3CFEA',ear:'#FFC72C',rim:'#14265E',lens:['#1B2E78','#060B24'],accent:'#FFC72C',glow:'#8FC4FF'},
 {name:'Moon',from:15,line:'One small step, every day.',suit:['#EEF2FB','#AAB6D3'],helmet:['#FFFFFF','#BCC8E2'],strap:'#3459BD',ring:'#3459BD',ear:'#3459BD',rim:'#14265E',lens:['#2C3A6B','#070B1E'],accent:'#3459BD',glow:'#AEBBD8'},
 {name:'Mars',from:28,line:'You live out here now.',suit:['#E2573F','#97301F'],helmet:['#FFF1E6','#E0AE96'],strap:'#FFE3C4',ring:'#FFC08A',ear:'#7A2E22',rim:'#5A1F1A',lens:['#FFC08A','#A8452F'],accent:'#F0705A',glow:'#FFB08A'},
 {name:'Deep space',from:42,line:'Nobody has been this far.',suit:['#FFFFFF','#B7C4E6'],helmet:['#FFFFFF','#B7C4E6'],strap:'#FFC72C',ring:'#FFC72C',ear:'#FFC72C',rim:'#FFC72C',lens:['#FFE9A8','#7A2A5E'],accent:'#FFC72C',glow:'#7A5BE0'}];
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

/* ---------- one flight a month, further and further: name, colours, kind ---------- */
const PASSES=[['Moon','#E9EDF8','#8E9AB8','craters'],['Venus','#FFE0A0','#D98A3B','bands'],['Mars','#F58A5C','#A23B26','mars'],['Mercury','#D3C3B4','#7E6B62','craters'],['Ceres','#B9C2D6','#5F6B8A','craters'],['Jupiter','#F6D2A6','#B5673F','bands'],['Saturn','#FFE3A0','#C98A4B','rings'],['Uranus','#BDF3F0','#4FA9BE','plain'],['Neptune','#7FA8FF','#2740B0','bands'],['Pluto','#E8C9A8','#8A5F4A','heart'],['Proxima Centauri','#FF7A5C','#A82B2B','star'],['Andromeda','#C9B2FF','#5C3BFF','galaxy']];

/* ---------- icons ---------- */
const I=p=>'<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const ICON={
 book:I('<path d="M24 13c-4-3.4-10-4-16-3v26c6-1 12-.4 16 3 4-3.4 10-4 16-3V10c-6-1-12-.4-16 3zM24 13v26M13 17c2.6-.2 4.8.2 6.500 1M13 23c2.600-.2 4.800.2 6.500 1M35 17c-2.600-.2-4.800.2-6.500 1M35 23c-2.600-.2-4.800.2-6.500 1"/>'),
 speech:I('<path d="M8 10h26a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H20l-8 7v-7H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4zM12 17h18M12 23h11"/>'),
 wind:I('<path d="M6 18h22a5 5 0 1 0-5-5M6 25h31a5 5 0 1 1-5 5M6 32h15a4 4 0 1 1-4 4"/>'),
 moon:I('<path d="M37 28A15 15 0 1 1 20 10a12 12 0 0 0 17 18zM33 8v6M30 11h6M40 17v4M38 19h4"/>'),
 lock:I('<rect x="12" y="22" width="24" height="17" rx="4"/><path d="M17 22v-5a7 7 0 0 1 14 0v5"/>')};

/* ---------- avatar: an astronaut, the suit changes with the rank ---------- */
let uid=0;
const lin=(u,a,b,x=0,y=1)=>`<linearGradient id="${u}" x1="0" y1="0" x2="${x}" y2="${y}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const REFLECT=[
 '<circle cx="122" cy="128" r="34" fill="#3E8E86"/><path d="M96 112C110 104 124 118 140 106V130H96Z" fill="#8FD9B0"/>',
 '<ellipse cx="100" cy="142" rx="66" ry="34" fill="#4C8DF0"/><path d="M60 122C76 112 92 122 104 114S132 118 140 122V136H60Z" fill="#8FD9B0"/><path d="M44 112A66 34 0 0 1 156 112" fill="none" stroke="#DDF1FF" stroke-width="3" opacity=".8"/>',
 '<circle cx="122" cy="76" r="13" fill="#5C9BF2"/><path d="M112 74C118 68 124 78 134 72" stroke="#8FD9B0" stroke-width="5" fill="none"/><path d="M40 112C70 100 120 118 160 106V136H40Z" fill="#8792AE"/>',
 '<circle cx="124" cy="74" r="9" fill="#FFF1D6"/><path d="M40 116L66 98L84 110L108 92L160 118V140H40Z" fill="#7A2E22"/>',
 '<circle cx="120" cy="86" r="15" fill="#fff" opacity=".85"/><ellipse cx="120" cy="86" rx="27" ry="6" fill="none" stroke="#fff" stroke-width="3" transform="rotate(-20 120 86)"/>'];
function avatar(r){
  const k=RANKS[r],[s1,s2]=k.suit,[h1,h2]=k.helmet,u='a'+(++uid),v='M52 88C52 62 72 50 100 50S148 62 148 88C148 118 128 130 100 130S52 118 52 88Z';
  return`<svg viewBox="0 0 200 200" role="img" aria-label="Your astronaut, ${k.name} rank"><defs>${lin(u+'s',s1,s2,1,1)}${lin(u+'h',h1,h2,1,1)}${lin(u+'l',k.lens[0],k.lens[1],1,1)}<clipPath id="${u}c"><path d="${v}"/></clipPath></defs>
  ${r===4?`<circle cx="100" cy="90" r="88" fill="${k.accent}" opacity=".15"/><circle cx="100" cy="90" r="78" fill="${k.accent}" opacity=".15"/>`:''}
  ${r>=2?`<rect x="30" y="128" width="140" height="60" rx="18" fill="${s2}"/><rect x="30" y="128" width="140" height="60" rx="18" fill="#0B1533" opacity=".35"/>`:''}
  <path d="M12 200C14 164 42 150 76 142H124C158 150 186 164 188 200Z" fill="url(#${u}s)"/><path d="M12 200C14 164 42 150 76 142L90 200Z" fill="#fff" opacity=".08"/>
  <path d="M46 156L40 200H54L60 151ZM154 156L160 200H146L140 151Z" fill="${k.strap}"/>
  <rect x="80" y="172" width="40" height="28" rx="5" fill="#14265E"/><circle cx="90" cy="182" r="3.500" fill="#4FCB93"/><circle cx="102" cy="182" r="3.500" fill="#FFC72C"/>${r>=1?'<circle cx="112" cy="182" r="2.500" fill="#FF7A6B"/>':''}<path d="M86 192H114" stroke="#8DB2FF" stroke-width="3"/>
  <rect x="62" y="140" width="76" height="18" rx="9" fill="${k.ring}"/>
  ${r>=3?`<path d="M152 42L166 8" stroke="${h2}" stroke-width="4" stroke-linecap="round"/><circle cx="167" cy="6" r="6" fill="${k.accent}"/>`:''}
  <circle cx="100" cy="88" r="66" fill="url(#${u}h)"/><path d="M100 22A66 66 0 0 0 58 139C44 112 48 58 100 22Z" fill="#fff" opacity=".28"/>
  ${r>=2?`<path d="M91 22.500H109L106 50H94Z" fill="${k.accent}"/>`:''}
  <rect x="26" y="72" width="16" height="34" rx="7" fill="${k.ear}"/><rect x="158" y="72" width="16" height="34" rx="7" fill="${k.ear}"/>
  <path d="${v}" fill="url(#${u}l)"/><g clip-path="url(#${u}c)">${REFLECT[r]}<path d="M64 60C74 54 84 52 92 52L66 104C58 92 56 74 64 60Z" fill="#fff" opacity=".35"/></g><path d="${v}" fill="none" stroke="${k.rim}" stroke-width="4"/></svg>`}

/* ---------- landscapes, one per rank ---------- */
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const stars=(n,h,seed)=>{const q=rnd(seed);return Array.from({length:n},(_,i)=>`<circle cx="${(q()*390).toFixed(0)}" cy="${(q()*h).toFixed(0)}" r="${(q()*1.2+.4).toFixed(1)}" fill="#fff" opacity="${(q()*.6+.3).toFixed(2)}"${i%6?'':` class="tw" style="animation-delay:-${(q()*4).toFixed(1)}s"`}/>`).join('')};
/* une surface qui défile derrière un cercle : le globe a l'air de tourner */
const roll=(w,s,x)=>`<g class="roll" style="--w:${-w}px;--s:${s}s">${x}<g transform="translate(${w})">${x}</g></g>`;
const crater=(x,y,w,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.26}" fill="${c}"/><path d="M${x-w} ${y}A${w} ${w*.26} 0 0 0 ${x+w} ${y}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
function scene(r){
  const u='s'+(++uid),sky=[[['0','#0B1C48'],['.5','#3E6FC0'],['.75','#FFC28A']],[['0','#040718'],['1','#10245E']],[['0','#03050F'],['1','#121B3D']],[['0','#4A1E3A'],['.45','#B9553F'],['.7','#FFC08A']],[['0','#050414'],['.6','#1B1048'],['1','#3A1B66']]][r];
  const glow=(id,x,y,rad,c,o)=>`<defs><radialGradient id="${u+id}"><stop stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${rad}" fill="url(#${u+id})"/>`;
  const art=[
  // rampe de lancement
  ()=>stars(20,80,6)+`<rect y="222" width="390" height="78" fill="#1A2B5C"/><path d="M0 222C80 204 150 226 240 214S350 212 390 222V240H0Z" fill="#24397A"/><path d="M232 236V98H242V236ZM242 116H262M242 146H262M242 176H262M242 206H262" stroke="#0F1C42" stroke-width="5" fill="#0F1C42"/><g class="rocket"><path class="flame" d="M274 222H298L286 268Z" fill="#FFC72C"/><path d="M286 66C304 88 308 112 308 140V222H264V140C264 112 268 88 286 66Z" fill="#F2F5FC"/><path d="M286 66C304 88 308 112 308 140V222H290V140C292 112 290 88 286 66Z" fill="#C3CFEA"/><path d="M286 66C294 76 300 88 303 100H269C272 88 278 76 286 66Z" fill="#F0705A"/><circle cx="286" cy="126" r="9" fill="#14265E"/><circle cx="286" cy="126" r="5.500" fill="#8FD6FF"/><path d="M264 184L246 226H264ZM308 184L326 226H308Z" fill="#F0705A"/></g><g fill="#fff"><circle class="puff" cx="252" cy="232" r="8"/><circle class="puff" cx="320" cy="232" r="9" style="animation-delay:-1.3s"/><circle class="puff" cx="272" cy="234" r="6" style="animation-delay:-2.2s"/></g><ellipse cx="286" cy="236" rx="64" ry="7" fill="#0F1C42"/>`,
  // orbite : la Terre en bas, une station
  ()=>stars(80,230,11)+glow('e',250,420,300,'#6FB4FF',.75)+`<defs><clipPath id="${u}t"><circle cx="250" cy="420" r="216"/></clipPath></defs><circle cx="250" cy="420" r="216" fill="#3472DB"/><g clip-path="url(#${u}t)">${roll(440,70,'<path d="M60 300C100 250 150 262 176 236S236 226 226 252S180 282 192 312H60Z" fill="#54B98A"/><path d="M262 214C292 206 330 226 352 246S396 300 380 320H300C296 292 250 262 262 214Z" fill="#54B98A"/><path d="M96 262C150 236 196 262 246 244M214 288C262 268 310 286 372 270" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".7"/>')}</g><circle cx="250" cy="420" r="218" fill="none" stroke="#CFE8FF" stroke-width="4" opacity=".8"/>
   <g class="drift"><g transform="rotate(-14 268 104)"><path d="M190 104H346" stroke="#C3CFEA" stroke-width="5"/>${[176,210,304,338].map(x=>`<rect x="${x}" y="74" width="26" height="60" rx="2" fill="#3459BD"/><path d="M${x} 89H${x+26}M${x} 104H${x+26}M${x} 119H${x+26}M${x+13} 74V134" stroke="#8DB2FF" stroke-width="1.500"/>`).join('')}<rect x="242" y="92" width="56" height="25" rx="10" fill="#F2F5FC"/><rect x="242" y="105" width="56" height="12" rx="6" fill="#B9C6E6"/><rect x="262" y="70" width="17" height="70" rx="7" fill="#DCE4F5"/><circle class="blink" cx="270.500" cy="104" r="4.500" fill="#FFC72C"/></g></g>`,
  // Lune : lever de Terre, module
  ()=>stars(90,190,17)+glow('e',300,78,80,'#6FB4FF',.5)+`<defs><clipPath id="${u}t"><circle cx="300" cy="78" r="34"/></clipPath></defs><circle cx="300" cy="78" r="34" fill="#3F82EA"/><g clip-path="url(#${u}t)">${roll(76,26,'<path d="M270 60C286 48 300 60 296 72S276 84 262 80ZM306 84C322 74 340 86 332 100S306 104 306 84Z" fill="#5CC492"/><path d="M262 92C284 84 300 98 338 66" stroke="#fff" stroke-width="5" fill="none" opacity=".75"/>')}<path d="M300 44A34 34 0 0 1 300 112A46 46 0 0 0 300 44Z" fill="#071030" opacity=".45"/></g>
   <path d="M0 196C50 176 100 190 150 178S250 186 300 176S360 180 390 188V300H0Z" fill="#6B7796"/><path d="M0 226C70 206 150 224 230 212S340 212 390 222V300H0Z" fill="#A4AEC8"/><path d="M0 262C90 246 180 262 260 252S350 256 390 260V300H0Z" fill="#C6CEE2"/>${crater(214,236,22,'#7F8AA9')}${crater(352,240,17,'#7F8AA9')}${crater(250,274,30,'#98A3C0')}
   <path d="M282 214L268 238M316 214L330 238M299 214V236" stroke="#D99512" stroke-width="4" stroke-linecap="round"/><path d="M262 239H274M324 239H336" stroke="#8A6414" stroke-width="4" stroke-linecap="round"/><rect x="276" y="192" width="46" height="24" rx="3" fill="#FFC72C"/><path d="M291 192V216M306 192V216" stroke="#D99512" stroke-width="2"/><path d="M280 192L284 170H314L318 192Z" fill="#F2F5FC"/><path d="M299 170H314L318 192H299Z" fill="#C3CFEA"/><circle cx="293" cy="181" r="5" fill="#14265E"/><path d="M308 170V158" stroke="#F2F5FC" stroke-width="2.500"/><circle class="blink" cx="308" cy="156" r="4" fill="#FF7A6B"/>`,
  // Mars : base sous dômes
  ()=>stars(22,70,23)+`<circle cx="318" cy="70" r="19" fill="#FFF1D6"/><circle cx="318" cy="70" r="36" fill="#FFF1D6" opacity=".22"/><circle cx="226" cy="46" r="7" fill="#E9B79A"/><path d="M226 39A7 7 0 0 1 226 53A9 9 0 0 0 226 39Z" fill="#9A5A48"/>
   <path d="M0 184L46 146L88 162L132 126H168L190 168L240 150L286 118H328L352 158L390 144V300H0Z" fill="#C4654A"/><path d="M132 126H168L190 168L160 156ZM286 118H328L352 158L312 146Z" fill="#8F3E30"/><path d="M0 210C70 190 140 208 210 198S330 194 390 204V300H0Z" fill="#A8452F"/><path d="M0 250C90 230 180 250 260 238S350 242 390 248V300H0Z" fill="#7A2E22"/>
   <path d="M196 232A36 36 0 0 1 268 232Z" fill="#CFEFFF" opacity=".92"/><path d="M232 196V232M208 208C222 214 242 214 256 208" stroke="#7FB4D8" stroke-width="2.500" fill="none"/><path d="M212 232V222M222 232V216M242 232V218M252 232V224" stroke="#2FA873" stroke-width="5" stroke-linecap="round"/><path d="M286 236A27 27 0 0 1 340 236Z" fill="#F2F5FC"/><path d="M313 209A27 27 0 0 1 340 236H313Z" fill="#CBD5EC"/><path d="M305 236V224A8 8 0 0 1 321 224V236Z" fill="#14265E"/><rect x="264" y="226" width="26" height="9" fill="#DCE4F5"/><rect x="192" y="231" width="152" height="6" rx="3" fill="#E3E9F6"/>
   <g class="rove"><path d="M330 270H366L372 258H336Z" fill="#F2F5FC"/><path d="M344 258V240L356 238" stroke="#F2F5FC" stroke-width="3" fill="none"/><rect x="351" y="233" width="12" height="8" rx="2" fill="#14265E"/>${[334,350,366].map(x=>`<circle cx="${x}" cy="274" r="7" fill="#2A1220"/><circle cx="${x}" cy="274" r="2.500" fill="#C3CFEA"/>`).join('')}</g>`,
  // espace lointain
  ()=>{const f='M172 118A104 24 0 0 1 380 118',b='M172 118A104 24 0 0 0 380 118',ring=p=>`<g transform="rotate(-20 276 118)" fill="none"><path d="${p}" stroke="#FFE9C4" stroke-width="11" opacity=".9"/><path d="${p}" stroke="#C77BD8" stroke-width="3"/></g>`;
   return glow('a',110,70,170,'#3D5BFF',.35)+glow('b',330,230,150,'#FF5CA8',.3)+stars(110,300,7)+ring(f)+`<defs>${lin(u+'p','#FFE3A0','#8A2F6B',1,1)}<clipPath id="${u}t"><circle cx="276" cy="118" r="66"/></clipPath></defs><circle cx="276" cy="118" r="66" fill="url(#${u}p)"/><g clip-path="url(#${u}t)" opacity=".35">${roll(150,24,'<path d="M200 92C240 104 300 84 350 92V104C300 96 240 116 200 104ZM200 134C250 148 300 126 350 134V144C300 136 250 158 200 144Z" fill="#fff"/>')}</g>`+ring(b)+'<circle cx="352" cy="228" r="20" fill="#7FA8FF"/><path d="M352 208A20 20 0 0 1 352 248A26 26 0 0 0 352 208Z" fill="#3B55B8"/><circle cx="66" cy="74" r="11" fill="#7CF0C4"/><path d="M66 63A11 11 0 0 1 66 85A15 15 0 0 0 66 63Z" fill="#2B8F74"/><path d="M0 286C70 262 170 266 240 278S350 282 390 272V300H0Z" fill="#120A33"/>'}][r]();
  return`<svg viewBox="0 0 390 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1">${sky.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="390" height="300" fill="url(#${u})"/>${art}</svg>`}

/* ---------- destinations: one flight a month, further and further ---------- */
function planet(i,x,y,R){
  const u='p'+(++uid),[,a,b,kind]=PASSES[i],clip=`<clipPath id="${u}c"><circle cx="${x}" cy="${y}" r="${kind==='rings'?R*.86:R}"/></clipPath>`,P=(dx,dy)=>(x+dx*R).toFixed(1)+' '+(y+dy*R).toFixed(1);
  if(kind==='galaxy')return`<g transform="rotate(-24 ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${R*1.35}" ry="${R*.52}" fill="${b}" opacity=".45"/><ellipse cx="${x}" cy="${y}" rx="${R}" ry="${R*.36}" fill="${a}" opacity=".55"/><g transform="translate(${x} ${y}) scale(1 .4)"><g class="whirl"><circle r="${R*1.25}" fill="none"/><path d="M${-1.2*R} 0C${-R} ${-1.1*R} ${.5*R} ${-R} ${.45*R} 0M${1.2*R} 0C${R} ${1.1*R} ${-.5*R} ${R} ${-.45*R} 0" fill="none" stroke="#fff" stroke-width="${R*.13}" stroke-linecap="round" opacity=".7"/></g></g><ellipse cx="${x}" cy="${y}" rx="${R*.34}" ry="${R*.22}" fill="#FFF6D6"/></g>`;
  if(kind==='star')return`<circle cx="${x}" cy="${y}" r="${R*1.3}" fill="${a}" opacity=".2" class="pulse"/><circle cx="${x}" cy="${y}" r="${R}" fill="${a}" opacity=".35"/><circle cx="${x}" cy="${y}" r="${R*.7}" fill="${a}"/><circle cx="${x}" cy="${y}" r="${R*.42}" fill="#FFF1D6"/>`;
  const ringed=kind==='rings',ring=s=>`<path d="M${x-R*1.6} ${y}A${R*1.6} ${R*.4} 0 0 ${s} ${x+R*1.6} ${y}" transform="rotate(-18 ${x} ${y})" fill="none" stroke="#FFE9C4" stroke-width="${R*.17}"/>`,q=ringed?R*.86:R;
  const T=2.2*R,spin=x=>roll(T.toFixed(1),14,x),deco={craters:[[-.35,-.3,.2],[.25,.1,.26],[-.2,.45,.16],[.45,-.45,.13]].map(([dx,dy,s])=>`<circle cx="${x+dx*R}" cy="${y+dy*R}" r="${s*R}" fill="${b}" opacity=".65"/>`).join('')+`<circle cx="${x+.95*R}" cy="${y-.05*R}" r="${.17*R}" fill="${b}" opacity=".65"/>`,
   bands:`<path d="M${P(-1,-.35)}C${P(-.3,-.2)} ${P(.3,-.5)} ${P(1.2,-.35)}M${P(-1,.02)}C${P(-.3,.16)} ${P(.3,-.12)} ${P(1.2,.02)}M${P(-1,.42)}C${P(-.3,.55)} ${P(.3,.3)} ${P(1.2,.42)}" stroke="#fff" stroke-opacity=".4" stroke-width="${R*.15}" fill="none"/><ellipse cx="${x+R*.35}" cy="${y+R*.22}" rx="${R*.2}" ry="${R*.12}" fill="${b}"/>`,
   mars:`<path d="M${P(-.8,-.1)}C${P(-.3,-.45)} ${P(.1,.05)} ${P(.7,-.25)}L${P(.5,.2)}C${P(0,.3)} ${P(-.4,.05)} ${P(-.8,-.1)}Z" fill="${b}" opacity=".6"/>`,
   heart:`<path d="M${P(.1,.62)}C${P(-.55,.15)} ${P(-.3,-.3)} ${P(.1,-.02)}C${P(.5,-.3)} ${P(.75,.15)} ${P(.1,.62)}Z" fill="#FFF3E0"/>`,plain:`<path d="M${P(-1,-.2)}H${(x+1.2*R).toFixed(1)}" stroke="#fff" stroke-opacity=".18" stroke-width="${R*.3}"/><ellipse cx="${x}" cy="${y+R*.35}" rx="${R*.25}" ry="${R*.08}" fill="#fff" opacity=".4"/>`}[ringed?'bands':kind]||'';
  return(ringed?ring(1):'')+`<defs>${lin(u,a,b,1,1)}${clip}</defs><circle cx="${x}" cy="${y}" r="${q}" fill="url(#${u})"/><g clip-path="url(#${u}c)" ${ringed?'opacity=".8"':''}>${spin(deco)}${kind==='mars'?`<ellipse cx="${x}" cy="${y-R*.95}" rx="${R*.45}" ry="${R*.2}" fill="#fff"/>`:''}</g>`+(ringed?ring(0):'')}
function flight(i,p){
  p=Math.min(1,p);const u='f'+(++uid),A=[34,158],B=[112,22],C=[236,92],m=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q1=m(A,B,p),q2=m(B,C,p),me=m(q1,q2,p),ang=Math.atan2(q2[1]-q1[1],q2[0]-q1[0])*180/Math.PI,s=a=>a.map(v=>v.toFixed(1)).join(' ');
  return`<svg viewBox="0 0 340 190" role="img" aria-label="${Math.round(p*100)}% of the way">${stars(56,190,31+i).replace(/cx="(\d+)"/g,(_,x)=>'cx="'+Math.round(x*.87)+'"')}
  <defs><clipPath id="${u}"><circle cx="14" cy="182" r="42"/></clipPath></defs><circle cx="14" cy="182" r="48" fill="#6FB4FF" opacity=".25"/><circle cx="14" cy="182" r="42" fill="#3F82EA"/><g clip-path="url(#${u})"><path d="M-10 160C10 144 26 156 20 170S-6 184 -20 180ZM30 172C44 164 60 176 52 192H30Z" fill="#5CC492"/><path d="M-10 176C14 166 26 180 56 158" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/></g>
  <g class="dest">${planet(i,274,96,i===0?36:40)}</g>
  <path d="M${s(A)}Q${s(B)} ${s(C)}" fill="none" stroke="#8DB2FF" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>${p>0?`<path class="trail" pathLength="1" d="M${s(A)}Q${s(q1)} ${s(me)}" fill="none" stroke="#FFC72C" stroke-width="5" stroke-linecap="round"/>`:''}
  <g transform="translate(${s(me)}) rotate(${(ang+90).toFixed(1)})"><path class="flame" d="M-5 14L0 28L5 14Z" fill="#FF9F5A"/><path d="M-7 6L-14 18H-6ZM7 6L14 18H6Z" fill="#F0705A"/><path d="M0 -20C8 -11 9 0 7 15H-7C-9 0 -8 -11 0 -20Z" fill="#fff"/><path d="M0 -20C4 -15 6.500 -11 7.500 -6H-7.500C-6.500 -11 -4 -15 0 -20Z" fill="#F0705A"/><circle cy="2" r="3.500" fill="#14265E"/></g></svg>`}
function strip(){
  const W=780,st=(n,h,seed)=>stars(n,h,seed).replace(/cx="(\d+)"/g,(_,x)=>'cx="'+x*2+'"').replace(/ class="tw" style="[^"]*"/g,''),lane=(c,s,x)=>`<g class="roll" style="--w:${-W}px;--s:${s}s">${x}<g transform="translate(${W})">${x}</g></g>`;
  const star=(x,y)=>`<path d="M${x} ${y-7}L${x+2} ${y-2}L${x+7} ${y}L${x+2} ${y+2}L${x} ${y+7}L${x-2} ${y+2}L${x-7} ${y}L${x-2} ${y-2}Z" fill="#FFC72C"/>`;
  return`<svg viewBox="0 0 390 84" preserveAspectRatio="xMinYMid slice" aria-hidden="true">${lane(0,60,st(46,84,71))}${lane(0,30,st(20,84,72))}
  ${lane(0,22,planet(6,200,26,11)+planet(2,430,60,9)+planet(8,640,24,13))}${lane(0,11,star(150,48)+star(290,40)+star(420,50)+star(560,38)+star(700,46))}
  <g class="ship"><g transform="translate(64 44) rotate(90)"><path class="flame" d="M-5 14L0 32L5 14Z" fill="#FF9F5A"/><path d="M-7 6L-14 18H-6ZM7 6L14 18H6Z" fill="#F0705A"/><path d="M0 -20C8 -11 9 0 7 15H-7C-9 0 -8 -11 0 -20Z" fill="#fff"/><path d="M0 -20C4 -15 6.500 -11 7.500 -6H-7.500C-6.500 -11 -4 -15 0 -20Z" fill="#F0705A"/><circle cy="2" r="3.500" fill="#14265E"/></g></g></svg>`}
const badge=i=>`<svg viewBox="0 0 64 44" aria-hidden="true">${planet(i,32,22,15)}</svg>`;
window.PDR_GAME={RANKS,rankOf,missionFor,PASSES,ICON,avatar,scene,flight,badge,strip};
})();
