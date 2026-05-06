# Sajiri Gokak — AI Engineer Portfolio

A modern, recruiter-friendly portfolio showcasing AI projects, built with **React 19**, **Tailwind CSS**, and **shadcn/ui**.

![Portfolio preview](public/sajiri-photo.png)

---

## ✨ What's inside

- **Hero** with focus areas
- **About** + how-I-work principles
- **AI Projects** (AI Wellness Coach · Medi Query-X · Movie Recommendation System) — each opens an in-app modal with full project details (no external links)
- **Skills & Stack** grouped by category + animated marquee
- **Experience** timeline
- **Education**
- **Job Fit** — JD-to-experience mapping for AI Engineer roles
- **Contact** with email / LinkedIn / GitHub
- **Resume download** built-in

Fully static — no backend required. All content lives in `src/mock.js` for easy editing.

---

## 🚀 Run locally

### Prerequisites
- Node.js 18+ (recommended: 20)
- Yarn (or npm)

### Install & start
```bash
yarn install
yarn start
```
Open http://localhost:3000

### Build for production
```bash
yarn build
```
Output goes to `build/` — deploy this folder anywhere.

---

## 📝 Editing content

All text, projects, skills, experience, education, and contact info live in **one file**:

```
src/mock.js
```

Update this file to change anything on the site — no other files need touching.

To update your photo: replace `public/sajiri-photo.png` (keep the same filename or update `photoUrl` in `mock.js`).

To update your resume: replace `public/Sajiri_Gokak_Resume.docx` (or update `resumeUrl` in `mock.js`).

---

## 🌍 Deploy to Vercel (recommended — easiest)

1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import your GitHub repo
4. Vercel auto-detects Create React App — just click **Deploy**
5. Done! You'll get a live URL like `sajiri-portfolio.vercel.app`

**Or via CLI:**
```bash
npm i -g vercel
vercel
```
Follow the prompts. Vercel will build and deploy.

---

## 📄 Deploy to GitHub Pages

1. Add to `package.json`:
   ```json
   "homepage": "https://<your-username>.github.io/<repo-name>"
   ```

2. Install gh-pages:
   ```bash
   yarn add -D gh-pages
   ```

3. Add to `package.json` scripts:
   ```json
   "predeploy": "yarn build",
   "deploy": "gh-pages -d build"
   ```

4. Deploy:
   ```bash
   yarn deploy
   ```

5. Enable GitHub Pages in your repo settings → Pages → Source: `gh-pages` branch.

---

## 🌐 Deploy to Netlify

1. Push to GitHub
2. Go to https://app.netlify.com → "Add new site" → Import from Git
3. Build command: `yarn build`
4. Publish directory: `build`
5. Deploy

---

## 🎨 Tech stack

- React 19
- React Router DOM 7
- Tailwind CSS 3
- shadcn/ui (Radix primitives)
- lucide-react (icons)
- Fraunces + Inter + JetBrains Mono (Google Fonts)
- CRACO (build tooling)

---

## 📁 Project structure

```
├── public/
│   ├── index.html
│   ├── sajiri-photo.png
│   └── Sajiri_Gokak_Resume.docx
├── src/
│   ├── components/         # All section components + ui/ (shadcn)
│   ├── pages/Portfolio.jsx # Main page assembly
│   ├── hooks/use-toast.js
│   ├── lib/utils.js
│   ├── mock.js             # ← All content lives here
│   ├── App.js
│   ├── App.css
│   └── index.css           # Theme + fonts
├── tailwind.config.js
├── craco.config.js
├── postcss.config.js
├── jsconfig.json
├── components.json         # shadcn config
└── package.json
```

---

## 📜 License

Personal portfolio — feel free to use as a template, attribution appreciated.

Built with care · 2025
