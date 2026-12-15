# Landing Page Configuration & Reference Guide

Project folder: `/Users/mac/.gemini/antigravity/scratch/social-links-landing`

---

## 1. Local Preview URLs

- **Landing Page:** `http://127.0.0.1:4173/index.html`
- **Visual Configurator (Edit Links Without Code):** `http://127.0.0.1:4173/customize.html`

If the local server ever stops after a restart, run this command in Terminal to start it again:

```bash
python3 -m http.server 4173 --bind 127.0.0.1 --directory /Users/mac/.gemini/antigravity/scratch/social-links-landing
```

---

## 2. Where Every Link Lives (`config.js`)

All links and text are controlled in one file: **`config.js`**.

1. **Profile (`profile`)**
   - `name`: Your channel/brand name (`THE MAN MANUAL`)
   - `handle`: `@theman_manual`
   - `bio`: Short description under your handle
   - `avatarUrl`: Optional image path like `"assets/avatar.jpg"` (leave `""` for initials)

2. **Top Circular Social Buttons (`quickSocials`)** — *the 3 round icon buttons under your bio*
   ```js
   quickSocials: [
     {
       enabled: true,
       type: "youtube",
       label: "YouTube Channel",
       url: "https://www.youtube.com/@yourhandle?sub_confirmation=1",
     },
     {
       enabled: true,
       type: "instagram",
       label: "Instagram",
       url: "https://www.instagram.com/theman_manual/",
     },
     {
       enabled: true,
       type: "email",
       label: "Email",
       url: "mailto:you@yourdomain.com",
     },
   ]
   ```
   - Set `enabled: false` on any icon you want to hide.
   - For email, keep `mailto:` in front (e.g. `mailto:you@gmail.com`).
   - You can also edit these visually in **`customize.html`** under **Top Circular Social Buttons**.

3. **Featured YouTube Video Card (`featuredVideo`)**
   - `url`: Any YouTube video URL (`https://youtu.be/...` or `https://www.youtube.com/watch?v=...`)
   - `title`, `description`, `ctaText` (`Watch on YouTube`)

4. **Extra Link Categories (`linkGroups`)** — *for additional YouTube videos, PDFs, Google Forms, etc.*
   - `type: "youtube"` — YouTube video or playlist link (opens YouTube app on mobile)
   - `type: "pdf"` — Google Drive / hosted PDF URL, or local file like `"assets/guide.pdf"` with `download: true`
   - `type: "form"` — Google Form / survey / consultation link
   - `type: "website"` / `"whatsapp"` / `"telegram"` / `"calendar"` / `"link"`

---

## 3. Theme Colors (`styles.css`)

- **Background (Cream):** `#F5F0E6`
- **Text, Borders & Secondary Ink (Cobalt Blue):** `#1B3B8B`
- **Action / Pressing Buttons & Badges (Saffron):** `#FF9933`

*(Note: If Safari caches an old `config.js`, bump the `?v=...` number in `index.html` or press `Option + Command + R` in Safari.)*

---

## 4. Publishing for Instagram Bio (Free Hosting)

1. Drag and drop `/Users/mac/.gemini/antigravity/scratch/social-links-landing` onto **Netlify Drop** (`https://app.netlify.com/drop`), **Cloudflare Pages**, **GitHub Pages**, or **Vercel**.
2. Copy the live `https://...` URL and paste it into **Instagram → Edit Profile → Links**.
3. **Dynamic Reel/Story Links:** Point any Instagram Story/Reel to a different YouTube video without redeploying:
   ```text
   https://your-live-domain.com/?v=YOUTUBE_VIDEO_ID&title=Custom+Video+Title
   ```
