# spooder-site

Website for [spooder.app](https://spooder.app), served by GitHub Pages. It is also the organization website for Spooder LLC's Apple Developer Program membership, so it needs to stay publicly reachable with real content on every page.

Plain HTML, no build step. Pages:

| Path | File |
|---|---|
| `/` | `index.html` — landing page: hero with the no-signal drawing, how it works (on app screens), "What I believe" (three flyers), privacy ("Your nights are your business") and the spider. The humor is dry and deadpan; the privacy, security and payment lines stay straight. Keep claims true to the app, e.g. the Featured disclosure and the Bluetooth best-effort caveat |
| `/about/` | `about/index.html` — about Spooder LLC and the founder |
| `/contact/` | `contact/index.html` — "Say hi" (nick@spooder.app) |
| `/privacy/` | `privacy/index.html` — privacy policy for the site and the app |
| `/terms/` | `terms/index.html` — terms of use for the app; the app links here and to `/privacy/` |
| `/e/`, `/hi/`, `/add/` | `e/index.html`, `hi/index.html`, `add/index.html` — where a link shared from the app lands on a phone without it: an event (`/e/#<event id>`), a friend code (`/hi/#spdr-…`), a My Code QR read by the Camera (`/add/#key=…`). What follows the `#` never reaches GitHub; `link.js` reads it in the browser to build the "Open in Spooder" button. These pages load nothing from another site and aren't indexed. `link.js` accepts only the link shapes the app writes (`EventLink.swift`, `FriendCode.swift`), so change them together |
| `/.well-known/apple-app-site-association` | Tells iOS that links to `/e/`, `/hi/` and `/add/` open the app (team `68YJM579JA`, bundle `com.spooder.ios`). `.nojekyll` is what makes GitHub Pages serve the dot-folder; don't remove it |

The site is in its TestFlight phase. "Join the Beta" on `/`, `/e/`, `/hi/` and `/add/`, and the TestFlight link on `/about/` all go to the public link, https://testflight.apple.com/join/QYAYTnXE. At the App Store release, replace those links and the beta wording on those pages, `/privacy/` and `/terms/`.

The privacy policy's section on the Site describes the link pages; keep the two in step.

The site speaks as one person: "I", not "we" (the privacy policy and terms say "Spooder"). Copy follows the app's voice rules (`AGENTS.md` in the app repo, "Copy & voice"): contractions, no em-dashes, Title Case buttons, and Web and Event as the only nouns for a gathering (not plan, crew or group chat). Every claim has to match the app, the privacy policy and the terms.

`screens/` holds the home page's app screens, light and dark: 640px WebP, shot in the iPhone 17 Simulator from a debug build with made-up sample data. They tell one story about one event, Wing Night: the wall, a DM with its flyer, the private Web tied to it, and its public chat. Reshoot them together when those screens change.

`og.png`, `og-invite.png` (`/e/`) and `og-hi.png` (`/hi/`) are the 1200x630 previews that show when a link is shared. The flyers on the home page use the app's own inks and lettering.

Shared styling lives in `styles.css`. Brand tokens (colors, the system font, the web motif) mirror `Palette.swift` and `SpooderBrand.swift` in the app repo. Every page's footer carries the legal name "Spooder LLC" and the contact link.
