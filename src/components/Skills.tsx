import { ArrowRight } from "lucide-react";

const skillGroups = [
  {
    title: "Detection and SOC",
    skills: ["Wazuh", "Splunk", "Elastic", "Sysmon", "YARA", "MITRE ATT&CK"],
  },
  {
    title: "Forensics and response",
    skills: ["Volatility 3", "Wireshark", "Incident response", "IOC enrichment"],
  },
  {
    title: "Secure development",
    skills: ["Python", "Go", "TypeScript", "React", "FastAPI", "PostgreSQL", "Row Level Security", "JWT and access control"],
  },
  {
    title: "Infrastructure",
    skills: ["Linux", "Windows", "Docker", "pfSense", "n8n", "GitHub Actions"],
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
                  <section key={group.title} aria-labelledby={id} className="skills-row">
                    <h3 id={id}>{group.title}</h3>
                    <ul aria-label={`${group.title} skills`}>
                      {group.skills.map((skill, index) => <li key={skill} className="skills-tag">{skill}{index < group.skills.length - 1 && <span aria-hidden="true">,</span>}</li>)}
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
        </div>
      </div>
    </section>
  );
}
