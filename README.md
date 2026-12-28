# Negu Savings 2027 — iPhone PWA

A local-only static savings tracker, ready for GitHub Pages. No npm install, build, database, account login, API or paid service.

## Savings plan

- Daily: ₹1 on January 1, increasing by ₹1/day to ₹365 on December 31 (₹66,795).
- Weekly: ₹500 every Sunday, January 3 through December 26 (₹26,000).
- Monthly: ₹2,000 after salary is credited (5th–10th), deadline the 10th (₹24,000).
- SBI FD: ₹5,000 on March, June, September and December 10 (₹20,000).
- Total: ₹1,36,795, 433 contributions, 2027. Interest is excluded. The tracker records contributions, not account balances or withdrawals.

## Upgrade the existing GitHub Pages app (V4)
Your existing repository uses root-level icons. Replace the four files `index.html`, `sw.js`, `manifest.webmanifest`, and `README.md` on the main branch; keep the existing PNG icons and .nojekyll. Commit and push together. Export a backup first. After Pages deploys successfully, open the app online, wait briefly, then close and reopen. Do not uninstall or clear website data. The LocalStorage key and existing contribution IDs are retained. Old JSON/CSV backups are supported, including the old monthly due date. V3 RD records are excluded from this version, including when importing a V3 backup. Existing daily, weekly, monthly and FD progress is retained; FD records are preserved if a three-plan legacy backup is imported. Export your V3 backup before updating if you want to keep your previous RD history separately. Re-export / replace your old calendar reminders.

## 1. Deploy for free

GitHub Free supports Pages from a public repository. Create a new **public** repository named `negu-savings-2027`. Unzip the project and upload the **contents** of this folder into its root, including the root-level PNG icons and the hidden `.nojekyll` file. Do not upload any of your personal JSON or CSV backups.

Alternatively, from PowerShell or a terminal, open the extracted project folder, then run:

```bash
git init
git add .
git commit -m "Initial Negu Savings PWA"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/negu-savings-2027.git
git push -u origin main
```

Use your actual username and an empty new repo. Authenticate with GitHub through your usual secure Git login (never put credentials into this app).

In the repo, go to **Settings → Pages → Build and deployment**. For Source choose **Deploy from a branch**, select **main** and **/(root)**, then save. Once deployed, open the link shown in Pages. The URL normally looks like:

`https://YOUR_USERNAME.github.io/negu-savings-2027/`

Use HTTPS. GitHub's publishing guide:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

This package is deployment-ready; no repository or Pages site is created automatically.

## 2. Install on iPhone

1. Open the deployed HTTPS link in Safari.
2. Tap Share → Add to Home Screen (if absent, find it under Edit Actions).
3. Turn on Open as Web App if the option appears, then tap Add.
4. Launch the Negu Savings icon while online. Wait for **Offline ready**.
5. Test by switching to Airplane Mode and reopening Negu Savings. Turn Airplane Mode off afterwards.
6. Restore your old progress using Settings & backup → Import backup, inside the installed app.

Apple installation guide:
https://support.apple.com/en-in/guide/iphone/iphea86e5236/ios

## 3. Data and reminders

Progress remains in browser/app local storage. The source code and schedule are public on Pages, but this app does not transmit savings history. Do not put your personal backup or bank credentials on GitHub. On the same website origin, other web pages may be able to access its LocalStorage; use a trusted GitHub account and avoid hosting untrusted code on the same origin.

Safari, the installed app, and the original HTML file can have different storage. Export JSON from the original HTML file and import it in the installed app. CSV also works, including the old monthly due-date format. Regularly export backups; uninstalling the web app, browser data removal and storage eviction can lose progress.

The static shell (HTML and icons) is cached after the first online launch. No server is needed for offline tracking. Device storage eviction can also remove the offline cache, so reopen online if needed.

Browser alerts only run while the app is open and may be blocked or unsupported. No push server or native scheduled notification service is configured. For scheduled reminders when closed, choose 8 PM or another time in the app, export the .ics file, and import it into your calendar. Calendar permissions determine delivery. Remove any prior Negu reminder calendar before importing updated reminders.

The downloaded HTML is not a bank connection: record completed savings only after transferring money yourself.

## 4. Local development

Use any local static HTTP server (localhost is suitable for service-worker development):

```bash
python -m http.server 8080
```

Open http://localhost:8080/ on your computer. To release a new version, update the files and increment VERSION in sw.js, then push to main. The new cache is installed as a complete shell; the prior cache is deleted only after successful activation. Reopen the app to load the new version. No backup data is cleared by service-worker updates.

## Files

- index.html: savings tracker and install help
- manifest.webmanifest: PWA identity and app icon references
- sw.js: versioned offline cache for only the app's own static files
- Root-level PNG files: home screen, standard and maskable icons
- .nojekyll: publish as static files
