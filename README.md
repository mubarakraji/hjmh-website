# HJMH Website

This repository contains the original Webflow template export and its new HJMH Innovations website, built with Next.js, React and TypeScript.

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

The existing exported HTML pages and Webflow assets remain at the repository root and can still be viewed under `/legacy/`. The `predev` and `prebuild` scripts copy them into the ignored `public/legacy/` directory.

Images in `public/images/` are illustrative Pexels stock photographs, not completed HJMH projects. Replace them with approved company photography before presenting the website as a portfolio of actual work. The supplied HJMH logo is at `public/logo.png`.

To create a production build and run it locally:

```bash
npm run build
npm start
```