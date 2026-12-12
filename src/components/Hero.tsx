import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
} from "lucide-react";
import { rootSentinelOverview } from "@/data/caseStudies";
import { useSurfaceTilt } from "@/hooks/useSurfaceTilt";

export default function Hero() {
  const portrait = useSurfaceTilt(8);
  return (
    <section id="home" className="hero-section theme-dark">
      <div className="hero-shell layout-container">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-kicker"><span aria-hidden="true" /> Open to cybersecurity and software development roles</p>
            <h1>Usman Ibrahim</h1>
            <p className="hero-statement">
              Security engineering & software development
            </p>
            <p className="hero-description">
              I build secure applications and tools for defenders, from a source-code transfer gateway to endpoint monitoring labs.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="panel-interactive hero-primary">
                Explore my work <ArrowDown aria-hidden="true" />
              </a>
              <a href="#resume" className="panel-interactive hero-secondary">
                <FileText aria-hidden="true" /> Resume
              </a>
            </div>
          </div>
          <div className="hero-media">
            <div ref={portrait} className="hero-portrait">
              <img
                src="/portrait/usman-hero-960.webp"
                srcSet="/portrait/usman-hero-480.webp 480w, /portrait/usman-hero-960.webp 960w"
                sizes="(max-width: 849px) 80vw, 470px"
                width={960}
                height={1106}
                alt="Portrait of Usman Ibrahim"
              />
            </div>
            <a href="#rootsentinel" className="hero-feature">
              <img src={rootSentinelOverview.src} alt="" width={rootSentinelOverview.width} height={rootSentinelOverview.height} loading="lazy" />
              <span><small>Featured case study</small><strong>RootSentinel DLP</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-status-row">
          <span>Islamabad, Pakistan <span aria-hidden="true">/</span> FAST NUCES, Class of 2028</span>
          <a href="https://github.com/UsmanPrime" target="_blank" rel="noopener noreferrer" className="panel-interactive">
            <Github aria-hidden="true" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/usman-ibrahim-992253276/" target="_blank" rel="noopener noreferrer" className="panel-interactive">
            <Linkedin aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
