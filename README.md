# NEON RINK — Online Air Hockey

A static HTML/CSS/JavaScript Canvas game intended for GitHub Pages, with Firebase Anonymous Auth and Realtime Database. Practice mode works without Firebase. Online mode requires your own Firebase project.

## Important architecture note

This repository is a runnable starter implementation, not a production-certified competitive multiplayer service. A browser-only Firebase design cannot provide a truly trusted authoritative host: any client with room access can potentially modify game data, and a malicious host can cheat. For ranked/competitive play, use a trusted server (Cloud Functions/Cloud Run) to validate simulation and scoring. This project follows the requested host-client model for casual private matches.

The host simulates puck physics at a fixed 120 Hz locally and publishes snapshots at a lower rate. Paddle inputs are sent at about 20 Hz. Rendering uses `requestAnimationFrame`; the non-host interpolates by consuming the latest state updates. Firebase RTDB is not a UDP game transport, so latency depends on region, device and network. No zero-latency guarantee is possible.

## 1. Firebase setup

1. Create a project at https://console.firebase.google.com/
2. Add a Web App and copy its Firebase config.
3. In **Build → Authentication → Sign-in method**, enable **Anonymous**.
4. In **Build → Realtime Database**, create a database. Choose a region near your players.
5. Paste the Web App config into `js/firebase.js`.
6. Publish the contents of `database.rules.json` in Realtime Database → Rules. You can also use Firebase CLI `firebase deploy --only database` after configuring the CLI locally.
7. In Firebase Authentication settings, authorize your GitHub Pages domain (for example `YOURNAME.github.io`) if your project requires authorized domains.

Firebase web config is not an Admin credential. Never put service-account keys or Admin SDK secrets in this repository.

## 2. GitHub Pages

1. Create a GitHub repository, e.g. `air-hockey`.
2. Upload all project files and folders to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for the deployment URL and open it over HTTPS.

All local asset references are relative, so the project works in a repository subpath.

## 3. Run locally

Because ES modules require HTTP, do not open `index.html` using `file://`. Use any static file server, for example VS Code Live Server, or Python:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## 4. Test

- Open the site in two separate browser profiles/incognito windows.
- Sign in anonymously in both.
- Create a private room in one window and join its six-character code in the other.
- Try disconnecting/reconnecting one tab.
- Test touch on a real phone and pointer controls on desktop.
- Use browser DevTools throttling to test latency and packet delays.

## 5. Current implementation scope / known limitations

- Quick Match scans current room records and is suitable only for small casual deployments. For a public game, replace it with a transactional matchmaking queue and stale-room cleanup job.
- Room expiry/cleanup cannot be reliably guaranteed by clients alone. Add scheduled server-side cleanup (e.g. Cloud Functions) for production.
- The host publishes authoritative snapshots; the other client currently renders the latest received snapshot rather than using a full delayed interpolation buffer. Rollback, anti-cheat validation and robust host migration are not included.
- The included rules are intentionally permissive at the room node so room-creation and atomic join transactions work in this client-only demo. They are not an anti-cheat boundary: authenticated clients may tamper with room/game data. Do not use this ruleset for ranked play or expose it as a trusted competitive service. A production deployment should move room allocation, host authorization, scoring and cleanup into trusted Cloud Functions.
- The current `goal` transaction prevents concurrent goal increments only when the host is the sole writer. The client-host model is casual, not tamper-proof.
- Rematch currently returns to lobby; create a fresh room for another round.
- Audio is intentionally minimal and generated with Web Audio; no sound assets required.

## Project structure

```text
air-hockey/
├── index.html
├── README.md
├── firebase.json
├── database.rules.json
├── css/
│   ├── style.css
│   ├── game.css
│   └── responsive.css
└── js/
    ├── app.js
    ├── firebase.js
    ├── multiplayer.js
    ├── matchmaking.js
    ├── game.js
    ├── physics.js
    ├── renderer.js
    ├── controls.js
    ├── audio.js
    └── ui.js
```
