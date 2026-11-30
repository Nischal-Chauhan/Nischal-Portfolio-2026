# Nischal Chauhan — AI & Python Developer Portfolio

A modern, responsive personal developer portfolio for **Nischal Chauhan**, an AI & Python Developer based in Ahmedabad, Gujarat, India. Built with clean **HTML5**, **CSS3**, and **Vanilla JavaScript**, featuring a dark theme with electric blue and purple gradients, subtle glassmorphism, and an interactive futuristic `NC` monogram.

## Live Demo

- **Vercel Deployment:** [https://nischal-portfolio-2026.vercel.app/](https://nischal-portfolio-2026.vercel.app/)

---

## Features

- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile viewports with a sticky navbar and accessible mobile navigation drawer.
- **Interactive Futuristic `NC` Monogram:**
  - Layered blue and purple ambient breathing glow.
  - Rotating orbital rings, staggered pulsing neural network nodes, and flowing light along geometric connections.
  - Smooth mouse-responsive 3D tilt, SVG parallax, and cursor-tracking glow on desktop.
  - Automatic CSS animations on touch devices without hover dependency.
- **Portfolio Sections:**
  - **About Me** — Background in Machine Learning, Python, and Linux deployment.
  - **Technical Skills** — Grouped by Programming Languages, AI/ML & Data, Backend & Web Servers, and DevOps/Cloud/OS.
  - **Featured Projects** — *Student Performance Prediction* (linked to GitHub), *Face Recognition Attendance System*, and *Safety Hazard Detection*.
  - **Professional Experience** — *Swaraa Tech Solutions* (July 2025 – Present).
  - **Education** — *B.Tech in Machine Learning & AI* (Silver Oak University) and *Diploma in Engineering* (Khyati School of Engineering — GTU).
  - **Certifications** — ISRO, MNIT Jaipur workshops, and technical credentials.
  - **Contact & Footer** — Direct email link, one-click copy email button, and social links.
- **Resume Download:** Direct download support for `assets/resume/Nischal_Chauhan_Resume.pdf`.
- **Accessibility & Performance:** Semantic HTML landmarks, keyboard-friendly navigation, `IntersectionObserver` scroll-reveal animations, and full `prefers-reduced-motion` support.

---

## Tech Stack

- **Markup:** HTML5 (Semantic, SEO & Open Graph metadata)
- **Styling:** CSS3 (Modular stylesheets, CSS Custom Properties, Flexbox/Grid, Keyframe Animations)
- **Interactivity:** Vanilla JavaScript (ES Modules, `IntersectionObserver`, `requestAnimationFrame` pointer tilt)
- **Dependencies:** None (zero frameworks, zero build step)

---

## Project Structure

```text
Nischal-Portfolio-2026/
├── .gitignore
├── README.md
├── index.html
├── assets/
│   ├── images/
│   │   └── README.txt
│   └── resume/
│       ├── Nischal_Chauhan_Resume.pdf
│       └── README.txt
├── css/
│   ├── base.css
│   ├── components.css
│   ├── sections.css
│   └── variables.css
└── js/
    ├── animations.js
    ├── main.js
    └── navigation.js
```

---

## Local Setup

Because the site uses ES modules (`<script type="module" src="js/main.js">`), serve the folder over a local HTTP server rather than opening `index.html` via `file://`.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Nischal-Chauhan/Nischal-Portfolio-2026.git
   cd Nischal-Portfolio-2026
   ```

2. **Start a local static server** (using Python, Node, or VS Code Live Server):
   ```bash
   python -m http.server 8080
   ```

3. **Open in your browser:**
   Navigate to `http://localhost:8080`.

---

## Deployment on Vercel

This is a static site with no build step required:

1. Push your repository to GitHub.
2. Log in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import `Nischal-Chauhan/Nischal-Portfolio-2026`.
4. Keep the default static settings:
   - **Framework Preset:** Other
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.` *(root)*
5. Click **Deploy** and update the **Live Demo** link at the top of this README with your generated Vercel URL.

---

## Links & Contact

- **GitHub:** [https://github.com/Nischal-Chauhan](https://github.com/Nischal-Chauhan)
- **LinkedIn:** [https://www.linkedin.com/in/nischal-chauhan](https://www.linkedin.com/in/nischal-chauhan)
- **Featured Repository:** [Student Performance Prediction](https://github.com/Nischal-Chauhan/Student-Performance-Prediction)
- **Email:** chauhannischal311@gmail.com
