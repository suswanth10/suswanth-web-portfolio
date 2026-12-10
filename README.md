# Suswanth portfolio

Static site: HTML, CSS and vanilla JavaScript. No build step.

## Before you deploy
1. Get a free access key at https://web3forms.com (enter your email, the key is sent to you). It powers the contact form.
2. Fill in your details: `CONTACT_EMAIL=you@example.com WEB3FORMS_KEY=your-key ./personalize.sh`
3. Add `assets/friendfolio.png`, a desktop screenshot of your FriendFolio site.
4. Once you have a live domain, set `og:image` in index.html to the full URL (e.g. `https://yourdomain.com/og.png`).

## Deploy on Cloudflare Pages
Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick this repo.
Framework preset: None. Build command: leave empty. Build output directory: `/` (or leave blank).
Every push to `main` redeploys automatically.

## Review the claims
The process, "every site includes" list and FAQ describe how you work. Edit anything that isn't true for you in index.html.
