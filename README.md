# 104 ✦ — Personal 128-Week ML Engineer Playbook

A minimalistic, offline-capable static web app to track daily habits, 128 weekly playbook checklists (Dec 2026 – Jul 2029), monthly reflections, portfolio projects, internships, research milestones, and GATE DA mocks.

## Folder Structure

```text
104-playbook/
├── .gitignore
├── index.html
├── style.css
├── app.js
├── data.js
├── manifest.json
├── service-worker.js
├── README.md
├── fonts/
│   ├── Lovelo-Black.woff2   (add your font file here)
│   └── Lovelo-Light.woff2   (add your font file here)
└── data/
    └── progress.json        (optional repo backup file)
```

## Push to Git & Deploy to GitHub Pages

1. Extract this folder and initialize Git inside `104-playbook/`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: 104 playbook tracker"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. Open your GitHub repository and go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
4. Your site will be live within a minute and installable as a PWA on desktop and mobile.

## Deploy to Netlify

1. Push the repository to GitHub (or drag-and-drop the extracted `104-playbook/` folder into Netlify Drop).
2. In Netlify, click **Add new site → Import an existing project** and select your repo.
3. Leave **Build command** empty and set **Publish directory** to `.` (root).
4. Click **Deploy site**.

## Syncing & Backing Up Progress via Git

Because static sites cannot write directly back to Git without a server, **104 ✦** uses `localStorage["104_data_v1"]` as its single source of truth and provides built-in JSON sync:

1. **Export:** Click **Export** in the top bar (or in **Settings**) to download `progress-104.json`.
2. **Commit to Git:** Save/move that file into your repository at `/data/progress.json`, then run:
   ```bash
   git add data/progress.json
   git commit -m "Update 104 progress"
   git push
   ```
3. **Restore on a New Device:** Open your deployed site on the new device, click **Import**, and press **Load from repo file** (which fetches `./data/progress.json` relative to the site) or select your exported JSON file manually with **Merge** or **Replace**.
