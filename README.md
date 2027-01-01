# Abhishek Kumar — Portfolio

Personal portfolio for **Abhishek Kumar** (B.Tech CSE Core, Amity University Patna) built with React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Vite.

## Features

- Interactive background-free halftone hero portrait with cursor pixel-push and ripple physics (`Halftone`, `Interactive Pixels`, and `Original` modes)
- Rolling display typography and responsive single-frame desktop hero
- Auto-switching showcase for 11 live project URLs + 2 concepts with clean cropped previews, Mini-UI fallbacks, and live iframe support
- Academic & leadership journey diagram, 16+ orbiting tech toolkit, animated impact map, interactive CV modal, and instant-copy contact footer

## Local Development

```bash
npm install
npm run dev
```

## Type Check & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/abhishekjhax63/<repo-name>.git
git push -u origin main
```

## Deploy on Vercel

1. Import the GitHub repository in Vercel.
2. Vercel auto-detects **Vite** using `vercel.json`:
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. No environment variables or API keys are required for the portfolio build.
