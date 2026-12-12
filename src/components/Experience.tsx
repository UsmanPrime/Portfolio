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

const experiences: ExperienceItem[] = [
  {
    title: netraLinkTitle,
    organization: "NetraLink Solutions",
    period: netraLinkPeriod,
    certificateUrl: "/Netralink%20Internship%20Completion.pdf",
    certificateLabel: "Completion letter",
    highlights: [
      "Found, fixed, and re-verified 15 backend, pipeline, and frontend issues, including event loss and a CORS configuration issue.",
      "Owned Analytics, Audit, and Reporting for DeWall, a self-hosted DNS Firewall platform (Go microservices, PostgreSQL, ClickHouse, React/TypeScript), combining security research with hands-on testing and development.",
      "Investigated an API gateway authentication gap and helped harden JWT validation.",
      "Produced technical documentation including API documentation and internal security testing reports.",
    ],
  },
  {
    title: "SOC Team Intern",
    organization: "ITSOLERA",
    certificateUrl: "/Itsolera%20Internship%20Completion.pdf",
    certificateLabel: "Completion letter",
    period: "Jun to Aug 2026",
    highlights: [
      "Deployed Wazuh/ELK SIEM across Windows and Linux endpoints.",
      "Ingested Sysmon, Windows Defender, and file integrity monitoring (FIM) telemetry.",
      "Developed custom XML and YARA detection rules.",
      "Built a Python IOC-enrichment tool using VirusTotal and AbuseIPDB APIs, with CDB threat-intelligence lists.",
      "Automated Wazuh alerts through n8n workflows.",
      "Deployed pfSense with network segmentation.",
      "Investigated a live Lumma Stealer PCAP.",
      "Developed a NIST-aligned five-phase incident response plan.",
    ],
  },
  {
    title: "SOC Analyst Intern",
    organization: "Tech Hierarchy",
    period: "Mar 2026",
    highlights: [
      "Triaged 30+ daily security alerts in Wazuh and Splunk, correlating IOCs against MITRE ATT&CK TTPs to classify indicators of compromise and escalate confirmed incidents per established SOC runbooks.",
      "Built a personal SOC lab with Wazuh and ELK, simulating lateral movement, privilege escalation, and credential dumping.",
    ],
    certificateUrl: "/Tech%20Hierarchy%20Internship%20Certificate.pdf",
    certificateLabel: "Certificate of Completion",
  },
  {
    title: "Web Developer Intern",
    organization: "skillIT (skillSYNC)",
    period: "Jun to Aug 2026",
    highlights: [
      "Built MOCKUP, a Next.js and Supabase e-commerce MVP with real-time inventory and validated checkout.",
      "Redesigned responsive retail and skillSYNC interfaces and supported deployment of client-facing web projects.",
    ],
  },
  {
    title: "NASCON 2026 Forensics Arena & RDX National CTF",
    organization: "FAST NUCES Islamabad",
    period: "Jun 2025 to Aug 2026",
    highlights: [
      "Authored Silent Harvest, an advanced Volatility 3 memory forensics challenge, and six additional challenges for RDX National CTF. The events reached 100+ participants combined.",
    ],
  },
  {
    title: "Cyber Space Legion (CSL)",
    organization: "FAST NUCES",
    period: "Sep 2024 to present",
    highlights: [
      "Technical Team Member (Sep 2024 to Oct 2026). Helped run workshops and CTFs on detection, incident response, and forensics. This role overlapped with Head of Operations in Sep and Oct 2026.",
      "Head of Operations (Sep 2026 to present).",
      "Head of Finance (Sep 2025 to Aug 2026). Led budgeting, sponsorship, and financial reporting for society events, including NASCON.",
    ],
  },
  {
    title: "Business Development Intern",
    organization: "Intellema",
    certificateUrl: "/Intellema%20Internship%20Completion.pdf",
    certificateLabel: "Completion letter",
    period: "May to Aug 2026",
    highlights: [
      "Researched B2B clients, wrote technical proposals for enterprise AI projects, and built a 14-architecture playbook.",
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
            <p className="section-subtitle">Security research, SOC operations, and technical leadership.</p>
            <a className="record-link" href="#resume">View resumes <ArrowUpRight aria-hidden="true" /></a>
          </header>
          <div className="experience-record">
            {experiences.map(exp => (
              <article key={exp.title} className="experience-entry">
                <div className="experience-identity">
                  <strong>{exp.organization}</strong>
                  <span>{exp.period}</span>
                </div>
                <div className="experience-work">
                  <h3>{exp.title}</h3>
                  <p className="experience-highlight">{exp.highlights[0]}</p>
                  {exp.highlights.length > 1 && <Contributions highlights={exp.highlights.slice(1)} />}
                  {exp.certificateUrl && (
                    <a className="record-link" href={exp.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`${exp.certificateLabel}: ${exp.organization}`}>
                      {exp.certificateLabel} <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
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
