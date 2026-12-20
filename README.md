# Heel & Toe Children's Charity: website concept

Plain HTML, CSS and JavaScript. No build step, no cookies, no tracking. Works on GitHub Pages (Settings > Pages > deploy from branch).

## Updating things (no code skills needed)
- **News:** open `data/news.js` on GitHub, click the pencil, copy a block, paste it at the top, change the words, then "Commit changes". Posts with a `body` get their own page automatically.
- **Appeal progress bar:** open `data/appeal.js`, change `raised: null` to the amount raised (for example `raised: 12500`) and commit. While it says null the bar stays hidden.
- **Photos:** upload to `assets/img/` and use the file name in `data/news.js`.

## To finish before launch (needs the charity)
- Check the therapy descriptions, the "Why a pool?" list and the news dates.
- Confirm cost, referral and where sessions are held on the For parents page.
- Real photos of children (with consent), the team and sessions. A large version of the logo.
- Trustee names, and a contact form service if wanted (the form currently opens the visitor's email app).
- Set the real web address in the social share tags and sitemap, then point heelandtoe.org.uk at the new site and redirect old addresses (see REDIRECTS.md).

## The pictures at the top of the home page
Edit `data/slides.js`. Copy a block to add a slide, delete one to remove it, move them to reorder. Slides can be a photo or a coloured message card (for example "Run for us"). Use landscape photos, and only photos you have permission to use.

Note: the two child photos on the home page (hero-laugh.jpg, hero-walk.jpg) are free Unsplash stock photos (Mieke Campbell and wang binghua) used as holding images. Swap them for the charity's own photos, with consent, when you have them.
The running and cake-stall photos are free stock photos too (Unsplash and Pexels). Replace them with the charity's own photos when you have them.

This preview is set to stay out of Google (noindex and a robots.txt block). Remove both before any real launch.
