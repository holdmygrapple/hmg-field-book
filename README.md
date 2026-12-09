# HMG Field Book (standalone)

A companion app for the All the Mods 10 modpack, made by HMG. It covers every item and recipe in the pack, a crafting planner, the quest book, Mystical Agriculture, AE2, Create, SFM scripts and schematics.

This copy runs on any static web host, and nobody needs an account to open it. Progress saves in each person's browser. To share progress, open the **Team** tab and use **Download progress file**, then send the file to a friend. They pick it under **Import a file**, and it merges with what they already have; for each entry, the newer change wins.

Not in this copy, because they need the Claude version: live team sync, the community script library, the AI helper and desktop auto sync.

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
