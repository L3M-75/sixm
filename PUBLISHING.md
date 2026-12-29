# Publishing SixM + getting on Google

This folder is a standalone static site (plain HTML/CSS/JS, no build step).
It deploys as-is to GitHub Pages, Netlify, Vercel or Cloudflare Pages.

**Publishing route chosen by the owner (2026-12-29): free, no paid domain
yet.** Public repo `L3M-75/sixm`, GitHub Pages at
<https://l3m-75.github.io/sixm/> (canonical/sitemap/robots already point
there), launcher zip as the v0.1.0 release asset (104,219,479 bytes,
SHA-256 `a93798c3d34b30cc271596ce2c130657ed906bf0ee9d5bf5598edad8d90184b2`;
download buttons and update manifests already point at
`https://github.com/L3M-75/sixm/releases/download/v0.1.0/SixM-Launcher-win-x64.zip`).
`.github/workflows/pages.yml` deploys Pages on push to `main`;
`.github/workflows/release.yml` creates the v0.1.0 release once (delete it
afterwards). A custom domain can be attached later — then replace
`https://l3m-75.github.io/sixm` with the domain everywhere.

> ⚠️ **Name risk to know before spending money:** other live projects already
> use the "SixM" name (e.g. sixm.gg, getsixm.com, sixm.win), and in
> December 2026 Take-Two Interactive filed trademark applications for "SIXM"
> (UK 2026-12-21; US serial 50286541, filed 2026-12-23, awaiting
> examination). That does not automatically block this project, but a public
> launch under this exact name carries real confusion/takedown risk. Decide
> with eyes open; a distinctive name of your own would rank on Google far
> more easily and safely.

## 0. Before deploying: set your real domain

Every canonical/OG/sitemap URL currently uses the placeholder
`https://sixm.example`. Once you own a domain, replace it everywhere:

```sh
cd sixm-website
grep -rl 'sixm.example' . | xargs sed -i 's|https://sixm.example|https://YOUR-DOMAIN|g'
```

Known taken: `sixm.gg`, `sixm.com`, `getsixm.com`, `sixm.win`.
Candidate shapes to check at a registrar (availability/prices change daily —
verify at checkout; .gg is the gaming TLD but pricey, roughly $52/yr at
Porkbun when last checked 2026-12-28; .com/.net are far cheaper):
`playsixm.*`, `sixmrp.*`, `sixmplatform.*`, `sixm-online.*`, `trysixm.*`,
`joinsixm.*` across `.gg/.com/.net/.io/.dev/.app`.
**Buying the domain is the owner's step** (needs his payment method).
Buy it in his own registrar account so he owns it outright.

## 1. Deploy free (pick one)

**Cloudflare Pages (recommended — free, fast, easy custom domain):**
1. Create a free Cloudflare account → Workers & Pages → Create → Pages →
   Upload assets → drag this whole folder in → Deploy.
2. You get a `*.pages.dev` URL immediately.

**Netlify:** app.netlify.com → Add new site → Deploy manually → drag folder.
**GitHub Pages:** put the folder in a repo → Settings → Pages → deploy from
branch root. **Vercel:** import the folder as a static project, no build
command, output directory = root.

## 2. Attach the custom domain

- Cloudflare Pages: project → Custom domains → add your domain; if the
  domain's DNS is on Cloudflare it wires itself, otherwise add the CNAME
  record it shows at your registrar. HTTPS is automatic.
- Netlify/Vercel/GitHub Pages: same idea — add domain in project settings,
  add the DNS record shown, wait for the certificate.
- DNS changes can take minutes to a few hours.

## 3. Google Search Console (this is what puts you on Google)

1. Go to search.google.com/search-console, sign in with the owner's Google
   account (owner step — his account, his verification).
2. Add property → **Domain** → enter the domain → verify by adding the TXT
   record Google shows to the domain's DNS. (Or URL-prefix property +
   HTML-file verification: upload Google's file into this folder, redeploy.)
3. Sitemaps → submit `sitemap.xml`.
4. URL Inspection → enter the homepage URL → **Request indexing**. Repeat
   for `/download.html` and `/create-server.html`.
5. Check Coverage/Pages over the following days; fix any errors it reports.

Also worth doing: Bing Webmaster Tools (can import from Search Console),
and linking the site from YouTube/Discord/GitHub profiles — real links are
what move rankings.

## 4. Realistic Google timeline & expectations

- **Indexing:** after Search Console + sitemap + request-indexing, pages
  typically appear in Google within a few days to ~2 weeks. Nothing can
  force instant inclusion.
- **Ranking for "SixM":** there are already established SixM sites and
  heavy news coverage of the trademark story, so a brand-new site will not
  be #1 immediately. Realistic path: first rank for your exact domain /
  "SixM launcher download" style searches, then climb as links, content and
  traffic grow over weeks–months.
- **Ranking for bare "6M":** extremely competitive (millions of unrelated
  results). Nobody can promise #1 for that; treat it as a long-term bonus,
  not the plan.
- Keep publishing: server spotlights, update posts and docs pages with
  real content help more than any trick. Never buy links or spam — Google
  penalizes it and it can get the domain delisted.


## Update manifests (launcher auto-update)

The site hosts the launcher's update manifests alongside the pages, so the
same deploy that publishes the website publishes update info:

- `updates/stable.json` — Stable channel (default for everyone)
- `updates/canary.json` — Canary channel (early test builds)

The launcher fetches its channel manifest on launch, compares
`latestVersion`, downloads only changed files (`incremental.patches` for
per-version patches, `download.url` for the full package), verifies
`download.sha256`, then applies and restarts. Manifests currently publish **v0.1.0** (2026-12-29): `download.url` =
`downloads/SixM-Launcher-win-x64.zip` (104,219,479 bytes, SHA-256
`a93798c3d34b30cc271596ce2c130657ed906bf0ee9d5bf5598edad8d90184b2`).

**Releasing an update:** upload the new build/patches to your file host,
then edit the channel manifest (version, date, download URL, SHA-256,
size, notes, append to `history`) and redeploy the site. Serve manifests
with a short cache lifetime (or `Cache-Control: no-cache`) so launchers see
new versions promptly; the updates page already fetches with `no-cache`.
Keep old patch files hosted while `minimumSupportedVersion` still allows
those clients to update incrementally.

## 5. Launch checklist

- [ ] Owner picks + buys domain (his account/payment)
- [ ] Replace `sixm.example` placeholder with the real domain
- [ ] Deploy to Cloudflare Pages / Netlify / GitHub Pages / Vercel
- [ ] Attach domain, confirm HTTPS works
- [ ] Search Console: verify, submit sitemap, request indexing
- [ ] Share the link (Discord/YouTube/socials) to seed first traffic
- [x] Real launcher download on `download.html` + home CTA
      (`downloads/SixM-Launcher-win-x64.zip`, v0.1.0) and manifests filled
      in — see hosting note below before deploying

---

# ملخص بالعربي

الموقع جاهز كملفات ثابتة تنشر على استضافة مجانية (Cloudflare Pages أو
Netlify أو GitHub Pages) بدون أي بناء. الخطوات اللي تحتاجك أنت يا برو:
١) تختار دومين وتشتريه بحسابك وبطريقتك (sixm.gg و sixm.com مأخوذة،
وفيه مشاريع ثانية بنفس اسم SixM، وشركة Take-Two سجّلت طلب علامة تجارية
باسم SIXM في ديسمبر 2026 — يعني الاسم فيه مخاطرة ولازم تقرر وانت عارف).
٢) نربط الدومين بالموقع ونستبدل الرابط المؤقت. ٣) تثبّت ملكية الموقع في
Google Search Console بحسابك، وترسل خريطة الموقع وتطلب الفهرسة.
الظهور في قوقل ياخذ عادة أيام إلى أسبوعين بعدها، والتصدر لكلمة SixM
يحتاج وقت وروابط ومحتوى — وكلمة 6M لحالها منافستها شرسة جدًا وما أحد
يقدر يضمن المركز الأول فيها.


## Launcher download hosting (important)

`downloads/SixM-Launcher-win-x64.zip` is **104 MB** — too large for some
static hosts (Cloudflare Pages caps single files at 25 MB; a GitHub repo
rejects files over 100 MB). It works as a relative link when the whole
folder is served as-is, but for public hosting use one of:

1. **GitHub Releases (recommended, free):** create a release tagged
   `v0.1.0` and upload `SixM-Launcher-win-x64.zip` as a release asset
   (assets can be up to 2 GB). Then point the site buttons and
   `updates/*.json` `download.url` at
   `https://github.com/<owner>/<repo>/releases/download/v0.1.0/SixM-Launcher-win-x64.zip`
   and remove the zip from the site folder before deploying.
2. **Object storage / CDN** (Cloudflare R2, etc.) with the same URL swap.

Keep the SHA-256 in `download.html` and the manifests in sync with
whatever file is actually served.
