# spooder-site

Website for [spooder.app](https://spooder.app), served by GitHub Pages. It is also the organization website for Spooder LLC's Apple Developer Program membership, so it needs to stay publicly reachable with real content on every page.

Plain HTML, no build step. Pages:

| Path | File |
|---|---|
| `/` | `index.html` — landing page: hero, the brand tenets ("What we believe", "How we build it") and how it works. Keep tenet claims true to the app, e.g. the Weaver Featured disclosure and the Bluetooth best-effort caveat |
| `/about/` | `about/index.html` — about Spooder LLC and the founder |
| `/contact/` | `contact/index.html` — "Say hi" (nick@spooder.app) |
| `/privacy/` | `privacy/index.html` — privacy policy for the site and the app |
| `/terms/` | `terms/index.html` — terms of use for the app; the app links here and to `/privacy/` |
| `/e/`, `/hi/`, `/add/` | `e/index.html`, `hi/index.html`, `add/index.html` — where a link shared from the app lands on a phone without it: an event (`/e/#<event id>`), a friend code (`/hi/#spdr-…`), a My Code QR read by the Camera (`/add/#key=…`). What follows the `#` never reaches GitHub; `link.js` reads it in the browser to build the "Open in Spooder" button. These pages load nothing from another site and aren't indexed. `link.js` accepts only the link shapes the app writes (`EventLink.swift`, `FriendCode.swift`), so change them together |
| `/.well-known/apple-app-site-association` | Tells iOS that links to `/e/`, `/hi/` and `/add/` open the app (team `68YJM579JA`, bundle `com.spooder.ios`). `.nojekyll` is what makes GitHub Pages serve the dot-folder; don't remove it |

The site is in its TestFlight phase. "Request a TestFlight invite" on `/`, `/e/`, `/hi/` and `/add/` emails nick@spooder.app. At the App Store release, replace those links and the beta wording on those pages, `/about/`, `/privacy/` and `/terms/`.

The privacy policy's section on the Site describes the link pages; keep the two in step.

Shared styling lives in `styles.css`. Brand tokens (colors, the system font, the web motif) mirror `Palette.swift` and `SpooderBrand.swift` in the app repo. Every page's footer carries the legal name "Spooder LLC" and the contact link.
