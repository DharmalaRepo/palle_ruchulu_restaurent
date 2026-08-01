# Sunset Bistro

A static React website scaffolded with Vite and TypeScript. This project is optimized for modern static hosting and is compatible with Cloudflare Pages free deployment.

## Architecture

- `src/main.tsx`: application entry point
- `src/App.tsx`: top-level layout and page composition
- `src/components/*`: reusable UI sections
  - `Header` / `Footer`
  - `Hero`, `Specials`, `About`, `Menu`, `Testimonials`, `Contact`
- `src/styles.css`: global styling and responsive layout
- `vite.config.ts`: Vite build configuration
- `tsconfig.json`: TypeScript configuration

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

## Notes on LLMs

For generating code, planning architecture, and getting implementation guidance, modern LLMs like OpenAI's GPT-4 or GPT-4.1 are strong choices. If you want the best possible outcome:

- Use a capable model with good code understanding and ability to reason about architecture.
- A paid subscription may be required for access to the latest high-performance models.
- For a free alternative, many providers offer lower-tier or trial access.

If you want, I can also help you extend this website with additional pages, navigation, a CMS, or mobile-first improvements.
