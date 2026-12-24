# Usman Ibrahim | SOC and Detection Engineering

Cyber security student in Islamabad working in SOC operations and detection engineering. Try a live detector, and see work in Wazuh, Elastic, Go and Python.

[Explore the portfolio](https://usmanprime-portfolio.vercel.app/) · [GitHub](https://github.com/UsmanPrime) · [LinkedIn](https://www.linkedin.com/in/usman-ibrahim-992253276/) · [Email](mailto:i242038@isb.nu.edu.pk)

[![Portfolio homepage with the dark green navigation, Usman Ibrahim's portrait, and the featured RootSentinel case study](docs/portfolio-ui.webp)](https://usmanprime-portfolio.vercel.app/)

## About

I'm a cyber security student at FAST NUCES Islamabad. In my internships I've deployed Wazuh and Elastic, written XML and YARA detection rules, triaged 30+ alerts a day and investigated a Lumma Stealer packet capture.

I also write software. At NetraLink I owned analytics, audit and reporting for a DNS firewall built in Go, and I led the team behind RootSentinel, the detector you can try at the top of this page.

On campus I'm Head of Operations at Cyber Space Legion. I also write forensics challenges for CTFs, including NASCON 2026 and RDX National CTF.

Next, I want to learn to secure the cloud systems these applications run on.

- **Looking for:** SOC, detection and security engineering roles
- **Education:** BS Cyber Security, Class of 2028
- **Based in:** Islamabad, Pakistan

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

The [project index](https://usmanprime-portfolio.vercel.app/#projects) pairs screenshots with engineering decisions, workflow diagrams, and source or demo links where available. In the [network lab](https://usmanprime-portfolio.vercel.app/#lab), visitors choose an attack and two defences, watch it spread through a simulated 3D network, and isolate machines to stop it.

## How the portfolio works

- **Rendering.** React and TypeScript power the interface. A Vite build produces prerendered homepage HTML, then React hydrates it for filtering, navigation, and interactive demos. [Prerender script](scripts/prerender.mjs)
- **Project evidence.** Case studies have stable URL fragments and browser-history support. The screenshot viewer uses a native dialog with keyboard controls and returns focus to the originating link when closed. [Case study data](src/data/caseStudies.ts) · [Project interface](src/components/Projects.tsx)
- **Network lab.** Visitors pick one of two simulated attacks and two of five defences, then watch the attack move through a 3D network and isolate machines by clicking them or using the keyboard. The simulation has no rendering code: it takes time steps and emits events that drive the Three.js scene, the log and the result. Three.js loads when the lab is near the screen, and the loop stops when it is off screen. Without WebGL the machines appear as a labelled grid with the same controls. [Scenario](src/data/labScenario.ts) · [Simulation](src/lib/labSimulation.ts) · [Scene](src/lib/labScene.ts) · [Interface](src/components/NetworkLab.tsx)
- **Detector demo.** The first screen runs two RootSentinel checks on a synthetic file in the browser: fixed SHA-256 blocks and content-defined chunks. The slabs, verdict and editor share one scan result. [Matching rules](src/lib/dlpScan.ts) · [Sample files](src/data/dlpSamples.ts) · [Editor](src/components/DlpEditor.tsx)
- **Navigation and portrait.** The navbar is transparent over the hero and switches to cream below it. Section jumps share an offset based on the navbar height. The original portrait uses responsive WebP sources and a matching image preload. [Navigation](src/components/Navbar.tsx) · [Hero](src/components/Hero.tsx)
- **Contact.** The form pairs inline validation with a live delivery status and keeps drafts when requests fail. A Vercel function validates submissions, applies per-instance rate limiting, and sends mail through Resend. [Contact interface](src/components/Contact.tsx) · [Contact handler](api/contact.ts)
- **Sharing.** Open Graph and Twitter metadata use a 1200 × 630 image with the portfolio headline and portrait. [Share image](public/share/portfolio.jpg) · [Metadata](index.html)

## Interaction and accessibility

The portfolio uses the same feedback for pointer hover and visible keyboard focus. Touch devices get a brief press state. Section content fades in once as it enters the viewport, and both the Motion toggle and the system reduced-motion preference suppress movement while preserving visual feedback. [Interaction styles](src/cyber.css) · [Section reveals](src/hooks/useSectionEntrances.ts) · [Touch feedback](src/hooks/useTouchPress.ts)

The shared `--motion-*` tokens set the timing, easing, lift, zoom, and glow. Feedback defaults to 220 ms, slower effects to 280 ms, and presses to 180 ms. [Motion tokens](src/index.css)
