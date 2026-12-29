# PRD: My Portfolio (HTML, CSS, JavaScript only)

## 0. My details (fill this in before building)
- Name: Soumyadip Maiti
- One line about me: 1st year AI/ML student who loves building cool stuff with my mind and AI agents
- About me: I'm Soumyadip, a 1st year AI/ML student. I love building cool things by pairing my own ideas with AI agents. I'm learning how every line works as I build.
- Skills (only ones I can explain): HTML, CSS, JavaScript
- Certificates (use these exact titles):
  1. Ultimate Web Development Course 2026 - Build Modern Websites (English), CodeWithHarry, 26 Dec 2026, ID CWH-THE-ULTIMATE-WEB-DEV-COURSE-YUG5PIW9, file `assets/web-dev-certificate.pdf`
  2. AI Tools & Claude Workshop, be10X, 17 Dec 2026, file `assets/ai-workshop-certificate.pdf`
- Projects (2 to 4): name, what it does, what I did, live link, GitHub link, screenshot
- Email: soumyadipmaiti76@gmail.com
- GitHub: https://github.com/soumyadipmaiti-svg
- LinkedIn: https://www.linkedin.com/in/soumyadip-maiti-66820642b
- My photo (well lit, plain background):

## 1. Goal
A one-page portfolio that shows who I am and what I have built, for internships, hackathons and freelance work.
A visitor should understand who I am within 5 seconds.

## 2. Rules for the AI agent
1. Use only HTML, CSS and vanilla JavaScript. No frameworks, libraries or build tools.
2. Only 3 code files: `index.html`, `style.css`, `script.js`, plus an `assets/` folder.
3. Maximum lines: HTML 120, CSS 180, JS 40. Readable formatting, no minifying.
4. If something can be done in 10 lines, never use 100. If CSS can do it, do not use JS.
5. Add a short plain-English comment above every block.
6. Never invent projects, skills, numbers or testimonials. Use clear placeholders.
7. Build one step at a time. After each step, explain the new code line by line and wait for me.

## 3. Design: "Late-night studio"
The page feels like a real desk at night: one warm light, real depth, physical materials.

**Colors**
| Token | Value | Use |
|---|---|---|
| `--bg` | `#141A33` | page background (deep indigo) |
| `--surface` | `#222B4D` | cards |
| `--text` | `#F2F4FF` | text |
| `--lamp` | `#FFB457` | warm light, main button |
| `--sky` | `#7FD8E8` | links, focus outline |

**Fonts (Google Fonts):** Bricolage Grotesque for headings, Instrument Sans for body.

**Realism**
- One light source: a soft warm glow that follows the mouse.
- Layered shadows (one tight, one wide) so cards look lifted.
- Glass surfaces: `backdrop-filter: blur()` with a thin bright top edge.
- Very faint film grain using an inline SVG noise filter.
- Project cards tilt slightly in 3D toward the mouse.

**Gen Z feel:** huge confident headline, casual honest writing, playful hover states.
**Avoid:** emoji clutter, skill percentage bars, loading screens, autoplay sound, animation on everything.

## 4. Sections (in order)
1. **Nav:** my name and links to Work, About, Contact.
2. **Hero:** large headline, one line about me, photo, "See my work" button.
3. **Work:** project cards with screenshot, description, my role, live and code links. This is the most important section.
4. **About:** short story, skills as simple tags, and my 2 certificates as image cards that open the PDF when clicked.
5. **Now:** 2 or 3 things I am currently learning.
6. **Contact:** email link, GitHub, LinkedIn, resume download.

## 5. Features
- Smooth scrolling (CSS `scroll-behavior`)
- Mouse glow (JS sets 2 CSS variables)
- Card tilt (JS)
- Copy email button (JS)
- Certificate effect: I will give the effect prompt later. Until then, show plain cards.
  - Images: `assets/web-dev-certificate.jpg` and `assets/ai-workshop-certificate.jpg`
  - Give each card the class `certificate`, so the effect only touches these cards
  - Put the effect under a `/* Certificate effect */` comment in CSS (and JS only if needed)
  - Keep it readable, working on touch screens and off for reduced motion
  - Extra budget: 30 lines. If the effect needs more, tell me first.

## 6. Quality checklist
- [ ] Works on a 360px phone screen with no sideways scroll
- [ ] Touch devices work without hover
- [ ] Keyboard focus is visible
- [ ] Respects `prefers-reduced-motion`
- [ ] Images have alt text and are under 200 KB each
- [ ] Every link works
- [ ] Lighthouse scores above 90
- [ ] I can explain every line

## 7. Build steps (paste one prompt at a time)
1. "Read PRD.md. Ask me for any missing details. Do not write code yet."
2. "Build only `index.html` with semantic tags. Explain each line."
3. "Add `style.css`: color variables, fonts and mobile-first layout. Explain each line."
4. "Add the realism effects in CSS: shadows, glass, grain. Explain each one."
5. "Add `script.js`: mouse glow, card tilt, copy email. Explain each line."
6. "Check the quality checklist. List failures, then fix them with the smallest change."
7. "Quiz me with 10 questions about my code."
8. "Help me put it online with GitHub Pages."

## 8. How to learn from each step
- Change one value (a color, a size) and see what happens.
- Delete one line, reload, then undo.
- Use browser DevTools (F12) to inspect elements.
- Save each working step with a Git commit.
