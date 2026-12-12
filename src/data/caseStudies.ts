export interface ProjectImage {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export const rootSentinelOverview: ProjectImage = {
  src: "/projects/rootsentinel-overview.webp",
  alt: "RootSentinel dashboard showing transfer verdicts, incidents, and audit activity",
  label: "Security overview",
  width: 1280,
  height: 1564,
};

export const recentProjects = [
  {
    id: "rootsentinel",
    domain: "Security engineering",
    title: "RootSentinel DLP",
    result: "Protect source code at the file transfer gateway.",
    category: "Data loss prevention",
    description: "Led the team and built the core gateway, staging agent, authentication, integrity verification, and audit infrastructure. The gateway identifies protected source bytes and gives analysts evidence for each verdict.",
    highlights: [
      "Compared exact and partial SHA-256 fingerprints against a protected registry. The team added content-defined chunking and Winnowing to cover additional match patterns.",
      "Bound a single-use release to the scanned bytes, current policy and requesting user. Blocked transfers create incidents for analyst review.",
      "Made transfer history verifiable with an HMAC event chain and signed Merkle tree heads.",
    ],
    tools: ["Python", "FastAPI", "React", "PostgreSQL", "SHA-256", "Merkle trees"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/rootsentinel-dlp",
    liveUrl: "https://rootsentinel-dlp.onrender.com/",
    links: [{ label: "Technical report", url: "https://github.com/UsmanPrime/rootsentinel-dlp/blob/main/docs/academic/RootSentinel_DLP_Technical_Report.pdf" }],
    images: [
      rootSentinelOverview,
      { src: "/projects/rootsentinel-verdict.webp", label: "Transfer verdict", alt: "Blocked transfer with the matched asset, byte coverage, and policy evidence", width: 1280, height: 1831 },
    ],
    flow: ["Freeze the upload", "Match protected bytes", "Apply policy", "Quarantine or verify release"],
  },
  {
    id: "scms",
    domain: "Applications",
    title: "SCMS Dealership MIS",
    result: "One SQL Server system for five dealership roles.",
    category: "Database systems",
    description: "Led a two-person coursework team and developed the database and backend integration for a multi-branch dealership console covering sales, inventory, workshops, finance and approvals.",
    highlights: [
      "Worked on requirements, schema design, transactions, triggers and indexes across a 50-table schema.",
      "Used short-lived, single-use capabilities and enforced role, branch and operation scope in SQL.",
      "Two recorded local runs with 50 clients racing to book the same vehicle each left one active booking.",
    ],
    tools: ["SQL Server 2022", "T-SQL", "Node.js", "JavaScript", "ODBC"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/scms-dealership-mis",
    links: [{ label: "Architecture & workflows", url: "https://github.com/UsmanPrime/scms-dealership-mis/blob/main/docs/Architecture_and_Workflows.md" }],
    images: [
      { src: "/projects/scms-dashboard.webp", label: "Admin dashboard", alt: "SCMS administrator console showing branch performance and daily work", width: 1280, height: 800 },
      { src: "/projects/scms-reconciliation.webp", label: "Reconciliation", alt: "SCMS decision support report showing financial reconciliation records", width: 1280, height: 800 },
    ],
    flow: ["Staff request", "Issue scoped capability", "Run authorized SQL", "Return result or log exception"],
  },
  {
    id: "routecast",
    domain: "Applications",
    title: "Routecast",
    result: "Compare truck routes using weather at arrival.",
    category: "Geospatial application",
    description: "Built a route-planning prototype that compares heavy-vehicle routes by forecast exposure at road-distance checkpoints. The Django API keeps provider integrations separate from the rules that score and rank routes.",
    highlights: [
      "Derived checkpoint arrival times from routing-provider travel times and matched them to hourly weather.",
      "Applied cargo-sensitive wind rules and kept missing forecast data visible in the recommendation.",
      "Built a 49-frame weather corridor map and keyboard-accessible route and checkpoint lists.",
    ],
    tools: ["Django", "React", "TypeScript", "MapLibre", "OpenRouteService", "Open-Meteo"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Weather-Aware-Truck-Routing",
    liveUrl: "https://spotter-weather-routing-jm1n.onrender.com/",
    links: [{ label: "Video walkthrough", url: "https://www.loom.com/share/4a1e612e342d42c49437a2e5b26c9be0" }],
    images: [
      { src: "/projects/routecast-results.webp", label: "Route comparison · recorded forecast replay", alt: "Routecast comparing truck routes and checkpoint weather on a corridor map", width: 1280, height: 800 },
    ],
    flow: ["Get truck routes", "Calculate checkpoint ETAs", "Join hourly forecasts", "Rank by exposure"],
  },
] as const;

export const additionalProjects = [
  {
    title: "ARGUS-X",
    domain: "Security engineering",
    category: "EDR & DFIR architecture",
    description: "Designed an endpoint detection and forensics platform around a time-aware provenance graph. The architecture specifies how to link endpoint events to evidence and policy-gated response.",
    result: "Architecture and design study for endpoint investigation.",
    highlights: ["Documented the telemetry model, threat model, architecture decisions and implementation roadmap."],
    flow: ["Endpoint sensors", "Normalize telemetry", "Link provenance events", "Preserve evidence"],
    tools: ["Go", "eBPF", "ETW", "gRPC"],
    year: "2026",
  },
  {
    title: "Wazuh SOC Home Lab",
    domain: "Security engineering",
    category: "SIEM & detection",
    description: "Deployed the Wazuh virtual appliance on limited hardware and enrolled Windows and Linux endpoints. Documented practical TLS, networking and agent troubleshooting.",
    result: "Windows and Linux telemetry with custom detections.",
    highlights: ["Integrated Sysmon, Defender and file integrity monitoring. Linked screenshots show deployment and alert verification."],
    flow: ["Enroll agents", "Ingest events", "Evaluate detection rules", "Review dashboard alerts"],
    tools: ["Wazuh", "Sysmon", "Windows Defender", "Linux"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Wazuh-Setup",
    links: [{ label: "Detection screenshots", url: "https://github.com/UsmanPrime/Wazuh-Setup#-phase-11-custom-detection-rules" }],
  },
  {
    title: "Elastic Security Monitoring Lab",
    domain: "Security engineering",
    category: "Endpoint monitoring",
    description: "Built a local Elasticsearch and Kibana environment, enrolled Elastic agents through Fleet and verified endpoint telemetry in Kibana.",
    result: "Centralized Defender, Sysmon and YARA events.",
    highlights: ["Documented the ingestion pipeline and validated that events surfaced in the security workspace."],
    flow: ["Collect endpoint events", "Enroll via Fleet", "Index in Elasticsearch", "Inspect in Kibana"],
    tools: ["Elasticsearch", "Kibana", "Fleet", "YARA"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/ELK-Security-Monitoring-Setup",
  },
  {
    title: "SkillSYNC × SkillIT",
    domain: "Applications",
    category: "Community and agency website",
    description: "Co-developed a responsive dual-brand site for a training community and student-run digital agency.",
    result: "One site for workshops, agency work and volunteer onboarding.",
    highlights: ["Built a maintainable content structure for workshops, projects, team profiles and reviews."],
    flow: ["Choose a training or agency path", "Browse workshops or projects", "Apply or get in touch"],
    tools: ["React", "TypeScript", "TanStack Router", "Framer Motion"],
    year: "2026",
    liveUrl: "https://skillsync-liart.vercel.app/",
  },
  {
    title: "CalX",
    domain: "Applications",
    category: "Mobile application",
    description: "Cross-platform nutrition tracking app with guided onboarding, meal logging and progress views.",
    result: "Track calorie and macro targets through a guided mobile workflow.",
    highlights: ["The mobile experience brings personalized targets, food entry and progress tracking together."],
    flow: ["Set goals", "Review a daily target", "Log meals", "Track progress"],
    tools: ["Flutter", "Dart"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/CalX",
  },
];
