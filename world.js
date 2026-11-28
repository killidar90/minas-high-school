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
 const p=person||teens[0],girl=p.gender!=='boy',skin=p.skin||'#c6a078',hair=p.hair||'#4c322b',eye=p.eyes||'#85704f',style=p.style||'highpony',freckles=!!p.freckles,pe=kind==='pe',gs=kind==='gs',chef=kind==='chef',adult=kind==='adult';
 const fringe=(style==='highpony'||style==='bob'||style==='down') ? '<path d="M35 61 Q41 25 64 31 Q87 30 85 59 Q77 49 66 48 Q53 60 37 58 Z" fill="'+hair+'"/><path d="M53 36 Q50 54 43 59" stroke="'+hair+'" stroke-width="7" stroke-linecap="round"/>' : '<path d="M35 57 Q42 26 66 30 Q84 32 86 56 Q65 41 35 57Z" fill="'+hair+'"/>';
 const pony=style==='highpony'?'<path d="M83 37 Q120 14 103 69 Q92 83 88 64 L78 47 Z" fill="'+hair+'" stroke="'+hair+'" stroke-width="2"/><path d="M82 37 Q95 33 99 41" stroke="#dcb881" stroke-width="4" fill="none"/>':'';
 const hairBack=girl?'<ellipse cx="60" cy="58" rx="32" ry="'+(style==='down'?47:36)+'" fill="'+hair+'"/>':'<ellipse cx="60" cy="50" rx="27" ry="24" fill="'+hair+'"/>';
 const eyebrows='<path d="M43 65 Q49 61 55 64 M65 64 Q71 61 77 65" stroke="'+hair+'" stroke-width="2" fill="none" stroke-linecap="round"/>';
 const eyes='<ellipse cx="49" cy="73" rx="7.5" ry="8" fill="#fff" stroke="#473d42" stroke-width="1.4"/><ellipse cx="71" cy="73" rx="7.5" ry="8" fill="#fff" stroke="#473d42" stroke-width="1.4"/><ellipse cx="49" cy="74" rx="4.3" ry="6" fill="'+eye+'"/><ellipse cx="71" cy="74" rx="4.3" ry="6" fill="'+eye+'"/><circle cx="49" cy="75" r="2.5" fill="#252330"/><circle cx="71" cy="75" r="2.5" fill="#252330"/><circle cx="47.7" cy="72" r="1.5" fill="#fff"/><circle cx="69.7" cy="72" r="1.5" fill="#fff"/>';
 const freckleDots=freckles?'<g fill="#9b5948" opacity=".78"><circle cx="42" cy="84" r="1.2"/><circle cx="47" cy="86" r="1"/><circle cx="52" cy="84" r=".9"/><circle cx="68" cy="84" r=".9"/><circle cx="73" cy="86" r="1"/><circle cx="78" cy="84" r="1.2"/></g>':'';
 const bodyColour=chef?'#fafafa':pe?'#70d8d6':adult?'#425c7d':'#a5d0ee';
 const body= '<path d="M41 103 L79 103 L97 141 L86 151 L76 135 L76 158 L44 158 L44 135 L34 151 L23 141 Z" fill="'+bodyColour+'" stroke="#5e6880" stroke-width="1.5"/>' +
 (pe?'<path d="M45 110 L75 110" stroke="#f5ffff" stroke-width="2"/><text x="60" y="136" text-anchor="middle" font-size="18" font-weight="900" fill="#245f6a">'+(gs?'GS':'PE')+'</text>':
 chef?'<path d="M53 104 L60 114 L67 104" fill="none" stroke="#d9d9db" stroke-width="3"/><path d="M43 119 L77 119" stroke="#ddd" stroke-width="1.5"/>':
 adult?'<path d="M48 107 L60 123 L72 107" fill="none" stroke="#e4f1f8" stroke-width="3"/><path d="M57 113 L63 113 L65 141 L60 147 L55 141 Z" fill="#d8b197"/>':
 '<path d="M43 115 L78 115 M43 124 L78 124" stroke="#9e6c58" stroke-width="2.3" opacity=".8"/><path d="M54 106 L66 106 L67 132 L61 141 L54 131 Z" fill="#755040" stroke="#3a3039" stroke-width="1.4"/><path d="M55 113 L65 113 M55 119 L66 119 M56 125 L66 125" stroke="#191e2e" stroke-width="1.6"/>');
 const lower=pe?'<path d="M45 156 L76 156 L78 166 L43 166 Z" fill="#fff"/><path d="M46 166 L44 192 L56 192 L60 168 L64 192 L76 192 L74 166" fill="'+skin+'"/>':
 girl&&!adult&&!chef?'<path d="M44 153 L76 153 L85 181 L35 181 Z" fill="#253f70" stroke="#22395f" stroke-width="1.3"/><path d="M45 154 L42 179 M54 153 L52 181 M64 153 L65 181 M75 154 L79 180" stroke="#ad886c" stroke-width="2"/><rect x="44" y="152" width="32" height="5" rx="2" fill="#7f563b"/><rect x="57" y="152" width="7" height="5" rx="1" fill="#ccd8d9"/><path d="M47 181 L47 198 M72 181 L72 198" stroke="'+skin+'" stroke-width="9"/>':
 '<path d="M45 154 L76 154 L75 198 L64 198 L60 170 L55 198 L44 198 Z" fill="'+(pe?'#4d7d9d':'#3d2c28')+'" stroke="#29202b" stroke-width="1"/><path d="M48 159 L48 195 M72 159 L72 195" stroke="#1b1b20" opacity=".65" stroke-width="1"/>';
 return '<svg class="teen-art" viewBox="0 0 120 212" role="img" aria-label="'+esc(p.name||'School student')+'" xmlns="http://www.w3.org/2000/svg">'+
 '<ellipse cx="60" cy="205" rx="34" ry="5" fill="#333a5c" opacity=".15"/>'+pony+hairBack+
 '<path d="M40 100 L44 91 L76 91 L80 100" fill="'+skin+'"/>'+
 '<ellipse cx="33" cy="77" rx="5" ry="8" fill="'+skin+'"/><ellipse cx="87" cy="77" rx="5" ry="8" fill="'+skin+'"/>'+
 '<ellipse cx="60" cy="72" rx="26" ry="32" fill="'+skin+'" stroke="#97694f" stroke-width=".8"/>'+
 fringe+eyebrows+eyes+freckleDots+
 '<path d="M60 80 l-2 7 l4 0" fill="none" stroke="#a8755b" stroke-width="1.2" stroke-linecap="round"/><path d="M54 92 Q60 97 66 92" stroke="#9c5c55" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+
 '<path d="M42 102 Q60 109 78 102" fill="'+skin+'"/>'+body+lower+
 '<path d="M42 198 L57 198 L59 204 L39 204 Z M63 198 L78 198 L82 204 L61 204 Z" fill="#232836"/>'+
 (chef?'<path d="M42 39 Q36 21 48 21 Q60 13 72 21 Q84 21 78 39Z" fill="#fff" stroke="#d8dbe6" stroke-width="2"/><rect x="39" y="35" width="42" height="9" rx="3" fill="#fff" stroke="#d8dbe6"/>':'')+'</svg>';
}
function person(p,extra){return '<div class="stage-person '+(extra||'')+'" title="'+esc(p.name)+'">'+avatar(p,extra==='coach'?'adult':extra==='chef'?'chef':'')+'<span class="name-tag">'+esc(p.name)+'</span></div>';}
function walkers(start,number){
 let s='';
 for(let j=0;j<number;j++){let p=teen(start+j);s+='<div class="walk-actor actor-'+(j%5)+'" style="--delay:'+((j*2)%11)+'s">'+avatar(p,'')+'<span>'+esc(p.name)+'</span></div>';}
 return s;
}
function lockers(side){let s='<div class="locker-bank '+side+'">';
 for(let j=0;j<24;j++){s+='<div class="hall-locker"><i></i><b></b></div>';}return s+'</div>';}
function hall(){
 return '<section class="world-stage hall-stage" aria-label="Bright high school hallway with many blue lockers, students and classrooms">'+
 '<div class="hall-ceiling"><span></span><span></span><span></span></div><div class="hall-vanish"><span>MAPLEWOOD HIGH</span></div>'+
 '<div class="hall-floor"></div>'+lockers('bank-left')+lockers('bank-right')+
 '<button class="hall-door door-left" data-room="class" aria-label="Enter classrooms">CLASSROOMS <span>→</span></button>'+
 '<button class="hall-door door-right" data-room="cafeteria" aria-label="Enter cafeteria">CAFETERIA <span>→</span></button>'+
 '<button class="hall-door door-far" data-room="assembly" aria-label="Go to assembly">ASSEMBLY HALL</button>'+
 '<button class="locker-sign" data-room="locker">🔐 OPEN MY LOCKER</button>'+
 '<div class="hall-people">'+walkers(2,6)+'</div>'+
 '<div class="scene-location">HALLWAY · SCHOOL DAY</div></section>';
}
function school(){
 return '<section class="world-stage entrance-stage"><div class="entrance-sky"><i></i><i></i></div><div class="entrance-building"><div class="entrance-roof"></div><div class="school-name">MAPLEWOOD HIGH SCHOOL</div><div class="entrance-windows"></div><div class="entrance-doors"></div></div><div class="entrance-grass"></div><div class="entrance-students">'+walkers(0,4)+'</div><div class="scene-location">WELCOME TO YOUR SCHOOL</div></section>';
}
function classroom(subject,raised){
 const title=subjects[subject]?subject:'Science',info=subjects[title],teacher=teachers[title],classmates=[1,2,3,4,5,6,7,8];
 let seats='<div class="class-seats">';
 classmates.forEach(function(n){const p=teen((n+title.length*3)%teens.length);seats+='<div class="class-desk"><div class="desk-head">'+avatar(p)+'</div><span>'+esc(p.name)+'</span></div>';});
 seats+='</div>';
 const extra=title==='Science'?'<div class="lab-sinks"><div class="lab-sink">🚰</div><div class="lab-tools">🧪 ⚗️ 🔬</div></div>':
 title==='Geography'?'<div class="class-prop globe">🌐</div><div class="class-prop map-prop">🗺️</div>':
 title==='Art'?'<div class="class-prop art-prop">🎨</div>':'<div class="class-prop topic-prop">'+info.object+'</div>';
 return '<section class="world-stage class-stage" aria-label="'+esc(title)+' classroom with teacher, students and school desks">'+
 '<div class="class-windows"><span></span><span></span></div><div class="class-floor"></div>'+
 '<div class="class-whiteboard"><small>'+esc(title.toUpperCase())+'</small><strong>'+esc(info.board)+'</strong><span>'+info.object+'</span></div>'+extra+
 '<div class="teacher-spot">'+avatar(teacher,'adult')+'<span>'+esc(teacher.name)+'</span></div>'+seats+
 '<div class="scene-location">'+esc(title.toUpperCase())+' · LESSON</div></section>';
}
function cafeteria(){
 let trays='';
 const icons=['🥣','🍝','🍕','🍗','🍚','🥕','🥦','🌽','🥗','🐟','🍟','🥔','🥪','🍲','🧀','🍜'];
 icons.forEach(function(icon,i){trays+='<div class="counter-food"><span>'+icon+'</span></div>';});
 let chefs='';
 for(let i=0;i<4;i++){const chef={name:['Chef Rosa','Chef Ben','Chef Amira','Chef Sam'][i],gender:i%2===1?'boy':'girl',hair:hairs[i],skin:skins[i+1],eyes:'#72513d',style:i%2?'short':'bob'};chefs+='<div class="canteen-chef">'+avatar(chef,'chef')+'<span>'+esc(chef.name)+'</span></div>';}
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
 '<div class="locker-number">'+esc(state.char.name)+' · 024</div>'+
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
 return '<div class="court-player '+x[3]+' '+(isEmily?'emily-player':'')+'" style="left:'+x[0]+'%;top:'+x[1]+'%" title="'+esc(isEmily?state.char.name:teen(x[4]||0).name)+' — '+x[2]+'"><span class="court-face"></span><b>'+x[2]+'</b></div>';}).join('');
 return '<section class="world-stage pe-stage" aria-label="Netball court with seven active players on each side, turquoise against pink">'+
 '<div class="pe-sky"><i></i></div><div class="pe-school"></div><div class="pe-bench bench-blue">8 TURQUOISE SUBSTITUTES</div><div class="pe-bench bench-pink">8 PINK SUBSTITUTES</div>'+
 '<div class="netball-court"><div class="court-line centre"></div><div class="court-circle"></div><div class="court-third third-one"></div><div class="court-third third-two"></div><div class="shooting-circle left"></div><div class="shooting-circle right"></div><div class="net-hoop left">◯</div><div class="net-hoop right">◯</div>'+pl+'<span class="game-ball">🏐</span></div>'+
 '<div class="pe-teacher">'+avatar(teachers.PE,'adult')+'<span>Coach Morgan</span></div>'+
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
