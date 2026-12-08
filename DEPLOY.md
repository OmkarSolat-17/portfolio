# 🚀 Deploy Guide — Omkar's Portfolio v2

## Step 1 — Upload the files
Copy these into your `portfolio` repo (the GitHub Pages repo):

| File / folder | Action |
|---|---|
| `index.html` | **overwrite** |
| `style.css` | **overwrite** |
| `script.js` | **overwrite** |
| `assets/certs/` (6 placeholder PDFs) | **upload** — then replace with real certs (Step 2) |
| `assets/og-banner.png` | **upload** — social-share banner |

⚠️ **Do NOT delete the existing `assets/` folder** — your real `assets/profile.jpg`
and `assets/Omkar_Solat_Resume.pdf` live there and the site links to them.

Local-only: `preview.html` (single-file test page — gitignored, never upload it).

## Step 2 — Certificates
The site links to `assets/certs/…`. Placeholder PDFs are included so nothing 404s —
**overwrite each one with your real certificate** (keep the filename):

| Card | File in `assets/certs/` |
|---|---|
| IBM AI Engineering | `ibm-ai-engineering.pdf` |
| Machine Learning Specialization | `ml-specialization.pdf` |
| Microsoft Azure AI | `azure-ai.pdf` |
| MLOps Deployment | `mlops-deployment.pdf` |
| Google AI Essentials | `google-ai-essentials.pdf` |
| CodeAlpha AI/ML Internship | `codealpha-internship.pdf` |

**Official credential link stronger than a PDF?** Replace the card's `href` in `index.html`
with your Credly/Coursera URL. Drive PDFs: set sharing to *Anyone with the link → Viewer* first.

## Step 3 — Résumé
All résumé buttons point to `assets/Omkar_Solat_Resume.pdf`, which already exists in your repo.
Renamed it? Update the 3 links (search `Omkar_Solat_Resume` in `index.html`).

## Step 4 — Commit & verify
1. Commit + push → GitHub Pages redeploys (~1 min)
2. Open `https://omkarsolat-17.github.io/portfolio/` in a private window
3. Click every certificate card + résumé button — each should open a real document
4. Paste the site URL into a WhatsApp/LinkedIn draft — the OG banner should unfurl
5. Check the GitHub stat cards render in About (they need internet; they hide themselves if the service is down)
6. Check mobile view (chips stay draggable by touch)

## What's wired in already
- ✅ **Live demo buttons** — Vaani → `vaani-voice-learning-assistant.vercel.app`, MargDarshak-AI → `marg-darshak-ai.vercel.app` (auto-pulled from your repo homepages)
- ✅ **OG banner** — `assets/og-banner.png`, linked in `og:image` + `twitter:*` meta tags
- ✅ **GitHub stats cards** — same services/theme as your profile README (tokyonight)
- ✅ **Writing section** — MyBloggy + LeetCode-Daily + a "coming soon" deep-dives card

## Optional — custom domain (e.g. `omkarsolat.dev`)
1. Buy the domain (Namecheap/Cloudflare/GoDaddy — ~₹800–1200/yr for `.dev`/`.me`)
2. In the `portfolio` repo: **Settings → Pages → Custom domain** → enter it → Save
   (this creates a `CNAME` file in the repo automatically)
3. At your DNS provider add:
   - `A` records for the apex domain → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record `www` → `omkarsolat-17.github.io`
4. Wait for DNS check to pass, then tick **Enforce HTTPS**
5. Update `og:url` / `canonical` in `index.html` to the new domain

## Future upgrade ideas
- Real posts in the Writing "coming soon" card when you publish deep-dives
- A guestbook or contact form (Formspree/Google Forms) if you want structured inquiries
- Lighthouse pass for a final performance polish
## Git — this zip builds on your real repo history
The `.git` folder here is a **full clone of your GitHub repo** — all 8 of your commits
are preserved — with this upgrade added on top as new commits (tagged `v3.0`).

Push it normally — **no force needed**:
```bash
cd omkar-portfolio-v2
git push origin main --tags
```
Your repo keeps its history; the new commits land on top. Pages redeploys automatically.

Highlights of what this update adds (see commit messages for details):
- Ask-Omkar AI chat widget · ⌘K command palette · case-study modals
- Light/dark theme · ringed-planet hero · contact form · live LeetCode card
- 404 page · SEO (robots + sitemap) · hero preload · optimized OG banner
