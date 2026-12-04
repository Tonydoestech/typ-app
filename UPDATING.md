# Updating the TYP app: a beginner's guide

This guide is for you, not for developers.

## Every time a change is made (the short version)

The app is already on your phone from TestFlight. You do **not** need Expo Go for this.

1. **Merge the PR** on GitHub.
2. **Get the change** in the VS Code terminal:

   ```bash
   git pull
   npm install
   ```

3. **Send it out.** Each PR says which one it needs:
   - **Most changes, a quick update:**

     ```bash
     npx eas-cli@latest update --channel production --message "What changed"
     ```

   - **Only when the PR says a new build is needed:**

     ```bash
     npx eas-cli@latest build --platform ios --profile production --auto-submit
     ```

4. **See it on your phone.**
   - After a quick update: close the app, open it, wait a few seconds, close it, and open it again.
   - After a new build: wait for Apple's email (usually under an hour), open **TestFlight**, and tap **Update**.

That's it. The rest of this guide explains each step in more detail.

---

**The big picture:**

1. Changes are made on GitHub as **pull requests** (PRs). You review a PR and click **Merge**.
2. You **pull** those merged changes down to your computer (VS Code).
3. *(Optional)* You **preview** them on your phone with Expo Go before sending them out.
4. When you're happy, you send it out one of two ways:
   - a **quick update** that goes straight to phones that already have the app (step 6), or
   - a **new build** through TestFlight (step 4), when the change needs it.

---

## Step 1. Open the project in VS Code

1. Open **VS Code**.
2. **File → Open Folder…** and choose your `typ-app` folder.
3. Open the built-in terminal: **Terminal → New Terminal** (or press <kbd>Ctrl</kbd> + <kbd>`</kbd>).
   A panel opens at the bottom. That's where you type the commands in this guide. It already
   points at your project folder.

## Step 2. Get the latest changes (after you merge a PR)

**With buttons:** click the **Source Control** icon on the left (it looks like a branching line),
then click the **⋯** menu → **Pull**. Or click the circular-arrows icon at the bottom-left of the
window (next to `main`) to sync.

**Or with the terminal:**

```bash
git checkout main
git pull
```

Then always run this, in case new packages were added:

```bash
npm install
```

## Step 3. (Optional) Preview before sending it out, with Expo Go

**Skip this step** unless you want to try a change before your testers get it. The TestFlight app
doesn't need it.

```bash
npx expo start
```

Scan the QR code with your iPhone **Camera** app and it opens in Expo Go. Your phone and computer
must be on the same Wi‑Fi. If it won't connect, use `npx expo start --tunnel`.

To stop it, click in the terminal and press <kbd>Ctrl</kbd> + <kbd>C</kbd>.

## Step 4. Send a new version to TestFlight

Use this for the first install and for changes a quick update can't carry (see
"Quick update or new build?" below). Most everyday changes can use a quick update instead (step 6).

```bash
npx eas-cli@latest build --platform ios --profile production
```

- It runs in Expo's cloud and takes about 10–20 minutes. You can watch it on <https://expo.dev>.
- The build number goes up automatically, so you never need to change it yourself.
- If it asks about Apple credentials, answer **yes** to use the existing ones.

When the build finishes, send it to Apple:

```bash
npx eas-cli@latest submit --platform ios --latest
```

Apple processes it (usually 5–30 minutes) and emails you. Then open the **TestFlight** app on your
phone and tap **Update**.

**Shortcut:** do both in one go with

```bash
npx eas-cli@latest build --platform ios --profile production --auto-submit
```

## Step 5. Invite testers

1. Go to <https://appstoreconnect.apple.com> → **Apps** → **TYP** → **TestFlight**.
2. **Internal Testing** (people on your Apple developer team, no review): click **+** and add them.
3. **External Testing** (anyone with an email, like board members): create a group, add their
   emails, and pick a build. Apple does a quick review of the first build for external testers,
   usually within a day.
4. Testers install the **TestFlight** app from the App Store and accept the email invite.

## Step 6. Publish a quick update (over the air)

A quick update sends new screens, text and layout straight to phones that already have the app,
with no new build, no Apple processing and no TestFlight "Update" tap. It takes about a minute.

**One-time setup** (do this once, after merging the PR that added quick updates):

```bash
npx eas-cli@latest update:configure
```

This links the app to Expo's update service and saves a couple of settings in `app.json`. Commit
that change (Source Control → type a message like "Configure updates" → **Commit** → **Sync**).
Then make **one new build** (step 4) and install it from TestFlight. Phones need that build before
they can receive quick updates.

**After that, every quick update is:**

```bash
git pull
npm install
npx eas-cli@latest update --channel production --message "Describe the change"
```

The message is just a note for you, like "Fix photo sizes". You can see every update on
<https://expo.dev>.

**When people get it:** the app checks for updates each time it opens and downloads them in the
background. The change shows up the **next** time the app is opened. To see it yourself right
away: open the app, wait a few seconds, swipe it closed, and open it again.

**Undo a bad update:** run `npx eas-cli@latest update:rollback` and pick the previous one, or
publish a new update with the fix.

---

## Quick update or new build?

| What changed | What to do |
| --- | --- |
| New events or news on the TYP website | **Nothing.** The app downloads them by itself. |
| Screens, text, colors, layout, photos, links | **Quick update** (step 6) |
| Board, committees, mentorship dates (`src/content/static.ts`) | **Quick update** (step 6) |
| New or changed sponsor logo images | **Quick update** (step 6) |
| App icon, splash screen, app name | **New build** (step 4) |
| A new package that adds phone features (camera, notifications, etc.) | **New build** (step 4) |
| A new permission (like location or photos) | **New build** (step 4) |
| Upgrading the Expo version | **New build** (step 4) |
| Changes to `app.json` | Usually a **new build** (step 4) |

**Rule of thumb:** if a PR only changes files in `src/` (or images in `assets/sponsors/`), a quick
update is enough. If it changes `app.json`, `package.json` dependencies, or the app icon, do a new
build. When in doubt, a new build always works; Claude will also say which one a PR needs.

**Version numbers:** quick updates only reach builds made with the same app version (the
`"version"` in `app.json`, now `1.0.0`). If you ever change that version, make a new build first.

---

## Cheat sheet

### Terminal commands

| Command | What it means |
| --- | --- |
| `git pull` | Download the latest changes from GitHub into your folder. |
| `git status` | Show what's changed on your computer that isn't on GitHub. "Nothing to commit, working tree clean" means you're in sync. |
| `git checkout main` | Switch to the main version of the code (the one with all merged PRs). |
| `npm install` | Download the packages the app needs. Run it after every pull; it's safe to run any time. |
| `npx expo start` | Run the app so you can open it in Expo Go. |
| `npx expo start --tunnel` | Same, but works when your phone and computer are on different networks. |
| `npx expo start --clear` | Same, but clears the cache first. Try it if the app acts strangely. |
| `npx eas-cli@latest build --platform ios --profile production` | Make a new iPhone build in the cloud. |
| `npx eas-cli@latest submit --platform ios --latest` | Send the newest build to TestFlight. |
| `npx eas-cli@latest update --channel production --message "…"` | Send a quick update to phones that already have the app. |
| `npm run typecheck` | Check the code for mistakes. |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | Stop whatever is running in the terminal. |
| <kbd>↑</kbd> (up arrow) | Bring back the last command you typed. |

**npm vs npx:** `npm` manages the project's packages (`npm install`). `npx` runs a tool without
installing it permanently (`npx expo …`, `npx eas-cli …`).

### VS Code basics

| Do this | How |
| --- | --- |
| Open the terminal | **Terminal → New Terminal**, or <kbd>Ctrl</kbd> + <kbd>`</kbd> |
| Find a file by name | <kbd>Cmd</kbd> + <kbd>P</kbd> (Mac) / <kbd>Ctrl</kbd> + <kbd>P</kbd> (Windows), then type part of the name |
| Search text in all files | <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> / <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> |
| Save a file | <kbd>Cmd</kbd> + <kbd>S</kbd> / <kbd>Ctrl</kbd> + <kbd>S</kbd> |
| See what changed | Click the **Source Control** icon on the left |
| Undo changes to a file | In Source Control, hover the file and click the curved-arrow (**Discard Changes**) |

### If something goes wrong

- **"git pull" complains about local changes:** you edited a file on your computer. If you don't
  need the edit, discard it in Source Control (see above), then pull again.
- **Expo Go shows a red error screen:** run `npm install`, then `npx expo start --clear`.
- **Expo Go says the SDK version doesn't match:** update Expo Go from the App Store.
- **The build fails on expo.dev:** open the failed build on expo.dev, copy the error, and ask Claude.
