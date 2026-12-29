# SixM website (deployable static)

Standalone public-website version of SixM: English-first, red/black,
FiveM-style flow. Plain HTML/CSS/JS, no build step, no external
dependencies — deploy the folder as-is to Cloudflare Pages, Netlify,
Vercel or GitHub Pages.

Pages: `index.html` (hero + Download Launcher + interactive launcher
preview with first-run game-folder check), `download.html` (steps,
requirements, honest "installer coming soon" — no fake download),
`servers.html`, `create-server.html`, `docs.html`, `updates.html`
(changelog + Stable/Canary channels, rendered from the hosted update
manifests in `updates/stable.json` / `updates/canary.json` that the
launcher auto-updater will read), `404.html`.
SEO: per-page title/meta/canonical/OG/Twitter, JSON-LD
(WebSite/SoftwareApplication/HowTo), `robots.txt`, `sitemap.xml`,
SVG favicon + OG image. Canonical URLs use the `https://sixm.example`
placeholder — replace with the real domain before deploying.

Publishing + Google indexing steps, domain notes and honest ranking
expectations: see [PUBLISHING.md](PUBLISHING.md).

Local preview: `python3 -m http.server 3617` in this folder.
