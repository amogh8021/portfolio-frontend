# Amogh Shrivastav · Pixel portfolio

[Play the portfolio](https://portfolio-frontend-delta-tan.vercel.app/) · [Recruiter view](https://portfolio-frontend-delta-tan.vercel.app/recruiter) · [Classic edition](https://portfolio-frontend-delta-tan.vercel.app/classic.html)

I wanted someone looking at my work to be able to break an API, recover it and see why the response changed, all before opening a repository. So I made the projects playable. There are six demos, five skill tabs and eleven stars. You can skip the game and go straight to [my Java résumé](public/resumes/amogh-shrivastav-java-backend.pdf) or [MERN résumé](public/resumes/amogh-shrivastav-mern.pdf).

## Where the idea came from

[Tadeáš Jalovec’s portfolio](https://jalovectadeas.cz/) gave me the idea of a character you could greet and move across the grass. I started with that interaction and asked what the character could do once the visitor scrolled past the opening scene. The answer was to turn the page itself into a level. Each card becomes a platform, and trying a feature earns a star.

## How I think about engineering

I like to start with the moment a system has to make a decision. Two patients want the same slot. A health check fails once. An AI answer sounds plausible, but where did it come from? Those questions shape the examples here.

| Try it | Engineering decision |
| --- | --- |
| [Pulse](https://github.com/amogh8021/Pulse--API-monitoring-and-rate-limiting) · simulate an outage | Distinguish a failed check from an incident using configurable thresholds. |
| [Bookstore](https://github.com/amogh8021/Bookstore) · fill a cart | Keep shopper actions separate from administrative permissions. |
| [Pixel portfolio](docs/) · show platforms | Measure actual element positions so the character can land after a layout change. |
| [PoshanSetu](https://github.com/amogh8021/Poshansetu) · switch roles | Show each role a different workflow. My contributions included JWT access control and React integration with ML services. |
| [ResearchDesk](https://github.com/amogh8021/3idiots_Intelligent_Research_assistant) · reveal a source | Retrieve passages with embeddings and show the page behind an answer. |
| [Clinzo](https://github.com/amogh8021/Clinzo-Telemedicine) · race two bookings | Use optimistic locking to prevent conflicting reservations. |

The demos use illustrative local state. They never book appointments, process health records or call a language model. Follow the repository links for the actual implementations.

## Inside the game

- **Controls** · Click the grass to walk, tap the character to jump on a platform, or select the score to find a missing star. Ctrl+K or ⌘K opens search. Stars reset when you reload.
- **Rendering** · [HTML and Canvas](docs/index.html) draw the pixel character and scenery. A cached landscape keeps the animated layers small. CSS Grid, Flexbox and media queries arrange the cards.
- **Movement** · [JavaScript](docs/upgrades.js) reads the cards’ bounding rectangles. Each jump interpolates the horizontal position and adds a parabolic arc vertically. A Set awards each challenge once, even when you repeat a demo.
- **Accessibility** · Native buttons, a search dialog and reduced-motion styles keep the projects accessible independently of the game. [CSS](docs/upgrades.css) controls the platform overlay and feedback.

## Technologies across my work

| Area | Tools |
| --- | --- |
| Frontend | JavaScript, TypeScript, React, Hooks, Tailwind CSS, Framer Motion, Vite, Axios, Canvas 2D |
| APIs | Java, Spring Boot, Spring Security, Spring Data JPA, Node.js, Express |
| Data | PostgreSQL, MySQL, MongoDB, Flyway |
| Retrieval | Python, FastAPI, Sentence Transformers, embeddings, cosine similarity, RAG |
| Delivery and testing | Git, Docker Compose, GitHub Actions, Maven, JUnit, Mockito |

I’m exploring LangChain and Spring AI to compare how retrieval workflows fit into Python and Java applications. The pixel site itself runs on HTML, CSS and browser JavaScript.

## Run locally

For the game alone, run `python3 -m http.server 8080 --directory docs` and open [localhost:8080](http://localhost:8080). No API keys or package install are required.

For the complete deployment, use Node.js 22 and npm.

```sh
npm ci
npm run build
npm run preview
```

Vite builds the React edition. [The assembly script](assemble.mjs) preserves it as classic.html and places the pixel site at the root of dist. Vercel serves dist and [rewrites](vercel.json) /recruiter to the React entry. For classic development, environment options and browser tests see [CLASSIC.md](CLASSIC.md). [GitHub Pages](https://amogh8021.github.io/portfolio-frontend/) publishes the same game directly from the docs directory on main.

## Quick verification

1. Simulate a Pulse outage twice. Recovery should change the status without granting another star.
2. Choose Show platforms, switch skill tabs and verify that the landing surfaces line up.
3. Search for Spring AI, download both PDFs and check the recruiter link.
4. Try all six demos and five tabs. The score should stop at 11/11.

[GitHub](https://github.com/amogh8021) · [LinkedIn](https://www.linkedin.com/in/amogh-shrivastav-45a6b0346/) · [Email](mailto:amoghdev8021@gmail.com)
