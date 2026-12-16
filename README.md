# Assignment 04: Links Website

A three-page website (Home, About, Contact) built for the Saylani IT Training LMS (Modern Web Application Development). It demonstrates every common type of HTML link: internal page links, an external link opening in a new tab, a `mailto:` email link, a `tel:` phone link, and in-page anchor links — all connected by a shared navigation menu.

## Features

- `index.html`, `about.html`, and `contact.html` connected by a nav menu on every page
- Home page with heading, paragraph, and links to About and Contact
- About and Contact pages with heading, paragraph, and a link back Home
- External [Google](https://www.google.com) link opening in a new tab (`target="_blank"`, `rel="noopener noreferrer"`)
- `mailto:` link to hassaan2980@gmail.com and a `tel:` phone link
- In-page anchor links (`href="#explore"`, `href="#my-skills"`, `href="#contact-details"`) with smooth scrolling
- JavaScript: active nav highlighting, smooth scroll, automatic footer year
- Contact page extras: copy-email button and a form with JS validation + success message (no backend)
- Fully responsive, sticky header, professional modern UI

## Tech Stack

- HTML5
- CSS3 (`style.css`)
- Vanilla JavaScript (`script.js`)
- No build step — static site, ready for Vercel (root serves `index.html`)

## How to Run

Open `index.html` directly in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Assignment Requirements Checklist

- [x] Three pages: `index.html`, `about.html`, `contact.html`, connected by a nav menu on all pages
- [x] Home: heading, paragraph, links to About and Contact
- [x] About & Contact: heading, paragraph, link back Home
- [x] External Google link opening in a new tab with `rel="noopener noreferrer"`
- [x] `mailto:` link to hassaan2980@gmail.com
- [x] `tel:` phone link
- [x] In-page anchor link with matching `id` and `href="#..."`
- [x] All links working; responsive UI with interactive JS features

## Author

**Hassaan Mahmood** — Karachi, Pakistan
SMIT (Saylani Mass IT Training), Modern Web Application Development, Batch 23
GitHub: [Hassaan-Mahmood](https://github.com/Hassaan-Mahmood) · LinkedIn: [hassaan-mahmood007](https://www.linkedin.com/in/hassaan-mahmood007/)
