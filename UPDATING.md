# Updating the TYP app: a beginner's guide

This guide is for you, not for developers. It covers how to get the latest changes onto your
computer, try them on your phone, and send a new version to TestFlight.

**The big picture:**

1. Changes are made on GitHub as **pull requests** (PRs). You review a PR and click **Merge**.
2. You **pull** those merged changes down to your computer (VS Code).
3. You **try them** on your phone with Expo Go.
4. When you're happy, you **build** a new version and **send it to TestFlight**.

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

## Step 3. Try it on your phone (Expo Go)

```bash
npx expo start
```

Scan the QR code with your iPhone **Camera** app and it opens in Expo Go. Your phone and computer
must be on the same Wi‑Fi. If it won't connect, use `npx expo start --tunnel`.

To stop it, click in the terminal and press <kbd>Ctrl</kbd> + <kbd>C</kbd>.

## Step 4. Send a new version to TestFlight

The TestFlight app on your phone **does not update by itself** when code changes. Every time you
want testers to see changes, you make a new build:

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

---

## When do I need a new TestFlight build?

| What changed | What to do |
| --- | --- |
| New events or news on the TYP website | **Nothing.** The app downloads them by itself. |
| Code changes (a merged PR) | Pull, then build and submit (steps 2 and 4) |
| Board, committees, mentorship dates, sponsor logos | These live in `src/content/static.ts`, so it's a code change: build and submit |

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
