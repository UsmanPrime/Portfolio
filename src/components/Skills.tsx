import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowRight } from "lucide-react";

/** Every skill links to the internships and projects where it was used. */
const places = {
  netralink: { name: "NetraLink", kind: "Internship" },
  itsolera: { name: "ITSOLERA", kind: "Internship" },
  "tech-hierarchy": { name: "Tech Hierarchy", kind: "Internship" },
  "challenge-author": { name: "NASCON 2026", kind: "CTF" },
  rootsentinel: { name: "RootSentinel DLP", kind: "Project" },
  wazuh: { name: "Wazuh SOC Home Lab", kind: "Project" },
  elastic: { name: "Elastic Security Lab", kind: "Project" },
  pims: { name: "PIMS", kind: "Project" },
  residency: { name: "NextGen Residency", kind: "Project" },
} as const;

type Use = [place: keyof typeof places, what: string];

const skillGroups: { title: string; skills: Record<string, Use[]> }[] = [
  {
    title: "Detection and SOC",
    skills: {
      Wazuh: [
        ["tech-hierarchy", "Triaged 30+ alerts a day."],
        ["itsolera", "Deployed it on Windows and Linux and wrote custom rules."],
        ["wazuh", "Tested my own detections on machines I set up."],
      ],
      Splunk: [["tech-hierarchy", "Triaged alerts and mapped them to MITRE ATT&CK."]],
      Elastic: [
        ["itsolera", "Deployed it across Windows and Linux."],
        ["elastic", "Ran Elasticsearch, Kibana and Fleet Server."],
      ],
      Sysmon: [
        ["itsolera", "Collected process activity from endpoints."],
        ["wazuh", "Watched launched programs appear in the dashboard."],
        ["elastic", "Searched the same events in Kibana."],
      ],
      YARA: [
        ["itsolera", "Wrote custom YARA rules."],
        ["elastic", "Matched test malware files and searched the results."],
      ],
      "MITRE ATT&CK": [
        ["tech-hierarchy", "Mapped alerts to techniques before escalating them."],
        ["challenge-author", "Built a challenge around credential dumping, T1003.001."],
      ],
    },
  },
  {
    title: "Forensics and response",
    skills: {
      "Volatility 3": [["challenge-author", "Wrote a memory forensics challenge solved with it."]],
      Wireshark: [["itsolera", "Investigated a Lumma Stealer packet capture."]],
      "Incident response": [
        ["itsolera", "Wrote a five-phase response plan based on NIST guidance."],
        ["tech-hierarchy", "Escalated confirmed incidents and wrote the reports."],
      ],
      "IOC enrichment": [["itsolera", "Built a tool that checks indicators against VirusTotal and AbuseIPDB."]],
    },
  },
  {
    title: "Secure development",
    skills: {
      Python: [
        ["rootsentinel", "Built the gateway, integrity checks and audit log."],
        ["itsolera", "Wrote the indicator extraction tool."],
      ],
      Go: [["netralink", "Built the DNS analytics pipeline."]],
      TypeScript: [["pims", "Built access control for the client and server."]],
      React: [
        ["rootsentinel", "Used for the web app."],
        ["residency", "Used for the three portals."],
      ],
      FastAPI: [["rootsentinel", "Runs the file gateway."]],
      PostgreSQL: [
        ["netralink", "Built an append-only audit trail."],
        ["rootsentinel", "Stores the release records."],
        ["pims", "Enforces access inside the database."],
      ],
      "Row Level Security": [["pims", "Keeps each tenant’s data apart."]],
      "JWT and access control": [
        ["netralink", "Helped harden JWT validation."],
        ["residency", "Protected three role-based portals."],
      ],
    },
  },
  {
    title: "Infrastructure",
    skills: {
      Linux: [
        ["itsolera", "Deployed monitoring agents."],
        ["elastic", "Enrolled a Linux agent."],
      ],
      Windows: [
        ["itsolera", "Collected Defender and Sysmon logs."],
        ["elastic", "Hosted the Elastic stack."],
      ],
      Docker: [["rootsentinel", "Packages the app for deployment."]],
      pfSense: [["itsolera", "Collected firewall logs."]],
      n8n: [["itsolera", "Sent filtered Wazuh alerts by email."]],
      "GitHub Actions": [["rootsentinel", "Tests the backend and frontend on every push."]],
    },
  },
];

const usesBySkill = Object.assign({}, ...skillGroups.map(group => group.skills)) as Record<string, Use[]>;

export default function Skills() {
  const [selected, setSelected] = useState("Wazuh");
  const uses = usesBySkill[selected];
  const selectedGroup = skillGroups.findIndex(group => selected in group.skills);
  /** On phones the details sit under the chosen group, so keep the tapped button still when they move. */
  const select = (skill: string, { currentTarget }: MouseEvent<HTMLButtonElement>) => {
    const before = currentTarget.getBoundingClientRect().top;
    flushSync(() => setSelected(skill));
    window.scrollBy({ top: currentTarget.getBoundingClientRect().top - before, behavior: "instant" });
  };
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-standard skills-section">
      <div className="layout-container">
        <div className="content-standard">
          <header className="projects-introduction">
            <h2 id="skills-heading" className="section-title">Technical skills</h2>
            <p className="section-subtitle">Select a skill to see where I used it.</p>
          </header>
          <div className="skills-reference">
            <div className="skills-matrix">
              {skillGroups.map((group, index) => {
                const id = `skills-${group.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
                return (
                  <section key={group.title} aria-labelledby={id} className="skills-row" style={{ order: index * 2 }}>
                    <h3 id={id}>{group.title}</h3>
                    <ul>
                      {Object.keys(group.skills).map(skill => (
                        <li key={skill}>
                          <button type="button" className="skills-tag" aria-pressed={skill === selected} aria-controls="skill-uses" onClick={event => select(skill, event)}>{skill}</button>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
            <div id="skill-uses" className="skills-proof theme-dark" aria-live="polite" style={{ order: selectedGroup * 2 + 1 }}>
              <h3>{selected}</h3>
              <p>Used in {uses.length} {uses.length === 1 ? "place" : "places"}</p>
              {uses.map(([place, what]) => (
                <a key={selected + place} href={`#${place}`} className="skill-example">
                  <div>
                    <strong>{places[place].name}</strong>
                    <span>{places[place].kind}</span>
                    <p>{what}</p>
                  </div>
                  <ArrowRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
