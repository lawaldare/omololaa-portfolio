# Omolola Akintunde — Product & UI/UX Designer Portfolio

A clean, modern, and fully responsive portfolio website built for **Omolola Akintunde**, a Junior Product Designer and UI/UX Designer based in Osogbo, Nigeria. The portfolio showcases her product design methodology, featured UI/UX case studies, professional experience, and certifications.

**Live site:** https://omolola-portfolio-teal.vercel.app/

---

## Design

This is a full rebuild of the portfolio using dependency-free, hand-written CSS and vanilla JavaScript — there is no CSS or JavaScript framework and no build step.

- **Typography:** Fraunces (display serif) paired with Plus Jakarta Sans (body text).
- **Palette:** A warm paper palette with a `#B04A24` accent.
- **Sections:** Hero, Selected Work, Capabilities/Skills, Experience timeline, and Education & Certifications.

---

## Sections

- **Hero:** Introduces Omolola as a Product & UI/UX Designer and links to her work, experience, and contact details.
- **Selected Work:** Featured Behance case studies — **GetMeal** and **FindMyCoach** — with custom-crafted interactive UI preview cards, domain-specific colour palettes, and component mockups.
- **Capabilities / Skills:** Core competencies across Product & UX Design, Interface & Visual Systems, Collaboration & Delivery, and Tools & Workflow.
- **Experience:** A structured timeline of professional roles.
- **Education & Certifications:** Academic credentials and certifications alongside the experience timeline.

---

## Download CV

The site's **Download CV** button links to `./Omolola_Akintunde_CV.pdf`. That file is kept in the repository root as `Omolola_Akintunde_CV.pdf`, so the download works from the deployed site once this branch is merged.

---

## Run it locally

This is a static site with no build step.

1. Open `index.html` directly in a modern browser, or
2. Serve the folder from the repository root, for example:

   ```bash
   python3 -m http.server
   ```

   Then open the address shown by the server (usually http://localhost:8000).

---

## Project structure

```text
├── index.html                  # Main semantic HTML5 structure
├── css/
│   └── styles.css              # Hand-written CSS
├── js/
│   └── app.js                  # Vanilla JavaScript: navigation, smooth scroll & scroll-spy
├── Omolola_Akintunde_CV.pdf   # CV linked from the site's Download CV button
└── README.md                   # Project documentation
```
