import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { netraLinkPeriod, netraLinkTitle } from "@/data/profile";

interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  highlights: string[];
  certificateUrl?: string;
  certificateLabel?: string;
}

const experienceGroups: { title: string; roles: ExperienceItem[] }[] = [
  {
    title: "Security",
    roles: [
      {
        title: netraLinkTitle,
        organization: "NetraLink Solutions",
        period: `${netraLinkPeriod}, Remote`,
        certificateUrl: "/Netralink%20Internship%20Completion.pdf",
        certificateLabel: "Completion letter",
        highlights: [
          "Owned analytics, audit and reporting for DeWall, a self-hosted DNS firewall, in a six-person team.",
          "Found, fixed and re-verified 15 issues, including silent event loss, ClickHouse aggregation errors and a CORS misconfiguration.",
          "Built the DNS analytics pipeline in Go with NATS JetStream and ClickHouse, including retries and dead-letter handling.",
          "Built an append-only audit trail in PostgreSQL that masks personal data, and report exports in JSON, CSV and PDF.",
          "Investigated an API gateway authentication gap and helped harden JWT validation.",
        ],
      },
      {
        title: "SOC Team Intern",
        organization: "ITSOLERA",
        period: "Jun to Aug 2026",
        certificateUrl: "/Itsolera%20Internship%20Completion.pdf",
        certificateLabel: "Completion letter",
        highlights: [
          "Deployed Wazuh and Elastic across Windows and Linux, and wrote custom XML and YARA detection rules.",
          "Collected Sysmon, Windows Defender, file integrity and pfSense firewall logs.",
          "Wrote a Python tool that extracts indicators of compromise and checks them against VirusTotal, AbuseIPDB and Wazuh threat lists.",
          "Connected Wazuh alerts to n8n to send filtered email notifications.",
          "Investigated a Lumma Stealer packet capture in Wireshark and wrote a five-phase incident response plan based on NIST guidance.",
        ],
      },
      {
        title: "SOC Analyst Intern",
        organization: "Tech Hierarchy",
        period: "Mar 2026",
        certificateUrl: "/Tech%20Hierarchy%20Internship%20Certificate.pdf",
        certificateLabel: "Certificate of Completion",
        highlights: [
          "Triaged 30+ alerts a day in Wazuh and Splunk, mapped them to MITRE ATT&CK and escalated confirmed incidents using SOC runbooks.",
          "Analyzed endpoint telemetry and network logs, and documented findings in incident reports.",
          "Built my own Wazuh and Elastic lab, simulated lateral movement, privilege escalation and credential dumping, and used the results to refine detection rules.",
        ],
      },
      {
        title: "Forensics Challenge Author",
        organization: "NASCON 2026 and RDX National CTF",
        period: "Jun 2025 to Aug 2026",
        highlights: [
          "Wrote Silent Harvest, a hard memory forensics challenge about fileless credential dumping (MITRE T1003.001).",
          "Players analyze a Windows memory image in Volatility 3, find the process injection, and recover NTLM hashes and plaintext credentials.",
          "Wrote the PowerShell build script that simulates the attack, including WDigest, a C2 beacon and Mimikatz artifacts.",
          "Wrote six more challenges for RDX National CTF. The two events had 100+ participants combined.",
        ],
      },
    ],
  },
  {
    title: "Leadership",
    roles: [
      {
        title: "Head of Operations",
        organization: "Cyber Space Legion, FAST NUCES",
        period: "Sep 2024 to present",
        highlights: [
          "Lead operations for the university's cybersecurity society, including events and workshops.",
          "Head of Operations, Sep 2026 to present.",
          "Head of Finance, Sep 2025 to Aug 2026. Led budgeting, sponsorship and reporting for events including NASCON.",
          "Technical team member, Sep 2024 to Oct 2026. Helped run workshops and CTFs on detection, incident response and forensics.",
        ],
      },
    ],
  },
  {
    title: "Software and business",
    roles: [
      {
        title: "Web Developer Intern",
        organization: "skillIT (skillSYNC)",
        period: "Jun to Aug 2026",
        highlights: [
          "Built MOCKUP, an online store MVP in Next.js and Supabase with live inventory and orders sent to sellers through the WhatsApp API.",
          "Redesigned retail and skillSYNC interfaces and helped deploy client websites.",
        ],
      },
      {
        title: "Business Development Intern",
        organization: "Intellema",
        period: "May to Aug 2026",
        certificateUrl: "/Intellema%20Internship%20Completion.pdf",
        certificateLabel: "Completion letter",
        highlights: [
          "Wrote technical proposals for enterprise AI projects and built a playbook of 14 system architectures.",
        ],
      },
    ],
  },
];

const achievements = [
  {
    title: "SudoFuzzers CTF",
    mark: "3rd",
    detail: "Forensics and OSINT",
    description: "Top 6% among more than 50 teams.",
    certificateUrl: "/SudoFuzzers%20CTF%20certificate.pdf",
  },
  {
    title: "CyberFest 2025",
    mark: "7th",
    detail: "National CTF",
    description: "Top 7% among more than 100 teams.",
  },
  {
    title: "Star of CyberFest '25",
    mark: "Star",
    detail: "Individual recognition",
    description: "Recognized for performance and team coordination.",
  },
];

function Contributions({ highlights }: { highlights: string[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <details className="disclosure experience-evidence" onToggle={event => setOpen(event.currentTarget.open)}>
      <summary aria-controls={id} aria-expanded={open}>Contributions</summary>
      <ul id={id}>{highlights.map(item => <li key={item}>{item}</li>)}</ul>
    </details>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section-standard experience-section" aria-labelledby="experience-heading">
      <div className="layout-container">
        <div className="content-standard record-layout">
          <header className="record-intro">
            <h2 id="experience-heading" className="section-title">Experience</h2>
            <p className="section-subtitle">Three security internships, plus software and leadership roles.</p>
            <a className="record-link" href="#resume">View resumes <ArrowUpRight aria-hidden="true" /></a>
          </header>
          <div className="experience-record">
            {experienceGroups.map(group => {
              const id = `experience-${group.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
              return (
                <section key={group.title} className="experience-group" aria-labelledby={id}>
                  <h3 id={id}>{group.title}</h3>
                  {group.roles.map(role => (
                    <article key={role.title} className="experience-entry">
                      <div className="experience-identity">
                        <strong>{role.organization}</strong>
                        <span>{role.period}</span>
                      </div>
                      <div className="experience-work">
                        <h4>{role.title}</h4>
                        <p className="experience-highlight">{role.highlights[0]}</p>
                        {role.highlights.length > 1 && <Contributions highlights={role.highlights.slice(1)} />}
                        {role.certificateUrl && (
                          <a className="record-link" href={role.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`${role.certificateLabel}: ${role.organization}`}>
                            {role.certificateLabel} <ArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </section>
              );
            })}
            <section className="competition-record" aria-labelledby="competition-heading">
              <h3 id="competition-heading">Competition results</h3>
              <div className="competition-results">
                {achievements.map(result => (
                  <article key={result.title}>
                    <p className="competition-mark">{result.mark}</p>
                    <h4>{result.title}</h4>
                    <p>{result.detail}. {result.description}</p>
                    {result.certificateUrl && <a className="record-link" href={result.certificateUrl} target="_blank" rel="noopener noreferrer">Certificate <ArrowUpRight aria-hidden="true" /></a>}
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
