# TYP app

A native iOS and Android app concept for **Tucson Young Professionals**, a nonprofit of about 400
young professionals. It brings TYP's events, news, sponsors and membership into one fast,
on-brand mobile app. Designed and built by Antonio Hernandez.

> **Unofficial concept.** Not affiliated with or endorsed by Tucson Young Professionals. TYP's name,
> logo, sponsor logos and content belong to their owners and appear here only to demo the concept.

## Screenshots

| Home | Events | Event details |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home.png" width="240" alt="Home tab"> | <img src="docs/screenshots/events.png" width="240" alt="Events tab"> | <img src="docs/screenshots/event.png" width="240" alt="Event details"> |
| **Add to calendar** | **News** | **Member** |
| <img src="docs/screenshots/add-to-calendar.png" width="240" alt="Add to calendar sheet"> | <img src="docs/screenshots/news.png" width="240" alt="Newsroom"> | <img src="docs/screenshots/member.png" width="240" alt="Member tab"> |

To swap in new screenshots, replace the files in [`docs/screenshots/`](docs/screenshots/) with the
same names (portrait phone screenshots work best).

## Highlights

- **Always-fresh content with no backend:** reads TYP's public website, shows the saved copy
  instantly, refreshes in the background, and works offline. The data layer is swappable for a
  Webflow CMS API behind a free Cloudflare Worker.
- **Resilient HTML parser** that finds events and articles by their links instead of fragile CSS
  classes, with a self-check script.
- **Native touches:** slide-up sheets for Apple, Google and Outlook calendars and for Apple Maps,
  Google Maps and Waze, plus an in-app browser for registration and membership.
- **Shipping pipeline:** cloud builds to TestFlight with EAS, plus over-the-air updates for quick fixes.

## Tech stack

TypeScript · React Native · Expo (SDK 58) · Expo Router · expo-image · AsyncStorage ·
EAS Build, Submit and Update · TestFlight

---

What it does:

- **Home**: the next event, two more upcoming events, the latest news, and a moving strip of all 18 sponsor logos.
- **Events**: upcoming and past events. Each event has Register, Add to calendar (Apple / Google / Outlook) and Directions (Apple Maps / Google Maps / Waze).
- **News**: the newsroom, with each article readable inside the app.
- **More**: About, Board, Committees, Mentorship, Sponsor TYP, Contact & newsletter.
- **Member**: opens TYP's Join It pages inside the app to sign in or join. No login is needed to browse.

Content stays fresh on its own: each time the app opens it shows what it saved last time right away,
then downloads the latest events and news from the TYP website in the background.

---

New to all this? **[UPDATING.md](UPDATING.md)** walks through pulling changes, testing, sending a new TestFlight build, and basic VS Code commands.

## 1. Run it on your phone (Expo Go)

You only need to do steps 1–3 once.

1. **Install Node.js** (the "LTS" version) from <https://nodejs.org>.
2. **Install Expo Go** on your iPhone from the App Store (or on Android from Google Play).
3. **Get the code** and install its packages. Open Terminal and run:

   ```bash
   git clone https://github.com/Tonydoestech/typ-app.git
   cd typ-app
   npm install
   ```

Then, every time you want to try the app:

4. In Terminal, inside the `typ-app` folder:

   ```bash
   npx expo start
   ```

5. A QR code appears. On iPhone, open the **Camera** app and point it at the QR code, then tap the
   banner to open it in Expo Go. (On Android, scan it from inside Expo Go.)

Tips:

- Your phone and computer must be on the **same Wi‑Fi**. If it won't connect (office or guest
  Wi‑Fi often blocks this), run `npx expo start --tunnel` instead.
- Edit any file and save: the app on your phone updates within a second or two.
- Press `r` in Terminal to reload the app, or shake the phone to open the developer menu.
- If Expo Go says the project is for a different SDK version, update Expo Go from the App Store.

## 2. Put it on TestFlight

TestFlight lets you (and people you invite, like board members) install the real app on their
iPhones before it's in the App Store. You need your Apple Developer account (the paid one, which
you already have) and a free Expo account. The build happens in Expo's cloud, so you don't need
Xcode.

1. **Create a free Expo account** at <https://expo.dev/signup>.
2. **Log in and link the project** (run inside the `typ-app` folder):

   ```bash
   npx eas-cli@latest login
   npx eas-cli@latest init
   ```

   `init` adds a project ID to `app.json`. Commit that change.
3. **Build for iPhone:**

   ```bash
   npx eas-cli@latest build --platform ios --profile production
   ```

   It asks you to sign in with your Apple ID. Say **yes** when it offers to create certificates and a
   provisioning profile for you. The build takes about 10–20 minutes; you can close Terminal and
   watch it on expo.dev.
4. **Send it to TestFlight:**

   ```bash
   npx eas-cli@latest submit --platform ios --latest
   ```

   The first time, it creates the app in App Store Connect for you. Apple then processes the build
   (usually 5–30 minutes) and emails you.
5. **Invite testers:** go to <https://appstoreconnect.apple.com> → **Apps** → **TYP** → **TestFlight**.
   Add yourself under Internal Testing. To invite board members, create an External Testing group
   and add their emails (Apple does a quick review of the first external build, usually within a
   day). Testers install the **TestFlight** app and accept the invite.

For a new version later, run steps 3 and 4 again. The build number goes up automatically.

Costs: Expo's free plan includes a monthly allowance of cloud builds, which is plenty for this. Apple's
developer account is the only paid piece.

**About the app ID:** the app uses the ID `com.tonydoestech.typconcept` (in `app.json`) so it lives
under your developer account. If TYP adopts the app, it should be published from TYP's own Apple and
Google accounts with a TYP app ID.

---

## How content works

| What | Where it comes from | How it updates |
| --- | --- | --- |
| Events and news | The public website (`/resources/events`, `/resources/newsroom`) | Automatically, every time the app opens and when it comes back to the foreground after 10+ minutes |
| Event details, article text, photos | Each event's or article's own web page | When you open it (and saved for offline) |
| About, Board, Committees, Mentorship, Sponsor tiers, sponsor logos | `src/content/static.ts` and `assets/sponsors/` | Edit the file and publish a new build |

If the app can't reach the website (no signal, or the site changes its layout), it keeps showing the
last content it saved, so it never shows an empty screen. On the very first launch with no internet,
it shows starter content from `src/content/seed.ts`.

The website reader (`src/content/parse.ts`) finds each event and article by its link and reads the
title, date, time and place from the text around it, so small design changes to the website don't
break it. `npm run test:parser` checks it against sample pages.

### Later: read straight from Webflow (no AWS, $0)

Reading the public pages works without anyone's permission, but TYP's Webflow CMS API is more
reliable. When the board agrees, TYP can create a read-only Webflow API token and put it in a free
[Cloudflare Worker](https://workers.cloudflare.com) (the token must never go in the app). The Worker
answers three URLs with JSON in the shapes from `src/content/types.ts`:

```
GET /content           -> { events: TypEvent[], news: NewsItem[] }
GET /events/{slug}     -> EventDetail
GET /articles/{slug}   -> ArticleDetail
```

Then point the app at it by setting `EXPO_PUBLIC_CONTENT_API_URL` (in a `.env` file for local
testing, or under `"env"` in `eas.json` for builds). No screens need to change; see
`src/content/sources/`.

---

## Project layout

```
src/app/            Screens, one file per screen (Expo Router). Each folder is a bottom tab.
  (home)/           Home tab
  events/           Events tab
  news/             News tab
  more/             More tab and its pages
  member.tsx        Member tab
  _layout.tsx       Fonts, bottom tabs, loading screen
src/screens/        Event and article pages (shared by Home, Events and News)
src/components/     Buttons, cards, sponsor strip, loading screen, slide-up sheets
src/content/        Content: types, website reader, cache + refresh, static pages
src/theme.ts        Colors and fonts
assets/             App icon, typ mark, sponsor logos
```

Useful commands:

```bash
npx expo start          # run the app (scan the QR code with your phone)
npm run typecheck       # check the code for mistakes
npm run test:parser     # check the website reader
```
