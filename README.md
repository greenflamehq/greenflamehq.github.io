# greenflame website

The static website for [greenflame](https://github.com/greenflamehq/greenflame),
published with GitHub Pages at <https://getgreenflame.com>.

The homepage is `index.html` with `home.css` and `home.js`. The user guide lives in
`guide.html` and shares `style.css` with the 404 page; `guide.css` contains the
reference-page layout. All three pages share the daylight header in `header.css`; its
markup is repeated in each page, and `node downloads.test.mjs` checks that the copies
match.

The guide documents greenflame's capture modes, annotation editing, tools, CLI, and
configuration. Check behavior against the application's README and annotation schema
when updating it. Run `node guide.test.mjs` and preview the contents navigation,
tables, and code examples at desktop and phone widths before publishing. The guide
needs JavaScript only to refresh the header's download link.

Edit the files, then push to `main` to publish an update.
No build step is required. `greenflame.png` is the existing application logo.
The masthead uses the flame path from the application logo. `downloads.js`
refreshes the version and direct installer/portable links from the newest
published GitHub release (including pre-releases). The verified links in HTML
remain available without JavaScript or if the API fails; refresh that fallback
when updating the site. Run `node downloads.test.mjs` to check this behavior.

The homepage places the interactive 5-example slideshow directly beneath the download
links inside a greenflame capture frame. Any app interface shown on the site must match
the app: colors come from its `ui_palette.h` and toolbar placement from
`toolbar_placement` (8 collapsed annotation tools plus cursor, pin, and help). The
slideshow switches with CSS-only radio buttons; `home.js` progressively adds prev/next
buttons, arrow-key navigation, and phone link sharing.

The homepage examples are five fictional screens annotated by a real greenflame build.
`usecases/scenes.mjs` holds the screens and `usecases/<name>.json` the annotations. To
regenerate `assets/usecases/*.png`, run
`node usecases/build.mjs <path-to-greenflame.exe> [name ...]`; this needs Chrome
(set `CHROME` if it is not in the default location). `webapp` also
creates the two pictures for the three steps, using `webapp-steps.json`. Run
`node home.test.mjs` after changing the homepage.

The approved brand accent is `#77ca00`. The Jost regular and
bold fonts are self-hosted; their license is in `OFL-Jost.txt`.

GitHub Pages serves the root of `main`. The custom domain is configured in the
repository's Pages settings. Rebel manages the domain and its DNS.

Keep `CNAME` set to `getgreenflame.com`. The Rebel DNS configuration is:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | greenflamehq.github.io |

The GitHub domain-verification TXT record must also remain in place. GitHub
manages the HTTPS certificate; no separate certificate purchase is needed.

Design studies, icon explorations, and the Afterimage experiment are preserved on the `codex/design-studies` branch. They are not deployed from `main`.
