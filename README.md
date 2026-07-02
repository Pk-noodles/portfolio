# Phahkawn — Personal Portfolio Website

A premium, modern, and responsive personal portfolio website designed for biotechnology graduates, research assistants, and aspiring biomedical scientists. Built with clean HTML, CSS, and JavaScript — optimized for recruiters, ATS systems, and scientific professionals.

![Portfolio Preview](assets/images/profile-placeholder.svg)

---

## Project Overview

This portfolio showcases scientific expertise, laboratory experience, research projects, certifications, and academic achievements through an elegant glassmorphism design with smooth animations, dark/light mode, and recruiter-focused layout.

**Live Demo:** Deploy to GitHub Pages, Netlify, or Vercel (see [Deployment](#deployment) below).

---

## Features

- **Hero Section** — Typing animation, Particle.js background, floating profile image, CTA buttons
- **About Me** — Animated statistics counters (projects, internships, certifications, CGPA)
- **Skills** — Animated progress bars for laboratory, biotech, software, and soft skills
- **Experience** — Responsive vertical timeline with glassmorphism cards
- **Research Projects** — Hover effects, tool tags, report/GitHub links
- **Education** — Timeline design with graduation status
- **Certifications** — Grid of credential cards
- **Publications & Conferences** — Optional research contributions section
- **Contact Form** — EmailJS integration with mailto fallback
- **Dark / Light Mode** — Persistent theme toggle with localStorage
- **Sticky Navigation** — Active section highlighting on scroll
- **Scroll Progress Bar** — Visual page scroll indicator
- **Back to Top Button** — Smooth scroll to hero
- **Loading Screen** — Branded page load animation
- **AOS Animations** — Smooth reveal on scroll
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Accessibility** — WCAG-friendly focus states, ARIA labels, reduced motion support
- **Fully Responsive** — Mobile-first design for all screen sizes

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Markup | HTML5 |
| Styling | CSS3 (Custom Properties, Glassmorphism, Flexbox, Grid) |
| Scripting | Vanilla JavaScript (ES6+) |
| Framework | Bootstrap 5.3 |
| Icons | Bootstrap Icons |
| Fonts | Google Fonts (Poppins, Inter) |
| Animations | AOS (Animate On Scroll) |
| Hero Effects | Particle.js |
| Contact Form | EmailJS |
| Deployment | GitHub Pages / Netlify / Vercel |

---

## Folder Structure

```
portfolio/
├── index.html              # Main HTML file (all sections)
├── css/
│   └── style.css           # All styles, themes, responsive rules
├── js/
│   └── script.js           # Theme, particles, typing, scroll, form logic
├── assets/
│   ├── images/             # Profile photo, project images
│   │   └── profile-placeholder.svg
│   ├── resume/             # ATS-friendly PDF resume
│   │   └── Phahkawn_Resume.pdf  (add your file)
│   ├── certificates/       # Certification images/PDFs
│   └── icons/
│       └── favicon.svg
└── README.md
```

---

## Installation Guide

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)
- Git (for deployment)

### Local Development

1. **Clone or download** the project:

   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Serve locally** using one of these methods:

   **Option A — Python (built-in):**
   ```bash
   python3 -m http.server 8000
   ```

   **Option B — Node.js (npx):**
   ```bash
   npx serve .
   ```

   **Option C — VS Code Live Server extension:**
   Right-click `index.html` → "Open with Live Server"

3. **Open in browser:** `http://localhost:8000`

> **Note:** Particle.js and some CDN resources require a local server or internet connection.

---

## Customization Instructions

### 1. Personal Information

Edit `index.html` and replace placeholder values:

| Placeholder | Location |
|-------------|----------|
| Name, email, phone | Hero, Contact, Footer sections |
| Social links | `href` attributes (LinkedIn, ResearchGate, GitHub) |
| University name | Education section |
| Location | Contact section |

### 2. Profile Image

Replace `assets/images/profile-placeholder.svg` with your photo:

```html
<img src="assets/images/your-photo.jpg" alt="Phahkawn - Biotechnology Graduate" ...>
```

Recommended: 560×560px, JPG or WebP, optimized for web.

### 3. Resume (ATS-Friendly)

Add your PDF resume to:

```
assets/resume/Phahkawn_Resume.pdf
```

**ATS Tips:**
- Use a clean, single-column PDF layout
- Avoid tables, graphics, and complex formatting
- Include standard section headings (Experience, Education, Skills)
- Use standard fonts (Arial, Calibri, Times New Roman)

### 4. EmailJS Contact Form

1. Create a free account at [EmailJS](https://www.emailjs.com/)
2. Set up an email service and template
3. Update credentials in `js/script.js`:

```javascript
const CONFIG = {
  emailjs: {
    publicKey: 'your_public_key',
    serviceId: 'your_service_id',
    templateId: 'your_template_id'
  },
  // ...
};
```

Until configured, the form falls back to opening your default email client.

### 5. Typing Animation Titles

Edit the `typingTitles` array in `js/script.js`:

```javascript
typingTitles: [
  'Biotechnology Graduate',
  'Your Custom Title',
  // ...
]
```

### 6. Color Palette

Modify CSS variables in `css/style.css`:

```css
:root {
  --primary: #10B981;
  --accent: #8B5CF6;
  --bg: #FFFFFF;
  /* ... */
}
```

### 7. SEO & Social Sharing

Update meta tags in `<head>` of `index.html`:

- `<title>` and `<meta name="description">`
- Open Graph tags (`og:title`, `og:description`, `og:url`, `og:image`)
- JSON-LD structured data script
- `<link rel="canonical">`

### 8. Statistics & Skills

- **Stats:** Update `data-target` values on `.stat-number` elements
- **Skills:** Adjust progress bar `data-width` percentages and skill names in HTML

---

## Deployment

### GitHub Pages

1. Push the `portfolio` folder to a GitHub repository
2. Go to **Settings → Pages**
3. Source: **Deploy from branch**
4. Branch: `main` / folder: `/` (or `/docs` if using docs folder)
5. Save — your site will be live at `https://username.github.io/repo-name/`

### Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop the `portfolio` folder, or connect your GitHub repo
3. Build settings: leave empty (static site)
4. Publish directory: `.` (root)
5. Deploy — Netlify provides a custom URL and free SSL

**Via CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=.
```

### Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Framework Preset: **Other**
4. Root Directory: `portfolio` (if nested)
5. Deploy — automatic HTTPS and global CDN

**Via CLI:**
```bash
npm install -g vercel
vercel --prod
```

---

## SEO Features

- Semantic HTML5 structure (`<section>`, `<article>`, `<nav>`, `<footer>`)
- Descriptive page title and meta description
- Open Graph and Twitter Card meta tags
- JSON-LD Person schema (structured data for search engines)
- Canonical URL
- Alt text on images
- Proper heading hierarchy (h1 → h2 → h3)
- Mobile-responsive viewport meta tag
- Fast loading with CDN resources and lazy loading support

---

## Performance Tips

- Replace SVG placeholder with optimized WebP/JPG images
- Minify CSS/JS for production (optional)
- Enable gzip/brotli compression on your host
- Use a CDN for static assets in production
- Keep Particle.js particle count reasonable (default: 60)

---

## Accessibility

- Keyboard-navigable focus states
- ARIA labels on interactive elements
- `prefers-reduced-motion` media query support
- Sufficient color contrast in both themes
- Form validation with accessible error messages
- Screen reader friendly live regions (typing text, form status)

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Contact Information

| Field | Value |
|-------|-------|
| **Name** | Phahkawn |
| **Email** | alex@example.com |
| **Phone** | +00 0000000000 |
| **LinkedIn** | [linkedin.com/in/placeholder](https://linkedin.com/in/placeholder) |
| **ResearchGate** | [researchgate.net/profile/placeholder](https://researchgate.net/profile/placeholder) |
| **GitHub** | [github.com/placeholder](https://github.com/placeholder) |

---

## License

This project is open source and available for personal and portfolio use. Feel free to customize and deploy for your own professional presence.

---

**Made with HTML, CSS & JavaScript** — © 2026 Phahkawn
