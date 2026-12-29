# Anusha Kilaru — Portfolio

A responsive, single-page portfolio for software engineering, analytics, and applied AI work.

**Live site:** https://kilarua.github.io/anusha-kilaru-portfolio/

## About

The portfolio presents Anusha's role, skills, selected project concepts, working approach, and contact options in a calm editorial layout. It is built with plain HTML, CSS, and JavaScript and deployed to GitHub Pages through GitHub Actions.

## Highlights

- Responsive navigation and mobile layout
- Accessible project-detail dialogs
- Subtle intersection-based reveal effects
- Reduced-motion support
- EmailJS contact form
- Automated GitHub Pages deployment

## Preview locally

Open `index.html` in a browser, or run a local web server from this directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalize before sharing

The project cards are explicitly marked as sample concepts. Replace them with real work, links, and outcomes before presenting them as completed projects. Update the introduction and approach copy in `index.html` to reflect your own background, and add only skills and experience that are accurate for you.

## Publish with GitHub Pages

The workflow in `.github/workflows/deploy.yml` publishes the site whenever changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already selected.
