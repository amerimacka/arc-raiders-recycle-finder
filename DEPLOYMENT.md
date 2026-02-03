# Deployment Guide

This guide covers GitHub push, Vercel deploy, domain connection, and AdSense activation.

## 1) GitHub Push
1. Initialize git (only if needed):
   - `git init`
2. Create a repo on GitHub and copy its HTTPS URL.
3. Add the remote:
   - `git remote add origin https://github.com/<your-username>/<your-repo>.git`
4. Stage and commit changes:
   - `git add .`
   - `git commit -m "Prepare for deploy and AdSense"`
5. Push to GitHub:
   - `git branch -M main`
   - `git push -u origin main`

## 2) Vercel Deploy
1. Go to Vercel and click **New Project**.
2. Import the GitHub repository.
3. Use default build settings:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output: `.next`
4. Click **Deploy**.

## 3) Connect a Custom Domain
1. In Vercel, open your project.
2. Go to **Settings → Domains**.
3. Add your domain and follow the DNS instructions.
4. Once the domain is active, update:
   - `public/sitemap.xml`
   - `public/robots.txt`
   Replace `https://example.com` with your real domain.
5. Redeploy after updating those files.

## 4) AdSense Activation (Optional)
AdSense is disabled by default unless you set `NEXT_PUBLIC_ADSENSE_CLIENT`.

1. Create an AdSense account and add your domain.
2. Get your publisher ID (looks like `ca-pub-xxxxxxxxxxxxxxx`).
3. In Vercel, go to **Settings → Environment Variables**.
4. Add:
   - `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-xxxxxxxxxxxxxxx`
   - Apply to Production (and Preview if desired).
5. Create an ad unit in AdSense and copy the **ad slot** ID.
6. Update the placeholder in:
   - `src/app/item/[id]/page.tsx`
   - Replace `slot="0000000000"` with your real ad slot.
7. Redeploy your project.

## 5) Verify
- Visit `/about`, `/contact`, `/privacy`, and `/terms`.
- Confirm `https://<your-domain>/sitemap.xml` and `https://<your-domain>/robots.txt` work.
- If AdSense is enabled, confirm ads appear on item detail pages.
