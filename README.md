# Usman Ibrahim | Engineering Portfolio

I build tools for security teams and applications that enforce security at the API and database layers. This portfolio documents the decisions, implementation, and validation behind that work.

[Explore the portfolio](https://usmanprime-portfolio.vercel.app/) · [GitHub](https://github.com/UsmanPrime) · [LinkedIn](https://www.linkedin.com/in/usman-ibrahim-992253276/) · [Email](mailto:i242038@isb.nu.edu.pk)

[![Portfolio homepage with the dark green navigation, Usman Ibrahim's portrait, and the featured RootSentinel case study](docs/portfolio-ui.webp)](https://usmanprime-portfolio.vercel.app/)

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
- **Detector demo.** The first screen runs two RootSentinel checks on a synthetic file in the browser: fixed SHA-256 blocks and content-defined chunks. The slabs, verdict and editor share one scan result. [Matching rules](src/lib/dlpScan.ts) · [Sample files](src/data/dlpSamples.ts) · [Editor](src/components/DlpEditor.tsx)
- **Navigation and portrait.** The navbar is transparent over the hero and switches to cream below it. Section jumps share an offset based on the navbar height. The original portrait uses responsive WebP sources and a matching image preload. [Navigation](src/components/Navbar.tsx) · [Hero](src/components/Hero.tsx)
- **Contact.** The form pairs inline validation with a live delivery status and keeps drafts when requests fail. A Vercel function validates submissions, applies per-instance rate limiting, and sends mail through Resend. [Contact interface](src/components/Contact.tsx) · [Contact handler](api/contact.ts)
- **Sharing.** Open Graph and Twitter metadata use a 1200 × 630 image with the portfolio headline and portrait. [Share image](public/share/portfolio.jpg) · [Metadata](index.html)

## Interaction and accessibility

The portfolio uses the same feedback for pointer hover and visible keyboard focus. Touch devices get a brief press state. Section content fades in once as it enters the viewport, and both the Motion toggle and the system reduced-motion preference suppress movement while preserving visual feedback. [Interaction styles](src/cyber.css) · [Section reveals](src/hooks/useSectionEntrances.ts) · [Touch feedback](src/hooks/useTouchPress.ts)

The shared `--motion-*` tokens set the timing, easing, lift, zoom, and glow. Feedback defaults to 220 ms, slower effects to 280 ms, and presses to 180 ms. [Motion tokens](src/index.css)
