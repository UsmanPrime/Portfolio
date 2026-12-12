"""Build two public, one-page, single-column resumes in the GTC CV style."""

from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate

PUBLIC = Path(__file__).resolve().parent.parent / "public"
EMAIL = "i242038@isb.nu.edu.pk"
LINKEDIN = "linkedin.com/in/usman-ibrahim-992253276"
GITHUB = "github.com/UsmanPrime"
PORTFOLIO = "usmanprime-portfolio.vercel.app"

NAVY = HexColor("#1f3864")
INK = HexColor("#222222")
MUTED = HexColor("#595959")

BODY = ParagraphStyle("Body", fontName="Helvetica", fontSize=8.8, leading=10.9, textColor=INK)
NAME = ParagraphStyle("Name", parent=BODY, fontName="Helvetica-Bold", fontSize=19, leading=22,
                      textColor=NAVY, spaceAfter=2)
CONTACT = ParagraphStyle("Contact", parent=BODY, fontSize=8, leading=10.5, textColor=MUTED)
HEADING = ParagraphStyle("Heading", parent=BODY, fontName="Helvetica-Bold", fontSize=10, leading=12,
                         textColor=NAVY, spaceBefore=6, spaceAfter=4, keepWithNext=True)
ENTRY = ParagraphStyle("Entry", parent=BODY, fontSize=9, leading=11, spaceBefore=2.3)
BULLET = ParagraphStyle("Bullet", parent=BODY, leftIndent=9, bulletIndent=0)
SKILL = ParagraphStyle("Skill", parent=BODY, spaceAfter=.65)


class SectionHeading(Paragraph):
    """Draw the template's blue rule without interrupting the text reading order."""

    def draw(self):
        super().draw()
        self.canv.setStrokeColor(NAVY)
        self.canv.setLineWidth(.7)
        self.canv.line(0, -1, self.width, -1)


def link(label, href):
    return f'<a href="{escape(href)}" color="#1f3864">{escape(label)}</a>'


def heading(story, label):
    story.append(SectionHeading(escape(label.upper()), HEADING))


def entry(story, title, context, points, *, href=None):
    label = link(title, href) if href else escape(title)
    items = [Paragraph(f"<b>{label}</b> | <i>{escape(context)}</i>", ENTRY)]
    items.extend(Paragraph(escape(point), BULLET, bulletText="\u2022") for point in points)
    story.append(KeepTogether(items))


NETRALINK = "NetraLink Solutions, Security Research Intern"
NETRALINK_PERIOD = "Jul to Sep 2026"
NETRALINK_SECURITY = (
    NETRALINK, NETRALINK_PERIOD, (
        "Owned analytics, audit, and reporting for DeWall, a DNS firewall with Go microservices. Built append-only audit records "
        "with PII masking and investigated an API gateway authentication gap.",
        "Hardened authentication with JWT validation and standardized middleware across 7+ Go endpoints. Repaired GitHub Actions "
        "and gosec static analysis checks.",
        "Designed ingestion for five real-time threat intelligence feeds and detection for algorithmically generated and newly registered domains.",
    ),
)
NETRALINK_DEVELOPMENT = (
    NETRALINK, NETRALINK_PERIOD, (
        "Owned analytics, audit, and reporting for DeWall across Go, NATS JetStream, ClickHouse, PostgreSQL, and React with TypeScript.",
        "Built DNS event ingestion with retries and dead-letter handling, an append-only audit trail with PII masking, and asynchronous "
        "report exports in JSON, CSV, and PDF.",
        "Found, fixed, and re-verified 15 backend, pipeline, and frontend issues, including silent event loss, ClickHouse aggregation "
        "errors, and a CORS configuration bug.",
    ),
)
ITSOLERA_TITLE = "ITSOLERA, SOC Team Intern"
ITSOLERA_PERIOD = "Jun to Aug 2026"
ITSOLERA_SECURITY = (
    ITSOLERA_TITLE, ITSOLERA_PERIOD, (
        "Deployed Wazuh and Elastic for Windows and Linux with Sysmon, Windows Defender, and file integrity monitoring. Wrote XML and YARA detection rules.",
        "Investigated a Lumma Stealer packet capture in Wireshark and produced a five-phase, NIST-aligned incident response plan.",
        "Segmented networks with pfSense and forwarded Syslog to Wazuh. Built Python IOC enrichment that cut manual lookup time by over 90% "
        "and automated alert notifications with n8n.",
    ),
)
ITSOLERA_DEVELOPMENT = (
    ITSOLERA_TITLE, ITSOLERA_PERIOD, (
        "Built a Python IOC enrichment workflow and automated SIEM alert notifications with n8n.",
    ),
)
TECH_HIERARCHY = (
    "Tech Hierarchy, SOC Analyst Intern", "Mar 2026", (
        "Triaged 30+ daily alerts in Wazuh and Splunk, mapped activity to MITRE ATT&CK, and escalated confirmed incidents using SOC runbooks.",
    ),
)
SKILLIT = (
    "skillIT (skillSYNC), Web Developer Intern", "Jun to Aug 2026", (
        "Built MOCKUP, a serverless e-commerce MVP in Next.js and Supabase with real-time inventory sync and Zod-validated checkout "
        "that sends orders to sellers via the Meta WhatsApp API.",
        "Redesigned responsive retail and skillSYNC interfaces and supported deployment of client-facing web projects.",
    ),
)
INTELLEMA = (
    "Intellema, Business Development Intern", "May to Aug 2026", (
        "Wrote technical proposals for enterprise AI projects and built a playbook of 14 system architectures.",
    ),
)
CTF_AUTHOR = (
    "NASCON Forensics Arena & RDX National CTF, Challenge Author", "2026", (
        "Authored seven challenges for events with 100+ combined participants, including Silent Harvest, a Volatility 3 memory forensics challenge.",
    ),
)

ROOTSENTINEL = (
    "RootSentinel DLP", "Python, FastAPI, PostgreSQL, React, Docker", (
        "Led development of a file-transfer gateway and staging agent with SHA-256 content matching, policy-bound releases, RBAC, "
        "and a tamper-evident audit log backed by signed Merkle proofs.",
        "Raised detection from 44.4% to 100% in an 18-case synthetic evaluation, with zero false positives across six benign controls.",
    ), "rootsentinel",
)
CTF_FORGE = (
    "CTF Forge", "Python, Docker, CTFd", (
        "Co-developed a self-hosted event platform with 23 challenge recipes across 11 categories, CTFd integration, "
        "leak checks, HMAC replay protection, and integrity-checked backups.",
    ), None,
)
PIMS = (
    "PIMS: POS Inventory Management System", "Next.js, TypeScript, Supabase", (
        "Led a three-person team and implemented layered authorization across client, middleware, and server, with PostgreSQL "
        "Row Level Security for tenant isolation and Zod validation at the API boundary.",
    ), "pims",
)
WAZUH = (
    "Wazuh SOC Home Lab", "Wazuh, Sysmon, Windows Defender", (
        "Enrolled Windows and Linux agents, ingested endpoint and file integrity events, and verified custom alert rules in the SIEM dashboard.",
    ), "wazuh",
)
NETWORK = (
    "Multi-Area Network Design", "Cisco Packet Tracer, OSPF, EIGRP, RIPv2", (
        "Built a 19-router network with 11 VLSM LANs across four routing domains, using extended ACLs, DHCP relay, and static NAT.",
    ), None,
)
SCMS = (
    "SCMS Dealership MIS", "SQL Server, T-SQL, Node.js", (
        "Designed a 50-table schema, transactions, and finance reconciliation for a multi-branch dealership. Two local "
        "50-client concurrency tests each produced a single active vehicle booking.",
    ), "scms",
)
NEXTGEN = (
    "NextGen Residency", "MongoDB, Express, React, Node.js", (
        "Led backend architecture and deployment for three portals. Built role-scoped REST APIs, TOTP two-factor "
        "authentication, JWT refresh, rate limiting, and audit logging.",
    ), "residency",
)
ROUTECAST = (
    "Routecast", "Django, React, TypeScript, MapLibre", (
        "Built a route planner that joins routing and weather APIs, ranks truck routes by forecast exposure at checkpoint arrival times, "
        "and renders a 49-frame weather corridor.",
    ), "routecast",
)

AWARDS = (
    "3rd place, SudoFuzzers CTF 2025 (top 6% of 50+ teams); 7th place, CyberFest 2025 National CTF (top 7% of 100+ teams); "
    "Star of CyberFest 2025 individual award."
)
CORE_CREDENTIALS = (
    "ISO/IEC 27001:2022 Information Security Associate (SkillFront); Security Operations Center and Network Security (Cisco)"
)


def build(filename, discipline, summary, experience, projects, credentials, skills, coursework):
    story = [
        Paragraph("USMAN IBRAHIM", NAME),
        Paragraph(" | ".join(("Islamabad, Pakistan", link(EMAIL, "mailto:" + EMAIL),
                              link(LINKEDIN, "https://www." + LINKEDIN + "/"),
                              link(GITHUB, "https://" + GITHUB),
                              link(PORTFOLIO, "https://" + PORTFOLIO + "/"))), CONTACT),
    ]
    heading(story, "Summary")
    story.append(Paragraph(escape(summary), BODY))

    heading(story, "Experience")
    for item in experience:
        entry(story, *item)

    heading(story, "Education")
    entry(story, "FAST National University of Computer and Emerging Sciences", "BS Cyber Security | Expected Jun 2028", (
        "Coursework: " + coursework + ".",
        "Cyber Space Legion: Head of Operations (Sep 2026 to present), Head of Finance (Sep 2025 to Aug 2026), "
        "and Technical Team Member (Sep 2024 to Oct 2026).",
    ))

    heading(story, "Projects")
    for title, stack, points, anchor in projects:
        entry(story, title, stack, points, href=f"https://{PORTFOLIO}/#{anchor}" if anchor else None)

    heading(story, "Certifications & Achievements")
    story.append(Paragraph(escape(credentials), SKILL))
    story.append(Paragraph(escape(AWARDS), BULLET, bulletText="\u2022"))

    heading(story, "Skills")
    for label, values in skills:
        story.append(Paragraph(f"<b>{escape(label)}:</b> {escape(values)}", SKILL))

    document = SimpleDocTemplate(
        str(PUBLIC / filename), pagesize=letter, title=f"Usman Ibrahim | {discipline} Resume",
        author="Usman Ibrahim", leftMargin=28, rightMargin=28, topMargin=25, bottomMargin=24, invariant=True,
    )
    document.build(story)
    if document.page != 1:
        raise ValueError(f"{filename} should be one page, got {document.page}")


if __name__ == "__main__":
    build(
        "Usman_Ibrahim.pdf",
        "Cybersecurity",
        "BS Cyber Security student with three security internships spanning SOC operations, detection engineering, digital forensics, "
        "and application security. Deployed SIEM pipelines, investigated endpoint and network evidence, and built secure software. "
        "Seeking SOC, security engineering, or detection engineering roles.",
        [NETRALINK_SECURITY, ITSOLERA_SECURITY, TECH_HIERARCHY, CTF_AUTHOR, INTELLEMA],
        [ROOTSENTINEL, CTF_FORGE, WAZUH, PIMS, NETWORK],
        CORE_CREDENTIALS + "; Windows Forensics and Advanced Digital Forensics Techniques (Belkasoft); "
        "Certified Defensive Security Analyst (HTB, in progress).",
        [
            ("SOC & Detection", "Wazuh, Splunk, Elastic, SIEM, Sysmon, FIM, alert triage, MITRE ATT&CK, YARA, IOC enrichment"),
            ("DFIR & Networks", "NIST incident response, Wireshark, Volatility 3, pfSense, Syslog, segmentation, ACLs, Windows, Linux"),
            ("Secure Engineering", "Python, Go, PowerShell, SQL, n8n, Docker, GitHub Actions, gosec, JWT, RBAC, PostgreSQL RLS"),
            ("Governance & Controls", "ISO/IEC 27001:2022, threat modeling, access control, audit logging, integrity verification"),
        ],
        "Information Security, Operating Systems, Database Systems, Computer Networks, Software Engineering",
    )
    build(
        "Usman_Ibrahim_Software_Development.pdf",
        "Software Development",
        "BS Cyber Security student building backend services and full-stack applications in Go, Python, and TypeScript. "
        "Shipped DNS analytics and reporting features, developed client-facing web applications, and designed relational systems with "
        "secure APIs. Seeking backend or full-stack software development roles.",
        [NETRALINK_DEVELOPMENT, SKILLIT, INTELLEMA, ITSOLERA_DEVELOPMENT],
        [SCMS, PIMS, NEXTGEN, ROUTECAST, ROOTSENTINEL],
        CORE_CREDENTIALS + "; Advanced SQLite Queries (Belkasoft).",
        [
            ("Languages", "Go, Python, TypeScript, JavaScript, SQL, C++, Bash"),
            ("Backend & Data", "FastAPI, Django, Node.js, Express, PostgreSQL, SQL Server, ClickHouse, MongoDB, NATS JetStream"),
            ("Frontend & Delivery", "React, Next.js, Tailwind CSS, Supabase, Docker, Git, GitHub Actions, Vercel, Render"),
            ("Engineering", "REST APIs, schema design, concurrency testing, debugging, data structures, JWT, RBAC, input validation"),
        ],
        "Data Structures, Design and Analysis of Algorithms, Software Engineering, Database Systems, Operating Systems",
    )
