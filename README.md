# Raj Saketh Adithya Rao — Personal Portfolio

A modern, responsive personal portfolio website built with clean semantic HTML5, modular CSS3, and vanilla JavaScript. Designed to showcase full-stack web development, AI/LLM projects, technical skills, education, leadership experience, and accomplishments.

## Folder Structure

```text
.
├── .gitignore
├── README.md
├── index.html
├── assets/
│   ├── docs/               # Place resume PDF here (optional)
│   └── images/             # Profile photo & project thumbnails
│       └── profile-avatar.svg
├── css/
│   ├── variables.css       # Design tokens, colors, typography, spacing
│   ├── base.css            # Reset, base typography, utilities
│   ├── layout.css          # Header, grid systems, sections, footer
│   ├── components.css      # Cards, buttons, badges, timeline, form
│   └── animations.css      # Scroll reveal & subtle motion effects
└── js/
    ├── data.js             # Structured portfolio data (projects, skills, etc.)
    ├── theme.js            # Light / Dark theme toggle with persistence
    └── main.js             # Navigation, filtering, copy-to-clipboard, reveal
```

## Features

- **Responsive Design**: Mobile-first layout that adapts cleanly from phones to wide desktops.
- **Dark & Light Theme**: System-aware theme toggle persisted in `localStorage`.
- **Modular Architecture**: Separated CSS layers and data-driven JavaScript rendering.
- **Interactive UI**: Skill category filtering, mobile navigation drawer, scroll-spy active links, and one-click email copy.
- **Zero Build Step**: Ready to deploy directly on GitHub Pages, Netlify, or Vercel.

## Customization

1. **Profile Photo**: Add your headshot as `assets/images/profile.jpg` (or update the `src` in `index.html`). If not present, it gracefully falls back to `assets/images/profile-avatar.svg`.
2. **Content Updates**: Edit `js/data.js` to update projects, skills, achievements, or links.
3. **Resume Download**: Place your PDF resume in `assets/docs/Raj_Saketh_Resume.pdf` and update the link in `index.html`.

## Deploying to GitHub Pages

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/SakethAdithya/portfolio.git
git push -u origin main
```

Then enable **Settings → Pages → Deploy from branch (`main` / root)** in your GitHub repository.
