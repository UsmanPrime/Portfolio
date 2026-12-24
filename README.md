# Usman Ibrahim | SOC and Detection Engineering

My portfolio site. Try to get a file past a live detector, defend a simulated network, and take guided tours of the security tools and apps I've built.

**[Open the site](https://usmanprime-portfolio.vercel.app/)** · [Resume (PDF)](https://usmanprime-portfolio.vercel.app/Usman_Ibrahim.pdf) · [LinkedIn](https://www.linkedin.com/in/usman-ibrahim-992253276/) · [Email](mailto:i242038@isb.nu.edu.pk)

[![Portfolio homepage with Usman Ibrahim's portrait in front of red file slabs, above a live file detector that has blocked a renamed file](docs/portfolio-ui.webp)](https://usmanprime-portfolio.vercel.app/)

## About me

I'm a cyber security student at FAST NUCES Islamabad. In my internships I've deployed Wazuh and Elastic, written XML and YARA detection rules, triaged 30+ alerts a day and investigated a Lumma Stealer packet capture.

I also write software. At NetraLink I owned analytics, audit and reporting for a DNS firewall built in Go, and I led the team behind RootSentinel, the detector you can try on the site.

On campus I'm Head of Operations at Cyber Space Legion. I also write forensics challenges for CTFs, including NASCON 2026 and RDX National CTF.

Next, I want to learn to secure the cloud systems these applications run on.

- **Looking for:** SOC, detection and security engineering roles
- **Education:** BS Cyber Security, Class of 2028
- **Based in:** Islamabad, Pakistan

There is also a [software development resume](https://usmanprime-portfolio.vercel.app/Usman_Ibrahim_Software_Development.pdf).

## What you can do on the site

| Section | What happens |
| --- | --- |
| [Live detector](https://usmanprime-portfolio.vercel.app/#home) | Rename a protected file, add a line or hide half of it, and see if it still gets caught. It runs two real matching checks from RootSentinel in your browser. |
| [Network lab](https://usmanprime-portfolio.vercel.app/#lab) | Pick an attack and two defences, launch it, and cut off machines before the attacker reaches the domain controller. |
| [Project tours](https://usmanprime-portfolio.vercel.app/#projects) | Step through real screens of each main project, with a zoom to the part that matters. Other people's names are covered. |
| [Experience](https://usmanprime-portfolio.vercel.app/#experience) | A timeline of my roles. Select one to see what I did. |
| [Skills](https://usmanprime-portfolio.vercel.app/#skills) | Select a skill to see which internships and projects I used it in. |

## Main projects

| Project | Result and my part |
| --- | --- |
| [RootSentinel DLP](https://usmanprime-portfolio.vercel.app/#rootsentinel) | Stops protected source code from leaving in file transfers. I led the team and built the gateway, staging agent, authentication, integrity checks and audit log. |
| [Wazuh SOC Home Lab](https://usmanprime-portfolio.vercel.app/#wazuh) | My own SOC, with detection rules I wrote and tested. I deployed Wazuh on limited hardware, enrolled Windows and Linux endpoints, wrote the rules and published the setup as a guide. |
| [Elastic Security Lab](https://usmanprime-portfolio.vercel.app/#elastic) | Defender, Sysmon and YARA events in one place. I ran Elasticsearch, Kibana and Fleet Server on Windows, enrolled a Linux agent and wrote custom YARA rules. |
| [PIMS](https://usmanprime-portfolio.vercel.app/#pims) | Point of sale and inventory, with each tenant’s data kept apart. I led a three-person team and built the access control in the client, middleware, server and database. |
| [NextGen Residency](https://usmanprime-portfolio.vercel.app/#residency) | Three role-based portals on one MERN backend. I led the backend, API security and deployment for our team’s resident, admin and vendor portals. |
| [SCMS Dealership MIS](https://usmanprime-portfolio.vercel.app/#scms) | One SQL Server system for five dealership roles. I led a two-person team and developed the database and its Node.js integration, with a 50-table schema. |
| [Routecast](https://usmanprime-portfolio.vercel.app/#routecast) | Compares truck routes using the weather on arrival. I built the route planner: a Django API that joins truck routes with hourly forecasts, and the React and MapLibre map. |
| [Dizzy Walk](https://usmanprime-portfolio.vercel.app/#dizzy-walk) | A maze game written in assembly language. I helped build it: 2,700+ lines of MASM32 with a real-time loop, collisions, file saving and graphics. |

The site lists [all 16 projects](https://usmanprime-portfolio.vercel.app/#projects).

## How it's built

React, TypeScript, Tailwind CSS and Three.js, built with Vite and hosted on Vercel.

- **Fast first load.** The homepage is prerendered to HTML. Three.js loads only when the network lab is close to the screen, and only the open project's images load. ([prerender](scripts/prerender.mjs))
- **Real detection logic.** The detector compares SHA-256 blocks and content-defined chunks, so text that moves inside a file still matches. ([matching](src/lib/dlpScan.ts))
- **A simulation separate from its graphics.** The lab's rules take time steps and emit events, which drive the 3D scene, the log and the result. Without WebGL the machines appear as a labelled grid with the same controls. ([simulation](src/lib/labSimulation.ts), [scene](src/lib/labScene.ts))
- **Accessible.** Everything works from the keyboard, and motion can be turned off on the page or through the system setting.
- **Secure.** The site sends a Content Security Policy, HSTS and other security headers. The contact form is checked on the server and rate limited. ([headers](vercel.json), [contact handler](api/contact.ts))

## Run it locally

You need Node.js 24.

```bash
git clone https://github.com/UsmanPrime/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site and prerenders the homepage |
| `npm run preview` | Serves the finished build |
| `npm run typecheck` | Checks the types |
| `npm run lint` | Checks the code style |
| `npm run check:design` | Checks that colours, corners and spacing use the shared values |

The contact form needs Vercel's server, so it doesn't send from a local copy.
