# HMG Field Book (standalone)

A companion app for the All the Mods 10 modpack, made by HMG. It covers every item and recipe in the pack, a crafting planner, the quest book, Mystical Agriculture, AE2, Create, SFM scripts and schematics.

This copy runs on any static web host, and nobody needs an account to open it. Progress saves in each person's browser. To share progress, open the **Team** tab and use **Download progress file**, then send the file to a friend. They pick it under **Import a file**, and it merges with what they already have; for each entry, the newer change wins.

Not in this copy, because they need the Claude version: the AI helper and desktop auto sync. Live team sync and the community script library come back once you set up accounts (below).

## Accounts and team sync (optional, free)

Accounts use just a username and a password, with no email and no verification. Signed-in players save progress to their account and can share **world codes** with friends: quest ticks, seeds, plans, goals, schematics and the community SFM library all sync live. The accounts run on a free Firebase project.

1. Go to https://console.firebase.google.com and click **Create a project**. Name it `hmg-field-book` and turn Google Analytics off.
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable** (leave "Email link" off) → **Save**. The app turns usernames into hidden login names, so players never type an email.
3. **Authentication → Settings → Authorized domains → Add domain:** `holdmygrapple.github.io`.
4. **Build → Firestore Database → Create database.** Pick a location near you and choose **production mode**.
5. **Firestore → Rules:** replace everything with the contents of `firestore.rules` from this repo, then click **Publish**.
6. **Project settings (gear icon) → General → Your apps → Web (`</>`).** Register an app called `hmg-field-book` (skip Hosting). Copy the `firebaseConfig = { ... }` values into `firebase-config.js`, like this:

```js
window.HMG_FIREBASE = {
  apiKey: "…",
  authDomain: "hmg-field-book.firebaseapp.com",
  projectId: "hmg-field-book",
  appId: "…"
};
```

Commit that file and the site shows **Sign in / create account**. The config values are not secret; `firestore.rules` decides who can read and write.

Without an email, **forgotten passwords can't be reset**. To let someone start over, delete their user under Authentication → Users, and they can register the same username again. The free Spark plan allows tens of thousands of reads and writes a day, which is plenty for a friend group.

## Put it on GitHub Pages (free)

1. Sign in at https://github.com and click **New repository**. Give it a name, for example `hmg-field-book`, and choose **Public**. Free GitHub Pages sites are public.
2. On the new repository page, click **uploading an existing file**. Drag in **every file in this folder**, including `.nojekyll`. If your file browser hides it, turn on hidden files or skip it; the site works without it. Then click **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**, and click **Save**.
4. After a minute or two the site is live at `https://<your-github-name>.github.io/hmg-field-book/`. Send that link to your friends.

To update it later, upload the changed files again; files with the same name are replaced.

## Notes
- The first visit downloads about 50 MB (recipe data, icons and quest pictures). After that the browser caches it.
- The quest text and quest pictures come from the ATM10 quest book, and the icons come from the mods' textures. Those belong to the ATM team and the mod authors. Share the link with your friends rather than advertising it, and don't present the content as your own.
- `fieldbook_sync.js` is the optional KubeJS client script for desktop auto sync in the Claude version. The standalone site doesn't need it.
