# Pushkar Pandey · Portfolio

A VS Code-styled personal portfolio built with React, Vite and TypeScript.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs static files to dist/
npm run preview    # serve the production build locally
```

## Edit content

All text lives in `src/data.ts` (profile, about, experience, highlights, skills, education).
Files shown in the sidebar are defined in `src/files.tsx`.

## Deploy

Pushing to `main` builds and publishes the site to GitHub Pages via `.github/workflows/deploy.yml`.

### Netlify (alternative)

Either drag the `dist/` folder onto https://app.netlify.com/drop, or connect the
GitHub repo in Netlify. `netlify.toml` already sets the build command and publish folder.

## Keyboard shortcuts

- `Ctrl/Cmd + P` go to file
- `Ctrl/Cmd + \`` toggle the terminal (try `help`)
- `Ctrl/Cmd + B` toggle the sidebar
