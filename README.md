# 🏫 Mina's High School

A *playable*, child-friendly American high-school day simulation. No backend, accounts, ads, analytics, subscriptions, or user-generated chat. Built with plain HTML/CSS/JavaScript so it works on iPhone Safari as well as desktop browsers.

## What's playable

- **School map** with destinations, a task checklist and star counter.
- **Science class:** three mini lesson cards about the solar system, the ability to raise your hand, and a teacher who grants a bathroom pass.
- **Worksheet:** three real multiple-choice questions, with feedback, a retry option, and star rewards.
- **Bathroom:** use the teacher's hall pass and wash your hands before returning to school.
- **Locker:** choose a colour and tap to place stickers; design persists on your device.
- **Cafeteria:** choose a main, side, drink and dessert and see the tray update, then place your order.
- **End-of-day celebration** with achievements, confetti and a replay button.
- Progress auto-saves to the browser's local storage. Sounds are optional and start muted.

## Put it on GitHub and play on an iPhone (no App Store approval)

1. Create a **public** GitHub repository named `minas-high-school` with a README. Note: public source code is viewable by anyone. There is no private user data in this project.
2. Upload or commit the files in this project to the root of the repo. Keep `assets/` as a folder.
3. In your GitHub repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, **main**, **/(root)**, then **Save**.
4. Once GitHub Pages shows a published link, open `https://YOUR-USERNAME.github.io/minas-high-school/` in Safari. The first publication may take several minutes.
5. On iPhone, open Safari's **Share** menu → **Add to Home Screen** → **Add**. Mina can then launch the game from the icon like an app. This is a web app, *not* an App Store/native iOS download.

### Run locally

This project doesn't need a build step. Serve the folder with any local static web server:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/`. A local server is preferable to double-clicking `index.html`, because service workers need secure hosting or localhost.

### Future native iOS version

If playtesting proves Mina enjoys the concept, the existing web app can be packaged with Capacitor for an iOS build, or rewritten using Expo/React Native. A signed iOS build and distribution through TestFlight or the App Store require Apple-specific setup and potentially a developer account. **This repository alone does not make an .ipa.**

## Privacy and safety

Designed for children: no sign-in, location access, messaging, advertising, tracking or third-party services. Saved game data remains locally on the device. Don't put a child's identifying details, photographs or personal data in a public repository.

## Next changes to consider after Mina plays

Her actual feedback should drive further work: more subjects, more lesson types, additional school locations, or clothing/character customisation. Keep the first version small enough to finish and test.