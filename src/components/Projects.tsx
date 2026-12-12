import { useEffect, useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { additionalProjects, caseStudies, type CaseStudy, type Project, type ProjectImage } from "@/data/caseStudies";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

const projects: Project[] = [
  ...additionalProjects,
  {
    domain: "Applications",
    title: "Cybersecurity Portfolio",
    result: "Prerendered content with an interactive security lab",
    category: "Frontend Portfolio",
    description: "Designed and deployed a cybersecurity portfolio with responsive UI and type-safe React components.",
    highlights: [
      "Configured HTTP security headers (CSP, HSTS, X-Frame-Options) and CORS scoped to the production domain.",
      "Built a serverless contact API with server-side input validation and IP-based rate limiting on each warm instance.",
      "Prerendered the homepage and added an interactive incident simulation with an SVG fallback and reduced-motion support.",
    ],
    tools: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    year: "2025",
    liveUrl: "https://usmanprime-portfolio.vercel.app/",
    githubUrl: "https://github.com/UsmanPrime/Portfolio",
  },
  {
    domain: "Systems",
    title: "Xonix Game: Professional Edition",
    result: "10+ custom data structures powering multiplayer gameplay.",
    category: "Multiplayer Arcade Game",
    description: "Engineered a multiplayer arcade game in C++11 utilizing SFML for graphics, audio, and physics, supporting single-player AI and local competitive gameplay.",
    highlights: [
      "Designed and integrated 10+ custom data structures including Hash Tables for average-case constant-time account lookup, AVL Trees for leaderboards, and Min-Heaps for rankings",
      "Single-player AI and local competitive gameplay modes",
    ],
    tools: ["C++11", "SFML", "CMake", "OOP", "Data Structures"],
    year: "2025",
    githubUrl: "https://github.com/UsmanPrime/Xonix-Game",
  },
  {
    domain: "Networks",
    title: "Enterprise Multi-Area Network Architecture",
    result: "11 LANs and 22 WAN links across 19 routers.",
    category: "Network Engineering",
    description: "Engineered a complex enterprise-grade multi-area network topology supporting 11 LANs and 22 WAN links across 19 routers and 11 switches.",
    highlights: [
      "Engineered a multi-area network topology across 19 routers and 11 switches with mutual route redistribution, Static NAT, and Extended ACLs for host and subnet-level security policies.",
    ],
    tools: ["Cisco Packet Tracer", "OSPF", "EIGRP", "RIPv2", "NAT", "ACLs"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Multi-Area-Network-Design-Implementation",
  },
  {
    domain: "Systems",
    title: "Dizzy Walk: Maze Adventure Game",
    result: "A graphical maze game in 2,700+ lines of assembly.",
    category: "x86 Assembly Application",
    description: "Developed a real-time graphical maze-adventure game entirely in x86 Assembly Language (2,700+ lines of MASM32), featuring a 20×30 obstacle grid rendered through the Windows GDI.",
    highlights: [
      "Designed 8 custom data structures, 6 reusable macros, and 35+ procedures using STDCALL calling convention",
      "Proper stack frame management with Win32 API and GDI rendering",
    ],
    tools: ["x86 Assembly", "MASM32", "Win32 API", "GDI"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Dizzy-Walk",
  },
  {
    domain: "Systems",
    title: "OSIM: Organizational Simulation System",
    result: "1,000+ records persisted across 12+ class hierarchies.",
    category: "Enterprise Simulation",
    description: "Architected an enterprise-style simulation with 12+ class hierarchies following SOLID principles; implemented file-based persistence for 1,000+ records.",
    highlights: [
      "Modeled 5 distinct business entity types with complex inter-class relationships",
      "File-based persistence with modular architecture",
    ],
    tools: ["C++", "OOP", "SOLID", "File I/O"],
    year: "2025",
    githubUrl: "https://github.com/UsmanPrime/OSIM---Organizational-Simulation",
  },
  {
    domain: "Applications",
    title: "SecureShop",
    result: "Multi-factor authentication and injection-resistant input handling.",
    category: "Secure Shopping Platform",
    description: "Constructed a secure shopping platform with multi-factor authentication and input-sanitization routines blocking injection-style attacks.",
    highlights: [
      "Multi-factor authentication with input validation",
      "Modular architecture with O(log n) search",
    ],
    tools: ["C++", "File I/O", "Authentication"],
    year: "2024",
    githubUrl: "https://github.com/UsmanPrime/SecureShop",
  },
];


const domains = ["Security engineering", "Applications", "Networks", "Systems"] as const;

const ProjectLinks = ({ project }: { project: Project }) => {
  const links = [
    ...(project.liveUrl ? [{ label: "Live demo", url: project.liveUrl }] : []),
    ...(project.githubUrl ? [{ label: "Source", url: project.githubUrl }] : []),
    ...(project.links ?? []),
  ];
  if (!links.length) return null;
  return (
    <div className="project-links">
      {links.map(({ label, url }) => (
        <a key={url} className="panel-interactive" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${project.title}`}>
          {label} <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
};

const ProjectFlow = ({ steps }: { steps: readonly string[] }) => (
  <ol className="project-flow" aria-label="System workflow">
    {steps.map(step => <li key={step}>{step}</li>)}
  </ol>
);

const ProjectGallery = ({ images }: { images: readonly ProjectImage[] }) => {
  const [selected, setSelected] = useState(0);
  const image = images[selected];
  return (
    <figure className="case-gallery">
      <a href={image.src} target="_blank" rel="noopener noreferrer" className="case-screenshot" data-tall={image.height > image.width} aria-label={`Open full screenshot: ${image.label}`}>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
        <Maximize2 size={16} aria-hidden="true" />
      </a>
      <figcaption aria-live="polite">{image.label}</figcaption>
      {images.length > 1 && (
        <div className="case-gallery-controls" role="group" aria-label="Choose screenshot">
          {images.map((item, index) => (
            <button key={item.src} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>
          ))}
        </div>
      )}
    </figure>
  );
};

const ProjectMeta = ({ project }: { project: Project }) => (
  <p className="project-meta">{project.category} / {project.year}</p>
);

const ProjectTools = ({ project }: { project: Project }) => (
  <p className="project-tools"><span className="sr-only">Tools: </span>{project.tools.join(", ")}</p>
);

const ProjectCaseStudy = ({ project }: { project: CaseStudy }) => (
  <article id={project.id} className="recent-case" aria-labelledby={`${project.id}-title`}>
    <div className="recent-case-layout">
      <ProjectGallery images={project.images} />
      <div className="recent-case-copy">
        <ProjectMeta project={project} />
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p className="recent-case-result">{project.result}</p>
        <p>{project.description}</p>
        <ProjectLinks project={project} />
        {project.note && <p className="project-note">{project.note}</p>}
        <details className="project-row-details">
          <summary>Engineering decisions</summary>
          <div><ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul></div>
        </details>
        <ProjectTools project={project} />
      </div>
    </div>
    <ProjectFlow steps={project.flow} />
    {project.architecture && (
      <details className="project-row-details case-architecture">
        <summary>Interactive architecture</summary>
        <ArchitectureDiagram system={project.architecture} />
      </details>
    )}
  </article>
);

const SupportingRow = ({ project }: { project: Project }) => (
  <article className="project-row panel-interactive">
    <div className="project-row-main">
      <header><p className="project-domain-label">{project.domain}</p><h4>{project.title}</h4><ProjectMeta project={project} /></header>
      <p className="project-row-result">{project.result}</p>
      <ProjectLinks project={project} />
    </div>
    <details className="project-row-details">
      <summary>Project details<span className="sr-only">: {project.title}</span></summary>
      <div>
        <p>{project.description}</p>
        <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
        {project.flow && <ProjectFlow steps={project.flow} />}
        <ProjectTools project={project} />
      </div>
    </details>
  </article>
);

const Projects = () => {
  const [filter, setFilter] = useState("All work");
  useEffect(() => {
    const revealLinkedCaseStudy = () => {
      const project = caseStudies.find(item => location.hash === `#${item.id}`);
      if (project && filter !== "All work" && filter !== project.domain) {
        setFilter("All work");
        requestAnimationFrame(() => document.getElementById(project.id)?.scrollIntoView());
      }
    };
    window.addEventListener("hashchange", revealLinkedCaseStudy);
    return () => window.removeEventListener("hashchange", revealLinkedCaseStudy);
  }, [filter]);
  const selectFilter = (value: string) => {
    const linkedProject = caseStudies.find(item => location.hash === `#${item.id}`);
    if (linkedProject && value !== "All work" && value !== linkedProject.domain) {
      history.replaceState(history.state, "", "#projects");
    }
    setFilter(value);
  };
  const matchesFilter = (project: Project) => filter === "All work" || project.domain === filter;
  const visibleCases = caseStudies.filter(matchesFilter);
  const supporting = projects.filter(matchesFilter);
  const leadCases = visibleCases.filter(project => project.lead);
  const otherCases = visibleCases.filter(project => !project.lead);
  const total = visibleCases.length + supporting.length;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-standard">
      <div className="layout-container">
        <div className="content-standard">
          <header className="projects-introduction">
            <h2 id="projects-heading" className="section-title">Selected work</h2>
            <p className="section-subtitle">Security tools, full-stack applications, and the systems behind them.</p>
          </header>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {["All work", ...domains].map(item => (
              <button className="panel-interactive" key={item} onClick={() => selectFilter(item)} aria-pressed={filter === item}>{item}</button>
            ))}
            <span role="status">{total} {total === 1 ? "project" : "projects"}</span>
          </div>
          {leadCases.length > 0 && (
            <div className="recent-case-studies">
              {leadCases.map(project => <ProjectCaseStudy key={project.id} project={project} />)}
            </div>
          )}
          {otherCases.length > 0 && (
            <div className="secondary-case-studies">
              {otherCases.map(project => <ProjectCaseStudy key={project.id} project={project} />)}
            </div>
          )}
          {supporting.length > 0 && (
            <section className="project-supporting" aria-labelledby="supporting-heading">
              <h3 id="supporting-heading">More projects and labs</h3>
              <div className="project-supporting-grid">
                {domains.flatMap(domain => supporting.filter(project => project.domain === domain))
                  .map(project => <SupportingRow key={project.title} project={project} />)}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
