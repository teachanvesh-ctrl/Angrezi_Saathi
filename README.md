# Angrezi Saathi — CGSSB English (installable web app)

One app for the CGSSB Vyakhyata English exam and for spoken English:

- **Read + Test** — 55 topics in 3 categories (Grammar · Vocabulary & Language · Literature & Teaching). Each topic has step-by-step rules with correct/incorrect examples, solved exam questions, common errors, quick facts, recall cards and "Use it" sentences, plus a linked MCQ test.
- **Practice** — 2,279 MCQs with topic rounds, mixed sets, 100-question mock, exam mode (timer, −¼ marking), mistake bank and topic-wise reset.
- **Vocab Match** — 1,066 words in 33 sections, matching game with spaced revision.
- **Speak** — Hindi → English daily practice, Classroom English, speaking phrases, pronunciation practice and 1-minute speaking topics with recording.
- **Settings** — exam date countdown, daily targets, show/hide categories and individual topics, section-wise reset, light/dark theme, voice, backup and restore.

---

## 1. Files in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | App name, icon and colours (needed for "Install") |
| `sw.js` | Service worker — makes the app work offline |
| `icons/` | App icons (keep this folder name exactly) |
| `.nojekyll` | Tells GitHub to serve the files as they are (optional) |
| `README.md` | This guide |

## 2. Put the app on GitHub

1. Sign in at **github.com** (create a free account if you don't have one).
2. Click **+** (top right) → **New repository**.
3. Repository name: for example `angrezi-saathi`. Choose **Public** (GitHub Pages is free only for public repositories). Click **Create repository**.
4. On the new repository page, click **uploading an existing file** (or **Add file → Upload files**).
5. Unzip the package on your computer. Open the folder and **drag all its contents** — `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the **`icons` folder** — into the upload box.
   - Drag the files themselves, not the outer folder, so that `index.html` sits at the top level of the repository.
   - On a phone (a computer is easier): upload the four main files with "choose your files"; then **Add file → Create new file**, type `icons/readme.txt` as the name, write any word and commit (this creates the `icons` folder); open the `icons` folder and use **Add file → Upload files** to upload the four images.
6. Scroll down and click **Commit changes**.

## 3. Get your app link (GitHub Pages)

1. In the repository, open **Settings → Pages** (left menu).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. Wait 1–3 minutes and refresh the page. A box will show: **"Your site is live at https://YOUR-USERNAME.github.io/angrezi-saathi/"**.
5. Open that link — this is your app link. Bookmark it or share it.

## 4. Install on your phone

**Android (Chrome)**
1. Open the app link in **Chrome**.
2. Tap the **📲 Install** button on the app's Home screen, or Chrome menu **⋮ → Install app / Add to Home screen**.
3. The app icon appears on your phone. It opens full-screen and works offline.

**iPhone / iPad (Safari)**
1. Open the link in **Safari**.
2. Tap **Share ↑ → Add to Home Screen → Add**.

**Computer (Chrome / Edge)**
Click the install icon at the right end of the address bar.

## 5. Update the app later

1. In the repository, click **Add file → Upload files**.
2. Upload the new `index.html` and `sw.js` (they replace the old ones) → **Commit changes**.
3. Open the app once with internet. Close it and open it again — the new version loads.
Your progress is not affected by updates.

## 6. Your progress and backups

- Progress is saved **only on the device and browser** where you use the app. It is not uploaded to GitHub.
- Before changing phones or clearing browser data: **Settings → Backup → Backup file**. On the new phone: **Settings → Backup → Restore** and choose that file.

## 7. Troubleshooting

| Problem | What to do |
|---|---|
| Link shows **404** | Wait 2–3 minutes. Check that `index.html` is at the top level of the repository (not inside another folder) and that Pages uses branch **main**, folder **/ (root)**. |
| No **Install** option | Open the link in Chrome (Android) or Safari (iPhone). The link must start with `https://`. Use the browser menu if the button doesn't appear. |
| Icon missing after install | Check that the four images are inside a folder named exactly `icons`. |
| Old version still showing | Open the app with internet, close it completely, open again. |
| 🔊 voice not working | Phone Settings → Text-to-speech → install an English voice (Google). Change the accent in app Settings → Voice. |
| 🎤 speech check not working | Needs internet and microphone permission; works best in Chrome. |

Note: a public repository means anyone with the link can open the app. Your personal progress stays on your device only.
