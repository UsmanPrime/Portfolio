"""Build the two public, single-column resumes with ReportLab."""

from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate

PUBLIC = Path(__file__).resolve().parent.parent / "public"
EMAIL = "i242038@isb.nu.edu.pk"
LINKEDIN = "linkedin.com/in/usman-ibrahim-992253276"
GITHUB = "github.com/UsmanPrime"
PORTFOLIO = "usmanprime-portfolio.vercel.app"

BODY = ParagraphStyle("Body", fontName="Helvetica", fontSize=10, leading=12)
NAME = ParagraphStyle("Name", parent=BODY, fontName="Helvetica-Bold", fontSize=21, leading=24, spaceAfter=2)
HEADING = ParagraphStyle("Heading", parent=BODY, fontName="Helvetica-Bold", fontSize=12, leading=14,
                         spaceBefore=8, spaceAfter=2, keepWithNext=True)
ENTRY = ParagraphStyle("Entry", parent=BODY, spaceBefore=3, keepWithNext=True)
BULLET = ParagraphStyle("Bullet", parent=BODY, leftIndent=11, bulletIndent=1)


def link(label, href):
    return f'<a href="{escape(href)}">{escape(label)}</a>'


def heading(story, label):
    story.append(Paragraph(label, HEADING))


def entry(story, title, context, detail):
    story.append(KeepTogether([
        Paragraph(f"<b>{escape(title)}</b> | {escape(context)}", ENTRY),
        Paragraph(escape(detail), BULLET, bulletText="\u2022"),
    ]))


NETRALINK_TITLE = "Security Research Intern"
NETRALINK_CONTEXT = "NetraLink Solutions | Jul to Sep 2026"
NETRALINK_SECURITY = (
    "Owned analytics, audit, and reporting for a DNS firewall. Fixed event-handling data loss "
    "and a CORS issue, reported an API authentication gap, and documented findings."
)
NETRALINK_DEVELOPMENT = (
    "Built analytics, audit, and reporting features for a DNS firewall with Go, PostgreSQL, "
    "ClickHouse, and React. Diagnosed event-handling data loss and fixed a CORS issue."
)
ITSOLERA = (
    "SOC Team Intern", "ITSOLERA | Jul to Aug 2026",
    "Deployed Wazuh and Elastic for Windows and Linux, wrote XML and YARA rules, built Python IOC "
    "enrichment, automated alerts with n8n, and investigated a malware PCAP in Wireshark.",
)
TECH_HIERARCHY = (
    "SOC Analyst Intern", "Tech Hierarchy | Mar 2026",
    "Triaged 30+ daily alerts in Wazuh and Splunk, mapped activity to MITRE ATT&CK, and escalated "
    "confirmed incidents using SOC runbooks.",
)
INTELLEMA = (
    "Business Development Intern", "Intellema | May to Aug 2026",
    "Prepared technical proposals and system architecture diagrams for enterprise AI solutions.",
)
ROOTSENTINEL = (
    "RootSentinel DLP", "Python, FastAPI, PostgreSQL, React | 2026",
    "Led development of a file-transfer gateway and staging agent. Implemented SHA-256 content "
    "matching, policy-bound releases, and verifiable audit records with signed Merkle proofs.",
)
PIMS = (
    "POS Inventory Management System (PIMS)", "Next.js, TypeScript, Supabase | 2026",
    "Implemented role-based access control (RBAC), PostgreSQL Row Level Security (RLS), and "
    "server-side input validation for a multi-tenant inventory and point-of-sale application.",
)
WAZUH = (
    "Wazuh SOC Home Lab", "Wazuh, Sysmon, Windows Defender | 2026",
    "Enrolled Windows and Linux endpoints, ingested security and file integrity events, and "
    "verified custom detection rules in the dashboard.",
)
SCMS = (
    "SCMS Dealership MIS", "SQL Server, T-SQL, Node.js | 2026",
    "Led database development for a 50-table dealership system with scoped role access, "
    "transactions, and financial reconciliation. Two 50-client booking tests each left one active booking.",
)
ROUTECAST = (
    "Routecast", "Django, React, TypeScript, MapLibre | 2026",
    "Built a truck route planner integrating routing and weather APIs. Ranked routes by forecast "
    "risk at checkpoint arrival times and displayed a 49-frame weather corridor.",
)


def build(filename, focus, skills, experience, projects, development=False):
    story = [
        Paragraph("Usman Ibrahim", NAME),
        Paragraph(f"Islamabad, Pakistan | {link(EMAIL, 'mailto:' + EMAIL)}", BODY),
        Paragraph(" | ".join([
            link(LINKEDIN, "https://www." + LINKEDIN + "/"),
            link(GITHUB, "https://" + GITHUB),
            link(PORTFOLIO, "https://" + PORTFOLIO + "/"),
        ]), BODY),
    ]
    heading(story, "Summary")
    story.append(Paragraph(escape(focus), BODY))
    heading(story, "Technical Skills")
    for label, values in skills:
        story.append(Paragraph(f"<b>{escape(label)}:</b> {escape(values)}", BODY))
    heading(story, "Experience")
    for item in experience:
        entry(story, *item)
    heading(story, "Projects")
    for item in projects:
        entry(story, *item)
    heading(story, "Education")
    story.append(Paragraph("<b>BS Cyber Security</b> | FAST NUCES Islamabad | Expected Jun 2028", BODY))
    heading(story, "Leadership")
    story.append(Paragraph(
        "<b>Cyber Space Legion:</b> Head of Operations (Sep 2026 to present). Technical Team Member "
        "(Sep 2024 to Oct 2026), concurrent with Head of Operations during Sep and Oct 2026.", BODY))
    heading(story, "Certifications")
    credentials = (
        "ISO/IEC 27001:2022 Information Security Associate (SkillFront); "
        "Security Operations Center (Cisco Networking Academy)"
    )
    if not development:
        credentials += "; Windows Forensics and Advanced Digital Forensics Techniques (Belkasoft)"
    story.append(Paragraph(escape(credentials), BODY))

    doc = SimpleDocTemplate(str(PUBLIC / filename), pagesize=letter, title="Usman Ibrahim | " +
                            ("Software Development Resume" if development else "Cybersecurity Resume"),
                            author="Usman Ibrahim", leftMargin=36, rightMargin=36, topMargin=29,
                            bottomMargin=29, invariant=True)
    doc.build(story)
    if doc.page != 1:
        raise ValueError(f"{filename} should be one page, got {doc.page}")


if __name__ == "__main__":
    build(
        "Usman_Ibrahim.pdf",
        "Cyber Security student with internship experience in security research, SOC operations, "
        "SIEM deployment, and endpoint detection. Builds secure APIs and investigates network and endpoint evidence.",
        [
            ("SOC and DFIR", "Alert triage, incident response, Wazuh, Splunk, Elastic, Sysmon, Wireshark, Volatility 3"),
            ("Detection", "MITRE ATT&CK, YARA, IOC enrichment, file integrity monitoring, Python, n8n"),
            ("Application security", "RBAC, PostgreSQL RLS, JWT, API security, audit logging, Docker, GitHub Actions"),
        ],
        [(NETRALINK_TITLE, NETRALINK_CONTEXT, NETRALINK_SECURITY), ITSOLERA, TECH_HIERARCHY, INTELLEMA],
        [ROOTSENTINEL, PIMS, WAZUH, SCMS],
    )
    build(
        "Usman_Ibrahim_Software_Development.pdf",
        "Cyber Security student building full-stack applications and backend services with Python, Go, "
        "TypeScript, and SQL. Project work includes database design, REST APIs, authentication, and authorization.",
        [
            ("Languages", "Python, Go, TypeScript, JavaScript, SQL, C++"),
            ("Web and data", "React, Next.js, Node.js, Express, FastAPI, Django, PostgreSQL, SQL Server, MongoDB"),
            ("Development and security", "REST APIs, Docker, Git, GitHub Actions, RBAC, RLS, JWT, input validation"),
        ],
        [(NETRALINK_TITLE, NETRALINK_CONTEXT, NETRALINK_DEVELOPMENT), ITSOLERA, INTELLEMA],
        [ROOTSENTINEL, SCMS, PIMS, ROUTECAST],
        development=True,
    )
