# 🏫 Mina's High School — Emily's Story (version 4)

A playable, full-screen **mobile web game**, built from Mina's November 2026 playtesting feedback. Open it in iPhone Safari or save it to the Home Screen. No App Store, account, ads, analytics or server required.

## Play the game
Once GitHub Pages is enabled, open **https://killidar90.github.io/minas-high-school/** in Safari. To install an app-like shortcut, tap **Share → Add to Home Screen**.

## What's in version 4

- A **more natural school corridor**, automatically immersive in the hallway: bright white walls, genuine pale sky-blue single-tier lockers at student height, ceiling lights, tiled floor, windows, classroom doors, a clock, a noticeboard, a water fountain, a trophy case, radiator, bench, plants, backpack, recycling bin and two tiny spiders you can spot. Noticeboard, fountain, trophy case and spiders respond to taps. Student identities are preserved in dialogue without names floating under their shoes.
- An editable **character creator** starting with **Emily**: distinctly blue eyes, visible eyelashes, freckles, a full ponytail and side fringe, navy blazer and golden-olive skin. Student faces have smaller, more natural proportions. Names stay in teacher dialogue, not labels beneath people. An upgrade sets Emily's eyes to blue once for existing saves; future edits remain customisable.
- **Six lessons** plus science: Science (lab sink and equipment), Geography, Maths, English, History, Art and Music, each with distinct classroom details, a teacher, classmates, a raise-your-hand interaction and a question.
- A **personal locker**, default light blue, to open, recolour and decorate with stickers and a **family-photo card**; take books, phone or backpack into your inventory or return them. The photo card is a graphic placeholder, not a real uploaded image.
- A **cafeteria** with 16 food trays, **four chefs**, separate desserts and drinks, serving onto a plate, and a sit-with-classmates interaction.
- A **netball PE mini-game**: turquoise vs pink squads, 15 per side, 7 players on the court; Emily is always turquoise **GS**. Tap the court to move her within the attacking third; catch, pass and shoot, or tap Cheat to hear the whistle and be sent to cheer from the sideline.
- **Assembly** showing approximately 240 teenage silhouettes seated in a hall.
- The **hallway opens in full-screen scene mode automatically**. Tap **Show controls** for navigation and interactions; classrooms and PE show the normal control panel. On iPhone, Add to Home Screen also hides browser chrome.
- A **bottom navigation bar** including Back to Hallway via Hall, Lessons, Locker, Lunch, PE, Assembly, Mute and Play/Pause.
- Optional synthesised bell, whistle and quiet ambient effects, plus optional system-voice teacher dialogue when unmuted.
- Auto-saving character, lesson results, locker inventory/decorations, food choices and netball state to browser **localStorage**.
- Offline support with a refreshed service worker cache, subject to the first online load and browser support.

## What is and isn't built

This remains a **2D/2.5D browser school simulation, not GTA-quality 3D or live-action photography**. The new corridor uses perspective and layered lighting; people are rendered as SVG with improved proportions and remain illustrations. Reaching genuinely photoreal characters, cinematic motion and freely navigable 3D would require a real-time 3D engine plus licensed or custom 3D character/environment assets. Netball is a tap-based mini-game rather than a complete rules engine. The assembly crowd is made of simplified silhouettes; several named students have illustrated anime-style faces. Audio is simple synthesised ambience rather than recordings of real conversations. Do not represent these as complete realistic 3D features.

## Run locally

From the project root:

    python3 -m http.server 8080

Open http://localhost:8080/. Requires no build or dependencies. An HTTPS connection or localhost is necessary for service workers.

## Privacy

No accounts, personal photo uploads, external requests, advertisements or tracking. Do not put real family photographs or private student information in a public repository. Progress is kept on that device in localStorage.
