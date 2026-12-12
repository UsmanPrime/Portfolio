import { Award, ExternalLink, Trophy, BookOpen, Monitor, Target, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { netraLinkPeriod, netraLinkTitle } from "@/data/profile";

interface ExperienceItem {
  icon: typeof BookOpen;
  type: string;
  title: string;
  organization: string;
  period: string;
  isActive?: boolean;
  relevance?: number;
  highlights: string[];
  certificateUrl?: string;
  certificateLabel?: string;
}

const experiences: ExperienceItem[] = [
  {
    icon: Monitor,
    type: "Internship",
    title: netraLinkTitle,
    relevance: 4,
    organization: "NetraLink Solutions",
    period: netraLinkPeriod,
    certificateUrl: "/Netralink%20Internship%20Completion.pdf",
    certificateLabel: "Completion letter",
    highlights: [
      "Owned Analytics, Audit, and Reporting for DeWall, a self-hosted DNS Firewall platform (Go microservices, PostgreSQL, ClickHouse, React/TypeScript), combining security research with hands-on testing and development.",
      "Tested the analytics pipeline and fixed event-handling data loss and a CORS configuration issue.",
      "Reported an API gateway authentication gap and documented the findings for the engineering team.",
      "Produced technical documentation including API documentation and internal security testing reports.",
    ],
  },
  {
    icon: Target,
    type: "Internship · Remote",
    title: "SOC Team Intern",
    organization: "ITSOLERA",
    certificateUrl: "/Itsolera%20Internship%20Completion.pdf",
    certificateLabel: "Completion letter",
    period: "Jul to Aug 2026",
    relevance: 3,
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
    icon: Target,
    type: "Internship",
    title: "SOC Analyst Intern",
    relevance: 2,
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
    icon: Monitor,
    type: "Challenge Author",
    relevance: 1,
    title: "NASCON 2026 Forensics Arena & RDX National CTF",
    organization: "FAST NUCES Islamabad",
    period: "Jun 2025 to Aug 2026",
    highlights: [
      "Authored Silent Harvest, an advanced Volatility 3 memory forensics challenge, and six additional challenges for RDX National CTF. The events reached 100+ participants combined.",
    ],
  },
  {
    icon: BookOpen,
    type: "Head of Operations",
    title: "Cyber Space Legion (CSL)",
    organization: "FAST NUCES",
    period: "Sep 2024 to present",
    isActive: true,
    highlights: [
      "Head of Operations (Sep 2026 to present).",
      "Technical Team Member (Sep 2024 to Oct 2026). Helped run workshops and CTFs on detection, incident response, and forensics. This role overlapped with Head of Operations in Sep and Oct 2026.",
      "Head of Finance (Sep 2025 to Aug 2026). Led budgeting, sponsorship, and financial reporting for society events, including NASCON.",
    ],
  },
  {
    icon: Briefcase,
    type: "Business Development",
    title: "Business Development Intern",
    organization: "Intellema",
    certificateUrl: "/Intellema%20Internship%20Completion.pdf",
    certificateLabel: "Completion letter",
    period: "May to Aug 2026",
    highlights: [
      "Researched B2B clients and prepared technical proposals and architecture diagrams for enterprise AI projects.",
    ],
  },
];

const achievements = [
  {
    icon: Trophy,
    title: "3rd Place at SudoFuzzers CTF",
    detail: "Forensics & OSINT | 2025",
    description: "Ranked 3rd out of 50+ teams solving digital forensics and OSINT challenges under a 4-hour time constraint, placing in the top 6%.",
    certificateUrl: "/SudoFuzzers%20CTF%20certificate.pdf",
  },
  {
    icon: Trophy,
    title: "7th Place at CyberFest 2025",
    detail: "National CTF | 2025",
    description: "Secured 7th place in a highly competitive national CTF with 100+ teams, finishing in the top 7% across forensics, OSINT, and network analysis.",
  },
  {
    icon: Award,
    title: "Star of CyberFest '25",
    detail: "Individual Recognition | 2025",
    description: "Received individual recognition award at CyberFest 2025 for outstanding performance and team coordination.",
  },
];

const Experience = () => {

  return (
    <section id="experience" className="section-standard relative bg-secondary/30 overflow-hidden">

      <div className="layout-container relative">
        <div className="content-standard">
          {/* Header */}
          <div
            className="section-heading"
          >
            <h2 className="section-title">Experience & Achievements</h2>
            <p className="section-subtitle mt-4">
              Professional roles across cybersecurity SOC operations, AI solution support, challenge authoring, and competition achievements
            </p>
          </div>

          {/* Timeline rail */}
          <div className="timeline-rail">
            {[...experiences].sort((a, b) => (b.relevance ?? 0) - (a.relevance ?? 0)).map((exp) => {
              return (
                <div
                  key={exp.title}
                  className="timeline-entry"
                >
                  <span className={`timeline-node ${exp.isActive ? "timeline-node-active" : ""}`} aria-hidden="true">
                    <span className="timeline-node-dot" />
                  </span>

                  {/* Timestamp */}
                  <div className="timeline-timestamp">[{exp.period}]</div>

                  {/* Header row */}
                  <div className="experience-entry-header flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="data-label block">{exp.type}</span>
                      <h3 className={`font-semibold leading-snug ${exp.relevance ? "text-lg text-primary" : "text-sm text-foreground"}`}>{exp.title}</h3>
                      <span className="text-[12px] text-muted-foreground">{exp.organization}</span>
                    </div>
                    {exp.certificateUrl && (
                      <Button
                        variant="ghost" size="sm"
                        className="h-7 px-2 text-primary hover:text-primary hover:bg-primary/10 gap-1 text-xs shrink-0"
                        asChild
                      >
                        <a href={exp.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`${exp.certificateLabel ?? "Certificate"}: ${exp.organization}`}>
                          {exp.certificateLabel ?? "Certificate"} <ExternalLink className="w-3 h-3" />
                        </a>
                      </Button>
                    )}
                  </div>

                  {/* Highlights */}
                  <div className="experience-highlights space-y-1.5">
                    {exp.highlights.map(item => (
                      <div key={item} className="flex items-start gap-2 text-[13px] text-muted-foreground">
                        <span aria-hidden="true" className="font-mono text-foreground/40 mt-px text-xs shrink-0">▸</span>
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Competition Achievements */}
          <div
            className="experience-achievements"
          >
            <h3 className="text-lg font-semibold mb-6 text-foreground">
              Competition Achievements
            </h3>
            <div className="grid md:grid-cols-3 gap-3">
              {achievements.map((a) => (
                <div
                  key={a.title}
                  className="panel-static p-5"
                  style={{ borderTop: '2px solid hsl(var(--color-warning) / 0.7)' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <a.icon className="w-6 h-6 text-warning" />
                    <h4 className="text-sm font-semibold transition-colors duration-150">
                      {a.title}
                    </h4>
                  </div>
                  <p className="text-[11px] font-mono text-foreground/70 mb-2">{a.detail}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{a.description}</p>
                  {a.certificateUrl && (
                    <Button
                      variant="ghost" size="sm"
                      className="mt-2 h-6 px-1.5 text-primary hover:bg-primary/10 gap-1 text-[11px]"
                      asChild
                    >
                      <a href={a.certificateUrl} target="_blank" rel="noopener noreferrer">
                        Certificate <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
