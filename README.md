[![Shaista Salam · Full-stack developer in Kochi, India](public/images/og-image.png)](https://shaista-salam.netlify.app/)

# Personal portfolio

[Visit the portfolio](https://shaista-salam.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/shaista-7z/) · [GitHub](https://github.com/shaista-salam)

I built this single-page portfolio to share my projects, the tools I use and the services I offer. Visitors can explore my work, download my résumé and contact me about internships or freelance projects.

The main engineering challenge was keeping the page readable when JavaScript loads slowly or fails. The production build sends the portfolio content as HTML. React then adds the interactive menu, animations and contact form.

## Features

- Responsive layouts with five WebP portrait sizes so the browser can choose an image for the screen.
- Project cards, skills and services populated from separate [data files](src/data).
- A [downloadable résumé](public/documents/Shaista-Salam-Resume.pdf), a Formspree contact form and a direct email link.
- Motion animations and smooth scrolling with Lenis. The [scroll component](src/components/SmoothScroll.jsx) respects the system’s reduced-motion preference.
- A canonical URL, Open Graph preview and ProfilePage structured data in [index.html](index.html), plus a [sitemap](public/sitemap.xml) and [robots.txt](public/robots.txt).

## Run locally

Use Node.js 22.13 or a newer compatible LTS release with npm.

```sh
git clone https://github.com/shaista-salam/personal--portfolio.git
cd personal--portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production version, stop the development server and run these commands.

```sh
npm run lint
npm run build
npm run preview
```

The preview serves the prerendered files from `dist/`. To test the fallback, disable JavaScript and reload the preview. The name, introduction and project descriptions should remain visible.

> **Contact form** — The form sends messages to my Formspree account. If you fork this project, replace `formEndpoint` in [Contact.jsx](src/sections/Contact.jsx) before submitting a test message.

## How rendering works

1. **Build the client.** Vite bundles the React application and Tailwind CSS, then writes the production files to `dist/`.
2. **Generate the HTML.** [prerender.mjs](scripts/prerender.mjs) builds a temporary server bundle of [App.jsx](src/App.jsx), renders it with React’s `renderToString` and inserts the markup into `dist/index.html`. The build checks for exactly one H1 containing my name.
3. **Attach interactions.** [main.jsx](src/main.jsx) uses `hydrateRoot` when the page already contains markup. In development, it uses `createRoot` for the empty root element.
4. **Enable motion.** Once React mounts, the app sets `data-app-ready`. The [stylesheet](src/index.css) keeps prerendered content visible while the app is waiting to start.

Netlify serves the resulting static files. The temporary server bundle is removed after the build.

## Project structure

| Location | Contents |
| --- | --- |
| [src/sections](src/sections) | Hero, About, Skills, Projects, Services and Contact |
| [src/components](src/components) | Navigation, footer, project cards, headings and scrolling |
| [src/data](src/data) | Project, skill and service entries |
| [public](public) | Images, résumé, favicon and crawler files |
| [scripts](scripts) | Build-time HTML generation and heading check |

## Lighthouse results

These scores come from two local production preview runs in Chrome DevTools. They reflect the build tested at the time and may vary by device, network and deployment.

| Test | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 94 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Deploy on Netlify

Connect the repository, set the build command to `npm run build` and publish the `dist` directory. The npm script runs both Vite and the prerendering step.

For a personal fork, update the author details, résumé, social links, verification file and contact endpoint. Replace the site URL in `index.html`, `public/sitemap.xml` and `public/robots.txt`. Update the heading check in `scripts/prerender.mjs` to match the new author.

---

Built by [Shaista Salam](https://github.com/shaista-salam) · [Get in touch](https://shaista-salam.netlify.app/#contact)
