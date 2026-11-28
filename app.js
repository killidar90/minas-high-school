/* Mina's High School: a complete offline-friendly, no-dependencies school-day game. */
(() => {
  'use strict';
  const STORAGE_KEY = 'minas-high-school-save-v1';
  const app = document.getElementById('app');
  const homeBtn = document.getElementById('homeBtn');
  const soundBtn = document.getElementById('soundBtn');
  const starDisplay = document.getElementById('starDisplay');
  const toastEl = document.getElementById('toast');
  const confettiEl = document.getElementById('confetti');
  const lessons = [
    { icon:'🪐', title:'Welcome to our solar system!', body:'Our Sun is a star. Eight planets travel around it. Earth is the planet we call home!', prompt:'A planet is a huge world travelling around a star.' },
    { icon:'🌎', title:'Earth is our home', body:'Earth has oceans, land and air. It goes around the Sun once every year.', prompt:'That journey around the Sun is called an orbit.' },
    { icon:'🌙', title:'Meet the Moon', body:'The Moon travels around Earth. It looks bright because it reflects sunlight!', prompt:'The Moon does not make its own sunlight.' }
  ];
  const questions = [
    { q:'Which object is a star?', options:['Earth','The Sun','The Moon'], correct:1, why:'Yes! Our Sun is a star. ☀️' },
    { q:'What does Earth travel around?', options:['The Sun','A cafeteria','The Moon'], correct:0, why:'Exactly! Earth orbits the Sun. 🌍' },
    { q:'Why does the Moon look bright?', options:['It has giant lights','It is made of gold','It reflects sunlight'], correct:2, why:'Super science thinking! The Moon reflects the Sun’s light. 🌙' }
  ];
  const colours = [
    { name:'Lavender',hex:'#c4b5fd' },{ name:'Bubblegum',hex:'#f1accc' },
    { name:'Ocean blue',hex:'#9fd3ee' },{ name:'Mint',hex:'#a7e5c9' },
    { name:'Sunshine',hex:'#f4d181' },{ name:'Peach',hex:'#ffc39e' }
  ];
  const stickers = ['🌈','⭐','💗','🦋','🌸','🍓','⚽','🪐','🐱','🎀','🍒','🎧'];
  const stickerSpots = [[8,22],[53,28],[24,47],[61,60],[11,72],[46,81],[42,15],[15,57],[60,42]];
  const categories = [
    { id:'main', label:'🍝 Main meal', choices:[{id:'pasta',label:'Pasta',icon:'🍝'},{id:'pizza',label:'Pizza',icon:'🍕'},{id:'sandwich',label:'Sandwich',icon:'🥪'},{id:'rice',label:'Rice bowl',icon:'🍚'}] },
    { id:'side', label:'🥒 Side', choices:[{id:'cucumber',label:'Cucumbers',icon:'🥒'},{id:'mustard',label:'Mustard dip',icon:'🟡'},{id:'carrot',label:'Carrot sticks',icon:'🥕'},{id:'salad',label:'Side salad',icon:'🥗'}] },
    { id:'drink', label:'🥤 Drink', choices:[{id:'water',label:'Water',icon:'💧'},{id:'cola',label:'Cola',icon:'🥤'},{id:'orange',label:'Orange fizz',icon:'🍊'},{id:'juice',label:'Fruit juice',icon:'🧃'}] },
    { id:'dessert', label:'🍩 Dessert', choices:[{id:'jelly',label:'Jelly',icon:'🍮'},{id:'doughnut',label:'Doughnut',icon:'🍩'},{id:'smoothie',label:'Smoothie',icon:'🥭'},{id:'strawberry',label:'Strawberries',icon:'🍓'}] }
  ];
  const validScreens = ['welcome','map','class','worksheet','worksheetReward','bathroom','locker','cafeteria','finish'];
  const DEFAULT = () => ({
    started:false, screen:'welcome', lessonIndex:0, lessonDone:false,
    handRaised:false, pass:false, bathroomDone:false,
    worksheetIndex:0, worksheetAwaitNext:false, worksheetWrong:false, worksheetDone:false,
    lockerColor:'#c4b5fd', lockerStickers:[], lockerDone:false,
    meal:{main:null,side:null,drink:null,dessert:null}, foodTab:'main', lunchDone:false,
    sound:false, finished:false
  });
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return DEFAULT();
      const val = {...DEFAULT(),...raw};
      if (!validScreens.includes(val.screen)) val.screen = 'welcome';
      val.lessonIndex = Math.max(0,Math.min(2,Number(val.lessonIndex)||0));
      val.worksheetIndex = Math.max(0,Math.min(2,Number(val.worksheetIndex)||0));
      val.lockerStickers = Array.isArray(val.lockerStickers) ? val.lockerStickers.filter(s => stickers.includes(s)).slice(0,9) : [];
      val.lockerColor = colours.some(c => c.hex === val.lockerColor) ? val.lockerColor : '#c4b5fd';
      val.meal = {...DEFAULT().meal,...(val.meal||{})};
      for (const cat of categories) if (!cat.choices.some(o=>o.id===val.meal[cat.id])) val.meal[cat.id] = null;
      if (!categories.some(cat=>cat.id===val.foodTab)) val.foodTab='main';
      return val;
    } catch (_) { return DEFAULT(); }
  }
  let state=load();
  let toastTimeout;
  function save() { try{ localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); }catch(_){} }
  function stars() {return (state.worksheetDone?3:state.worksheetIndex + (state.worksheetAwaitNext?1:0)) + (state.lockerDone?1:0) + (state.lunchDone?1:0) + (state.bathroomDone?1:0);}
  function tasksDone() { return Number(state.worksheetDone)+Number(state.lockerDone)+Number(state.lunchDone); }
  function canFinish() {return state.worksheetDone&&state.lockerDone&&state.lunchDone;}
  function go(screen) {
    if (screen==='bathroom'&&!state.pass&&!state.bathroomDone) {toast('First ask your teacher for a bathroom pass! 🙋');return;}
    if (screen==='worksheet'&&!state.lessonDone) {toast('Finish the lesson first! 📚');return;}
    if (screen==='finish'&&!canFinish()) {toast('Finish class, your locker and lunch first!');return;}
    state.screen=screen;state.started=true;save();render();window.scrollTo({top:0,behavior:'instant'});
  }
  function toast(message) {
    clearTimeout(toastTimeout);toastEl.textContent=message;toastEl.classList.add('visible');
    toastTimeout=setTimeout(()=>toastEl.classList.remove('visible'),2600);
  }
  let audioCtx;
  function chirp(success=false) {
    if (!state.sound) return;
    try {
      const Ctx=window.AudioContext||window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx ||= new Ctx();
      const now=audioCtx.currentTime;
      for (let i=0;i<(success?2:1);i++) {
        let o=audioCtx.createOscillator(),g=audioCtx.createGain();
        o.type='sine';o.frequency.value=(success?660+i*220:535);
        g.gain.setValueAtTime(.04,now+i*.12);g.gain.exponentialRampToValueAtTime(.001,now+i*.12+.115);
        o.connect(g);g.connect(audioCtx.destination);o.start(now+i*.12);o.stop(now+i*.12+.12);
      }
    }catch(_){/* Sounds are optional. */}
  }
  function header() {
    homeBtn.hidden = !state.started || state.screen==='welcome';
    homeBtn.disabled = state.screen==='map';
    homeBtn.style.visibility = homeBtn.hidden ? 'hidden' : 'visible';
    soundBtn.textContent = state.sound ? '🔊' : '🔇';
    soundBtn.setAttribute('aria-label',state.sound?'Turn sound off':'Turn sound on');
    starDisplay.textContent = `⭐ ${stars()}`;
  }
  function pageTop(tag,title,desc,actions='') {
    return `<div class="section-title" style="margin-top:16px"><span class="pill violet">${tag}</span>${actions}</div><h1 style="font-size:clamp(30px,5vw,43px);margin:12px 0 9px">${title}</h1><p class="lead">${desc}</p>`;
  }
  function schoolArt() { return `<div class="school-illustration" aria-hidden="true"><div class="sky-cloud one"></div><div class="sky-cloud two"></div><div class="school-sun"></div><div class="school-building"><div class="school-roof"></div><div class="school-sign">MAPLEWOOD HIGH</div><div class="school-windows"><span></span><span></span><span></span></div><div class="school-door"></div></div><div class="grass"></div></div>`; }
  function welcome() {return `<section class="hero"><div class="hero-copy"><span class="pill">✨ YOUR STORY STARTS HERE</span><h1>Hi, Mina!<br>Welcome to <span>High School.</span></h1><p class="lead">Walk the hallways, learn cool things, decorate your very own locker, and pick the yummiest school lunch. This is <b>your</b> school day!</p><div class="hero-actions"><button class="btn sun" data-action="start">Let's go to school! 🎒 <span aria-hidden="true">→</span></button></div><div class="hero-stickers"><span>📚 Real lessons</span><span>⭐ Earn stars</span><span>🦋 Make it yours</span></div></div>${schoolArt()}</section>`;}
  function task(name,done){return `<div class="task ${done?'complete':''}"><span class="task-mark">${done?'✓':''}</span><span>${name}</span>${done?'<span class="done-badge" style="margin-left:auto">DONE</span>':''}</div>`;}
  function map(){
    const done=tasksDone();
    const places=[
      {id:'class',emoji:'📚',bg:'#f0e8ff',title:'Science classroom',desc:state.worksheetDone?'Worksheet completed!':state.lessonDone?'Your worksheet is ready!':'Teacher is waiting for you.',done:state.worksheetDone},
      {id:'locker',emoji:'🎀',bg:'#ffe7f1',title:'My locker',desc:state.lockerDone?'Looking amazing!':'Choose colours and stickers.',done:state.lockerDone},
      {id:'cafeteria',emoji:'🍝',bg:'#fff0da',title:'The cafeteria',desc:state.lunchDone?'You enjoyed lunch!':'What would you like to eat?',done:state.lunchDone},
      {id:'bathroom',emoji:'🫧',bg:'#e1f6f6',title:'Bathroom',desc:state.bathroomDone?'Hands washed!':state.pass?'Hall pass ready!':'Ask the teacher for a pass.',done:state.bathroomDone}
    ];
    return `<section class="map-welcome"><div><span class="eyebrow">MONDAY AT MAPLEWOOD HIGH</span><h1>Your school day! ☀️</h1><p style="font-size:14px;color:#767088;margin:0">Where shall we go, Mina?</p></div><span class="pill mint">${done===3?'Ready!':'School day'}</span></section>
    <section class="card" aria-label="School day progress"><div class="row between"><b style="font-size:16px">⭐ Your adventure</b><span class="tiny-note">${done} of 3 big tasks</span></div><div class="progress-track"><span style="width:${100*done/3}%"></span></div><div class="progress-info"><span>${done===0?'Let’s get started!':done===3?'All tasks finished!':'You’re doing great!'}</span><span>${Math.round(done/3*100)}%</span></div></section>
    <div class="section-title"><h2>Explore the school</h2><span class="tiny-note">Tap any room</span></div>
    <section class="grid-2 grid-places">${places.map(p=>`<button class="place" type="button" data-go="${p.id}"><span class="place-icon" style="background:${p.bg}">${p.emoji}</span><span><span class="place-title">${p.title}</span><p>${p.desc}</p>${p.done?'<span class="done-badge">✓ Completed</span>':''}</span><span class="arrow">↗</span></button>`).join('')}</section>
    <div class="section-title"><h3>My school day checklist</h3></div><section class="card task-list">${task('📚 Complete science worksheet',state.worksheetDone)}${task('🎀 Decorate your locker',state.lockerDone)}${task('🍝 Choose and order lunch',state.lunchDone)}${task('🫧 Visit the bathroom (bonus)',state.bathroomDone)}</section>
    <div class="space-top">${canFinish()?'<button class="btn sun full" data-go="finish">Finish my school day! 🎉</button>':'<div class="notice">✨ Finish the first three tasks to unlock the end-of-day surprise!</div>'}</div>`;
  }
  function classArt(){return `<div class="scene" role="img" aria-label="A cosy classroom with a teacher, a chalkboard and a desk"><div class="scene-window"></div><div class="scene-board"><span>🪐</span>SCIENCE CLASS</div><div class="scene-desk"></div><div class="teacher"><div class="teacher-face">•‿•</div><div class="teacher-body"></div></div><div class="scene-floor"></div><div class="teacher-caption">👩‍🏫 Miss Riley</div></div>`;}
  function classroom(){
    const l=lessons[state.lessonIndex];
    let content=state.worksheetDone?`<div class="card center"><div style="font-size:56px">🏅</div><h2>Top of the class!</h2><p class="muted">You finished the science worksheet. Three shiny stars for you!</p><button class="btn full" data-go="map">Explore more school rooms →</button></div>`:
      `<div class="lesson-card"><div><div class="lesson-big">${l.icon}</div><h3>${l.title}</h3><p>${l.body}</p></div><div class="lesson-dots" aria-label="Lesson ${state.lessonIndex+1} of 3">${lessons.map((_,i)=>`<span class="${i===state.lessonIndex?'active':''}"></span>`).join('')}</div></div>
       <div class="speech"><b>Miss Riley says:</b> ${state.lessonDone?'Wonderful work, Mina! Now you can complete your worksheet.':l.prompt}</div>
       ${!state.lessonDone?`<button class="btn full" data-action="next-lesson">${state.lessonIndex<2?'Next lesson card →':'Lesson finished! ✓'}</button>`:`<button class="btn full" data-go="worksheet">Complete worksheet ✏️</button>`}`;
    return `${pageTop('📚 ROOM 204 · SCIENCE','Welcome to science!','Miss Riley has a mini lesson and a fun worksheet for you.')}<div class="class-layout"><div>${classArt()}<section class="card"><h3 style="margin-bottom:9px">🙋 Raise your hand</h3><p class="tiny-note">In school, you ask the teacher before leaving class.</p>${!state.handRaised?'<button class="btn secondary full" data-action="raise-hand">Raise my hand ✋</button>':state.pass?'<div class="notice">✅ Miss Riley gave you a hall pass!</div><button class="btn soft full space-top" data-go="bathroom">Go to the bathroom 🚻</button>':state.bathroomDone?'<div class="notice">✨ Great job washing your hands!</div>':'<div class="speech"><b>Miss Riley:</b> Yes, Mina? What would you like to ask?</div><div class="stack"><button class="btn soft full" data-action="ask-bathroom">May I use the bathroom? 🚻</button><button class="btn secondary full" data-action="ask-science">I have a science question! 🌎</button></div>'}</section></div><div class="stack"><section class="card">${content}</section></div></div><button class="btn secondary full space-top" data-go="map">← Back to the school map</button>`;
  }
  function worksheet() {
    if (state.worksheetDone) return worksheetReward();
    const q=questions[state.worksheetIndex];
    return `${pageTop('✏️ SCIENCE WORKSHEET','Time for your worksheet!','You learned about the solar system. Now show Miss Riley what you know.')}<section class="card"><div class="row between"><span class="question-counter">QUESTION ${state.worksheetIndex+1} OF 3</span><span class="pill">⭐ ${state.worksheetIndex+(state.worksheetAwaitNext?1:0)}/3</span></div><div class="progress-track"><span style="width:${100*(state.worksheetIndex+(state.worksheetAwaitNext?1:0))/3}%"></span></div><div class="lesson-card" style="min-height:135px;margin:18px 0"><div><span style="font-size:35px">🤔</span><h3 style="margin:10px 0">${q.q}</h3></div></div><div class="stack">${q.options.map((o,i)=>`<button class="answer ${state.worksheetAwaitNext&&i===q.correct?'correct':''}" type="button" data-answer="${i}" ${state.worksheetAwaitNext?'disabled':''}><span class="letter">${'ABC'[i]}</span>${o}</button>`).join('')}</div>${state.worksheetWrong&&!state.worksheetAwaitNext?'<div class="speech">Not quite! Try another answer. You can do it! 💪</div>':''}${state.worksheetAwaitNext?`<div class="speech"><b>${q.why}</b></div><button class="btn full space-top" data-action="next-question">${state.worksheetIndex===2?'Turn in worksheet! 🏅':'Next question →'}</button>`:''}</section><button class="btn secondary full space-top" data-go="class">← Back to classroom</button>`;
  }
  function worksheetReward(){return `${pageTop('🏅 WORKSHEET COMPLETE','Amazing work, Mina!','You answered all three questions correctly!')}<section class="celebration"><div class="big-emoji">🏆</div><h2>Science Star!</h2><p>Miss Riley is so proud of your hard work.</p><div class="achievement-row"><div class="achievement"><span>⭐ ⭐ ⭐</span>3 stars earned</div><div class="achievement"><span>🪐</span>Space explorer</div></div><button class="btn sun full" data-go="map">Back to school map →</button></section>`;}
  function bathroom(){return `${pageTop('🚻 HALL PASS','Bathroom break!','You remembered to ask Miss Riley. Well done!')}<section class="card"><div class="scene scene-bathroom" role="img" aria-label="A clean school bathroom with a mirror and sink"><div class="bathroom-mirror"></div><div class="bathroom-sink"></div><div class="bathroom-bubbles">🫧</div></div>${state.bathroomDone?'<div class="center"><div style="font-size:44px">🧼✨</div><h2>All clean!</h2><p class="muted">You washed your hands. A bonus star for you!</p><button class="btn full" data-go="map">Back to school →</button></div>':'<h3>Before you go back...</h3><p class="muted">Turn on the tap, use soap, rub your hands together and rinse them clean.</p><button class="btn soft full" data-action="wash-hands">Wash my hands! 🫧</button>'}</section>`;}
  function hallwayArt(){return `<div class="scene scene-hall" role="img" aria-label="A school hallway with four rows of colourful lockers"><div class="hall-lockers"><div></div><div></div><div></div><div></div></div></div>`;}
  function locker(){const pieces=state.lockerStickers.map((s,i)=>`<span class="sticker-on-locker" style="left:${stickerSpots[i][0]}%;top:${stickerSpots[i][1]}%" aria-label="${s} sticker">${s}</span>`).join('');
    return `${pageTop('🎀 HALLWAY · LOCKER 18','Make it yours!','Every student gets a locker. Pick your favourite colour, then add stickers to make yours special.')}<div class="locker-layout"><div><div class="my-locker-wrap"><div class="my-locker" style="--locker:${state.lockerColor}" aria-label="Your decorated locker">${pieces}</div></div><div class="space-top">${state.lockerDone?'<div class="notice">🌟 Your locker looks wonderful! You earned a star.</div>':'<div class="notice">🎨 Add at least one sticker to earn a star!</div>'}</div></div><section class="card"><h3>🎨 Choose a locker colour</h3><div class="palette" aria-label="Locker colours">${colours.map(c=>`<button type="button" class="swatch ${c.hex===state.lockerColor?'selected':''}" style="background:${c.hex}" data-color="${c.hex}" aria-label="${c.name}" aria-pressed="${c.hex===state.lockerColor}"></button>`).join('')}</div><h3 class="space-top">✨ Decorate with stickers</h3><p class="sticker-tip">Tap a sticker to put it on your locker. Up to nine!</p><div class="sticker-picker">${stickers.map(s=>`<button type="button" class="sticker-btn" data-sticker="${s}" aria-label="Add ${s} sticker">${s}</button>`).join('')}</div><div class="row wrap space-top"><button class="btn secondary compact" data-action="undo-sticker" ${!state.lockerStickers.length?'disabled':''}>↶ Undo</button><button class="btn secondary compact" data-action="clear-stickers" ${!state.lockerStickers.length?'disabled':''}>Clear stickers</button></div><div class="space-top"><button class="btn full" data-go="map">${state.lockerDone?'All done! Back to map →':'Back to school map →'}</button></div></section></div>${hallwayArt()}`;
  }
  function choice(cat,id){return cat.choices.find(o=>o.id===id)||null;}
  function mealReady(){return categories.every(cat=>choice(cat,state.meal[cat.id]));}
  function tray(){return `<div class="tray-wrap" role="img" aria-label="Your lunch tray showing your selected meal"><div class="lunch-tray"><div class="plate">${choice(categories[0],state.meal.main)?.icon||'🍽️'}</div><div class="side-plate">${choice(categories[1],state.meal.side)?.icon||'❔'}</div><div class="drink-cup">${choice(categories[2],state.meal.drink)?.icon||'🥛'}</div><div class="dessert-bowl">${choice(categories[3],state.meal.dessert)?.icon||'🍨'}</div></div></div>`;}
  function cafeteria(){const tab=categories.find(c=>c.id===state.foodTab)||categories[0];return `${pageTop('🍝 CAFETERIA · LUNCH TIME','What’s for lunch?','Step up to the serving counter and choose your dream school lunch.')}<div class="lunch-layout"><div><section class="card"><span class="pill pink">👩‍🍳 SCHOOL LUNCH COUNTER</span><div class="speech"><b>Lunch server:</b> Hi, Mina! What would you like today?</div>${tray()}<div class="order-summary"><b>Your tray:</b> ${categories.map(c=>choice(c,state.meal[c.id])?.label||`Choose ${c.id}`).join(' · ')}</div>${state.lunchDone?'<div class="notice">🎉 Lunch served! You earned a star. You can still change your choices.</div>':'<div class="notice">🍴 Pick one thing from each category to place your order.</div>'}</section></div><section class="card"><h3>Make your lunch 🍽️</h3><div class="food-categories" role="tablist" aria-label="Choose lunch category">${categories.map(c=>`<button class="food-tab ${c.id===state.foodTab?'active':''}" data-tab="${c.id}" role="tab" aria-selected="${c.id===state.foodTab}">${c.label}</button>`).join('')}</div><div class="food-options">${tab.choices.map(o=>`<button type="button" class="food-choice ${state.meal[tab.id]===o.id?'selected':''}" data-food="${tab.id}:${o.id}"><span class="food-emoji">${o.icon}</span><span>${o.label}</span>${state.meal[tab.id]===o.id?'<span class="selected-tick">✓</span>':''}</button>`).join('')}</div><div class="space-top">${state.lunchDone?'<button class="btn sun full" data-go="map">Back to school map →</button>':`<button class="btn sun full" data-action="order-lunch" ${mealReady()?'':'disabled'}>Order my lunch! 🥤</button>`}</div><p class="tiny-note space-top">${mealReady()?'Your whole tray is ready!':'Pick all four: main, side, drink and dessert.'}</p></section></div>`;}
  function finish(){const bonus=state.bathroomDone;return `<section class="celebration" style="margin-top:24px"><span class="pill">🎓 END OF SCHOOL DAY</span><div class="big-emoji">🎉</div><h1>You did it, Mina!</h1><p class="lead" style="margin:0 auto">You had an amazing day at Maplewood High. You were curious, creative and kind!</p><div class="achievement-row"><div class="achievement"><span>📚</span>Science superstar</div><div class="achievement"><span>🎀</span>Locker designer</div><div class="achievement"><span>🍩</span>Lunch planner</div>${bonus?'<div class="achievement"><span>🫧</span>Clean hands hero</div>':''}</div><h2>⭐ ${stars()} stars earned!</h2><p class="muted" style="font-size:13px">Come back tomorrow for another school day.</p><div class="stack" style="max-width:350px;margin:20px auto 0"><button class="btn sun full" data-action="new-day">Play another school day ↻</button><button class="btn secondary full" data-go="map">Explore the school again 🏫</button></div></section>`;}
  function render() {
    header();
    const routes={welcome,map,class:classroom,worksheet,worksheetReward,bathroom,locker,cafeteria,finish};
    const v=routes[state.screen];
    app.innerHTML=(typeof v==='function'?v():welcome());
    document.title=`Mina's High School${state.screen==='welcome'?'':' · '+state.screen.replace(/([A-Z])/g,' $1')}`;
  }
  function submitAnswer(index){
    if(state.worksheetDone || state.worksheetAwaitNext) return;
    const q=questions[state.worksheetIndex];
    if(index===q.correct){state.worksheetAwaitNext=true;state.worksheetWrong=false;chirp(true);}else{state.worksheetWrong=true;chirp();}
    save();render();
  }
  function clickAction(action) {
    switch(action) {
      case 'start':go('map');toast('Welcome to Maplewood High, Mina! 🎒');break;
      case 'next-lesson':if(!state.lessonDone){if(state.lessonIndex<2)state.lessonIndex++;else state.lessonDone=true;chirp(true);save();render();if(state.lessonDone)toast('Lesson finished! Worksheet unlocked ✏️');}break;
      case 'raise-hand':state.handRaised=true;save();render();chirp();break;
      case 'ask-bathroom':state.pass=true;save();render();toast('Miss Riley: Of course! Here is your hall pass. 🎫');chirp(true);break;
      case 'ask-science':toast('Miss Riley: Great question! The Sun is the star in our solar system. ☀️');chirp();break;
      case 'next-question':
        if(!state.worksheetAwaitNext)break;
        if(state.worksheetIndex===2){state.worksheetDone=true;state.screen='worksheetReward';toast('You earned three science stars! 🏅');confetti();}
        else{state.worksheetIndex++;state.worksheetWrong=false;state.worksheetAwaitNext=false;}
        chirp(true);save();render();break;
      case 'wash-hands':state.bathroomDone=true;state.pass=false;save();render();toast('Clean hands! Bonus star earned. 🫧');chirp(true);break;
      case 'undo-sticker':state.lockerStickers.pop();state.lockerDone=state.lockerStickers.length>0;save();render();break;
      case 'clear-stickers':state.lockerStickers=[];state.lockerDone=false;save();render();break;
      case 'order-lunch':if(!mealReady())return;state.lunchDone=true;save();render();toast('Your lunch is served! ⭐');chirp(true);break;
      case 'new-day':{const colour=state.lockerColor;const sfx=state.sound;state=DEFAULT();state.lockerColor=colour;state.sound=sfx;state.started=true;state.screen='map';save();render();window.scrollTo(0,0);toast('A brand-new school day! ☀️');break;}
    }
  }
  document.body.addEventListener('click',(e)=>{
    const target=e.target.closest('button');if(!target||target.disabled)return;
    if(target.dataset.go){go(target.dataset.go);chirp();return;}
    if(target.dataset.action){clickAction(target.dataset.action);return;}
    if(target.dataset.answer!==undefined){submitAnswer(Number(target.dataset.answer));return;}
    if(target.dataset.color){const c=target.dataset.color;if(colours.some(col=>col.hex===c)){state.lockerColor=c;save();render();chirp();}return;}
    if(target.dataset.sticker){const sticker=target.dataset.sticker;if(!stickers.includes(sticker))return;if(state.lockerStickers.length>=9){toast('Your locker is full! Undo a sticker to add another.');return;}let had=state.lockerDone;state.lockerStickers.push(sticker);state.lockerDone=true;save();render();chirp();if(!had)toast('First locker sticker! You earned a star ⭐');return;}
    if(target.dataset.tab){state.foodTab=target.dataset.tab;save();render();chirp();return;}
    if(target.dataset.food){const [cat,id]=target.dataset.food.split(':');const cfg=categories.find(c=>c.id===cat);if(!cfg||!choice(cfg,id))return;state.meal[cat]=id;state.lunchDone=false;const idx=categories.findIndex(c=>c.id===cat);if(idx<categories.length-1)state.foodTab=categories[idx+1].id;save();render();chirp();return;}
  });
  homeBtn.addEventListener('click',()=>go('map'));
  soundBtn.addEventListener('click',()=>{state.sound=!state.sound;save();header();if(state.sound)chirp(true);toast(state.sound?'Sound on 🔊':'Sound off 🔇');});
  function confetti(){confettiEl.innerHTML='';const palette=['#f0a5c8','#a38be8','#f7c971','#8fd4bd','#83c8e9'];for(let i=0;i<55;i++){const p=document.createElement('div');p.className='confetti-piece';p.style.left=Math.random()*100+'%';p.style.animationDelay=Math.random()*.6+'s';p.style.animationDuration=2+Math.random()*1.5+'s';p.style.background=palette[i%palette.length];p.style.transform=`rotate(${Math.random()*180}deg)`;confettiEl.append(p);}setTimeout(()=>{confettiEl.innerHTML='';},4300);}
  render();
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();