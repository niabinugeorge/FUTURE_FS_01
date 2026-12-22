# Nia | Portfolio Website

A responsive personal portfolio built with React and Vite, with dark and light mode and a working contact form.

**Live site:** https://future-fs-01-kappa-eosin.vercel.app

![Screenshot](./screenshot.png)

## Features

- Responsive layout for mobile and desktop
- Dark and light mode, saved between visits
- Projects, skills, education and contact sections
- Contact form that emails me through Formspree
- Accessible: keyboard navigation, skip link, visible focus, reduced-motion support
- SEO basics: meta tags, Open Graph tags, semantic HTML, robots.txt

## Tech Stack

React, Vite, CSS (custom properties), Formspree

## Getting Started

```bash
git clone https://github.com/niabinugeorge/FUTURE_FS_01
cd YOUR-REPO
npm install
cp .env.example .env      # on Windows PowerShell: copy .env.example .env
npm run dev
```

Then add your Formspree endpoint to `.env`.

## Environment Variables

| Name | Description |
|------|-------------|
| `VITE_FORM_ENDPOINT` | Your Formspree form URL, e.g. `https://formspree.io/f/xwlbowgo` |

## Deployment

Deployed on Vercel:

1. Push the repo to GitHub
2. Import it at vercel.com (Vite is detected automatically)
3. Add `VITE_FORM_ENDPOINT` under Project Settings > Environment Variables
4. Deploy

## Project Structure

```
src/
  App.jsx     # page sections and contact form
  data.js     # content: projects, skills, education, links
  hooks.js    # theme, scroll reveal, active nav link
  App.css     # component styles
  index.css   # theme tokens and reset
public/
  robots.txt
```

## What I Learned

Building accessible, responsive layouts in React, managing theme state, and connecting a form to an email service.