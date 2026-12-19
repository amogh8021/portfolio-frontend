# Amogh Shrivastav · Full-stack developer

[Live portfolio](https://portfolio-frontend-delta-tan.vercel.app/classic.html) · [Recruiter view](https://portfolio-frontend-delta-tan.vercel.app/recruiter) · [Java backend résumé](public/resumes/amogh-shrivastav-java-backend.pdf) · [MERN résumé](public/resumes/amogh-shrivastav-mern.pdf)

I build React interfaces, Java and Spring Boot services, and Node.js APIs. This portfolio lets you explore how those pieces fit together and try the behavior of a monitoring service during an outage.

## Explore the work

| Project | What to try |
| --- | --- |
| [Pulse](https://portfolio-frontend-delta-tan.vercel.app/classic.html#work) | Select **Simulate failure**, then **Recover API**. Follow the incident state, alert and recovery on the chart. |
| [Bookstore](https://portfolio-frontend-delta-tan.vercel.app/classic.html#bookstore) | Trace a shopping cart through the Spring Boot API to order and payment handling. |
| [PoshanSetu](https://portfolio-frontend-delta-tan.vercel.app/classic.html#poshansetu) | Explore how parent, worker and administrator workflows connect to ML services. |
| [Notes API](https://portfolio-frontend-delta-tan.vercel.app/classic.html#notes) | Switch between GET and POST to inspect sample requests and responses. |
| [Engineering map](https://portfolio-frontend-delta-tan.vercel.app/classic.html#architecture) | Select a layer to see its responsibilities, technologies and related projects. |

The Pulse and Notes demos run entirely in the browser. Press **Ctrl + K** or **⌘ + K** to find case studies, contact details or résumé downloads. The recruiter page is print-friendly and skips the animation sequence.

## How it works

- React and TypeScript render the site. Vite builds static assets.
- [Journey.tsx](src/Journey.tsx) positions five CSS 3D circuit boards as you scroll. Reduced motion keeps the stack in the hero.
- [Motion.tsx](src/Motion.tsx) coordinates GSAP ScrollTrigger and Lenis on larger displays. Framer Motion handles interaction feedback.
- [Interactions.tsx](src/Interactions.tsx) contains the simulations and architecture explorer. [data.ts](src/data.ts) holds project copy, skills and résumé paths.
- The Pulse spotlight adapts David Haz’s React Bits component. See the [component license](public/react-bits-license.txt).

## Run locally

Use Node.js 22.12+ and npm 10.5.1+.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. No environment file is required. To override public settings, copy [.env.example](.env.example) to `.env.local`. Vite embeds these values in the browser bundle.

| Variable | Behavior |
| --- | --- |
| `VITE_CONTACT_API_URL` | Defaults to the Spring Boot contact service. An empty value switches to email-only contact. The form sends JSON with `name`, `email` and `message`. |
| `VITE_JAVA_RESUME_URL` | Overrides the included Java backend PDF. |
| `VITE_FULLSTACK_RESUME_URL` | Enables a third résumé when a public PDF is available. |

## Verify and deploy

```sh
npm run lint
npm run build
npx playwright install chromium
npx vite build
npm run preview -- --port 4173
```

Run `npm test` in a second terminal. The Playwright suite checks desktop, tablet and mobile layouts, scroll positions, failure and recovery, project navigation, résumé downloads and reduced motion. It mocks contact submissions. Screenshots go to `screenshots/`.

Vercel builds with `npm run build` and serves `dist/`. The [route configuration](vercel.json) sends direct visits to `/recruiter` through the React entry point.

[GitHub](https://github.com/amogh8021) · [LinkedIn](https://www.linkedin.com/in/amogh-shrivastav-45a6b0346/) · [Email](mailto:amoghdev8021@gmail.com)
