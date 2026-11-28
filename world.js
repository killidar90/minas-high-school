/* Mina's High School — illustrated world and character art. No external assets or user tracking. */
(function () {
'use strict';
function esc(v){return String(v == null ? '' : v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
const girls=['Sophie','Olivia','Amelia','Chloe','Isabella','Maya','Grace','Lily','Harper','Ava','Ella','Zara','Ruby','Freya','Hannah','Nora','Alice','Sienna'];
const boys=['Jack','Noah','Oliver','Ethan','Daniel','Leo','Adam','Jacob','Sam','Oscar','Lucas','Ryan','Theo','Harry','Archie','Finn','Ben','Max'];
const skins=['#f0c5a0','#c6a078','#d9ad82','#aa795c','#805743','#6c4838'];
const hairs=['#2d2328','#4c322b','#75503c','#9a693c','#c79d68','#b56a51'];
const faces=['#4688b2','#85704f','#5b927b','#68558e'];
const teenNames=girls.concat(boys);
const teens=teenNames.map(function(name,i){
 const girl=i<girls.length;
 return {name:name,gender:girl?'girl':'boy',skin:skins[(i*7+2)%skins.length],hair:hairs[(i*11+3)%hairs.length],eyes:girl?(i%5===0?'#85704f':'#4688b2'):(i%5===0?'#4688b2':'#72513d'),style:girl?(i%4===0?'bob':'down'):'short',freckles:(i%7===0)};
});
const teachers={
 Science:{name:'Miss Riley',gender:'girl',hair:'#674831',skin:'#d6ab83',eyes:'#72513d',style:'bob'},
 Geography:{name:'Mrs Taylor',gender:'girl',hair:'#33252a',skin:'#ad7b5c',eyes:'#71533b',style:'down'},
 Maths:{name:'Mr Harris',gender:'boy',hair:'#3d332e',skin:'#d3a783',eyes:'#6c573e',style:'short'},
 English:{name:'Ms Cooper',gender:'girl',hair:'#8c5a3f',skin:'#e3b797',eyes:'#4688b2',style:'bob'},
 History:{name:'Mr Ahmed',gender:'boy',hair:'#24262f',skin:'#a87958',eyes:'#6e4c3a',style:'short'},
 Art:{name:'Miss Patel',gender:'girl',hair:'#2d2527',skin:'#b48a6a',eyes:'#72513d',style:'down'},
 Music:{name:'Mr Jones',gender:'boy',hair:'#8b603c',skin:'#edc6a0',eyes:'#4688b2',style:'short'},
 PE:{name:'Coach Morgan',gender:'girl',hair:'#49332c',skin:'#b18b65',eyes:'#72513d',style:'highpony'}
};
const subjects={
 Science:{icon:'🔬',object:'⚗️',board:'HOW DO PLANTS GROW?',feature:'A proper laboratory with sinks, benches and equipment',question:'What do plants need to make their own food?',choices:['Sunlight','Plastic','Sand only'],right:0,explain:'Plants use sunlight to make food through photosynthesis.'},
 Geography:{icon:'🌍',object:'🌎',board:'OUR WORLD',feature:'Maps, a globe and different countries',question:'Which is the largest ocean?',choices:['Arctic','Pacific','Indian'],right:1,explain:'The Pacific Ocean is the largest ocean on Earth.'},
 Maths:{icon:'➗',object:'📐',board:'MATHS — FRACTIONS',feature:'Numbers, shapes and a whiteboard',question:'What is one half of 24?',choices:['6','10','12'],right:2,explain:'Half means divide into two equal parts. 24 ÷ 2 = 12.'},
 English:{icon:'📖',object:'📚',board:'STORY TIME',feature:'Books, stories and creative writing',question:'Which word is an adjective?',choices:['Beautiful','Run','Chair'],right:0,explain:'Beautiful describes a person or thing, so it is an adjective.'},
 History:{icon:'🏺',object:'🏛️',board:'ANCIENT WORLDS',feature:'A timeline and pictures from the past',question:'Which people built the pyramids at Giza?',choices:['Romans','Ancient Egyptians','Vikings'],right:1,explain:'The ancient Egyptians built the pyramids at Giza.'},
 Art:{icon:'🎨',object:'🖌️',board:'COLOUR & DESIGN',feature:'Easels, paintings and brushes',question:'What do blue and yellow paint make?',choices:['Orange','Purple','Green'],right:2,explain:'Mixing blue and yellow paint makes green.'},
 Music:{icon:'🎵',object:'🎹',board:'RHYTHM ROOM',feature:'Keyboards, notes and instruments',question:'Which instrument has black and white keys?',choices:['Piano','Drum','Violin'],right:0,explain:'A piano has black and white keys.'}
};
function teen(i){return teens[((i%teens.length)+teens.length)%teens.length];}
function avatar(person,kind){
 if(typeof window.MinaRealisticAvatar==='function')return window.MinaRealisticAvatar(person,kind);
 const p=person||teens[0],girl=p.gender!=='boy',safe=(v,f)=>/^#[0-9a-f]{6}$/i.test(String(v||''))?v:f;
 const skin=safe(p.skin,'#c6a078'),hair=safe(p.hair,'#4c322b'),iris=safe(p.eyes,'#4688b2');
 const style=['highpony','down','bob','short'].includes(p.style)?p.style:'highpony',chef=kind==='chef',adult=kind==='adult',gs=kind==='gs',pe=kind==='pe'||gs||kind==='pink';
 const kit=kind==='pink'?'#f29eb9':'#42cbd0';
 const pony=style==='highpony'?`<path d="M81 38 C102 22 115 38 108 64 C106 77 116 91 105 116 Q97 126 88 116 C102 98 95 84 94 66 Q89 54 78 51Z" fill="${hair}" stroke="#35282c" stroke-opacity=".3" stroke-width="1.3"/><path d="M96 43 Q108 59 102 78 Q109 94 99 112" fill="none" stroke="#fff8e9" stroke-opacity=".23" stroke-width="3" stroke-linecap="round"/><path d="M79 40 Q89 33 95 40" fill="none" stroke="#e8c9a5" stroke-width="4" stroke-linecap="round"/>`:'';
 const back=girl?`<path d="M29 66 Q27 29 55 24 Q90 20 91 65 L${style==='down'?94:88} ${style==='down'?126:style==='bob'?103:89} Q77 ${style==='down'?137:99} 60 ${style==='down'?124:95} Q34 ${style==='down'?138:101} ${style==='down'?27:32} ${style==='down'?115:80} Z" fill="${hair}"/>`:`<path d="M34 68 Q25 30 54 26 Q91 20 88 65 L83 78 L36 78Z" fill="${hair}"/>`;
 const fringe=style==='short'?`<path d="M33 61 Q31 27 58 25 Q86 23 88 61 Q76 45 67 43 Q53 47 44 51Z" fill="${hair}"/>`:`<path d="M32 64 Q30 33 47 27 Q63 19 80 29 Q90 37 88 62 Q85 53 81 49 Q78 56 71 58 Q70 48 65 46 Q58 57 50 60 Q49 49 45 49 Q42 59 34 64Z" fill="${hair}"/><path d="M39 49 Q44 31 61 30 Q76 29 82 42" fill="none" stroke="#fff5dd" stroke-opacity=".24" stroke-width="3" stroke-linecap="round"/><path d="M48 36 Q51 45 49 56 M66 37 Q72 44 71 53" fill="none" stroke="#221c20" stroke-opacity=".18" stroke-width="1.5"/>`;
 const eye=(x,right)=>`<path d="M${x-6} 73 Q${x} 67 ${x+6} 73 Q${x} 78 ${x-6} 73Z" fill="#fffaf5" stroke="#6b4a45" stroke-width="1.1"/><ellipse cx="${x}" cy="73.5" rx="2.8" ry="3.7" fill="${iris}"/><circle cx="${x}" cy="74" r="1.65" fill="#1e2730"/><circle cx="${x-1.2}" cy="71.5" r=".95" fill="#fff"/><path d="M${x-6} 72 Q${x} 66 ${x+6} 71.5" stroke="#352c31" stroke-width="1.9" stroke-linecap="round" fill="none"/>`+(girl?(right?`<path d="M${x+4.8} 70.1 l3 -4 M${x+5.8} 71.7 l4 -2.5 M${x+6} 73 l4 .3" fill="none" stroke="#29252b" stroke-width="1.45" stroke-linecap="round"/>`:`<path d="M${x-4.8} 70.1 l-3 -4 M${x-5.8} 71.7 l-4 -2.5 M${x-6} 73 l-4 .3" fill="none" stroke="#29252b" stroke-width="1.45" stroke-linecap="round"/>`):'');
 const top=pe?`<path d="M40 104 L80 104 L95 144 L85 149 L78 128 L78 160 L42 160 L42 128 L35 149 L25 144Z" fill="#f4f8fb" stroke="#758b96" stroke-width="1"/><path d="M45 107 Q60 112 75 107 L78 159 L42 159Z" fill="${kit}"/><text x="60" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="800" fill="#174654">${gs?'GS':'PE'}</text>`:
 chef?'<path d="M41 103 Q60 98 79 103 L95 144 L84 148 L76 127 L76 161 L44 161 L44 127 L36 148 L25 144Z" fill="#f8f9fa" stroke="#9daeba" stroke-width="1.1"/><path d="M53 105 L60 117 L67 105" stroke="#b0c1c9" stroke-width="2" fill="none"/><circle cx="68" cy="126" r="1.5" fill="#95a4ad"/>':
 ` <path d="M41 105 Q60 97 79 105 L94 145 L84 150 L77 126 L77 160 L43 160 L43 126 L36 150 L26 145Z" fill="${adult?'#40536f':'#203a5c'}" stroke="#172b44" stroke-width="1.2"/><path d="M51 106 L60 125 L69 106 L65 101 L55 101Z" fill="#fffefc"/><path d="M55 104 L60 111 L65 104 L63 133 L60 139 L57 133Z" fill="${adult?'#adc7d4':'#65abc7'}"/><path d="M43 105 L56 119 L51 125 L40 111 Z M77 105 L64 119 L69 125 L80 111Z" fill="${adult?'#566d88':'#315379'}"/><circle cx="72" cy="134" r="1.3" fill="#bfcddd"/>`;
 const legs=pe?`<path d="M43 158 L77 158 L78 170 L42 170Z" fill="#243b58"/><path d="M49 170 L46 196 M71 170 L74 196" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>`:
 girl&&!adult&&!chef?`<path d="M43 158 L77 158 L84 181 Q60 186 36 181Z" fill="#223657" stroke="#172940" stroke-width="1"/><path d="M50 162 L45 179 M61 162 L60 182 M72 162 L77 179" stroke="#62809d" stroke-opacity=".34" stroke-width="1.2"/><path d="M48 182 L47 198 M72 182 L73 198" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>`:
 '<path d="M43 157 L77 157 L76 197 L64 197 L60 169 L56 197 L44 197Z" fill="#293a50" stroke="#19273b" stroke-width="1"/>';
 const freckles=!!p.freckles?'<g fill="#99594c" opacity=".74"><circle cx="40" cy="84" r="1"/><circle cx="44" cy="86" r="1.15"/><circle cx="48" cy="85" r=".95"/><circle cx="52" cy="86" r=".8"/><circle cx="68" cy="86" r=".8"/><circle cx="72" cy="85" r=".95"/><circle cx="76" cy="86" r="1.15"/><circle cx="80" cy="84" r="1"/></g>':'';
 return `<svg class="teen-art" viewBox="0 0 120 212" role="img" aria-label="${esc(p.name||'School student')} — ${gs?'turquoise goal shooter':pe?'PE kit':'school uniform'}" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="60" cy="205" rx="25" ry="4" fill="#233349" opacity=".13"/>${legs}${top}<g transform="translate(10.5 18) scale(.825)">${pony}${back}
 <path d="M48 96 L47 111 Q60 119 73 111 L72 96Z" fill="${skin}"/>
 <path d="M35 71 Q31 70 31 78 Q32 88 38 85 M85 71 Q89 70 89 78 Q88 88 82 85" fill="${skin}" stroke="#956f5d" stroke-opacity=".42" stroke-width="1.2"/>
 <path d="M60 38 C78 38 87 49 86 72 C85 92 75 107 60 107 C45 107 35 92 34 72 C33 49 42 38 60 38Z" fill="${skin}" stroke="#8f6958" stroke-opacity=".48" stroke-width="1"/>
 <path d="M38 77 Q39 94 53 101 M82 77 Q81 94 67 101" stroke="#623f38" stroke-opacity=".13" stroke-width="3" fill="none"/>
 <path d="M37 83 Q42 87 49 86 M71 86 Q77 87 83 83" stroke="#db8a80" stroke-width="6" opacity=".19" fill="none"/>
 <path d="M42 64 Q48 61 55 64 M65 64 Q72 61 78 64" fill="none" stroke="${hair}" stroke-width="2.1" stroke-linecap="round"/>
 ${eye(49,false)}${eye(71,true)}
 <path d="M60 76 Q57 84 57 88 Q60 91 64 88" fill="none" stroke="#996d59" stroke-opacity=".8" stroke-width="1.15" stroke-linecap="round"/>
 <path d="M55 96 Q60 99 65 96" stroke="#9e5459" stroke-width="2" stroke-linecap="round" fill="none"/>
 ${freckles}${fringe}
 <path d="M37 52 Q34 69 36 79 M83 52 Q86 69 84 79" stroke="${hair}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
 </g>
 <path d="M41 198 L56 198 L58 205 L37 205Z M64 198 L79 198 L83 205 L62 205Z" fill="#202938"/>
 ${chef?'<path d="M42 38 Q35 20 48 20 Q60 12 72 20 Q85 20 78 38Z" fill="#fff" stroke="#cbd1d6" stroke-width="1.8"/><rect x="40" y="34" width="40" height="10" rx="3" fill="#fff" stroke="#cbd1d6"/>':''}
 </svg>`;
}
function person(p,extra){
 return '<div class="stage-person '+(extra||'')+'" title="'+esc(p.name)+'">'+avatar(p,extra==='coach'?'adult':extra==='chef'?'chef':'')+'</div>';
}
function walkers(start,number){
 let s='';
 for(let j=0;j<number;j++){
  const p=teen(start+j);
  s+='<div class="walk-actor actor-'+(j%6)+'" title="'+esc(p.name)+'" aria-label="Student '+esc(p.name)+'" style="--delay:'+((j*2)%11)+'s">'+avatar(p,'')+'</div>';
 }
 return s;
}
function lockers(side){
 const count=side==='locker-back'?24:9;
 let s='<div class="locker-bank '+side+'" aria-label="Student-height pale blue lockers">';
 for(let j=0;j<count;j++)s+='<div class="hall-locker" aria-hidden="true"><i></i><b></b></div>';
 return s+'</div>';
}
function hall(state){
 const player=state&&state.char?state.char:{name:'Emily',gender:'girl',skin:'#c6a078',eyes:'#4688b2',hair:'#4c322b',style:'highpony',freckles:true};
 return '<section class="world-stage hall-stage" aria-label="Realistic bright school corridor with reachable light blue lockers, windows, noticeboard, students and small spiders">'+
 '<div class="hall-back-wall"></div>'+
 '<div class="hall-ceiling"><span></span><span></span><span></span></div>'+
 '<div class="hall-left-wall"></div><div class="hall-right-wall"></div>'+
 '<div class="hall-floor"></div><div class="hall-end-door"><span>LIBRARY</span></div>'+
 '<div class="hall-windows" aria-label="Daylight from corridor windows"><span></span><span></span><span></span></div>'+
 '<div class="hall-clock" aria-label="School wall clock"><span></span></div>'+
 lockers('bank-left')+lockers('bank-right')+
 '<button class="hall-notice" data-action="hall-notice" aria-label="Read the school noticeboard"><strong>NOTICEBOARD</strong><small>Clubs · Trips · Timetable</small><i></i><i></i></button>'+
 '<div class="hall-fire-alarm" title="Fire alarm" aria-label="School fire alarm"></div>'+
 '<div class="hall-radiator" aria-hidden="true"></div>'+
 '<button class="hall-water" data-action="hall-water" aria-label="Drink from the water fountain"><span></span><b>WATER</b></button>'+
 '<button class="hall-trophies" data-action="hall-trophies" aria-label="Look at the school trophies"><span>🏆</span><small>SCHOOL TROPHIES</small></button>'+
 '<div class="hall-bench" aria-label="Wooden corridor bench"></div>'+
 '<div class="hall-bin" title="Recycling bin" aria-label="Recycling bin"></div>'+
 '<div class="hall-bag" title="Student backpack" aria-label="Student backpack"></div>'+
 '<div class="hall-planter" aria-label="Indoor plant"><i></i><i></i><i></i></div>'+
 '<button class="hall-spider spider-one" data-action="hall-spider" aria-label="Spot a tiny spider near the window">🕷</button>'+
 '<button class="hall-spider spider-two" data-action="hall-spider" aria-label="Spot another tiny spider near the noticeboard">🕷</button>'+
 '<button class="hall-door door-left" data-room="class" aria-label="Enter a classroom">CLASSROOM 2B</button>'+
 '<button class="hall-door door-right" data-room="cafeteria" aria-label="Go to the cafeteria">DINING HALL</button>'+
 '<button class="hall-door door-far" data-room="assembly" aria-label="Go to assembly">ASSEMBLY</button>'+
 '<button class="locker-sign" data-room="locker" aria-label="Open Emily’s locker">OPEN LOCKER 024</button>'+
 '<div class="hall-people">'+walkers(2,6)+'</div>'+
 '<div class="hall-emily" title="'+esc(player.name)+'" aria-label="'+esc(player.name)+' standing in the school corridor">'+avatar(player)+'</div>'+
 '<div class="scene-location">MAPLEWOOD HIGH · MAIN CORRIDOR</div></section>';
}
function school(){
 return '<section class="world-stage entrance-stage"><div class="entrance-sky"><i></i><i></i></div><div class="entrance-building"><div class="entrance-roof"></div><div class="school-name">MAPLEWOOD HIGH SCHOOL</div><div class="entrance-windows"></div><div class="entrance-doors"></div></div><div class="entrance-grass"></div><div class="entrance-students">'+walkers(0,4)+'</div><div class="scene-location">WELCOME TO YOUR SCHOOL</div></section>';
}
function classroom(subject,raised){
 const title=subjects[subject]?subject:'Science',info=subjects[title],teacher=teachers[title],classmates=[1,2,3,4,5,6,7,8];
 let seats='<div class="class-seats">';
 classmates.forEach(function(n){const p=teen((n+title.length*3)%teens.length);seats+='<div class="class-desk" title="'+esc(p.name)+'"><div class="desk-head">'+avatar(p)+'</div></div>';});
 seats+='</div>';
 const extra=title==='Science'?'<div class="lab-sinks"><div class="lab-sink">🚰</div><div class="lab-tools">🧪 ⚗️ 🔬</div></div>':
 title==='Geography'?'<div class="class-prop globe">🌐</div><div class="class-prop map-prop">🗺️</div>':
 title==='Art'?'<div class="class-prop art-prop">🎨</div>':'<div class="class-prop topic-prop">'+info.object+'</div>';
 return '<section class="world-stage class-stage" aria-label="'+esc(title)+' classroom with teacher, students and school desks">'+
 '<div class="class-windows"><span></span><span></span></div><div class="class-floor"></div>'+
 '<div class="class-whiteboard"><small>'+esc(title.toUpperCase())+'</small><strong>'+esc(info.board)+'</strong><span>'+info.object+'</span></div>'+extra+
 '<div class="teacher-spot" title="'+esc(teacher.name)+'">'+avatar(teacher,'adult')+'</div>'+seats+
 '<div class="scene-location">'+esc(title.toUpperCase())+' · LESSON</div></section>';
}
function cafeteria(){
 let trays='';
 const icons=['🥣','🍝','🍕','🍗','🍚','🥕','🥦','🌽','🥗','🐟','🍟','🥔','🥪','🍲','🧀','🍜'];
 icons.forEach(function(icon,i){trays+='<div class="counter-food"><span>'+icon+'</span></div>';});
 let chefs='';
 for(let i=0;i<4;i++){const chef={name:['Chef Rosa','Chef Ben','Chef Amira','Chef Sam'][i],gender:i%2===1?'boy':'girl',hair:hairs[i],skin:skins[i+1],eyes:'#72513d',style:i%2?'short':'bob'};chefs+='<div class="canteen-chef" title="'+esc(chef.name)+'">'+avatar(chef,'chef')+'</div>';}
 return '<section class="world-stage canteen-stage" aria-label="Bright cafeteria with four chefs and many trays of food"><div class="canteen-windows"><span></span><span></span><span></span></div><div class="canteen-menu">TODAY’S FRESH LUNCH 🍽️</div><div class="canteen-tables"><i></i><i></i><i></i></div>'+
 '<div class="canteen-queue">'+walkers(11,4)+'</div><div class="canteen-chefs">'+chefs+'</div><div class="food-counter"><div class="food-trays">'+trays+'</div></div>'+
 '<div class="scene-location">CAFETERIA · FOUR CHEFS SERVING</div></section>';
}
function locker(state){
 const l=state.locker;
 const color=esc(l.color||'#9bd5ef');
 const decorations=(l.stickers||[]).slice(0,7).map(function(s,i){return '<span style="--pos:'+i+'">'+esc(s)+'</span>';}).join('');
 let contents='';
 if(l.open){['📕','🌍','📱','🎒'].forEach(function(icon,i){contents+='<div class="locker-thing thing-'+i+'">'+icon+'</div>';});}
 return '<section class="world-stage locker-stage" aria-label="Your own light blue locker among a row of school lockers"><div class="locker-wall"></div><div class="locker-row-bg">'+lockers('locker-back')+'</div><div class="locker-closeup" style="--locker-shade:'+color+'">'+
 '<div class="locker-number">024</div>'+ 
 (l.open?'<div class="locker-inside"><div class="locker-photo">'+(l.photo?'♡ FAMILY PHOTO':'ADD A PHOTO ♡')+'</div>'+contents+'<div class="locker-shelf"></div></div>':'<div class="locker-vents">≡ ≡ ≡</div><div class="locker-handle">●</div>')+
 '<div class="locker-decorations">'+decorations+'</div></div><div class="scene-location">MY LOCKER · NUMBER 024</div></section>';
}
function pe(state){
 const net=state.netball,teams=teens.slice(0,30);
 const players=[
 [17,45,'WD','turquoise',5],[27,65,'C','turquoise',7],[40,31,'WA','turquoise',2],[60,60,'GA','turquoise',3],[79,40,'GS','turquoise',null],[38,68,'GD','turquoise',6],[21,20,'GK','turquoise',4],
 [85,65,'GK','pink',16],[69,21,'GD','pink',19],[53,42,'WD','pink',24],[46,72,'C','pink',22],[35,25,'WA','pink',18],[21,73,'GA','pink',25],[14,32,'GS','pink',20]
 ];
 const pl=players.map(function(x){const isEmily=x[2]==='GS'&&x[3]==='turquoise';
  if(isEmily&&net.sentOff)return '';
  const player=isEmily?state.char:teen(x[4]||0),colour=x[3]==='pink'?'pink':isEmily?'gs':'pe';
  return '<div class="court-player '+x[3]+' '+(isEmily?'emily-player':'')+'" style="left:'+x[0]+'%;top:'+x[1]+'%" title="'+esc(player.name)+' — '+x[2]+'">'+avatar(player,colour)+'<b>'+x[2]+'</b></div>';}).join('');
 return '<section class="world-stage pe-stage" aria-label="Netball court with seven active players on each side, turquoise against pink">'+
 '<div class="pe-sky"><i></i></div><div class="pe-school"></div><div class="pe-bench bench-blue">8 TURQUOISE SUBSTITUTES</div><div class="pe-bench bench-pink">8 PINK SUBSTITUTES</div>'+
 '<div class="netball-court"><div class="court-line centre"></div><div class="court-circle"></div><div class="court-third third-one"></div><div class="court-third third-two"></div><div class="shooting-circle left"></div><div class="shooting-circle right"></div><div class="net-hoop left">◯</div><div class="net-hoop right">◯</div>'+pl+'<span class="game-ball">🏐</span></div>'+
 (net.sentOff?'<div class="sentoff-emily">'+avatar(state.char,'gs')+'</div>':'')+
 '<div class="pe-teacher" title="Coach Morgan">'+avatar(teachers.PE,'adult')+'</div>'+
 '<div class="scene-location">PE · NETBALL · 15 IN EACH SQUAD</div></section>';
}
function assembly(){
 let crowd='';
 for(let i=0;i<240;i++){crowd+='<span class="assembly-student" style="--shirt:'+(i%2?'#9cc6e8':'#b2c8de')+';--hair:'+hairs[i%hairs.length]+';--sway:'+((i%5)*.15)+'s"></span>';}
 return '<section class="world-stage assembly-stage" aria-label="School assembly hall with about 240 teenage students"><div class="assembly-curtain"></div><div class="assembly-platform"><div class="assembly-board">MAPLEWOOD HIGH<br><small>GOOD MORNING, EVERYONE!</small></div><div class="assembly-speaker">'+avatar(teachers.Geography,'adult')+'</div></div><div class="assembly-crowd">'+crowd+'</div><div class="scene-location">ASSEMBLY · 240 TEENAGERS</div></section>';
}
function bathroom(){
 return '<section class="world-stage bathroom-stage"><div class="bathroom-wall"></div><div class="bathroom-mirror">🪞</div><div class="bathroom-basin">🚰</div><div class="bathroom-soap">🧴</div><div class="scene-location">SCHOOL BATHROOM</div></section>';
}
window.MinaWorld={esc:esc,teen:teen,teens:teens,teachers:teachers,subjects:subjects,avatar:avatar,person:person,stage:{hall:hall,school:school,classroom:classroom,cafeteria:cafeteria,locker:locker,pe:pe,assembly:assembly,bathroom:bathroom}};
})();
