# Usman Ibrahim | SOC and Detection Engineering

Cyber security student in Islamabad working in SOC operations and detection engineering. Try a live detector, and see work in Wazuh, Elastic, Go and Python.

[Explore the portfolio](https://usmanprime-portfolio.vercel.app/) · [GitHub](https://github.com/UsmanPrime) · [LinkedIn](https://www.linkedin.com/in/usman-ibrahim-992253276/) · [Email](mailto:i242038@isb.nu.edu.pk)

[![Portfolio homepage with the dark green navigation, Usman Ibrahim's portrait, and the featured RootSentinel case study](docs/portfolio-ui.webp)](https://usmanprime-portfolio.vercel.app/)

## Résumés

Both PDFs are one page, with selectable text, standard section headings, and clickable links to project evidence.

| Résumé | Focus | PDF |
| --- | --- | --- |
| **Cybersecurity** | Security research, SOC operations, detection engineering, incident response, digital forensics, and application security | [View PDF](https://usmanprime-portfolio.vercel.app/Usman_Ibrahim.pdf) · [Repository copy](public/Usman_Ibrahim.pdf) |
| **Software development** | Go microservices, event pipelines, REST APIs, relational database design, and secure full-stack development | [View PDF](https://usmanprime-portfolio.vercel.app/Usman_Ibrahim_Software_Development.pdf) · [Repository copy](public/Usman_Ibrahim_Software_Development.pdf) |

## Projects

Security work first, then the software I've built. Each project shows what I did and how it works.

| Project | Result and my part |
| --- | --- |
| [RootSentinel DLP](https://usmanprime-portfolio.vercel.app/#rootsentinel) | Stops protected source code from leaving in file transfers. I led the team and built the gateway, staging agent, authentication, integrity checks and audit log. When a file is blocked, the analyst sees which protected bytes matched. |
| [Wazuh SOC Home Lab](https://usmanprime-portfolio.vercel.app/#wazuh) | Windows and Linux telemetry with a custom detection rule. I deployed Wazuh on limited hardware, enrolled Windows and Linux endpoints, and published the whole setup as a guide. |
| [Elastic Security Monitoring Lab](https://usmanprime-portfolio.vercel.app/#elastic) | Defender, Sysmon and YARA events in one place. I ran Elasticsearch, Kibana and Fleet Server on Windows, then enrolled a Linux agent. |
| [PIMS](https://usmanprime-portfolio.vercel.app/#pims) | Keeps each tenant's data separate, from the screen to the database. I led a three-person team and built the access control for a point of sale and inventory system. |
| [NextGen Residency](https://usmanprime-portfolio.vercel.app/#residency) | Three role-based portals on one MERN backend. Led backend architecture, API security, and deployment for the team-built resident, administrator, and vendor portals. |
| [SCMS Dealership MIS](https://usmanprime-portfolio.vercel.app/#scms) | One SQL Server system for five dealership roles. Led a two-person coursework team and developed the database and backend integration for a multi-branch dealership console covering sales, inventory, workshops, finance and approvals. |
| [Routecast](https://usmanprime-portfolio.vercel.app/#routecast) | Compare truck routes using weather at arrival. Built a route-planning prototype that compares heavy-vehicle routes by forecast exposure at road-distance checkpoints. The Django API keeps provider integrations separate from the rules that score and rank routes. |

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
