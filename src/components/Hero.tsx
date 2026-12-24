import { useEffect, useRef } from "react";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import DlpEditor from "@/components/DlpEditor";
import FileSlabs from "@/components/FileSlabs";
import { dlpPresets } from "@/data/dlpSamples";
import { useDlpDemo } from "@/hooks/useDlpDemo";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { describeVerdict } from "@/lib/dlpScan";

// Widths follow the CSS portrait height. Keep the preload in index.html in sync.
const PORTRAIT_SIZES = "(max-width: 900px) 250px, 426px";
const checkFailed = { title: "Not checked", detail: "This browser could not hash the file, so there is no verdict." };

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduced = useMotionPreference();
  const { file, scan, failed, announcement, loadPreset, edit } = useDlpDemo();
  const verdict = failed ? checkFailed : describeVerdict(scan);

  useEffect(() => {
    const element = section.current;
    if (!element || reduced) return;
    let frame = 0;
    const tilt = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        element.style.setProperty("--pointer-x", (event.clientX / window.innerWidth - .5).toFixed(3));
        element.style.setProperty("--pointer-y", (event.clientY / window.innerHeight - .5).toFixed(3));
      });
    };
    element.addEventListener("pointermove", tilt, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", tilt);
      element.style.removeProperty("--pointer-x");
      element.style.removeProperty("--pointer-y");
    };
  }, [reduced]);

  return (
    <>
      <section ref={section} id="home" className="hero-section theme-dark" aria-labelledby="hero-heading">
        <div className="hero-layout layout-container">
          <div className="hero-copy">
            <p className="hero-status">Open to SOC and detection engineering roles and internships</p>
            <h1 id="hero-heading">Usman Ibrahim</h1>
            <p className="hero-role">SOC and detection engineering</p>
            <p className="hero-about">
              I triage alerts, write detection rules and build the software behind them. Cyber security student at FAST NUCES Islamabad, Class of 2028.
            </p>
            <div className="hero-actions">
              <a href="#projects" data-primary>See my work</a>
              <a href="/Usman_Ibrahim.pdf">Resume (PDF)</a>
            </div>
            <div className="hero-profiles">
              <a href="https://github.com/UsmanPrime" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" /></a>
              <a href="https://www.linkedin.com/in/usman-ibrahim-992253276/" target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <div className="hero-stage">
          <FileSlabs scan={scan} />
          <img
            className="hero-portrait"
            src="/portrait/usman-hero-680.webp"
            srcSet="/portrait/usman-hero-400.webp 400w, /portrait/usman-hero-680.webp 680w"
            sizes={PORTRAIT_SIZES}
            width={680}
            height={1101}
            alt="Portrait of Usman Ibrahim"
          />
        </div>
      </section>
      <section id="detector" className="detector" aria-labelledby="detector-heading">
        <div className="layout-container detector-bar">
          <div>
            <h2 id="detector-heading">Try to get protected code past my detector</h2>
            <p>Each slab is 1 KiB of the file. Red means it matches the protected original.</p>
          </div>
          <div className="detector-presets" role="group" aria-labelledby="detector-heading">
            {dlpPresets.map(({ label }, index) => (
              <button key={label} type="button" aria-pressed={file.preset === index} onClick={() => loadPreset(index)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="detector-verdict" data-blocked={(!failed && scan.reason !== null) || undefined}>
          <div className="layout-container">
            <strong>{verdict.title}</strong>
            <p>{verdict.detail}</p>
          </div>
          {/* The band updates at once. Screen readers hear it after typing pauses. */}
          <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
        </div>
      </section>
      <DlpEditor file={file} scan={scan} onEdit={edit} />
    </>
  );
}
