import { ArrowRight } from "lucide-react";
import SkillGraph from "./SkillGraph";

const skillGroups = [
  {
    title: "Security Operations",
    domain: "security" as const,
    skills: [
      { name: "SOC Operations" },
      { name: "Alert Triage" },
      { name: "Incident Response" },
      { name: "DFIR" },
      { name: "Threat Hunting" },
      { name: "IOC Analysis" },
      { name: "Splunk" },
      { name: "Wazuh" },
      { name: "Elastic Stack (ELK)" },
      { name: "Wireshark" },
      { name: "Volatility 3" },
      { name: "MITRE ATT&CK" },
      { name: "n8n (SOAR)" },
      { name: "CDB Threat-Intel Lists" },
    ],
  },
  {
    title: "Application Security",
    domain: "security" as const,
    skills: [
      { name: "RBAC" },
      { name: "Data Loss Prevention" },
      { name: "Cryptographic Audit Trails" },
      { name: "Row Level Security (RLS)" },
      { name: "Input Validation (Zod)" },
      { name: "SQLi/XSS Prevention" },
      { name: "JWT Session Hardening" },
      { name: "CSP / HSTS" },
      { name: "Rate Limiting" },
      { name: "IAM / Secrets Management" },
      { name: "gosec (SAST)" },
    ],
  },
  {
    title: "Full-Stack Development",
    domain: "dev" as const,
    skills: [
      { name: "React" },
      { name: "FastAPI" },
      { name: "Django" },
      { name: "PostgreSQL" },
      { name: "SQL Server" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "REST APIs" },
      { name: "Tailwind CSS" },
      { name: "Helmet.js" },
      { name: "JWT Authentication" },
      { name: "Next.js" },
      { name: "Vercel" },
    ],
  },
  {
    title: "Systems & Languages",
    domain: "dev" as const,
    skills: [
      { name: "Python" },
      { name: "Go (Golang)" },
      { name: "C++" },
      { name: "x86 Assembly (MASM32)" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Bash" },
      { name: "PowerShell" },
    ],
  },
  {
    title: "Network & Infrastructure",
    domain: "security" as const,
    skills: [
      { name: "TCP/IP" },
      { name: "DNSSEC / RPZ" },
      { name: "OSPF" },
      { name: "EIGRP" },
      { name: "RIPv2" },
      { name: "NAT" },
      { name: "Extended ACLs" },
      { name: "Cisco Packet Tracer" },
      { name: "Docker" },
      { name: "Linux" },
    ],
  },
  {
    title: "Software Engineering",
    domain: "dev" as const,
    skills: [
      { name: "OOP" },
      { name: "Data Structures & Algorithms" },
      { name: "SOLID Principles" },
      { name: "Design Patterns" },
      { name: "Git" },
      { name: "GitHub Actions" },
      { name: "CMake" },
      { name: "Agile" },
    ],
  },
];

const evidence = [
  { title: "Detect endpoint activity", tools: "Wazuh, Sysmon, Windows Defender", summary: "Collected endpoint telemetry and tested custom detections in a home lab.", href: "#wazuh", project: "Wazuh SOC Home Lab" },
  { title: "Control source-code transfers", tools: "FastAPI, PostgreSQL, SHA-256", summary: "Built the gateway, content matching, and verifiable release records.", href: "#rootsentinel", project: "RootSentinel DLP" },
  { title: "Isolate tenant data", tools: "Next.js, Supabase, PostgreSQL RLS", summary: "Enforced role permissions across the client, server, and database.", href: "#pims", project: "PIMS" },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-standard skills-section">
      <div className="layout-container">
        <div className="content-standard">
          <header className="section-heading">
            <h2 id="skills-heading" className="section-title">Technical skills</h2>
          </header>
          <div className="skills-reference">
            <div className="skills-matrix">
              {skillGroups.map(group => {
                const id = `skills-${group.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
                return (
                  <section key={group.title} aria-labelledby={id} className="skills-row" tabIndex={-1}>
                    <h3 id={id}>{group.title}</h3>
                    <ul aria-label={`${group.title} skills`}>
                      {group.skills.map((skill, index) => <li key={skill.name} className="skills-tag">{skill.name}{index < group.skills.length - 1 && <span aria-hidden="true">,</span>}</li>)}
                    </ul>
                  </section>
                );
              })}
            </div>
          <aside className="skills-proof theme-dark" aria-labelledby="skills-proof-heading">
              <h3 id="skills-proof-heading">Applied in projects</h3>
              {evidence.map(example => (
                <a key={example.href} href={example.href} className="skill-example">
                  <div>
                    <strong>{example.title}</strong>
                    <span>{example.tools}</span>
                    <p>{example.summary}</p>
                    <span className="skill-example-project">{example.project}</span>
                  </div>
                  <ArrowRight aria-hidden="true" />
                </a>
              ))}
            </aside>
          </div>
          <details className="skills-map disclosure">
            <summary>Explore the skill map</summary>
            <SkillGraph groups={skillGroups} />
          </details>
        </div>
      </div>
    </section>
  );
}
