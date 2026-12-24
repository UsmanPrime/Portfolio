/** Every name, address and event here is invented for the simulation. */

/** Floor positions, in scene units. The core switch is the origin. */
export const machines = {
  fin1: { name: "FIN-01", x: -1.25, z: 6.8, kind: "laptop" },
  fin2: { name: "FIN-02", x: 1.25, z: 6.8, kind: "laptop" },
  fin3: { name: "FIN-03", x: 3.75, z: 6.8, kind: "laptop" },
  fin4: { name: "FIN-04", x: 6.25, z: 6.8, kind: "laptop" },
  it: { name: "IT-ADMIN", x: -5, z: -2.6, kind: "laptop" },
  file: { name: "FILE-01", x: 6.3, z: -1.5, kind: "server" },
  dc: { name: "DOMAIN", x: 8.3, z: -3.9, kind: "server" },
} as const;

export const nodes = {
  net: { name: "Internet", x: -7.6, z: 6.6 },
  fw: { name: "Firewall", x: -4.2, z: 3 },
  core: { name: "", x: 0, z: 0 },
  soc: { name: "Wazuh", x: 1.2, z: -6.2 },
  ...machines,
} as const;

export type MachineId = keyof typeof machines;
export type NodeId = keyof typeof nodes;
export const machineIds = Object.keys(machines) as MachineId[];
export const labelledNodes = (Object.keys(nodes) as NodeId[]).filter(id => id !== "core");
export const isMachine = (id: NodeId): id is MachineId => id in machines;
export const isFinance = (id: NodeId) => id.startsWith("fin");

/** Orthographic camera shared by the 3D scene and the prerendered label positions. */
export const labCamera = {
  position: { x: 20, y: 21.5, z: 20 },
  pan: { x: .75, y: -.2, z: .25 },
  /** Scene units that must fit across and down the stage. Mirrored in .lab-tag. */
  width: 25.4,
  height: 16.4,
};

/** Where a label sits, in scene units right of and below the middle of the stage. */
export function labelPosition(id: NodeId, yaw = 0) {
  const { x, z } = nodes[id];
  const [dx, dz] = id === "net" || id === "fw" ? [.6, .9] : id === "soc" ? [1, .9] : [.9, .9];
  const [floorX, floorZ] = [x + dx, z + dz];
  const turnedX = floorX * Math.cos(yaw) + floorZ * Math.sin(yaw);
  const turnedZ = floorZ * Math.cos(yaw) - floorX * Math.sin(yaw);
  const { position, pan } = labCamera;
  const flat = Math.hypot(position.x, position.z);
  const length = Math.hypot(flat, position.y);
  const across = (px: number, pz: number) => (px * position.z - pz * position.x) / flat;
  const up = (px: number, py: number, pz: number) =>
    (py * flat - (px * position.x + pz * position.z) * position.y / flat) / length;
  return {
    x: across(turnedX - pan.x, turnedZ - pan.z),
    y: -up(turnedX - pan.x, -pan.y, turnedZ - pan.z),
  };
}

export type AttackId = "stealer" | "fileless";
export type StepAction =
  | "deliver" | "runFile" | "runScript" | "callHome" | "readBrowser" | "readMemory" | "exfiltrate" | "move" | "takeDomain";

export interface AttackStep {
  /** Seconds after launch. */
  at: number;
  action: StepAction;
  /** MITRE ATT&CK technique. */
  technique: string;
  label: string;
  from: NodeId;
  to?: NodeId;
}

interface Attack {
  id: AttackId;
  name: string;
  summary: string;
  steps: AttackStep[];
}

export const attacks: Attack[] = [
  {
    id: "stealer",
    name: "Infostealer",
    summary: "Grabs saved passwords. Based on a Lumma Stealer packet capture I investigated.",
    steps: [
      { at: 0, action: "deliver", technique: "T1566.001", label: "Phishing email opened", from: "net", to: "fin2" },
      { at: 3.5, action: "runFile", technique: "T1204.002", label: "Malware file started", from: "fin2" },
      { at: 7.5, action: "callHome", technique: "T1071.001", label: "Calls its server", from: "fin2", to: "net" },
      { at: 11.5, action: "readBrowser", technique: "T1555.003", label: "Browser passwords read", from: "fin2" },
      { at: 16.5, action: "exfiltrate", technique: "T1041", label: "Passwords sent out", from: "fin2", to: "net" },
    ],
  },
  {
    id: "fileless",
    name: "Fileless intruder",
    summary: "Hides in memory. Based on Silent Harvest, a CTF challenge I wrote.",
    steps: [
      { at: 0, action: "deliver", technique: "T1566.001", label: "Phishing email opened", from: "net", to: "fin2" },
      { at: 3.5, action: "runScript", technique: "T1059.001", label: "Word starts hidden PowerShell", from: "fin2" },
      { at: 7.5, action: "callHome", technique: "T1071.001", label: "Calls its server", from: "fin2", to: "net" },
      { at: 11.5, action: "readMemory", technique: "T1003.001", label: "Passwords read from memory", from: "fin2" },
      { at: 16.5, action: "move", technique: "T1021", label: "Jumps to IT-ADMIN", from: "fin2", to: "it" },
      { at: 21.5, action: "move", technique: "T1021", label: "Jumps to FILE-01", from: "fin2", to: "file" },
      { at: 27, action: "takeDomain", technique: "T1021", label: "Reaches the domain controller", from: "fin2", to: "dc" },
    ],
  },
];

export type DefenceId = "sysmon" | "yara" | "intel" | "segments" | "auto";

export const defences: { id: DefenceId; name: string; summary: string }[] = [
  { id: "sysmon", name: "Sysmon rules", summary: "Sysmon rules alert on suspicious programs." },
  { id: "yara", name: "YARA scan", summary: "YARA stops files that match known malware." },
  { id: "intel", name: "Threat intel", summary: "Threat intel blocks known bad addresses." },
  { id: "segments", name: "Segments", summary: "Segments keep finance away from the servers." },
  { id: "auto", name: "Auto response", summary: "Auto response isolates a machine when it alerts." },
];

export const backgroundLog: { source: string; message: string }[] = [
  { source: "Sysmon", message: "explorer.exe started chrome.exe" },
  { source: "pfSense", message: "FIN-04 to 198.51.100.20:443 allowed" },
  { source: "Windows", message: "s.khan signed in on FIN-01" },
  { source: "FIM", message: "Budget_Q4.xlsx changed on FILE-01" },
  { source: "Defender", message: "Definitions updated on FIN-03" },
  { source: "Sysmon", message: "EXCEL.EXE opened by explorer.exe" },
  { source: "DNS", message: "FIN-01 asked for intranet.example" },
  { source: "Windows", message: "Backup finished on FILE-01" },
  { source: "pfSense", message: "Printer blocked on port 53" },
];
