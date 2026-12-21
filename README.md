# Angrezi Saathi — CGSSB English (installable web app)

One app for the CGSSB Vyakhyata English exam and for spoken English:

- **Read + Test** — 62 topics in 4 categories (Grammar · Vocabulary & Language · Speaking & Fluency · Literature & Teaching), arranged in standard teaching order with sub-groups (e.g. Grammar: Parts of Speech → Verbs & Tenses → Sentences → Advanced Usage & Errors) and a topic search. Each topic has five tabs: **Learn** (rules with ✓/✗ examples, notes, solved questions), **Teach** (a ready 30-minute lesson plan with classroom lines), **Errors**, **Facts** and **Recall**, plus a linked MCQ test or speaking practice.
- **Practice** — 2,184 MCQs with topic rounds, mixed sets, 100-question mock, exam mode (timer, −¼ marking), mistake bank and topic-wise reset.
- **Vocab Match** — 1,292 words in 41 sections (A · Important, B · Less important, C · Speaking & Fluency), matching game with spaced revision.
- **Speak** — Hindi → English daily practice, **Read aloud** (12 graded passages: sentence-by-sentence shadowing, 🎤 speech check, timed reading with words-per-minute and recording), speaking phrases, pronunciation, Classroom English and 1-minute speaking topics.
- **Settings** — exam date countdown, daily targets, show/hide categories and individual topics, section-wise reset, light/dark theme, voice, backup and restore.

---

## 1. Files in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | App name, icon and colours (needed for "Install") |
| `sw.js` | Service worker — makes the app work offline |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | App icons (needed for Install) |
| `.nojekyll` | Tells GitHub to serve the files as they are (optional) |
| `README.md` | This guide |

## 2. Put the app on GitHub

1. Sign in at **github.com** (create a free account if you don't have one).
2. Click **+** (top right) → **New repository**.
3. Repository name: for example `angrezi-saathi`. Choose **Public** (GitHub Pages is free only for public repositories). Click **Create repository**.
4. On the new repository page, click **uploading an existing file** (or **Add file → Upload files**).
5. Unzip the package. Select **all the files** — `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the **four icon images** (`.png`) — and drag them into the upload box. There are no folders to upload.
   - On a phone: tap **choose your files** and select all the files at once.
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
2. Upload all the new files (`index.html`, `sw.js`, `manifest.webmanifest` and the four `.png` icons). They replace the old ones → **Commit changes**.
3. Wait 1–2 minutes, open the app once with internet, close it and open it again — the new version loads.
4. A new home-screen icon only shows after you remove the app from the phone and install it again — first save a backup from Settings → Backup, then restore it after reinstalling if your progress is missing.
Your progress is not affected by updates.

## 6. Your progress and backups

- Progress is saved **only on the device and browser** where you use the app. It is not uploaded to GitHub.
- Before changing phones or clearing browser data: **Settings → Backup → Backup file**. On the new phone: **Settings → Backup → Restore** and choose that file.

## 7. Troubleshooting

| Problem | What to do |
|---|---|
| Link shows **404** | Wait 2–3 minutes. Check that `index.html` is at the top level of the repository (not inside another folder) and that Pages uses branch **main**, folder **/ (root)**. |
| No **Install** option | Open the link in Chrome (Android) or Safari (iPhone). The link must start with `https://`. Use the browser menu if the button doesn't appear. |
| "This app can't be installed" or no icon | Make sure all four `.png` icon files are uploaded next to `index.html`. Open `…/icon-192.png` on your app link — it should show the icon. Then reload the app and try again. |
| Old version still showing | Open the app with internet, close it completely, open again. |
| 🔊 voice not working | Phone Settings → Text-to-speech → install an English voice (Google). Change the accent in app Settings → Voice. |
| 🎤 speech check not working | Needs internet and microphone permission; works best in Chrome. |

Note: a public repository means anyone with the link can open the app. Your personal progress stays on your device only.
