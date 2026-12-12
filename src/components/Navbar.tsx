import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Menu, Pause, Play, X } from "lucide-react";
import { toggleMotion, useMotionPreference } from "@/hooks/useMotionPreference";

const links = [
  ["about", "About"],
  ["projects", "Work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["certifications", "Certifications"],
  ["lab", "Lab"],
  ["resume", "Resume"],
  ["contact", "Contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [overHero, setOverHero] = useState(true);
  const reduced = useMotionPreference();
  const bar = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const desktopLinks = useRef<HTMLDivElement>(null);
  const underline = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const update = () => {
      const parent = desktopLinks.current;
      const line = underline.current;
      const link = parent?.querySelector<HTMLElement>('[aria-current="location"]');
      if (!parent || !line) return;
      // Read geometry before writing styles; the underline scales instead of
      // animating width (which caused layout on active-section changes).
      const inset = 10;
      const width = link ? link.offsetWidth - inset * 2 : 0;
      const left = link ? link.offsetLeft + inset : 0;
      line.style.opacity = link ? "1" : "0";
      if (link) {
        line.style.transform = `translateX(${left}px) scaleX(${width})`;
      }
    };
    update();
    const observer = new ResizeObserver(update);
    if (desktopLinks.current) observer.observe(desktopLinks.current);
    return () => observer.disconnect();
  }, [active]);
  useEffect(() => {
    let frame = 0;
    let dirty = true;
    let started = false;
    let height = 0;
    let barHeight = 0;
    let previousHero = true;
    let tops: number[] = [];
    let previous = "";
    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      if (dirty) {
        height = document.documentElement.scrollHeight - window.innerHeight;
        tops = links.map(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) + scrollY);
        barHeight = bar.current?.offsetHeight ?? 0;
        dirty = false;
      }
      if (progress.current)
        progress.current.style.transform = `scaleX(${height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0})`;
      const anchorLine = scrollY + barHeight;
      const inHero = anchorLine < tops[0] - 1;
      if (inHero !== previousHero) { previousHero = inHero; setOverHero(inHero); }
      let current = "";
      links.forEach(([id], index) => {
        if (tops[index] <= anchorLine + 2)
          current = id;
      });
      if (height > 0 && scrollY >= height - 8) current = "contact";
      if (current !== previous) { previous = current; setActive(current); }
    };
    const scroll = () => {
      if (started && !frame) frame = requestAnimationFrame(update);
    };
    let startupFrame = requestAnimationFrame(() => {
      startupFrame = requestAnimationFrame(() => { started = true; scroll(); });
    });
    const invalidate = () => { dirty = true; scroll(); };
    const resize = new ResizeObserver(invalidate);
    document.querySelectorAll('main > section[id]').forEach(section => resize.observe(section));
    if (bar.current) resize.observe(bar.current);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", invalidate);
    return () => {
      cancelAnimationFrame(startupFrame);
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", invalidate);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  const activateSectionLink = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (open) setOpen(false);
    const heading = document.getElementById(id)?.querySelector("h2");
    if (heading) {
      heading.tabIndex = -1;
      // Let the browser complete the fragment jump before moving keyboard focus.
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }
  };
  return (
    <nav
      className="portfolio-nav fixed top-0 inset-x-0 z-50"
      aria-label="Main navigation"
      data-at-hero={overHero}
    >
      <div className="layout-container">
        <div ref={bar} className="nav-bar flex items-center justify-between gap-4">
          <a
            href="#home"
            className="nav-brand panel-interactive flex items-center gap-2.5 shrink-0"
            aria-label="Usman Ibrahim home"
          >
            <img src="/brand/portfolio-tab.svg" width={34} height={34} alt="" />
            <span className="font-semibold text-sm">
              usman<span className="text-primary">.ibrahim</span>
            </span>
          </a>
          <div ref={desktopLinks} className="desktop-nav-links hidden lg:flex">
            <span ref={underline} className="active-section-underline" aria-hidden="true" />
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={event => { if (event.detail === 0) activateSectionLink(event, id); }}
                aria-current={active === id ? "location" : undefined}
                className="nav-section-link"
              >
                <span>{label}</span>
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              className="panel-interactive motion-control"
              onClick={toggleMotion}
              aria-pressed={reduced}
              aria-label={
                reduced
                  ? "Motion off. Resume animations"
                  : "Motion on. Pause animations"
              }
            >
              {reduced ? <Play size={12} /> : <Pause size={12} />}
              <span className="hidden sm:inline">
                {reduced ? "Motion off" : "Motion on"}
              </span>
            </button>
            <button
              ref={menuButton}
              className="nav-menu-toggle panel-interactive lg:hidden p-2.5 text-muted-foreground"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation" : "Open navigation"}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <div
          id="mobile-navigation"
          hidden={!open}
          className={open ? "lg:hidden grid grid-cols-2 gap-1 pb-5 border-t border-border pt-3" : "hidden"}
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={event => activateSectionLink(event, id)}
              aria-current={active === id ? "location" : undefined}
              className="nav-section-link"
            >
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>
      <div ref={progress} className="nav-progress" aria-hidden="true" />
    </nav>
  );
}
