# Instagram Bio Multi-Purpose Link Hub

A fast, mobile-first landing page you can put directly in your **Instagram bio**. Visitors see categorized action links for **YouTube videos**, **PDF guides**, **Google Forms**, **booking/calendar links**, and **community channels** in one clean place.

## Features

- **Organized by Purpose (`linkGroups`)**: Group your links into clear sections like **YouTube Videos**, **Free PDFs & Guides**, **Forms & Inquiries**, and **Community & Other Links** — with optional category filter pills at the top.
- **Smart YouTube Deep-Linking**:
  - Top **Featured YouTube Video** spotlight with thumbnail preview and optional inline playback.
  - Any link in `linkGroups` with `type: "youtube"` (or `"video"`) pointing to a specific YouTube video automatically shows a compact thumbnail and attempts to open the **YouTube app** on mobile (`youtube://` on iOS, `intent://` on Android) with a safe HTTPS fallback.
- **PDF & File Support (`type: "pdf"` / `"download"`)**:
  - Works with Google Drive / Dropbox / hosted PDF URLs, or local files placed in this folder (e.g., `"assets/checklist.pdf"` with `download: true`).
- **Google Forms & Surveys (`type: "form"`)**:
  - Dedicated form cards and badges for Q&A submissions, feedback forms, or consultation inquiries.
- **Instagram In-App Browser Helper**: Detects Instagram, Facebook, and TikTok embedded browsers (testable locally via `?inapp=1`) and displays a helpful tip bar.
- **Dynamic Story / Reel Override (`?v=...`)**: Keep your main bio link permanent while linking specific Reels or Stories to different YouTube videos:
  ```text
  https://yourdomain.com/?v=VIDEO_ID&title=Custom+Headline
  ```
- **Visual Configurator (`customize.html`)**: Open `customize.html` in a browser to add/reorder categories and links visually and export an updated `config.js`.

## Quick Setup

1. Open `customize.html` in any browser (or edit `config.js` directly).
2. Set your profile name, Instagram handle, featured YouTube video URL, and your link groups (YouTube videos, PDF links, Google Form URLs, etc.).
3. Save the generated `config.js` into this folder.
4. Preview `index.html` locally (or test `?inapp=1` / `?cat=pdfs` / `?v=VIDEO_ID`).

## Free Hosting Options

Because there is no backend or build step, you can publish this folder for free in under 2 minutes on:

- **Netlify Drop**: Drag and drop this folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Cloudflare Pages**: Upload the folder or connect a GitHub repo in Cloudflare Dashboard → Pages.
- **GitHub Pages**: Push the files to a GitHub repository and enable Pages from the `main` branch.
- **Vercel**: Run `vercel` in this folder or import the repo from GitHub.

Then copy your live URL (e.g. `https://yourname.netlify.app`) into **Instagram → Edit Profile → Links**.
