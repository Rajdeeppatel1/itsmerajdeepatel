# Rajdeep Patel — Portfolio

Interactive developer portfolio for **Rajdeep Patel** — AI/ML Engineer, Founder & Lead Developer at **SYGNIFIX**, **Google Student Ambassador 2026**, **Google Cloud Arcade Facilitator**, and **Miro Meetup Ambassador** based in Bhopal, India.

---

## Features

- **Interactive Visual Layers**
  - **White Particles Background (React Bits)**: 3D twinkling white particle field rendered on the dark theme below the Hero section (`src/components/Particles.jsx`). Automatically disabled in Light Theme and masked behind the Hero section.
  - **SwarmCursor Overlay (React Bits)**: WebGL2 liquid particle swarm tracking cursor movement and pouring around hovered links and buttons (`src/components/SwarmCursor.jsx`), paired with the 32px animated **GTA 6 Night Drive** pointer cursor.
  - **Draggable 3D Spider-Man Theme Toggle**: Interactive pull-to-toggle Spider-Man switch in the header that switches cleanly between **Dark Theme** (Iron Man hero backdrop + White Particles) and **Light Theme** (Spider-Man hero backdrop).
  - **Interactive 3D Rubik's Cube**: Draggable multi-face role showcase in the Experience section.

- **Ask Rajdeep AI Assistant (`/api/chat` + Offline Brain)**
  - Hover-expandable floating robot launcher (`Ask Rajdeep 🤖`) opening a conversational assistant powered by **Google Gemini (`gemini-2.5-flash`)** via a server-side proxy (`api/chat.js`) so `GEMINI_API_KEY` stays strictly on the server.
  - Includes a built-in client-side fallback engine (`js/assistant.js`) with quick-jump portfolio actions and recruiter/internship/collaboration briefs when offline or without an API key.

- **Selected Projects Bento Grid (`#projects`)**
  - **SkillNav — Inclusive Career Navigator** (`React`, `FastAPI`, `Gemini AI`, `WCAG 2.1 AA`)
  - **SYGNIFIX Technologies** (`React`, `TypeScript`, `GSAP`)
  - **Accento — Regional Dialects & Voice AI** (`React`, `FastAPI`, `Sarvam AI`, `Tailwind CSS`)
  - **workob.in** (`React`, `TypeScript`, `Three.js`, `Tailwind CSS`)
  - **AnnaSetu — Smart Food Waste Management** (`React`, `Vite`, `Food Rescue`)
  - **Rajdeep Tech Education** (`HTML5`, `Multi-Page`, `AI & Coding`)
  - **SentiCheck** (`Python`, `HuggingFace API`, `JS`)
  - **Amplify Music** (`HTML5`, `CSS3`, `Web Audio`)
  - **Sygnifix YouTube** (`Content`, `Tutorials`, `AI & Code`)

- **Events Hosted, Meetups & Speaking Gallery (`#highlights`)**
  - Filterable bento gallery (`All`, `Speaking`, `Meetups`, `Events`) with multi-photo Lightbox viewer, thumbnail strip, keyboard navigation (`←`, `→`, `Esc`), and mobile swipe support.
  - Showcases **Miro Community Meetup #01** (La Pino'z, Bhopal), **Miro Community Meetup #02** (Burger King, Bhopal — 60+ registrations, 40+ attendees, 30+ new Miro accounts), and Speaking sessions.

- **Curated Background Music Player (`#sound`)**
  - Plays and loops a custom segment (`0:24`–`0:50`) of `/audio/theme-song.mp3` lazily on user click with smooth fade-in/out and mobile autoplay compatibility.

- **Performance, Responsiveness & Security**
  - Verified across mobile (`360px`, `390px`), tablet (`768px`), laptop (`1024px`), and desktop (`1440px`) viewports with zero horizontal overflow or floating-element overlaps.
  - Non-blocking deferred external fonts/stylesheets, preloaded Hero LCP portrait, lazy code-split React WebGL overlays (`58.06 kB` initial JS entry), and native Scroll/IntersectionObserver fallbacks if CDNs are unavailable.
  - Hardened with Content Security Policy (`index.html`), `vercel.json` HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS), and structured SEO (`JSON-LD`, Open Graph, `robots.txt`, `sitemap.xml`).

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Markup & Styling** | HTML5, Vanilla CSS3 (`style.css`), Responsive Grid & Flexbox, Custom CSS Variables |
| **Core Logic** | Vanilla ES Modules (`js/main.js`, `js/scroll.js`, `js/gallery.js`, `js/assistant.js`) |
| **Interactive Components** | React `19.2`, React DOM `19.2`, React Bits (`Particles`, `SwarmCursor`), Three.js `0.184` |
| **Motion & Scrolling** | GSAP `3.12.2` + `ScrollTrigger`, Lenis `1.0.19` (with native smooth scroll fallback) |
| **AI Assistant Backend** | Node.js / Vercel Serverless Function (`api/chat.js`), Google Gemini API (`gemini-2.5-flash`) |
| **Build & Tooling** | Vite `8.0`, `@vitejs/plugin-react`, TypeScript `6.0`, Tailwind CSS `4.3`, ESLint `10.3` |
| **Deployment** | Vercel (`vercel.json` headers & `/api/chat` serverless route) |

---

## Project Structure

```text
portfolio/
├── api/
│   └── chat.js                 # Server-side Gemini proxy (/api/chat) with validation & CORS/header guards
├── js/
│   ├── assistant.js            # Ask Rajdeep UI, formatted renderer & offline fallback knowledge engine
│   ├── gallery.js              # Highlights/Meetups/Speaking bento grid, filters & multi-photo lightbox
│   ├── main.js                 # App bootstrap, deferred CSS, lazy Particles/SwarmCursor mounts, music & UI toggles
│   └── scroll.js               # Lenis + GSAP ScrollTrigger orchestration with native browser fallbacks
├── public/
│   ├── audio/
│   │   └── theme-song.mp3      # Background audio track (played from 0:24 to 0:50)
│   ├── images/gallery/         # Meetup & speaking photographs
│   ├── marvel_bg.jpg           # Hero theme split backdrop
│   ├── rajdeep_3d_avatar.png   # Hero avatar & OG preview
│   ├── spiderman-3d.png        # Hanging theme switch graphic
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Particles.jsx / .css    # React Bits WebGL2 white particles dark-theme background
│   │   └── SwarmCursor.jsx / .css  # React Bits WebGL2 SwarmCursor overlay
│   ├── particles-bg-mount.jsx  # Theme-aware white Particles wrapper
│   └── swarm-cursor-mount.jsx  # Theme-aware SwarmCursor wrapper
├── index.html                  # Main portfolio page, CSP, SEO meta & JSON-LD structured data
├── style.css                   # Theme tokens, layout, responsive breakpoints & animations
├── vite.config.ts              # Vite config + dev/preview middleware for /api/chat & security headers
├── vercel.json                 # Production HTTP security headers
└── package.json
```

---

## Getting Started (How to Use)

### 1. Prerequisites
- **Node.js** `>= 18`
- **npm** `>= 9`

### 2. Install Dependencies
```bash
git clone https://github.com/Rajdeeppatel1/itsmerajdeepatel.git
cd itsmerajdeepatel
npm install
```

### 3. Configure Environment Variables (Optional for Live Gemini AI)
Create a `.env` file in the project root (already ignored by `.gitignore` — **never commit `.env`**):
```env
GEMINI_API_KEY=your_google_gemini_api_key
```
> If `GEMINI_API_KEY` is not set, `Ask Rajdeep` automatically uses its built-in client-side fallback engine (`js/assistant.js`).

### 4. Run Locally
```bash
npm run dev
```
Starts the Vite development server at **http://localhost:3000/** with HMR and local `/api/chat` proxy middleware enabled.

### 5. Build & Preview Production Bundle
```bash
npm run build
npm run preview
```
Outputs the production static bundle into `dist/`.

---

## Customization Guide

- **Hero, About, Experience, Projects, Certifications, Contact**: Edit the sections directly in `index.html`.
- **Events Hosted, Meetups & Speaking Gallery**: Add photos to `public/images/gallery/` and register/edit cards in `js/gallery.js` (`galleryItems`).
- **Background Music Segment**: Replace `public/audio/theme-song.mp3` and adjust `SEGMENT_START` / `SEGMENT_END` (in seconds) inside `setupMusicToggle()` in `js/main.js`.
- **Ask Rajdeep Knowledge Base**: Update `PORTFOLIO_SYSTEM_INSTRUCTION` in `api/chat.js` and `portfolioData` / `matchResponse()` in `js/assistant.js`.
- **Background Particles & Swarm Cursor**: Adjust `<Particles />` props in `src/particles-bg-mount.jsx` and `<SwarmCursor />` props in `src/swarm-cursor-mount.jsx`.

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository into **Vercel** (framework preset: `Vite`, build command: `npm run build`, output directory: `dist`).
3. Add `GEMINI_API_KEY` under **Project Settings -> Environment Variables** so `/api/chat` runs securely in production.

---

## Contact

- **Email**: `patelrajdeep537@gmail.com`
- **GitHub**: [@Rajdeeppatel1](https://github.com/Rajdeeppatel1)
- **LinkedIn**: [Rajdeep Patel](https://www.linkedin.com/in/rajdeep-patel-b80b85341)
- **X (Twitter)**: [@Rajdeep5085348](https://x.com/Rajdeep5085348)
- **YouTube**: [@sygnifix](https://youtube.com/@sygnifix)
