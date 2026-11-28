/* Mina's High School v2: interactive school simulation; all data stays in the browser. */
(function(){
'use strict';
const W=window.MinaWorld,root=document.getElementById('game');if(!W||!root)return;
const esc=W.esc,KEY='minas-high-school-v2',subjects=Object.keys(W.subjects);
const FOOD=[
['tomato','Tomato soup','🥣'],['pasta','Pasta','🍝'],['pizza','Pizza','🍕'],['chicken','Chicken','🍗'],
['rice','Rice','🍚'],['carrots','Carrots','🥕'],['broccoli','Broccoli','🥦'],['corn','Sweetcorn','🌽'],
['salad','Salad','🥗'],['fish','Fish','🐟'],['chips','Chips','🍟'],['potatoes','Roast potatoes','🥔'],
['sandwich','Sandwich','🥪'],['vegsoup','Vegetable soup','🍲'],['mac','Mac & cheese','🧀'],['noodles','Noodles','🍜']
];
const DESSERT=[['cake','Chocolate cake','🍰'],['fruit','Fruit salad','🍓'],['cookie','Cookie','🍪'],['jelly','Jelly','🍮'],['icecream','Ice cream','🍨'],['brownie','Brownie','🍫']];
const DRINK=[['water','Water','💧'],['apple','Apple juice','🧃'],['orange','Orange juice','🍊']];
const SKINS=[['Golden olive','#c6a078'],['Light','#f0c5a0'],['Warm tan','#d9ad82'],['Deep tan','#aa795c'],['Brown','#805743'],['Deep brown','#6c4838']];
const HAIRS=[['Dark brown','#4c322b'],['Black','#2d2328'],['Chestnut','#75503c'],['Light brown','#9a693c'],['Blonde','#c79d68'],['Auburn','#b56a51']];
const EYES=[['Hazel','#85704f'],['Blue','#4688b2'],['Green','#5b927b'],['Brown','#72513d']];
const STICKERS=['⭐','🦋','💗','🌸','🌈','🐱','📚','🎀','🪐','⚽'];
const SUPPLIES=['Science book','Geography book','Maths book','English book','Phone','Backpack','Pencil case'];
const ROOMS=['hall','class','locker','cafeteria','pe','assembly','bathroom','creator'];
function initial(){return{
 entered:false,room:'hall',muted:true,paused:false,clock:8,friendIndex:0,hallFocus:'',spiderFound:false,realismV4:true,
 char:{name:'Emily',gender:'girl',skin:'#c6a078',eyes:'#4688b2',hair:'#4c322b',style:'highpony',freckles:true},
 locker:{open:false,color:'#9bd5ef',stickers:[],photo:false,items:SUPPLIES.slice()},
 bag:[],selectedFoods:[],selectedDesserts:[],selectedDrink:'water',servedFoods:[],servedDesserts:[],servedDrink:null,
 foodTab:'main',eating:false,lesson:'Science',raised:false,answers:{},classReply:'',assemblyJoined:false,assemblyClaps:0,
 netball:{x:79,y:40,possess:false,passed:0,shots:0,blue:0,pink:0,sentOff:false,cheers:0},completedLessons:[],stars:0
};}
function load(){try{const data=JSON.parse(localStorage.getItem(KEY)),s=initial();if(!data||typeof data!=='object'||Array.isArray(data))return s;
 Object.assign(s,data);s.char=Object.assign(initial().char,data.char||{});
 s.locker=Object.assign(initial().locker,data.locker||{});
 s.netball=Object.assign(initial().netball,data.netball||{});
 if(!ROOMS.includes(s.room))s.room='hall';if(!subjects.includes(s.lesson))s.lesson='Science';
 for(const k of ['bag','selectedFoods','selectedDesserts','servedFoods','servedDesserts'])if(!Array.isArray(s[k]))s[k]=[];
 if(!Array.isArray(s.locker.items))s.locker.items=SUPPLIES.slice();
 if(!Array.isArray(s.locker.stickers))s.locker.stickers=[];if(!Array.isArray(s.completedLessons))s.completedLessons=[];
 s.char.name=String(s.char.name||'Emily').slice(0,22);if(data.realismV4!==true&&s.char.name.toLowerCase()==='emily')s.char.eyes='#4688b2';s.realismV4=true;s.paused=false;return s;
}catch(e){return initial();}}
let state=load(),ctx=null,toastTimer=0,expanded=Boolean(state.entered&&state.room==='hall');
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function toast(message){const t=document.getElementById('notice');if(!t)return;clearTimeout(toastTimer);t.textContent=message;t.classList.add('show');toastTimer=setTimeout(function(){t.classList.remove('show');},2700);}
function sound(f,d,volume,slide){if(state.muted||state.paused)return;try{
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!ctx)ctx=new AC();if(ctx.state==='suspended')ctx.resume();
 const o=ctx.createOscillator(),g=ctx.createGain(),n=ctx.currentTime;
 o.type='sine';o.frequency.setValueAtTime(f,n);if(slide)o.frequency.linearRampToValueAtTime(slide,n+d);
 g.gain.setValueAtTime(volume||.027,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);
 o.connect(g);g.connect(ctx.destination);o.start(n);o.stop(n+d);
}catch(e){}}
function bell(){sound(650,.5,.035);setTimeout(function(){sound(890,.55,.03);},180);}
function whistle(){sound(1600,.34,.065,1880);setTimeout(function(){sound(1500,.25,.05,1730);},300);}
function tap(){sound(550,.08,.016);}
function ambient(){if(state.muted||state.paused||!state.entered)return;
 if(['hall','cafeteria','class','assembly'].includes(state.room)){sound(165,.13,.005,192);setTimeout(function(){sound(230,.11,.004,208);},220);}
}
function speak(message){if(state.muted||state.paused||!window.speechSynthesis)return;try{
 window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(message);utterance.rate=1;utterance.pitch=1.08;utterance.volume=.66;window.speechSynthesis.speak(utterance);
}catch(e){}}
function nav(room,icon,label){return '<button class="nav-btn '+(state.entered&&state.room===room?'active':'')+'" data-room="'+room+'" aria-label="'+esc(label)+'"><span class="nav-icon">'+icon+'</span><span>'+esc(label)+'</span></button>';}
function header(){return '<header class="app-top"><div class="school-brand">🏫 MINA’S HIGH SCHOOL <small>MAPLEWOOD</small></div>'+
 '<div class="status-bar"><span class="clock">⭐ '+state.stars+' · '+String(state.clock).padStart(2,'0')+':00</span>'+
 '<button class="status-avatar" data-action="edit" title="Edit your character" aria-label="Edit your character">'+W.avatar(state.char)+'</button></div></header>';}
function bar(){return '<nav class="nav-bottom" aria-label="Game controls">'+
 nav('hall','🏫','Hall')+nav('class','📚','Lessons')+nav('locker','🔐','Locker')+
 nav('cafeteria','🍝','Lunch')+nav('pe','🏐','PE')+nav('assembly','🎤','Assembly')+
 '<button class="nav-btn util '+(!state.muted?'on':'')+'" data-action="sound" aria-label="'+(state.muted?'Unmute':'Mute')+'"><span class="nav-icon">'+(state.muted?'🔇':'🔊')+'</span><span>'+(state.muted?'Unmute':'Mute')+'</span></button>'+
 '<button class="nav-btn util '+(state.paused?'on':'')+'" data-action="pause"><span class="nav-icon">'+(state.paused?'▶️':'⏸️')+'</span><span>'+(state.paused?'Play':'Pause')+'</span></button></nav>';}
function heading(title,tag){return '<div class="panel-heading"><h2>'+title+'</h2><span class="mini-chip">'+tag+'</span></div>';}
function panel(body,tall){return '<section class="room-panel '+(tall?'tall':'')+'">'+body+'</section>';}
function back(){return '<button class="action-btn secondary" data-room="hall">← Back to Hallway</button>';}
function rowButtons(items){return '<div class="action-row">'+items.join('')+'</div>';}
function button(title,action,css){return '<button class="action-btn '+(css||'')+'" data-action="'+action+'">'+title+'</button>';}
function creator(){
 const p=state.char;
 function swatches(label,data,key){return '<div class="editor-line"><label>'+label+'</label><div class="swatch-row">'+
 data.map(function(a){return '<button class="swatch '+(p[key]===a[1]?'selected':'')+'" title="'+esc(a[0])+'" style="background:'+a[1]+'" data-custom="'+key+':'+a[1]+'" aria-label="'+esc(label+' '+a[0])+'"></button>';}).join('')+'</div></div>';}
 const scene='<section class="world-stage creator-scene"><div class="creator-preview">'+W.avatar(p)+'<span class="preview-label">'+esc(p.name)+'</span></div>'+
 '<div class="creator-copy"><span class="eyebrow">CHARACTER CREATOR</span><h1>Your school.<br>Your story.</h1>'+
 '<p>Start as Emily with blue eyes, visible eyelashes, a full ponytail, a proper fringe and freckles. Choose your own look.</p>'+
 '<span class="mini-chip green">✨ More lifelike character details</span></div></section>';
 const controls=heading('Make your character','YOUR OWN LOOK')+
 '<div class="editor-line"><label for="student-name">Name</label><input type="text" id="student-name" maxlength="22" value="'+esc(p.name)+'" /></div>'+
 '<div class="editor-line"><label>Character</label><button class="mini-chip '+(p.gender==='girl'?'selected':'')+'" data-custom="gender:girl">Girl</button><button class="mini-chip '+(p.gender==='boy'?'selected':'')+'" data-custom="gender:boy">Boy</button></div>'+
 swatches('Skin',SKINS,'skin')+swatches('Eyes',EYES,'eyes')+swatches('Hair',HAIRS,'hair')+
 '<div class="editor-line"><label>Hair style</label>'+[['highpony','High pony + fringe'],['down','Long'],['bob','Bob'],['short','Short']].map(function(x){return '<button class="mini-chip '+(p.style===x[0]?'selected':'')+'" data-custom="style:'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div>'+
 '<div class="editor-line"><label>Details</label><button class="mini-chip '+(p.freckles?'selected':'')+'" data-action="freckles">✨ '+(p.freckles?'Freckles on':'Add freckles')+'</button></div>'+
 rowButtons([button('🎒 '+(state.entered?'Save & return to school':'Start my school day'),'start'),state.entered?back():'']);
 return scene+panel(controls,true);
}
function hallPanel(){
 const friend=W.teen(state.friendIndex+1),lines=[
 'Hi, '+state.char.name+'! Are you coming to science?',
 'The geography classroom has a giant map!',
 'Do you want to sit with us at lunchtime?',
 'You can hear the PE whistle outside!',
 'There is a whole-school assembly this morning.'
 ];
 return heading('Main school corridor','BRIGHT BLUE · REAL SCHOOL DETAILS')+
 '<p class="small-text">Walk past reachable pale-blue lockers, classroom doors, real school notices, a drinking fountain, trophies and a few tiny spiders hidden in corners.</p>'+
 '<div class="speech"><strong>'+esc(state.hallFocus?'What you noticed':friend.name)+':</strong> '+esc(state.hallFocus||lines[state.friendIndex%lines.length])+'</div>'+
 rowButtons([button('💬 Talk to student','talk','secondary'),button('📌 Read noticeboard','hall-notice','secondary'),button('💧 Drink water','hall-water','secondary'),button('🕷 Spot spiders','hall-spider','secondary')])+
 rowButtons([button('🔔 School bell','ring','secondary'),'<button class="action-btn" data-room="class">Enter a lesson →</button>','<button class="action-btn secondary" data-room="bathroom">🚻 Bathroom</button>']);
}
function classPanel(){
 const title=state.lesson,t=W.teachers[title],s=W.subjects[title];
 const line=state.classReply||'Good morning, '+state.char.name+'! Welcome to '+title+'.';
 let quiz='';
 if(state.raised){
   quiz='<p class="small-text"><strong>'+esc(s.question)+'</strong></p><div class="button-grid">'+s.choices.map(function(ans,i){
     const chosen=state.answers[title]===i,cl=chosen?(i===s.right?'correct':'wrong'):'';
     return '<button class="dialogue-choice '+cl+'" data-answer="'+i+'">'+esc(ans)+'</button>';
   }).join('')+'</div>';
   if(state.answers[title]===s.right)quiz+='<span class="mini-chip green">✓ '+esc(s.explain)+'</span>';
 }
 return heading(s.icon+' '+esc(title)+' lesson',esc(t.name))+
 '<div class="speech"><strong>'+esc(t.name)+':</strong> '+esc(line)+'</div><p class="small-text">'+esc(s.feature)+'. Other teenagers are sitting at their desks.</p>'+
 '<div class="timetable">'+subjects.map(function(sub){
   return '<button class="subject-btn '+(state.lesson===sub?'selected':'')+'" data-subject="'+sub+'">'+W.subjects[sub].icon+' '+sub+'</button>';
 }).join('')+'<button class="subject-btn" data-room="pe">🏐 PE</button></div>'+
 (!state.raised?rowButtons([button('🙋 Put my hand up','raise')]):quiz+
 rowButtons([button('✋ Lower hand','lower','secondary')]))+rowButtons([back()]);
}
function lockerPanel(){
 const l=state.locker;
 const palette=[['Light blue','#9bd5ef'],['Sky blue','#b8d9f7'],['Mint','#bcd5c8'],['Lilac','#e6c4e8'],['Pink','#f2c9d8']];
 const inventory=l.open?'<div class="locker-inventory">'+l.items.map(function(x){return '<button data-take="'+esc(x)+'">🎒 Take '+esc(x)+'</button>';}).join('')+'</div>':
 '<p class="small-text">Open your own locker to collect books for lessons, your phone or your backpack.</p>';
 const decorate=l.open?'<div class="pill-row">'+palette.map(function(x){return '<button class="mini-chip '+(l.color===x[1]?'selected':'')+'" data-locker-color="'+x[1]+'">'+x[0]+'</button>';}).join('')+'</div>'+
 '<div class="pill-row">'+STICKERS.map(function(s){return '<button class="mini-chip" data-sticker="'+s+'">'+s+'</button>';}).join('')+'</div>'+
 rowButtons([button('♡ '+(l.photo?'Remove family photo':'Add family-photo card'),'photo','secondary'),button('Undo sticker','undo-sticker','secondary')]):'';
 const bag=state.bag.map(function(x){return '<button class="mini-chip" data-put="'+esc(x)+'">↶ Put back '+esc(x)+'</button>';}).join('');
 return heading(esc(state.char.name)+'’s locker · 024','PERSONAL STORAGE')+
 '<p class="small-text">Your locker begins light blue. Other students have their own lockers too.</p>'+
 rowButtons([button(l.open?'Close locker':'🔐 Open Locker','locker-toggle'),back()])+inventory+decorate+
 '<div class="pill-row"><span class="mini-chip">Your backpack: '+(state.bag.length?esc(state.bag.join(', ')):'Empty')+'</span>'+bag+'</div>';
}
function foodGrid(data,selected,tab){return '<div class="item-grid">'+data.map(function(x){
 return '<button class="food-btn '+(selected.includes(x[0])?'selected':'')+'" data-food="'+tab+':'+x[0]+'"><span class="food-emoji">'+x[2]+'</span><span>'+esc(x[1])+'</span></button>';
 }).join('')+'</div>';}
function plate(){
 const foods=FOOD.concat(DESSERT,DRINK),ids=state.servedFoods.concat(state.servedDesserts,state.servedDrink||[]);
 const tray=ids.map(function(id){const x=foods.find(function(item){return item[0]===id;});return x?x[2]:'';}).join(' ');
 return '<div class="ordered-plate">'+(tray||'🍽️')+' <span>'+(tray?'Served on your tray':'Waiting to order')+'</span></div>';
}
function cafeteriaPanel(){
 const tab=state.foodTab;
 const words=state.eating?'You are sitting with friends, enjoying your lunch!':
 state.servedFoods.length?'Here you go, '+state.char.name+'! I’ve served your plate. Would you like a dessert?':
 'Hello, '+state.char.name+'! Tell me what you would like, and I will put it on a plate for you.';
 const tabs='<div class="pill-row">'+[['main','🥘 16 foods'],['dessert','🍰 Desserts'],['drink','🧃 Drinks']].map(function(x){
 return '<button class="mini-chip '+(tab===x[0]?'selected':'')+'" data-tab="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div>';
 const grid=tab==='main'?foodGrid(FOOD,state.selectedFoods,'main'):tab==='dessert'?foodGrid(DESSERT,state.selectedDesserts,'dessert'):foodGrid(DRINK,[state.selectedDrink],'drink');
 return heading('Cafeteria serving line','FOUR CHEFS · 16 FOOD TRAYS')+
 '<div class="speech"><strong>Chef Rosa:</strong> '+esc(words)+'</div>'+
 '<p class="small-text">Move along the counter and choose from the real trays. Chef Rosa serves you while three other chefs serve students.</p>'+
 tabs+grid+rowButtons([button(tab==='dessert'?'🍰 Please serve dessert':tab==='drink'?'🧃 Please serve my drink':'👩‍🍳 Please serve my food','serve'),button('Sit with classmates','eat','secondary'),back()])+plate();
}
function netballPanel(){
 const n=state.netball;
 const line=n.sentOff?'WHISTLE! Coach Morgan points to the sideline. '+state.char.name+', off the court. Cheer for your team!':
 n.possess?'You have the ball! Try shooting from near the hoop or pass to a teammate.':
 'Come on, '+state.char.name+'! Tap the court to move in your attacking third, then catch the ball.';
 const controls=n.sentOff?[button('📣 Cheer for turquoise! ('+n.cheers+')','cheer'),button('New match','reset-match','secondary')]:
 [button('🤲 Catch','catch'),button('🏐 Pass','pass','secondary'),button('🥅 Shoot','shoot'),button('🚫 Cheat','cheat','pink')];
 return heading('PE · Netball','TURQUOISE '+n.blue+' : '+n.pink+' PINK')+
 '<div class="speech"><strong>Coach Morgan:</strong> '+esc(line)+'</div>'+
 '<div class="pill-row"><span class="mini-chip green">'+esc(state.char.name)+': turquoise GS</span><span class="mini-chip">15 per squad · 7 on court</span><span class="mini-chip">'+(n.sentOff?'On the sideline':n.possess?'Ball in hand':'Waiting for pass')+'</span></div>'+
 '<p class="small-text">Tap the court to run. Catch, pass and shoot. If you press Cheat, the teacher blows the whistle and sends you to the sideline.</p>'+
 rowButtons(controls.concat(back()));
}
function assemblyPanel(){
 return heading('Whole-school assembly','240 TEENAGE STUDENTS')+
 '<div class="speech"><strong>Headteacher:</strong> '+(state.assemblyJoined?
 'Good morning, everyone. Respect each other, try your best, and enjoy our school day.':
 'Everybody, please find your seats. Assembly is about to begin.')+'</div>'+
 '<p class="small-text">Students sit together in a large hall, with teachers at the front and rows of classmates.</p>'+
 rowButtons([button('🎤 '+(state.assemblyJoined?'Ring assembly bell again':'Join the assembly'),'assembly'),
 button('👏 Clap ('+state.assemblyClaps+')','clap','secondary'),back()]);
}
function bathPanel(){return heading('Bathroom','WASH YOUR HANDS')+
 '<div class="speech">Use soap, wash your hands and return to the hallway.</div>'+
 rowButtons([button('🫧 Wash hands','wash'),back()]);}
function world(){
 switch(state.room){
 case 'hall':return W.stage.hall(state)+panel(hallPanel());
 case 'class':return W.stage.classroom(state.lesson,state.raised)+panel(classPanel(),true);
 case 'locker':return W.stage.locker(state)+panel(lockerPanel(),true);
 case 'cafeteria':return W.stage.cafeteria()+panel(cafeteriaPanel(),true);
 case 'pe':return W.stage.pe(state)+panel(netballPanel(),true);
 case 'assembly':return W.stage.assembly()+panel(assemblyPanel());
 case 'bathroom':return W.stage.bathroom()+panel(bathPanel());
 default:return W.stage.hall(state)+panel(hallPanel());
 }
}
function render(){
 document.body.classList.toggle('is-paused',state.paused);
 const overlay=state.paused?'<div class="pause-scrim"><div class="pause-card"><div style="font-size:44px">⏸️</div><h2>School day paused</h2><p>Everyone is waiting for you.</p><button class="action-btn" data-action="pause">▶️ Play again</button></div></div>':'';
 root.innerHTML='<div class="app-shell '+(expanded?'expanded':'')+'">'+header()+'<main class="game-main">'+(!state.entered||state.room==='creator'?creator():world())+overlay+'<button class="expand-game" data-action="immersive" aria-pressed="'+expanded+'" aria-label="'+(expanded?'Show game controls':'Expand game to fill screen')+'">'+(expanded?'↙ Show controls':'⛶ Fill screen')+'</button></main>'+bar()+'</div>';
 if(state.entered&&state.room==='pe'){const a=root.querySelector('.emily-player');if(a){a.style.left=state.netball.x+'%';a.style.top=state.netball.y+'%';}}
}
function go(room){if(!ROOMS.includes(room))return;expanded=room==='hall';state.room=room;state.paused=false;state.eating=false;state.clock=Math.min(15,state.clock+1);if(room==='class'){state.raised=false;state.classReply='';}save();render();tap();ambient();}
function personalise(key,val){
 const p=state.char;
 if(key==='gender'&&['girl','boy'].includes(val))p.gender=val;
 if(key==='style'&&['highpony','down','bob','short'].includes(val))p.style=val;
 if(key==='skin'&&SKINS.some(function(x){return x[1]===val;}))p.skin=val;
 if(key==='hair'&&HAIRS.some(function(x){return x[1]===val;}))p.hair=val;
 if(key==='eyes'&&EYES.some(function(x){return x[1]===val;}))p.eyes=val;
 save();render();
}
function serve(){
 const tab=state.foodTab;
 if(tab==='main'){
 if(!state.selectedFoods.length){toast('Choose something from the food trays first!');return;}
 state.servedFoods=state.selectedFoods.slice();state.foodTab='dessert';
 toast('Chef Rosa has put your food on the plate. Now choose dessert!');speak('Here you go, '+state.char.name+'! Would you like a dessert?');
 }else if(tab==='dessert'){
 if(!state.selectedDesserts.length){toast('Choose a dessert first!');return;}
 state.servedDesserts=state.selectedDesserts.slice();state.foodTab='drink';toast('Dessert served!');speak('Your dessert is ready.');
 }else{
 state.servedDrink=state.selectedDrink;toast('Drink added. Find a table to eat!');speak('Enjoy your lunch.');
 }
 state.stars=Math.max(2,state.stars);save();render();tap();
}
function netball(action){
 const n=state.netball;
 if(action==='reset-match'){state.netball=initial().netball;save();render();toast('New match! Turquoise plays pink.');return;}
 if(action==='cheer'&&n.sentOff){n.cheers++;save();render();sound(750,.12,.025);toast('Go turquoise!');return;}
 if(n.sentOff){toast('You are cheering from the sideline.');return;}
 if(action==='cheat'){n.sentOff=true;n.possess=false;n.pink++;save();render();whistle();
 speak('Whistle! '+state.char.name+', off the court please!');toast('The PE teacher blows her whistle and points to the sideline!');return;}
 if(action==='catch'){n.possess=true;save();render();tap();toast('Great catch, '+state.char.name+'!');return;}
 if(action==='pass'){if(!n.possess){toast('Catch the ball first!');return;}n.passed++;n.possess=false;save();render();tap();toast('Nice pass! Wait for your teammate to pass it back.');return;}
 if(action==='shoot'){
 if(!n.possess){toast('Catch the ball before shooting.');return;}
 if(n.x<69){toast('Move closer to the right-hand hoop!');return;}
 n.shots++;n.possess=false;
 if(n.shots%4!==0){n.blue++;state.stars++;save();render();bell();toast('GOAL! Turquoise scores!');}
 else{n.pink++;save();render();whistle();toast('Pink saves your shot. Try again!');}
 }
}
function act(action){
 if(action==='immersive'){expanded=!expanded;render();return;}
 if(action==='pause'){state.paused=!state.paused;save();render();if(state.paused&&window.speechSynthesis)window.speechSynthesis.cancel();return;}
 if(action==='sound'){state.muted=!state.muted;save();render();if(!state.muted){sound(690,.15,.044);toast('School sounds on');ambient();}else{if(window.speechSynthesis)window.speechSynthesis.cancel();toast('Muted');}return;}
 if(state.paused)return;
 switch(action){
 case 'start':state.char.name=String(state.char.name||'Emily').trim().slice(0,22)||'Emily';state.entered=true;expanded=true;state.room='hall';state.clock=8;save();render();toast('Welcome to Maplewood High, '+state.char.name+'!');bell();return;
 case 'edit':expanded=false;state.room='creator';save();render();return;
 case 'freckles':state.char.freckles=!state.char.freckles;save();render();return;
 case 'talk':state.hallFocus='';state.friendIndex=(state.friendIndex+1)%25;save();render();tap();speak('Hi '+state.char.name+'!');return;
 case 'hall-notice':state.hallFocus='Today: science, geography, maths and PE. Netball practice is on the outdoor court.';save();render();toast('You read the school noticeboard.');return;
 case 'hall-water':state.hallFocus='You take a refreshing drink from the water fountain.';save();render();toast('Refreshing water!');tap();return;
 case 'hall-trophies':state.hallFocus='The display has trophies for netball, football, music and art.';save();render();toast('You inspected the school trophy cabinet.');return;
 case 'hall-spider':if(!state.spiderFound){state.spiderFound=true;state.stars++;}state.hallFocus='You spotted two tiny spiders tucked into the corners of the corridor. They are minding their own business.';save();render();toast('You found the tiny spiders!');return;
 case 'ring':bell();toast('DING-DONG! Time for your next lesson!');return;
 case 'raise':state.raised=true;state.classReply='Yes, '+state.char.name+'? Can you answer my question?';save();render();speak(state.classReply);return;
 case 'lower':state.raised=false;state.classReply='Thank you, '+state.char.name+'. Let us carry on.';save();render();return;
 case 'locker-toggle':state.locker.open=!state.locker.open;save();render();tap();return;
 case 'photo':state.locker.photo=!state.locker.photo;save();render();return;
 case 'undo-sticker':state.locker.stickers.pop();save();render();return;
 case 'serve':serve();return;
 case 'eat':if(!state.servedFoods.length){toast('Order food from the chef first!');return;}state.eating=true;state.stars=Math.max(3,state.stars);save();render();speak('Of course you can sit with us, '+state.char.name+'!');toast('You are eating with your friends.');return;
 case 'assembly':state.assemblyJoined=true;save();render();bell();speak('Good morning everyone! Welcome to assembly.');return;
 case 'clap':state.assemblyClaps++;save();render();sound(440,.08,.024);return;
 case 'wash':state.stars++;save();render();toast('Hands clean!');tap();return;
 }
 if(['catch','pass','shoot','cheat','cheer','reset-match'].includes(action))netball(action);
}
root.addEventListener('click',function(e){
 const buttonEl=e.target.closest('button');
 if(buttonEl){
 const d=buttonEl.dataset;
 if(d.action){act(d.action);return;}
 if(state.paused)return;
 if(d.room){if(!state.entered){toast('Start by making your character!');return;}go(d.room);return;}
 if(d.custom){const index=d.custom.indexOf(':');personalise(d.custom.slice(0,index),d.custom.slice(index+1));return;}
 if(d.subject){state.lesson=d.subject;state.raised=false;state.classReply='';save();render();tap();return;}
 if(d.lockerColor){state.locker.color=d.lockerColor;save();render();return;}
 if(d.sticker){if(state.locker.stickers.length>=7){toast('Your locker is covered in stickers!');return;}state.locker.stickers.push(d.sticker);save();render();tap();return;}
 if(d.take){const x=d.take;if(state.locker.items.includes(x)&&!state.bag.includes(x)){state.locker.items=state.locker.items.filter(function(y){return y!==x;});state.bag.push(x);}save();render();toast(x+' put into your backpack!');return;}
 if(d.put){const x=d.put;if(state.bag.includes(x)&&!state.locker.items.includes(x)){state.bag=state.bag.filter(function(y){return y!==x;});state.locker.items.push(x);}save();render();return;}
 if(d.tab){state.foodTab=d.tab;save();render();tap();return;}
 if(d.food){
 const i=d.food.indexOf(':'),kind=d.food.slice(0,i),id=d.food.slice(i+1);
 const collection=kind==='main'?FOOD:kind==='dessert'?DESSERT:DRINK;
 if(!collection.some(function(x){return x[0]===id;}))return;
 if(kind==='drink'){state.selectedDrink=id;}
 else{const key=kind==='main'?'selectedFoods':'selectedDesserts';
 if(state[key].includes(id))state[key]=state[key].filter(function(x){return x!==id;});
 else if(state[key].length>=6){toast('Choose up to six foods at a time.');return;}
 else state[key].push(id);}
 save();render();tap();return;
 }
 if(d.answer!==undefined){
 const i=Number(d.answer),info=W.subjects[state.lesson];state.answers[state.lesson]=i;
 state.classReply=i===info.right?'Well done, '+state.char.name+'! '+info.explain:'Not quite, '+state.char.name+'. Try another answer.';
 if(i===info.right&&!state.completedLessons.includes(state.lesson)){state.stars++;state.completedLessons.push(state.lesson);}save();render();speak(state.classReply);return;
 }
 }
 if(state.room==='pe'&&state.entered&&!state.paused&&!state.netball.sentOff){
 const court=e.target.closest('.netball-court');if(court){
 const rect=court.getBoundingClientRect();const x=Math.round((e.clientX-rect.left)/rect.width*100),y=Math.round((e.clientY-rect.top)/rect.height*100);
 state.netball.x=Math.min(94,Math.max(68,x));state.netball.y=Math.min(92,Math.max(8,y));save();render();tap();}
 }
});
root.addEventListener('change',function(e){if(e.target.id==='student-name'){state.char.name=String(e.target.value||'Emily').trim().slice(0,22)||'Emily';save();render();}});
root.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='student-name')e.target.blur();});
window.setInterval(ambient,15000);
render();
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){});});
})();
