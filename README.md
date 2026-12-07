# Janavi Mirundha S A — Developer Portfolio

Personal portfolio website for **Janavi Mirundha S A** (AIML Undergraduate & Full-Stack Developer at Sri Eshwar College of Engineering), built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Tech Stack
- **Framework:** React 19 + Vite 6 + TypeScript
- **Styling:** Tailwind CSS v4 (dark obsidian/violet editorial theme)
- **Motion:** Framer Motion (with `MotionConfig reducedMotion="user"` accessibility support)
- **Icons:** Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Content & Adding Verified Links
All portfolio content lives in one typed configuration file:
- `src/data/portfolio.ts`

To add verified external URLs later:
1. Open `src/data/portfolio.ts`.
2. Replace `url: null` under `PORTFOLIO_PROFILE.socials.github` and `PORTFOLIO_PROFILE.socials.linkedin` with your actual profile URLs.
3. Replace `githubUrl: null` on each project in `PROJECTS_DATA` with the actual repository URL.
4. Replace `url: null` on each entry in `CODING_PROFILES_DATA` with your actual SkillRack, HackerRank, and LeetCode profile URLs.

## Optional Contact Form Backend Relay
By default, submitting the contact form validates all fields and opens a pre-filled `mailto:` draft to `janavimirundha.sa2024aiml@sece.ac.in` (with a copy-to-clipboard fallback).
If you want direct background form delivery (e.g., via Formspree or Web3Forms):
1. Create a `.env` file (or add an Environment Variable in Vercel):
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
   ```
2. Redeploy.

## Deploying Updates to Vercel
1. Push changes to your GitHub repository (`git add . && git commit -m "Update portfolio" && git push`) — Vercel automatically triggers a production rebuild if connected to GitHub.
2. Or deploy manually with Vercel CLI:
   ```bash
   npx vercel --prod
   ```
