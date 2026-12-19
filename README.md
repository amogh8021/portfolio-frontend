# Amogh Shrivastav · Pixel portfolio

[Play the portfolio](https://portfolio-frontend-delta-tan.vercel.app/) · [Recruiter view](https://portfolio-frontend-delta-tan.vercel.app/recruiter) · [Classic edition](https://portfolio-frontend-delta-tan.vercel.app/classic.html)

I’m Amogh Shrivastav, a computer science student at MIMIT graduating in 2027. I build web applications with React, Java and Spring Boot, and the MERN stack.

Start with **Simulate outage** in Pulse. The monitor changes from a healthy response to a 503, the graph flattens, and a pixel character jumps onto the card. Restore the service and the graph comes back. That small interaction is the idea behind this portfolio. You can try an engineering concept before reading the implementation.

**6 playable demos · 5 skill tabs · 11 collectible stars** You can skip the game and go straight to [my Java résumé](public/resumes/amogh-shrivastav-java-backend.pdf) or [MERN résumé](public/resumes/amogh-shrivastav-mern.pdf).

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

### How a jump works

Scroll until a project card comes into view, then choose **Show platforms** on the Pixel portfolio card. The dashed lines show the surfaces the character uses. This helped me solve a layout problem. On a phone, a project description can wrap onto several extra lines, moving every platform below it.

1. A scroll or resize marks the layout for measurement. The game reads each platform’s position with `getBoundingClientRect()`.
2. The game looks for a platform near 43% of the viewport height. Selecting a demo or skill temporarily gives that target priority.
3. During the jump, `requestAnimationFrame` drives horizontal easing and a vertical arc. The destination follows the card as the page scrolls.
4. The game records a unique challenge ID as soon as the visitor interacts. Landing triggers visual feedback. This separation keeps rapid clicks from losing stars.

For horizontal progress I use `t²(3 − 2t)`. For height I subtract `4ht(1 − t)` from the interpolated vertical position. At the midpoint the character is exactly `h` pixels above the straight path. At either end the offset is zero.

## Technology decisions

### Pixel edition

| Technology | What it does here |
| --- | --- |
| HTML5 and the DOM | Keep headings, project descriptions, links, controls and the search dialog available as ordinary page elements. |
| Canvas 2D | Draw the pixel matrix, scenery, walking poses and jump frames. A separate canvas lets the character move beyond the hero. |
| CSS Grid, Flexbox and media queries | Place demos beside their descriptions on wide screens and stack them on smaller screens. |
| CSS keyframes and SVG | Animate the Pulse graph, floating books, stars, section reveals and landing effects. |
| JavaScript events, arrays and Sets | Connect demo actions to the character, build the search index and prevent duplicate rewards. |
| Intersection Observer | Detect when the hero is offscreen and trigger section reveals as content enters the viewport. |
| `matchMedia` and `prefers-reduced-motion` | Reduce animation and allow immediate movement for visitors who request it. |
| Native dialog and keyboard events | Search project descriptions, skill tags and résumé links without a search service. |

I kept the interactive elements in HTML and used Canvas for the artwork. This lets visitors select text, tab through controls and follow project links without needing to navigate a game world. The pixel edition requires no sign-in, database or JavaScript framework. Game progress lives in memory for the current page.

### Classic edition and recruiter view

The [classic site](https://portfolio-frontend-delta-tan.vercel.app/classic.html) and [recruiter view](https://portfolio-frontend-delta-tan.vercel.app/recruiter) share a React entry point. The recruiter route presents the work in a compact, print-friendly layout.

| Technology | Responsibility |
| --- | --- |
| React 19, React DOM and TypeScript | Render the component tree, describe project data and manage UI state. |
| Framer Motion and Lucide React | Animate component transitions and supply interface icons. |
| GSAP, ScrollTrigger and Lenis | Coordinate scroll-driven scenes and smooth scrolling in the classic journey. |
| Java and Spring Boot | Handle classic contact form submissions through a [separately deployed service](https://github.com/amogh8021/PortFolio-backend). The pixel edition uses an email link. |
| Node.js, npm, TypeScript and Vite | Install locked dependencies, check types and build the React bundle. |
| ESLint and Playwright | Check source conventions and run browser tests for the classic experience. |

## Technologies across my work

| Area | Tools |
| --- | --- |
| Frontend | JavaScript, TypeScript, React, Hooks, Tailwind CSS, Framer Motion, Vite, Axios, Canvas 2D |
| APIs | Java, Spring Boot, Spring Security, Spring Data JPA, Node.js, Express |
| Data | PostgreSQL, MySQL, MongoDB, Flyway |
| Retrieval | Python, FastAPI, Sentence Transformers, embeddings, cosine similarity, RAG |
| Delivery and testing | Git, Docker Compose, GitHub Actions, Maven, JUnit, Mockito |

I’m exploring LangChain and Spring AI to compare how retrieval workflows fit into Python and Java applications. The pixel site itself runs on HTML, CSS and browser JavaScript.

### How the stacks fit together

- **MERN** — React renders the interface, Express routes requests in Node.js, and MongoDB stores documents.
- **Spring Boot** — Spring Security handles access rules. Spring Data JPA and Hibernate map application objects to relational data. Flyway versions schema changes.
- **ResearchDesk** — Sentence Transformers converts text passages into vectors. Cosine similarity ranks passages against a question, and the result links back to source pages. The portfolio demonstrates this with a fixed example.

## Repository map

| Path | Start here to change |
| --- | --- |
| [docs/index.html](docs/index.html) | Pixel homepage, project descriptions, landscape and character artwork |
| [docs/upgrades.js](docs/upgrades.js) | Demos, skill tabs, search, jump calculations and scoring |
| [docs/upgrades.css](docs/upgrades.css) | Responsive cards, platforms, stars and visual feedback |
| [src/main.tsx](src/main.tsx) | Classic React entry point, recruiter view and contact flow |
| [public/resumes](public/resumes/) | Java and MERN PDFs served by Vercel |
| [assemble.mjs](assemble.mjs) | Production file layout |
| [vercel.json](vercel.json) | Recruiter route rewrite |
| [tests/browser.mjs](tests/browser.mjs) | Classic browser checks |

## Run locally

```sh
git clone https://github.com/amogh8021/portfolio-frontend.git
cd portfolio-frontend
```

For the game alone, run `python3 -m http.server 8080 --directory docs` and open [localhost:8080](http://localhost:8080). No API keys or package install are required.

For the complete deployment, use Node.js 22 and npm.

```sh
npm ci
npm run build
npm run preview
```

Open the local URL printed by Vite. Use `npm run dev` to work on the classic React entry. The production preview serves the assembled pixel homepage. The recruiter rewrite is configured on Vercel.

## Publishing and maintenance

| Host | Source | Published experience |
| --- | --- | --- |
| [Vercel](https://portfolio-frontend-delta-tan.vercel.app/) | Production build from `main` | Pixel homepage, classic site, recruiter route and résumé files |
| [GitHub Pages](https://amogh8021.github.io/portfolio-frontend/) | `main` branch, `/docs` folder | Standalone pixel game with links to the PDFs on Vercel |

The production build runs `tsc --noEmit`, then `vite build`, then `node assemble.mjs`. The final step renames the React output to `dist/classic.html` and copies the three pixel files into `dist/`. Vercel routes `/recruiter` to the React entry point.

When adding a project, keep the article and demo in the same order. Update the interaction handler, character response and challenge text together. The score logic derives the total from the cards and tabs, while some labels include the number directly.

## Testing

Run `npm run lint` for the classic source and tests. The Playwright suite expects the classic homepage at its base URL. Follow [the classic test setup](CLASSIC.md#verify-and-deploy) to build that version separately. Run the full production build again before previewing both editions together.

### Pixel edition checklist

1. Simulate a Pulse outage, restore the service and repeat. Recovery should change the status without granting another star.
2. Choose Show platforms, switch skill tabs and verify that the landing surfaces line up.
3. Search for Spring AI, download both PDFs and check the recruiter link.
4. Try all six demos and five tabs. The score should stop at 11/11.
5. Repeat on a narrow screen with reduced motion enabled. Check keyboard navigation, search and the score shortcut.

[GitHub](https://github.com/amogh8021) · [LinkedIn](https://www.linkedin.com/in/amogh-shrivastav-45a6b0346/) · [Email](mailto:amoghdev8021@gmail.com)
