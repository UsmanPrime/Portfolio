import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { attacks, defences, isFinance, isMachine, labelledNodes, labelPosition, machineIds, nodes } from "@/data/labScenario";
import type { AttackId, DefenceId, MachineId, NodeId } from "@/data/labScenario";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { createLabSimulation, healthyMachines, initialLog } from "@/lib/labSimulation";
import type { LabEvent, LabResult, MachineState } from "@/lib/labSimulation";
import type { LabScene } from "@/lib/labScene";

const LOG_LINES = 9;
const RESULT_DELAY = 900;
const clockText = (seconds: number) => `${seconds.toFixed(1)} s`;
const isStacked = () => window.matchMedia("(max-width: 1000px)").matches;

// Rounded so the server and every browser write the same style.
const labelStyles = Object.fromEntries(labelledNodes.map(id => {
  const { x, y } = labelPosition(id);
  return [id, { "--x": x.toFixed(3), "--y": y.toFixed(3) } as CSSProperties];
})) as Partial<Record<NodeId, CSSProperties>>;

function describeMachine({ infected, alerted, isolated }: MachineState) {
  if (isolated) return { state: "isolated", suffix: " isolated", spoken: "isolated" };
  if (infected && alerted) return { state: "alert", suffix: " alert", spoken: "alert, click to isolate" };
  if (infected) return { state: "infected", suffix: "", spoken: "infected, no alert" };
  return { state: undefined, suffix: "", spoken: "healthy" };
}

export default function NetworkLab() {
  const reduced = useMotionPreference();
  const [attack, setAttack] = useState<AttackId>("fileless");
  const [chosen, setChosen] = useState<DefenceId[]>(["yara", "intel"]);
  const [phase, setPhase] = useState<"idle" | "running" | "over">("idle");
  const [machines, setMachines] = useState(healthyMachines);
  const [log, setLog] = useState(initialLog);
  const [result, setResult] = useState<LabResult | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const lab = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLElement>(null);
  const resultPanel = useRef<HTMLDivElement>(null);
  const labels = useRef<Partial<Record<NodeId, HTMLElement | null>>>({});
  const scene = useRef<LabScene | null>(null);
  const resultTimer = useRef(0);
  const still = useRef(reduced);
  const [simulation] = useState(() => createLabSimulation(receive));

  /** Uses only setters and refs, so the first render's copy stays valid. */
  function receive(event: LabEvent) {
    scene.current?.handle(event);
    const update = (id: MachineId, change: Partial<MachineState>) =>
      setMachines(current => ({ ...current, [id]: { ...current[id], ...change } }));
    if (event.type === "infect") update(event.machine, { infected: event.infected });
    else if (event.type === "alert") update(event.machine, { alerted: true });
    else if (event.type === "isolate") update(event.machine, { isolated: true });
    else if (event.type === "log") {
      const { line } = event;
      setLog(current => [...current, line].slice(-LOG_LINES));
      if (line.tone === "alert" || line.tone === "action") setAnnouncement(`${line.source}: ${line.message}`);
    } else if (event.type === "finish") {
      const { result: outcome } = event;
      setPhase("over");
      resultTimer.current = window.setTimeout(() => {
        setResult(outcome);
        setAnnouncement(`${outcome.title}. ${outcome.detail} ${outcome.tip}`.trim());
      }, still.current ? 0 : RESULT_DELAY);
    }
  }

  useEffect(() => {
    still.current = reduced;
    scene.current?.setMotion(!reduced);
  }, [reduced]);

  // Run only while the lab is on screen in a visible tab.
  useEffect(() => {
    let frame = 0;
    let last = 0;
    let visible = false;
    const tick = (now: number) => {
      const seconds = Math.max(0, Math.min(.05, (now - last) / 1000));
      last = now;
      simulation.step(seconds);
      scene.current?.render(seconds);
      const text = clockText(simulation.time);
      if (clock.current && clock.current.textContent !== text) clock.current.textContent = text;
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    if (lab.current) observer.observe(lab.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      clearTimeout(resultTimer.current);
    };
  }, [simulation]);

  // Three.js loads once the page has settled and the lab is within half a screen.
  useEffect(() => {
    const element = stage.current;
    if (!element || failed) return;
    let cancelled = false;
    let idle = 0;
    let created: LabScene | undefined;
    const fail = () => { if (!cancelled) setFailed(true); };
    const load = async () => {
      try {
        const { createLabScene } = await import("@/lib/labScene");
        if (cancelled) return;
        created = createLabScene(element, {
          labels: labels.current,
          onSelect: id => labels.current[id]?.click(),
          onContextLost: fail,
        });
        created.setMotion(!still.current);
        await created.ready;
        if (cancelled) return;
        created.sync(simulation.machines);
        created.setMotion(!still.current);
        scene.current = created;
        setReady(true);
      } catch {
        fail();
      }
    };
    const loadWhenIdle = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(() => void load(), { timeout: 1500 });
      else void load();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (document.readyState === "complete") loadWhenIdle();
      else window.addEventListener("load", loadWhenIdle, { once: true });
    }, { rootMargin: "50% 0px" });
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("load", loadWhenIdle);
      if (idle) window.cancelIdleCallback(idle);
      created?.dispose();
      scene.current = null;
      setReady(false);
    };
  }, [failed, simulation]);

  // On small screens the result opens below the controls, out of view.
  useEffect(() => {
    if (result && isStacked()) {
      resultPanel.current?.scrollIntoView({ block: "nearest", behavior: still.current ? "instant" : "smooth" });
    }
  }, [result]);

  const clear = () => {
    clearTimeout(resultTimer.current);
    simulation.reset();
    scene.current?.sync(simulation.machines);
    setMachines(healthyMachines());
    setResult(null);
    setAnnouncement("");
    setPhase("idle");
    if (clock.current) clock.current.textContent = clockText(0);
  };
  const launch = () => {
    const stopping = simulation.running;
    clear();
    if (stopping) return;
    setLog([]);
    simulation.start(attack, chosen);
    setPhase("running");
    if (isStacked()) stage.current?.scrollIntoView({ block: "start", behavior: still.current ? "instant" : "smooth" });
  };
  const pickMachine = (id: MachineId) => {
    if (simulation.running) simulation.isolate(id);
    else scene.current?.nudge(id);
  };

  const running = phase === "running";
  const hits = machineIds.filter(id => machines[id].infected).length;
  return (
    <div ref={lab} className="layout-container network-lab">
      <div className="lab-controls">
        <h2 id="lab-heading" className="section-title">Defend this network</h2>
        <p>Pick an attack and two defences, then launch it. If an alert fires, click the machine to cut it off.</p>
        <fieldset>
          <legend>Attack</legend>
          <div className="lab-attacks">
            {attacks.map(({ id, name, summary }) => (
              <button key={id} type="button" aria-pressed={attack === id} disabled={running} onClick={() => { setAttack(id); clear(); }}>
                <i aria-hidden="true" /><b>{name}</b><small>{summary}</small>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Defences <span>{`${chosen.length} of 2`}</span></legend>
          <div className="lab-defences">
            {defences.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={chosen.includes(id)}
                disabled={running}
                onClick={() => {
                  setChosen(chosen.includes(id) ? chosen.filter(item => item !== id) : [...chosen, id].slice(-2));
                  clear();
                }}
              >
                <i aria-hidden="true" /><b>{name}</b>
              </button>
            ))}
          </div>
          <p className="lab-defence-summary">
            {defences.filter(({ id }) => chosen.includes(id)).map(({ summary }) => summary).join(" ") || "Nothing is watching this network."}
          </p>
        </fieldset>
        <button type="button" className="lab-launch" data-running={running || undefined} onClick={launch}>
          {running ? "Stop" : phase === "over" ? "Run it again" : "Launch the attack"}
        </button>
        <p className="lab-note">{`Everything here is simulated in your browser.${failed ? "" : " Drag to turn the network."}`}</p>
      </div>
      <div className="lab-view">
        <div ref={stage} className="lab-stage" role="group" aria-label="Simulated network" data-ready={ready || undefined} data-flat={failed || undefined}>
          {labelledNodes.map(id => {
            const props = {
              className: "lab-tag",
              style: labelStyles[id],
              ref: (element: HTMLElement | null) => { labels.current[id] = element; },
            };
            if (!isMachine(id)) return <div key={id} {...props}><span>{nodes[id].name}</span></div>;
            const { state, suffix, spoken } = describeMachine(machines[id]);
            return (
              <button
                key={id}
                {...props}
                type="button"
                data-state={state}
                data-minor={(isFinance(id) && id !== "fin2") || undefined}
                aria-label={`${nodes[id].name}, ${spoken}`}
                onClick={() => pickMachine(id)}
              >
                <span>{nodes[id].name + suffix}</span>
              </button>
            );
          })}
          <div className="lab-hud">
            <div>Time<b ref={clock}>{clockText(0)}</b></div>
            <div>Machines hit<b>{`${hits} of ${machineIds.length}`}</b></div>
          </div>
        </div>
        <div className="lab-console">
          <ol className="lab-log" aria-hidden="true">
            {log.map(({ id, time, source, message, tone }) => (
              <li key={id} data-tone={tone}><span>{time}</span><span>{source}</span><span>{message}</span></li>
            ))}
          </ol>
          <p className="sr-only" role="status">{announcement}</p>
          {result && (
            <div ref={resultPanel} className="lab-result">
              <div>
                <h3>{result.title}</h3>
                <p>{result.detail}</p>
                {result.tip && <p>{result.tip}</p>}
              </div>
              <ul>
                {result.report.map(({ step, result: verdict, tone }) => (
                  <li key={step} data-tone={tone}><span>{step}</span><b>{verdict}</b></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
