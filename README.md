# Tenzin Tshering — Portfolio

A responsive, animated React portfolio built from the supplied CV.

## Requirements
- Node.js 18+ (20+ recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Replace the image placeholders
Put your own images in `public/images/` using these exact filenames:

| File | Use |
|---|---|
| `portrait.jpg` | Your standing portrait photograph |
| `project-rag.jpg` | RAG chatbot screenshot |
| `project-move2fight.jpg` | Move2Fight screenshot |
| `project-eye.jpg` | Eye disease prediction screenshot |
| `project-healthcare.jpg` | Healthcare appointment system screenshot |

The website includes designed fallback placeholders until you add your images.

## PDF CV
The site links to `public/assets/Tenzin_Tshering_CV.pdf`. Replace that file with your latest PDF if you update your CV.

## Personal details to verify before publishing
- Check the CV's project dates and descriptions.
- Confirm the public contact details you want to display.
- Add GitHub and any project/demo links if available.
- Consider removing referee details from any publicly hosted CV PDF.

## Design
Monochrome palette: `#090909`, `#E0E0E0`, `#808080`, `#FFFFFF`.
Animations use Framer Motion and CSS: animated preloader, staggered character-by-character hero reveal, custom cursor with hover states on desktop, parallax mountain/portrait, rotating orbital detail, infinite skills marquee, scroll-triggered section reveals, interactive project cards, skill hover states, animated contact CTA and reading progress bar. The suspended hero badge uses the local `public/tag.glb` model, custom RenderTexture artwork, and a neutral woven MeshLine strap generated from `public/band-neutral.png`. It swings on page load and flips on click or keyboard activation to reveal a QR code containing a vCard with contact details. A persistent monochrome light/dark theme toggle, keyboard-accessible mobile navigation drawer, and skip link round out the responsive experience. The site respects `prefers-reduced-motion`.
