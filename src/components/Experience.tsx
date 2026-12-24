import { useEffect } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { netraLinkPeriod, netraLinkTitle } from "@/data/profile";

type Track = "security" | "other";
type Month = [year: number, month: number];

interface ExperienceItem {
  id: string;
  track: Track;
  from: Month;
  /** Left out for a role that is still running. */
  to?: Month;
  title: string;
  organization: string;
  period: string;
  highlights: string[];
  certificateUrl?: string;
  certificateLabel?: string;
}

const roles: ExperienceItem[] = [
  {
    id: "netralink",
    track: "security",
    from: [2026, 7],
    to: [2026, 9],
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
    id: "itsolera",
    track: "security",
    from: [2026, 6],
    to: [2026, 8],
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
    id: "tech-hierarchy",
    track: "security",
    from: [2026, 3],
    to: [2026, 3],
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
    id: "challenge-author",
    track: "security",
    from: [2025, 6],
    to: [2026, 8],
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
  {
    id: "cyber-space-legion",
    track: "other",
    from: [2024, 9],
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
  {
    id: "skillit",
    track: "other",
    from: [2026, 6],
    to: [2026, 8],
    title: "Web Developer Intern",
    organization: "skillIT (skillSYNC)",
    period: "Jun to Aug 2026",
    highlights: [
      "Built MOCKUP, an online store MVP in Next.js and Supabase with live inventory and orders sent to sellers through the WhatsApp API.",
      "Redesigned retail and skillSYNC interfaces and helped deploy client websites.",
    ],
  },
  {
    id: "intellema",
    track: "other",
    from: [2026, 5],
    to: [2026, 8],
    title: "Business Development Intern",
    organization: "Intellema",
    period: "May to Aug 2026",
    certificateUrl: "/Intellema%20Internship%20Completion.pdf",
    certificateLabel: "Completion letter",
    highlights: [
      "Wrote technical proposals for enterprise AI projects and built a playbook of 14 system architectures.",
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
    mark: <Star aria-hidden="true" />,
    detail: "Individual recognition",
    description: "Recognized for performance and team coordination.",
  },
];

const timelineStart: Month = [2024, 9];
const timelineEnd: Month = [2026, 12];
const monthsFromStart = ([year, month]: Month) => (year - timelineStart[0]) * 12 + month - timelineStart[1];
const totalMonths = monthsFromStart(timelineEnd) + 1;
const percent = (months: number) => `${(months / totalMonths) * 100}%`;
const years = [2025, 2026].map(year => ({ year, left: percent(monthsFromStart([year, 1])) }));

/** Opens a role when a link elsewhere on the page points at it. */
function useLinkedRole() {
  useEffect(() => {
    const openLinkedRole = () => {
      const role = document.getElementById(location.hash.slice(1));
      if (role instanceof HTMLDetailsElement) role.open = true;
    };
    openLinkedRole();
    window.addEventListener("hashchange", openLinkedRole);
    return () => window.removeEventListener("hashchange", openLinkedRole);
  }, []);
}

export default function Experience() {
  useLinkedRole();
  return (
    <section id="experience" className="section-standard experience-section" aria-labelledby="experience-heading">
      <div className="layout-container">
        <div className="content-standard">
          <header className="projects-introduction">
            <h2 id="experience-heading" className="section-title">Experience</h2>
            <p className="section-subtitle">Three security internships, plus software and leadership roles. Select a role to see what I did.</p>
          </header>
          <div className="timeline">
            <div className="timeline-axis" aria-hidden="true">
              <p><i data-track="security" />Security <i data-track="other" />Leadership and software</p>
              <div>
                <span>Sep 2024</span>
                {years.map(({ year, left }) => <span key={year} style={{ left }}>{year}</span>)}
                <span>Now</span>
              </div>
            </div>
            {roles.map((role, index) => {
              const start = monthsFromStart(role.from);
              const length = monthsFromStart(role.to ?? timelineEnd) + 1 - start;
              return (
                <details key={role.id} id={role.id} className="timeline-role" data-track={role.track} open={index === 0}>
                  <summary>
                    <h3>{role.title}</h3>
                    <span className="timeline-meta"><b>{role.organization}</b> <span>{role.period}</span></span>
                    <span className="timeline-lane" aria-hidden="true">
                      {years.map(({ year, left }) => <i key={year} style={{ left }} />)}
                      <span style={{ left: percent(start), width: percent(length) }} />
                    </span>
                  </summary>
                  <div className="timeline-detail">
                    {role.certificateUrl && (
                      <a className="record-link" href={role.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`${role.certificateLabel}: ${role.organization}`}>
                        {role.certificateLabel} <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                    <ul>{role.highlights.map(item => <li key={item}>{item}</li>)}</ul>
                  </div>
                </details>
              );
            })}
          </div>
          <section className="competition-record" aria-labelledby="competition-heading">
            <h3 id="competition-heading">Competition results</h3>
            <div className="competition-results">
              {achievements.map(result => (
                <article key={result.title}>
                  <p className="competition-mark">{result.mark}</p>
                  <div>
                    <h4>{result.title}</h4>
                    <p>{result.detail}. {result.description}</p>
                    {result.certificateUrl && <a className="record-link" href={result.certificateUrl} target="_blank" rel="noopener noreferrer">Certificate <ArrowUpRight aria-hidden="true" /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
