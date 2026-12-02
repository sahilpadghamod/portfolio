# Sahil Padghamod — Portfolio

An Apple-inspired portfolio built with plain HTML, CSS and JavaScript, with light and dark themes.

## Structure

```
portfolio/
├── index.html        Page layout and sections
├── css/styles.css    All styling (theme colors at the top)
├── js/data.js        ← YOUR CONTENT: projects, videos, skills, services, testimonials, blog
├── js/main.js        Animations and interactivity
└── assets/
    ├── images/       Put screenshots and your profile photo here
    └── resume.pdf    Add your resume with this exact name
```

## How to update content

1. **Projects:** edit the `projects` list in `js/data.js`. Put screenshots in `assets/images/` and set `image: "assets/images/your-file.png"`.
2. **Videos:** in `js/data.js`, set `youtubeId` to the code after `watch?v=` in the YouTube link.
   Example: `https://www.youtube.com/watch?v=abc123XYZ` → `youtubeId: "abc123XYZ"`.
   The thumbnail loads automatically. Set `featured: true` on the video you want shown large.
3. **Profile photo:** save it as `assets/images/profile.jpg`. Then in `index.html`, replace
   `<div class="avatar-placeholder" ...>SP</div>` with
   `<img src="assets/images/profile.jpg" alt="Sahil Padghamod">`.
4. **Stats** (projects, views, years): edit the `data-count` numbers in `index.html` (About section).
5. **Resume:** save it as `assets/resume.pdf`.
6. **Hero text and About text:** edit them directly in `index.html`.

## Preview locally

YouTube embeds don't play when the page is opened as a plain file, so run a local server:

```powershell
cd D:\portfolio
python -m http.server 8000
```

Then open http://localhost:8000

## Deploy for free (Netlify, the easiest option)

1. Go to https://app.netlify.com/drop
2. Drag the whole `portfolio` folder onto the page.
3. Your site is live. You can rename the URL in **Site settings**, e.g. `sahilpadghamod.netlify.app`.

Alternative: push the folder to a GitHub repo named `sahilpadghamod.github.io` and enable
GitHub Pages. The site will then be at https://sahilpadghamod.github.io

## Contact form

The form opens the visitor's email app with the message already filled in, so no backend is needed.
To receive messages directly, sign up at https://formspree.io and point the form at your Formspree endpoint.
