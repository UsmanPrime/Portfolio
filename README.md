# Usman Ibrahim | Engineering Portfolio

I build tools for security teams and applications that enforce security at the API and database layers. This portfolio documents the decisions, implementation, and validation behind that work.

[Explore the portfolio](https://usmanprime-portfolio.vercel.app/) · [GitHub](https://github.com/UsmanPrime) · [LinkedIn](https://www.linkedin.com/in/usman-ibrahim-992253276/) · [Email](mailto:i242038@isb.nu.edu.pk)

![Usman Ibrahim's portfolio preview with a portrait and security engineering introduction](public/share/portfolio.jpg)

## Résumés

Both PDFs are one page, with selectable text, standard section headings, and clickable links to project evidence.

| Résumé | Focus | PDF |
| --- | --- | --- |
| **Cybersecurity** | Security research, SOC operations, detection engineering, incident response, digital forensics, and application security | [View PDF](https://usmanprime-portfolio.vercel.app/Usman_Ibrahim.pdf) · [Repository copy](public/Usman_Ibrahim.pdf) |
| **Software development** | Go microservices, event pipelines, REST APIs, relational database design, and secure full-stack development | [View PDF](https://usmanprime-portfolio.vercel.app/Usman_Ibrahim_Software_Development.pdf) · [Repository copy](public/Usman_Ibrahim_Software_Development.pdf) |

## Engineering case studies

| Project | Design and validation |
| --- | --- |
| [RootSentinel DLP](https://usmanprime-portfolio.vercel.app/#rootsentinel) | A FastAPI transfer gateway matches protected source code, binds releases to the scanned bytes and policy, and records decisions with signed Merkle proofs. |
| [PIMS](https://usmanprime-portfolio.vercel.app/#pims) | A Next.js point-of-sale and inventory system layers role checks across the client, middleware, and server. PostgreSQL Row Level Security enforces tenant isolation. |
| [Wazuh SOC Home Lab](https://usmanprime-portfolio.vercel.app/#wazuh) | Windows and Linux endpoints feed telemetry into Wazuh. Custom rules turn Sysmon, Defender, and file integrity events into alerts that can be checked in the dashboard. |
| [SCMS Dealership MIS](https://usmanprime-portfolio.vercel.app/#scms) | A 50-table SQL Server system scopes access by role and branch. Two local tests with 50 clients booking the same vehicle each produced a single active reservation. |
| [Routecast](https://usmanprime-portfolio.vercel.app/#routecast) | A Django API ranks truck routes using weather forecasts at estimated checkpoint arrival times. The React and MapLibre interface shows risk along each route. |

The [project index](https://usmanprime-portfolio.vercel.app/#projects) pairs screenshots with engineering decisions, workflow diagrams, and source or demo links where available. The [interactive investigation lab](https://usmanprime-portfolio.vercel.app/#lab) walks through alert detection, evidence review, and containment using simulated events.

## How the portfolio works

- **Rendering.** React and TypeScript power the interface. A Vite build produces prerendered homepage HTML, then React hydrates it for filtering, navigation, and interactive demos. [Prerender script](scripts/prerender.mjs)
- **Project evidence.** Case studies have stable URL fragments and browser-history support. The screenshot viewer uses a native dialog with keyboard controls and returns focus to the originating link when closed. [Case study data](src/data/caseStudies.ts) · [Project interface](src/components/Projects.tsx)
- **Investigation lab.** The Three.js renderer loads when the lab approaches the viewport. Supported browsers can render through an OffscreenCanvas worker. A static SVG keeps the exercise usable with reduced motion or without WebGL. [Lab component](src/components/DefenseScene.tsx) · [Renderer](src/lib/defenseRenderer.ts)
- **Interface and accessibility.** Tailwind and CSS design tokens define the layout, typography, and color palette. Navigation exposes the active section, and motion follows the system preference and the on-page control. [Design tokens](src/index.css) · [Motion preference](src/hooks/useMotionPreference.ts)
- **Contact.** A Vercel function validates form submissions, applies a per-instance rate limit, and delivers email through Resend. [Contact handler](api/contact.ts)
