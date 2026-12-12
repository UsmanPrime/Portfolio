import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
} from "lucide-react";
import { rootSentinelOverview } from "@/data/caseStudies";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-shell layout-container">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-kicker">Cybersecurity student · FAST NUCES Islamabad</p>
            <h1>
              Usman
              <br />
              Ibrahim
            </h1>
            <p className="hero-statement">
              Security engineering, detection & digital forensics.
            </p>
            <p className="hero-description">
              I build secure applications and tools for defenders. My work spans source-code loss prevention, endpoint monitoring, and role-based systems.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="panel-interactive hero-primary">
                View selected work <ArrowUpRight aria-hidden="true" />
              </a>
              <a href="/Usman_Ibrahim.pdf" download className="panel-interactive hero-secondary">
                <FileText aria-hidden="true" /> Resume
              </a>
            </div>
          </div>
          <a href="#rootsentinel" className="hero-feature" aria-label="Read the RootSentinel DLP case study">
            <div className="hero-feature-top">
              <span>Featured project</span>
              <span>2026 · Data loss prevention</span>
            </div>
            <img src={rootSentinelOverview.src} alt={rootSentinelOverview.alt} width={rootSentinelOverview.width} height={rootSentinelOverview.height} />
            <div className="hero-feature-bottom">
              <div><strong>RootSentinel DLP</strong><span>File transfer controls and verifiable audit trails</span></div>
              <ArrowUpRight aria-hidden="true" />
            </div>
          </a>
        </div>
        <div className="hero-status-row">
          <span>Islamabad, Pakistan · Class of 2028</span>
          <span>Open to security engineering and SOC roles</span>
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
