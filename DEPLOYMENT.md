# Deployment Guide — GitHub + Vercel

This guide covers publishing the site from this repository to GitHub and deploying on Vercel (recommended for Vite + React). It includes build settings, environment variables, custom domain setup, and quick checks.

1) Prepare the repository

- Create a GitHub repository and push your project root (`portfolio/`). Example:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

- Ensure `node_modules` is ignored (check `.gitignore`).

2) Vercel setup (recommended)

- Sign in at https://vercel.com and click "New Project" → "Import Git Repository" → select your GitHub repo.

- During import set the following (defaults usually detected):
  - Framework Preset: `Vite` (or `Other`)
  - Build Command: `npm run build`
  - Output Directory: `dist`

- Add the environment variables used by the app (Project Settings → Environment Variables):
  - `VITE_EMAILJS_SERVICE_ID`
  - `VITE_EMAILJS_TEMPLATE_ID`
  - `VITE_EMAILJS_PUBLIC_KEY`

  For each variable, set values for Preview and Production environments as needed.

- Deploy: Vercel will build on push to `main`. Use Preview Deployments for PRs automatically.

3) Custom domain (optional)

- In Vercel Dashboard → Domains, add your domain (e.g., `niharika.dev`).
- Update your DNS provider to point to Vercel as instructed (CNAME or A records). Allow propagation.

4) Local verification

```bash
# install deps
npm ci

# dev server
npm run dev

# production build + preview
npm run build
npm run preview
```

Open `http://localhost:4173` (Vite's preview port) or the URL printed by `npm run preview` to verify the built app.

5) SEO / sitemap / runtime checks

- After deploying, verify:
  - `https://your-domain.com/` serves the app
  - `https://your-domain.com/sitemap.xml` exists and contains your domain
  - Open Graph image and meta tags render on social link previews (use Twitter Card Validator / Facebook Sharing Debugger)

6) Tips for performance & security

- Add the three EmailJS env vars to Vercel rather than embedding them in code.
- Use an image CDN (Unsplash, Cloudinary, Imgix) for production images — preconnect is already added.
- Enable analytics & performance monitoring in Vercel if desired.

7) Rollback & troubleshooting

- If a build fails, view the build logs in Vercel to see npm install or build errors.
- To test environment variables locally, create a `.env` file (do not commit) with the `VITE_` variables and restart the dev server.

If you want, I can also add a minimal `vercel.json` with security/cache headers and automatic redirects. (I will add this now.)
