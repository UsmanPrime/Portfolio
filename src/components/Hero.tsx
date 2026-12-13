import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
} from "lucide-react";
import { rootSentinelOverview } from "@/data/caseStudies";
import { useSurfaceTilt } from "@/hooks/useSurfaceTilt";

const PORTRAIT_POSITION = "50% 92%";
const PORTRAIT_SCALE_COMPACT = 1.37;
const PORTRAIT_SCALE_WIDE = 1.42;
const PORTRAIT_BRIGHTNESS = 1.11;
const PORTRAIT_TINT = "151 29% 24%";
const PORTRAIT_OVERLAY_OPACITY = 0.55;
const PORTRAIT_EDGE_SHADE = 0.42;
const PORTRAIT_SHADOW_LIFT = 0.60;
const PORTRAIT_GLOW_STRENGTH = 0.22;
// Size the source for the enlarged CSS crop. Keep the preload in index.html in sync.
const PORTRAIT_SIZES = "(max-width: 451px) 113vw, (max-width: 639px) 511px, (max-width: 849px) 625px, (max-width: 1180px) 56vw, 625px";

const portraitStyle = {
  "--portrait-position": PORTRAIT_POSITION,
  "--portrait-scale-compact": PORTRAIT_SCALE_COMPACT,
  "--portrait-scale-wide": PORTRAIT_SCALE_WIDE,
  "--portrait-brightness": PORTRAIT_BRIGHTNESS,
  "--portrait-tint": PORTRAIT_TINT,
  "--portrait-overlay-opacity": PORTRAIT_OVERLAY_OPACITY,
  "--portrait-edge-shade": PORTRAIT_EDGE_SHADE,
  "--portrait-shadow-lift": PORTRAIT_SHADOW_LIFT,
  "--portrait-glow-strength": PORTRAIT_GLOW_STRENGTH,
} as CSSProperties;

export default function Hero() {
  const portraitFrame = useSurfaceTilt();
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
          <div className="hero-media" style={portraitStyle}>
            <div className="hero-portrait-frame" ref={portraitFrame}>
              <div className="hero-portrait">
                <img
                  src="/portrait/usman-hero-960.webp"
                  srcSet="/portrait/usman-hero-480.webp 480w, /portrait/usman-hero-960.webp 960w"
                  sizes={PORTRAIT_SIZES}
                  width={960}
                  height={1106}
                  alt="Portrait of Usman Ibrahim"
                />
              </div>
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
