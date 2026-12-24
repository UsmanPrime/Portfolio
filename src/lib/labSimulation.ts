import { attacks, backgroundLog, isFinance, isMachine, machineIds, nodes } from "@/data/labScenario";
import type { AttackId, AttackStep, DefenceId, MachineId, NodeId } from "@/data/labScenario";

/* The attack simulation. No DOM and no Three.js: it takes time steps and emits events. */

export interface MachineState { infected: boolean; alerted: boolean; isolated: boolean }
export type MachineStates = Record<MachineId, MachineState>;

export interface LogLine {
  id: number;
  /** Seconds since launch, or "--" while nothing is running. */
  time: string;
  source: string;
  message: string;
  tone: "background" | "info" | "alert" | "action";
}
export interface ReportLine { step: string; result: string; tone: "neutral" | "good" | "bad" }
export type Outcome = "contained" | "held" | "lost";
export interface LabResult {
  outcome: Outcome;
  time: number;
  machinesHit: number;
  alerted: boolean;
  title: string;
  detail: string;
  tip: string;
  report: ReportLine[];
}

export type LabEvent =
  | { type: "packet"; from: NodeId; to: NodeId; duration: number }
  | { type: "infect"; machine: MachineId; infected: boolean }
  | { type: "alert"; machine: MachineId }
  | { type: "isolate"; machine: MachineId }
  | { type: "log"; line: LogLine }
  | { type: "finish"; result: LabResult };

/* ---------- cable routes ---------- */

export interface Route { points: [number, number][]; marks: number[]; length: number }

/** The finance cables meet here before they reach the core switch. */
const FINANCE_BUS = 3.9;

/** Corners of the cable from a node to the core switch. */
export function cableToCore(id: NodeId): [number, number][] {
  const { x, z } = nodes[id];
  if (id === "core") return [[0, 0]];
  if (isFinance(id)) return [[x, z], [x, FINANCE_BUS], [0, FINANCE_BUS], [0, 0]];
  if (id === "fw") return [[x, z], [0, z], [0, 0]];
  if (id === "net") return [[x, z], [nodes.fw.x, z], ...cableToCore("fw")];
  return [[x, z], [x, 0], [0, 0]];
}

export function routeBetween(from: NodeId, to: NodeId): Route {
  const points: [number, number][] = [];
  const marks: number[] = [];
  for (const point of [...cableToCore(from), ...cableToCore(to).reverse()]) {
    const last = points[points.length - 1];
    const distance = last ? Math.hypot(point[0] - last[0], point[1] - last[1]) : 0;
    if (last && distance < .01) continue;
    points.push(point);
    marks.push((marks[marks.length - 1] ?? 0) + distance);
  }
  return { points, marks, length: marks[marks.length - 1] };
}

/** Attack packets cross any route within 1.5 seconds. */
const packetDuration = (from: NodeId, to: NodeId) => Math.min(1.5, routeBetween(from, to).length / 9);

/* ---------- simulation ---------- */

const PREFILLED_LINES = 7;
const AUTO_RESPONSE_DELAY = 1.6;

/** Shown before the first step, so the prerendered page and the browser agree. */
export const initialLog: LogLine[] = backgroundLog
  .slice(0, PREFILLED_LINES)
  .map((line, id) => ({ ...line, id, time: "--", tone: "background" }));

export const healthyMachines = () =>
  Object.fromEntries(machineIds.map(id => [id, { infected: false, alerted: false, isolated: false }])) as MachineStates;

const joinNames = (ids: MachineId[]) => {
  const names = ids.map(id => nodes[id].name);
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};

export function createLabSimulation(emit: (event: LabEvent) => void) {
  let attack: AttackId = "fileless";
  let active: DefenceId[] = [];
  let running = false;
  let time = 0;
  let nextStep = 0;
  let machines = healthyMachines();
  let report: ReportLine[] = [];
  let pending: { at: number; run: () => void }[] = [];
  let alerted = false;
  let exitBlocked = false;
  let manualIsolations = 0;
  let healthyIsolations = 0;
  let lineId = initialLog.length;
  let nextBackground = PREFILLED_LINES;
  let backgroundTimer = 0;

  const has = (id: DefenceId) => active.includes(id);
  const nameOf = (id: NodeId) => nodes[id].name;
  const footholds = () => machineIds.filter(id => machines[id].infected && !machines[id].isolated);
  const note = (step: AttackStep, result: string, tone: ReportLine["tone"]) => report.push({ step: step.label, result, tone });
  const noteSeen = (step: AttackStep, seen: boolean) => note(step, seen ? "Seen" : "Missed", seen ? "good" : "bad");

  const log = (source: string, message: string, tone: LogLine["tone"] = "info") =>
    emit({ type: "log", line: { id: lineId++, time: running ? time.toFixed(1) : "--", source, message, tone } });

  /** Send an attack packet. `arrive` runs when it reaches the far end. */
  const send = (from: NodeId, to: NodeId, arrive?: () => void) => {
    const duration = packetDuration(from, to);
    emit({ type: "packet", from, to, duration });
    if (arrive) pending.push({ at: time + duration, run: arrive });
  };
  const setInfected = (id: MachineId, infected: boolean) => {
    machines[id].infected = infected;
    emit({ type: "infect", machine: id, infected });
  };
  const raiseAlert = (id: MachineId, source: string, message: string) => {
    machines[id].alerted = true;
    alerted = true;
    log(source, message, "alert");
    emit({ type: "alert", machine: id });
    if (has("auto") && !machines[id].isolated) {
      pending.push({
        at: time + AUTO_RESPONSE_DELAY,
        run: () => {
          if (machines[id].isolated) return;
          log("n8n", `Workflow isolates ${nameOf(id)}`, "action");
          cutOff(id);
        },
      });
    }
  };
  const cutOff = (id: MachineId) => {
    machines[id].isolated = true;
    emit({ type: "isolate", machine: id });
    if (machineIds.some(key => machines[key].infected) && !footholds().length) finish("contained");
  };

  function finish(outcome: Outcome) {
    if (!running) return;
    running = false;
    const machinesHit = machineIds.filter(id => machines[id].infected).length;
    const fileless = attack === "fileless";
    let title: string, detail: string;
    if (outcome === "contained") {
      title = `Contained in ${time.toFixed(1)} seconds`;
      detail = machinesHit === 0
        ? "Nothing was infected."
        : machinesHit === 1
          ? "One machine hit, and the attacker is cut off."
          : `${machinesHit} machines hit before you cut the attacker off.`;
      if (healthyIsolations) detail += ` You also took ${healthyIsolations} healthy machine${healthyIsolations > 1 ? "s" : ""} offline.`;
      if (has("auto") && !manualIsolations && machinesHit) detail += " The alert started the response, so nobody had to click.";
    } else if (outcome === "held") {
      title = "Held, but not finished";
      const left = footholds();
      if (!fileless) detail = "The passwords never left. FIN-02 is still infected, so isolate it next time.";
      else if (has("segments")) detail = "The segments stopped the spread. FIN-02 is still infected and its password is stolen, so isolate it next time.";
      else detail = `You isolated DOMAIN in time. ${joinNames(left)} ${left.length > 1 ? "are" : "is"} still infected, so isolate ${left.length > 1 ? "them" : "it"} next time.`;
    } else {
      title = fileless ? "The attacker owns the domain" : "The passwords are gone";
      detail = alerted
        ? "The alert fired, but nobody cut the machine off in time."
        : "No alert ever fired. You could see it happen, but the security team could not.";
    }
    let tip = "";
    if (outcome !== "contained") {
      if (!alerted) tip = fileless ? "Fileless attacks leave no file to scan. Try Sysmon rules." : "Try YARA, or watch what programs do with Sysmon rules.";
      else if (!has("auto")) tip = "Click the machine when it alerts, or add Auto response.";
    }
    emit({ type: "finish", result: { outcome, time, machinesHit, alerted, title, detail, tip, report } });
  }

  function play(step: AttackStep) {
    const { action } = step;
    if (action === "deliver") {
      note(step, "Delivered", "neutral");
      send("net", "fin2", () => {
        if (machines.fin2.isolated) {
          report[0].result = "Blocked";
          finish("contained");
          return;
        }
        setInfected("fin2", true);
        log("Mail", "“Invoice 4471” opened on FIN-02");
      });
      return;
    }

    // The attacker acts from the planned machine, or the newest one still in reach.
    const held = footholds();
    if (!held.length) return;
    const from = held.find(id => id === step.from) ?? held[held.length - 1];
    const name = nameOf(from);

    if (action === "runFile") {
      if (has("yara")) {
        note(step, "Stopped by YARA", "good");
        raiseAlert(from, "YARA", "Known stealer matched. File quarantined");
        setInfected(from, false);
        finish("contained");
        return;
      }
      noteSeen(step, has("sysmon"));
      if (has("sysmon")) raiseAlert(from, "Sysmon", `Unknown program started from Downloads on ${name}`);
    } else if (action === "runScript") {
      if (has("sysmon")) {
        noteSeen(step, true);
        raiseAlert(from, "Sysmon", `WINWORD.EXE started hidden PowerShell on ${name}`);
      } else note(step, has("yara") ? "Missed. No file to scan" : "Missed", "bad");
    } else if (action === "callHome") {
      if (has("intel") && attack === "stealer") {
        exitBlocked = true;
        send(from, "fw");
        note(step, "Blocked by threat intel", "good");
        raiseAlert(from, "pfSense", `${name} tried a known bad address. Blocked`);
      } else {
        send(from, "net");
        note(step, has("intel") ? "Missed. New address" : "Missed", "bad");
        log("pfSense", `${name} to 203.0.113.48:443 allowed`);
      }
    } else if (action === "readBrowser") {
      noteSeen(step, has("sysmon"));
      if (has("sysmon")) raiseAlert(from, "Sysmon", `Browser password store read on ${name}`);
    } else if (action === "readMemory") {
      noteSeen(step, has("sysmon"));
      if (has("sysmon")) raiseAlert(from, "Sysmon", `rundll32.exe read lsass memory on ${name}`);
    } else if (action === "exfiltrate") {
      if (exitBlocked) {
        send(from, "fw");
        note(step, "Blocked", "good");
        finish("held");
      } else {
        note(step, "Passwords gone", "bad");
        send(from, "net", () => finish("lost"));
      }
    } else if (step.to && isMachine(step.to)) {
      moveTo(step, from, step.to);
    }
  }

  function moveTo(step: AttackStep, from: MachineId, to: MachineId) {
    const last = step.action === "takeDomain";
    if (machines[to].isolated) {
      note(step, "Target was isolated", "good");
      send(from, "core");
      if (last) finish("held");
    } else if (has("segments") && isFinance(from)) {
      send(from, "core");
      note(step, "Blocked by segments", "good");
      raiseAlert(from, "pfSense", `Finance to ${nameOf(to)} denied`);
      if (last) finish("held");
    } else {
      noteSeen(step, has("sysmon"));
      send(from, to, () => {
        if (machines[to].isolated) return;
        setInfected(to, true);
        if (has("sysmon")) raiseAlert(to, "Wazuh", `New admin logon on ${nameOf(to)} from ${nameOf(from)}`);
        if (last) finish("lost");
      });
    }
  }

  function reset() {
    running = false;
    time = 0;
    nextStep = 0;
    machines = healthyMachines();
    report = [];
    pending = [];
    alerted = false;
    exitBlocked = false;
    manualIsolations = 0;
    healthyIsolations = 0;
  }

  return {
    get running() { return running; },
    get time() { return time; },
    /** A copy, so callers can keep it as a snapshot. */
    get machines(): MachineStates {
      return Object.fromEntries(machineIds.map(id => [id, { ...machines[id] }])) as MachineStates;
    },
    start(chosenAttack: AttackId, chosenDefences: DefenceId[]) {
      reset();
      attack = chosenAttack;
      active = [...chosenDefences];
      running = true;
    },
    reset,
    isolate(id: MachineId) {
      if (!running || machines[id].isolated) return;
      manualIsolations++;
      if (!machines[id].infected) healthyIsolations++;
      log("You", `Isolated ${nameOf(id)}`, "action");
      cutOff(id);
    },
    step(seconds: number) {
      backgroundTimer -= seconds;
      if (backgroundTimer < 0) {
        backgroundTimer = running ? 1.5 : 2.2;
        const { source, message } = backgroundLog[nextBackground++ % backgroundLog.length];
        log(source, message, "background");
      }
      if (!running) return;
      time += seconds;
      const due = pending.filter(item => item.at <= time);
      pending = pending.filter(item => item.at > time);
      for (const item of due) if (running) item.run();
      const { steps } = attacks.find(({ id }) => id === attack)!;
      while (running && nextStep < steps.length && time >= steps[nextStep].at) play(steps[nextStep++]);
    },
  };
}

export type LabSimulation = ReturnType<typeof createLabSimulation>;
