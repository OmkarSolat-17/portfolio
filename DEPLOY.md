# 🚀 Deploy Guide — Omkar's Portfolio v3

> **Good news: there are NO placeholders left.** Your résumé, photo and all six
> certificates in this package are the real files (verified). This guide covers
> the one-command deploy, the single optional API key, and the post-deploy checklist.

## Step 1 — Publish (one command)
This package is a **full git clone of your GitHub repo** — all 8 of your commits
are preserved, with the v3 upgrade added on top (tagged `v3.0`).

```bash
cd omkar-portfolio-v2
git push origin main --tags
```

No force flag, nothing overwritten — the new commits simply land on top and
GitHub Pages redeploys automatically (~1 min).

> Prefer the web-UI route? Upload `index.html`, `style.css`, `script.js`,
> `404.html`, `robots.txt`, `sitemap.xml`, `README.md`, `DEPLOY.md` and the
> `assets/` folder instead — same result. (`preview.html` is a local-only test
> file and is gitignored — never upload it.)

## Step 2 — The ONE optional API: contact form (Web3Forms)
The contact form **works right now** in fallback mode (opens the visitor's mail
app, pre-filled). For instant in-page delivery to your inbox:

1. Go to **web3forms.com** → enter your email → receive a free access key (~60 seconds)
2. In `script.js`, find the contact-form section and change:
   ```js
   const KEY = "";   →   const KEY = "your-key-here";
   ```

That's the **only** key/account in the entire site. The Ask-Omkar AI chatbot,
⌘K palette, certificates, theme and stats all run with zero cloud services.

## Step 3 — Already done for you (nothing to replace)
| Item | Status |
|---|---|
| `assets/Omkar_Solat_Resume.pdf` | ✅ your real résumé |
| `assets/profile.jpg` | ✅ your real photo |
| Azure AI + CodeAlpha cert cards | ✅ open the real PDFs from `assets/certs/` |
| ML Spec / IBM / Google AI Essentials / MLOps cards | ✅ open your verified Google Drive links |
| `assets/og-banner.jpg` | ✅ optimized 96 KB social banner (meta tags updated) |
| `robots.txt` + `sitemap.xml` | ✅ SEO ready for GitHub Pages |
| `404.html` | ✅ served automatically on broken links |
| LeetCode card | ✅ live API on the deployed site; shows cached stats offline |

Optional (someday, not required): swap the 4 Drive links for official Credly /
Coursera credential URLs if you get them.

## Step 4 — Verify after deploy
1. Open `https://omkarsolat-17.github.io/portfolio/` in a private window
2. Click every certificate card + résumé button — each opens a real document
3. Submit the contact form (mail app opens → that's fallback mode; add the
   Web3Forms key for instant delivery)
4. Try `Ctrl/⌘ + K` (palette) → search "trishul" → Enter opens the case study
5. Chat with the 🤖 widget · toggle the theme (circular reveal) · drag skill
   chips around the planet · Konami code: ↑ ↑ ↓ ↓ ← → ← → B A
6. GitHub + LeetCode stat cards render in About (LeetCode = live data here)
7. Visit a broken URL like `/xyz` — the custom 404 appears
8. Paste the site URL into a WhatsApp/LinkedIn draft — OG banner unfurls
9. Check mobile view (chips stay draggable by touch)

## Optional — custom domain (e.g. `omkarsolat.dev`)
1. Buy the domain (Namecheap/Cloudflare/GoDaddy — ~₹800–1200/yr for `.dev`/`.me`)
2. Repo **Settings → Pages → Custom domain** → enter it → Save (creates a `CNAME` file)
3. At your DNS provider add:
   - `A` records (apex) → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record `www` → `omkarsolat-17.github.io`
4. Wait for the DNS check, tick **Enforce HTTPS**
5. Update `og:url` / `canonical` / `sitemap.xml` to the new domain

## Future upgrade ideas
- Testimonials (2–3 short quotes — biggest credibility win)
- Demo GIF/video for Trishul UGV or Vaani in the featured cards
- Lighthouse pass on the live site for a final performance polish
