# HJMH Website

This repository contains the existing nursery website as exported Webflow HTML and a Next.js app for future React development.

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Next.js starter page links to the existing site at `/legacy/index.html`.

The original HTML pages and `assets/` remain at the repository root. The `predev` and `prebuild` scripts copy them into the ignored `public/legacy/` directory so their pages, styles, and scripts continue to work while they are migrated. Edit the original files, not the generated copy.

To create a production build and run it locally:

```bash
npm run build
npm start
```