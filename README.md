<<<<<<< HEAD
# Prajkta Rajesh Humane — Personal Portfolio

A modern, dark-themed, responsive personal portfolio built with **React**, **Vite**, **Framer Motion**, **Lucide React**, and custom CSS.

## Features

- **Dark Purple / Blue Gradient Aesthetic** with glassmorphic cards, subtle grid texture, and animated aurora orbs.
- **Interactive Canvas Particle Background** with subtle mouse constellation effects (respects `prefers-reduced-motion`).
- **Smooth Page Loader & Scroll Progress Bar** powered by Framer Motion.
- **Responsive Sticky Navbar** with active section tracking, animated pill indicator, and mobile drawer menu.
- **Animated Hero Section** with masked text-reveal typography, rotating role subtitle, glowing CTA buttons, and a 3D tilt-interactive `developer.js` code card.
- **About Me Section** with personal introduction, Bento highlight grid, and 4-phase learning timeline.
- **Filterable Skills Section** (`All`, `Languages`, `Frontend`) featuring spotlight hover cards and scroll-triggered progress bars for **C, C++, HTML, CSS, JavaScript, and React**.
- **Interactive Projects Showcase** featuring:
  - **Calculator Application** with a live working mini-calculator preview.
  - **Weather Application** with an interactive multi-city UI preview.
  - **Project Details Modal** with features, learnings, tech stack, and GitHub links.
- **Contact Section** with click-to-copy email, social links, client-side validated contact form, success state, and email app handoff.
- **Footer** with quick links, social links, copyright notice, and smooth Back to Top button.

## Folder Structure

```text
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── AnimatedBackground.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageLoader.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── ProjectPreview.jsx
│   │   ├── Projects.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── styles/
│   │   ├── components.css
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Run Locally in VS Code

1. Open the `portfolio` folder in **VS Code** (`File -> Open Folder...`).
2. Open the integrated terminal (`Ctrl + \`` on Windows/Linux or `Cmd + \`` on macOS).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the URL shown in the terminal (default: `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Customize Your Details

Update all personal links and content from one single file: **`src/data/portfolioData.js`**:
- Replace `email` with your real email address.
- Replace `socials.github`, `socials.linkedin`, and `socials.twitter` with your profile URLs.
- Replace each project's `githubUrl` with your actual repository URLs.
- To connect the contact form to a real email service, integrate [Formspree](https://formspree.io/) or [EmailJS](https://www.emailjs.com/) inside `handleSubmit` in `src/components/Contact.jsx`.
=======
# Portfolio
>>>>>>> f1b079d54b24fe4d1207c50e3fdf969b535ba845
