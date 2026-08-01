# Village Hearth Kitchen

A static React website scaffolded with Vite and TypeScript. This project is optimized for modern static hosting and is compatible with Cloudflare Pages free deployment.

## Architecture

- `src/main.tsx`: application entry point
- `src/App.tsx`: top-level layout, page composition, and runtime configuration setup
- `src/components/*`: reusable UI sections
  - `Header` / `Footer`
  - `Hero`, `Specials`, `About`, `Menu`, `Testimonials`, `Contact`
- `src/site-config.json`: centralized content and menu configuration for easy updates
- `src/config.ts`: typed configuration wrapper for the app
- `src/styles.css`: village-inspired styling and responsive layout
- `vite.config.ts`: Vite build configuration
- `tsconfig.json`: TypeScript configuration

## Configuration

All website text, navigation, menu items, contact details, rates, and media references are defined in `src/site-config.json`. Edit that file to update titles, subtitles, section content, menu prices, address, and map links without changing component code.

## Local development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the site in your browser at `http://localhost:4173`

## Build and preview

Build the production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deploy to Cloudflare Pages

Cloudflare Pages supports static front-end frameworks like Vite out of the box.

1. Push this repository to GitHub.
2. Open the Cloudflare dashboard and create a new Pages project.
3. Connect your GitHub repository.
4. Set the build command to:
   - `npm install && npm run build`
5. Set the build output directory to:
   - `dist`
6. Save and deploy.

Cloudflare Pages free tier includes automatic builds, HTTPS, and global CDN delivery.

## Git setup

This repository was initialized as a Git repository locally. To connect to a remote GitHub repository:

```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```
