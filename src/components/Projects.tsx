import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown, Maximize2, Pause, Play, RotateCcw, X } from "lucide-react";
import { additionalProjects, caseStudies, domains, type Project } from "@/data/caseStudies";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import ProjectTour from "@/components/ProjectTour";

const ProjectLinks = ({ project }: { project: Project }) => {
  const links = [
    ...(project.liveUrl ? [{ label: project.liveLabel ?? "Live demo", url: project.liveUrl }] : []),
    ...(project.githubUrl ? [{ label: project.sourceLabel ?? "Source", url: project.githubUrl }] : []),
    ...(project.links ?? []),
  ];
  if (!links.length) return null;
  return (
    <div className="project-links">
      {links.map(({ label, url }) => url.startsWith("#") ? (
        <a key={url} className="panel-interactive" href={url}>{label}</a>
      ) : (
        <a key={url} className="panel-interactive" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${project.title}`}>
          {label} <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
};

const ProjectFlow = ({ steps }: { steps: readonly string[] }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const lastStep = activeStep === steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (lastStep) setPlaying(false);
      else setActiveStep(step => step + 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [activeStep, lastStep, playing]);

  const togglePlayback = () => {
    if (!playing && lastStep) setActiveStep(0);
    setPlaying(value => !value);
  };
  const PlaybackIcon = playing ? Pause : lastStep ? RotateCcw : Play;

  return (
    <section className="study-workflow" aria-labelledby="workflow-heading">
      <header>
        <h4 id="workflow-heading">How it works</h4>
        {steps.length > 1 && (
          <button type="button" className="workflow-play" onClick={togglePlayback}>
            <PlaybackIcon aria-hidden="true" />
            {playing ? "Pause workflow" : lastStep ? "Replay workflow" : "Play workflow"}
          </button>
        )}
      </header>
      <ol>
        {steps.map((step, index) => (
          <li key={step} data-reached={index <= activeStep}>
            <button type="button" aria-current={index === activeStep ? "step" : undefined} onClick={() => {
              setPlaying(false);
              setActiveStep(index);
            }}>
              <span className="workflow-number" aria-hidden="true">{index + 1}</span>
              <span>{step}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">Step {activeStep + 1} of {steps.length}. {steps[activeStep]}</p>
    </section>
  );
};

const ProjectScreenshot = ({ image }: { image: NonNullable<Project["image"]> }) => {
  const [preview, setPreview] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const openPreview = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!dialog.current || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setPreview(true);
    dialog.current.showModal();
  };

  return (
    <figure className="study-gallery">
      <div className="study-media">
        <div className="study-media-surface">
          <a href={image.src} target="_blank" rel="noopener noreferrer" onClick={openPreview} className="study-screenshot" aria-label={`Enlarge screenshot: ${image.label}`}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
            <span className="study-expand"><Maximize2 size={17} aria-hidden="true" /></span>
          </a>
        </div>
      </div>
      <figcaption className="study-gallery-bar">{image.label}</figcaption>
      <dialog ref={dialog} className="screenshot-viewer" aria-label={image.label} onClose={() => setPreview(false)} onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        {preview && (
          <div className="screenshot-viewer-body">
            <header>
              <strong>{image.label}</strong>
              <a href={image.src} target="_blank" rel="noopener noreferrer">Open original <ArrowUpRight aria-hidden="true" /></a>
              <button type="button" autoFocus aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
            </header>
            <div><img src={image.src} alt={image.alt} width={image.width} height={image.height} /></div>
          </div>
        )}
      </dialog>
    </figure>
  );
};

const catalog: readonly Project[] = [...caseStudies, ...additionalProjects];
const defaultProject = catalog[0];

const ProjectDetails = ({ project }: { project: Project }) => (
  <>
    <details className="study-decisions disclosure">
      <summary>Engineering decisions</summary>
      <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
    </details>
    {project.architecture && (
      <details className="study-decisions disclosure">
        <summary>Interactive architecture</summary>
        <ArchitectureDiagram system={project.architecture} />
      </details>
    )}
  </>
);

const TourStudy = ({ project, tour }: { project: Project; tour: NonNullable<Project["tour"]> }) => (
  <article id={project.id} className="tour-study" aria-labelledby={`${project.id}-title`}>
    <header>
      <h3 id={`${project.id}-title`}>{project.title}</h3>
      <p>{project.result}</p>
    </header>
    <ProjectTour steps={tour}><ProjectLinks project={project} /></ProjectTour>
    {project.note && <p className="study-note">{project.note}</p>}
    <div className="study-description">
      <div>
        <h4>What I did</h4>
        <p>{project.description}</p>
      </div>
      <div>
        <h4>Built with</h4>
        <p>{project.tools.join(", ")}</p>
      </div>
    </div>
    <ProjectDetails project={project} />
  </article>
);

const ProjectStudy = ({ project }: { project: Project }) => (
  <article id={project.id} className="project-study" aria-labelledby={`${project.id}-title`}>
    <header className="study-heading">
      <p>{project.category} <span aria-hidden="true">/</span> {project.year}</p>
      <h3 id={`${project.id}-title`}>{project.title}</h3>
      <p className="study-result">{project.result}</p>
    </header>
    {project.image && <ProjectScreenshot image={project.image} />}
    <div className="study-resources"><ProjectLinks project={project} /></div>
    <div className="study-description">
      <div>
        <h4>My contribution</h4>
        <p>{project.description}</p>
      </div>
      <div>
        <h4>Technology</h4>
        <p>{project.tools.join(", ")}</p>
      </div>
    </div>
    {project.flow && <ProjectFlow steps={project.flow} />}
    <ProjectDetails project={project} />
  </article>
);

const Projects = () => {
  const [filter, setFilter] = useState("All work");
  const [selection, setSelection] = useState(defaultProject.id);
  const section = useRef<HTMLElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const archive = useRef<HTMLDetailsElement>(null);
  const matched = catalog.filter(project => filter === "All work" || project.domain === filter);
  const selected = matched.find(project => project.id === selection) ?? matched[0];
  const featured = matched.filter(project => caseStudies.includes(project));
  const additional = matched.filter(project => !caseStudies.includes(project));
  const hasFeatured = featured.length > 0;
  const visibleIndex = hasFeatured ? featured : additional;
  const selectedInArchive = !caseStudies.includes(selected);

  useEffect(() => {
    let frame = 0;
    const followHash = () => {
      const target = location.hash.slice(1);
      const project = catalog.find(item => target && (item.id === target || item.formerId === target));
      if (!project) return;
      if (project.id !== target) history.replaceState(history.state, "", `#${project.id}`);
      setFilter(value => value === project.domain ? value : "All work");
      setSelection(project.id);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => section.current?.scrollIntoView());
    };
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followHash);
    };
  }, []);

  useEffect(() => {
    if (archive.current && selectedInArchive) archive.current.open = true;
  }, [selected.id, selectedInArchive]);

  const openProject = (project: Project) => {
    setSelection(project.id);
    const hash = `#${project.id}`;
    if (location.hash !== hash) history.pushState(history.state, "", hash);
    const stage = workspace.current;
    if (stage && (stage.getBoundingClientRect().top < 104 || stage.getBoundingClientRect().top > window.innerHeight - 160)) {
      stage.scrollIntoView();
    }
  };

  const selectFilter = (value: string) => {
    if (value === filter) return;
    if (location.hash === `#${selected.id}`) history.replaceState(history.state, "", "#projects");
    setFilter(value);
    setSelection(catalog.find(project => value === "All work" || project.domain === value)?.id ?? defaultProject.id);
  };

  const renderIndex = (items: readonly Project[]) => items.map(project => (
    <a key={project.id} href={`#${project.id}`} aria-current={selected.id === project.id ? "true" : undefined} onClick={event => {
      if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      openProject(project);
    }}>
      <span><strong>{project.title}</strong><small>{project.category}</small></span>
    </a>
  ));

  return (
    <section ref={section} id="projects" aria-labelledby="projects-heading" className="section-standard work-section">
      <div className="layout-container">
        <div className="content-standard">
          <header className="projects-introduction">
            <h2 id="projects-heading" className="section-title">Selected work</h2>
            <p className="section-subtitle">Real screens from the things I built. Take the tour, or drag any screen to look around.</p>
          </header>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {["All work", ...domains].map(item => (
              <button type="button" key={item} onClick={() => selectFilter(item)} aria-pressed={filter === item}>{item}</button>
            ))}
            <span role="status">{matched.length} {matched.length === 1 ? "project" : "projects"}</span>
          </div>
          <div className="project-workspace">
            <div className="project-picker">
              <label htmlFor="project-picker">Project</label>
              <div>
                <select id="project-picker" value={selected.id} onChange={event => {
                  const project = matched.find(item => item.id === event.target.value);
                  if (project) openProject(project);
                }}>
                  {hasFeatured ? (
                    <>
                      <optgroup label="Case studies">
                        {featured.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}
                      </optgroup>
                      {additional.length > 0 && (
                        <optgroup label="More projects">
                          {additional.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}
                        </optgroup>
                      )}
                    </>
                  ) : additional.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}
                </select>
                <ChevronDown aria-hidden="true" />
              </div>
            </div>
            <nav className="project-index" aria-label="Project index">
              <div className="project-index-list">{renderIndex(visibleIndex)}</div>
              {hasFeatured && additional.length > 0 && (
                <details ref={archive} className="project-archive disclosure">
                  <summary>More projects <span>{additional.length}</span></summary>
                  <div className="project-index-list">{renderIndex(additional)}</div>
                </details>
              )}
            </nav>
            <div ref={workspace} className="project-stage">
              {selected.tour
                ? <TourStudy key={selected.id} project={selected} tour={selected.tour} />
                : <ProjectStudy key={selected.id} project={selected} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
