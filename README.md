# HJMH Website

This repository contains the original Webflow template export and its new HJMH Innovations website, built with Next.js, React and TypeScript.

The live App Router pages reuse the original template stylesheet and layout patterns, with HJMH brand colours, Tailwind CSS utilities and GSAP/ScrollTrigger motion. The reveal and count-up effects respect the visitor's reduced-motion preference.

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the HJMH website.

## Pages

- `/` - Home
- `/about` - About HJMH
- `/services` - Service catalogue and FAQs
- `/services/digital-printing`
- `/services/large-format-printing`
- `/services/corporate-stationery`
- `/services/signage`
- `/services/branded-merchandise`
- `/services/promotional-materials`
- `/contact` - Contact and office location

The portfolio and privacy policy are intentionally not published yet: the brief says to wait for genuine project photography and an approved policy. Phone, WhatsApp and email details have not been supplied, so none are fabricated or linked.

The original Webflow export is organised under `legacy-template/` and can still be viewed under `/legacy/`. The `predev` and `prebuild` scripts copy its HTML pages and assets into the ignored `public/legacy/` directory. The live HJMH routes are implemented under `app/`; `app/page.tsx` is the home route (`/`).

Images in `public/images/` are illustrative Pexels stock photographs, not completed HJMH projects. Replace them with approved company photography before presenting the website as a portfolio of actual work. The supplied HJMH logo is at `public/logo.png`.

To create a production build and run it locally:

```bash
npm run build
npm start
```