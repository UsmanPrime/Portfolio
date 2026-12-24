export interface ProjectImage {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

const rootSentinelOverview: ProjectImage = {
  src: "/projects/rootsentinel-overview.webp",
  alt: "RootSentinel dashboard showing transfer verdicts, incidents, and audit activity",
  label: "Security overview",
  width: 1280,
  height: 1564,
};

export const rootSentinelLinks = {
  source: "https://github.com/UsmanPrime/rootsentinel-dlp",
  live: "https://rootsentinel-dlp.onrender.com/",
};

export const domains = ["Detection and response", "Application security", "Software", "Networks", "Systems"] as const;

export interface Project {
  /** The URL fragment, so changing it breaks shared links. */
  id: string;
  domain: (typeof domains)[number];
  title: string;
  result: string;
  category: string;
  description: string;
  highlights: readonly string[];
  tools: readonly string[];
  year: string;
  githubUrl?: string;
  liveUrl?: string;
  links?: readonly { label: string; url: string }[];
  flow?: readonly string[];
}

export interface CaseStudy extends Project {
  images: readonly [ProjectImage, ...ProjectImage[]];
  flow: readonly string[];
  architecture?: "pims" | "residency";
  note?: string;
}

/** The main list, in the order shown. */
export const caseStudies: readonly CaseStudy[] = [
  {
    id: "rootsentinel",
    note: "After the demo starts, choose Explore as visitor. The host can take about a minute to wake up.",
    domain: "Detection and response",
    title: "RootSentinel DLP",
    result: "Stops protected source code from leaving in file transfers.",
    category: "Data loss prevention",
    description: "I led the team and built the gateway, staging agent, authentication, integrity checks and audit log. When a file is blocked, the analyst sees which protected bytes matched.",
    highlights: [
      "Exact and block matching with SHA-256. The team added content-defined chunks and Winnowing to catch moved and partly copied code.",
      "In a synthetic pilot, detection rose from 8 of 18 cases to 18 of 18, with no false alarms on 6 harmless files.",
      "An allowed file can be released once, to the user who asked, and only if its bytes and the policy have not changed.",
      "Decisions go into a tamper-evident log with signed Merkle proofs.",
    ],
    tools: ["Python", "FastAPI", "React", "PostgreSQL", "SHA-256", "Merkle trees"],
    year: "2026",
    githubUrl: rootSentinelLinks.source,
    liveUrl: rootSentinelLinks.live,
    links: [{ label: "Technical report", url: "https://github.com/UsmanPrime/rootsentinel-dlp/blob/main/docs/academic/RootSentinel_DLP_Technical_Report.pdf" }],
    images: [
      rootSentinelOverview,
      { src: "/projects/rootsentinel-verdict.webp", label: "Transfer verdict", alt: "Blocked transfer with the matched asset, byte coverage, and policy evidence", width: 1280, height: 1831 },
    ],
    flow: ["Freeze the upload", "Match protected bytes", "Apply policy", "Quarantine or verify release"],
  },
  {
    id: "wazuh",
    images: [
      { src: "/projects/wazuh-alerts.webp", label: "Wazuh Discover", alt: "Wazuh Discover showing a histogram and Windows endpoint events", width: 1280, height: 580 },
    ],
    title: "Wazuh SOC Home Lab",
    domain: "Detection and response",
    category: "SIEM & detection",
    description: "I deployed Wazuh on limited hardware, enrolled Windows and Linux endpoints, and published the whole setup as a guide.",
    result: "Windows and Linux telemetry with a custom detection rule.",
    highlights: [
      "Collected Sysmon, Windows Defender and file integrity events.",
      "Traced missing Sysmon events to Wazuh's default alert levels, then wrote a rule that raises process creation to level 8.",
      "Confirmed the rule by launching PowerShell on the Windows endpoint.",
    ],
    flow: ["Enroll agents", "Ingest events", "Evaluate detection rules", "Review dashboard alerts"],
    tools: ["Wazuh", "Sysmon", "Windows Defender", "Linux"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Wazuh-Setup",
    links: [{ label: "Alert evidence", url: "https://github.com/UsmanPrime/Wazuh-Setup/blob/HEAD/screenshots/custom_alert_dashboard.png" }],
  },
  {
    id: "elastic",
    images: [
      { src: "/projects/elastic-sysmon.webp", label: "Sysmon events in Kibana", alt: "Kibana Discover showing indexed Sysmon events", width: 1280, height: 480 },
    ],
    title: "Elastic Security Monitoring Lab",
    domain: "Detection and response",
    category: "Endpoint monitoring",
    description: "I ran Elasticsearch, Kibana and Fleet Server on Windows, then enrolled a Linux agent.",
    result: "Defender, Sysmon and YARA events in one place.",
    highlights: [
      "Collected Windows Defender and Sysmon events, and wrote custom YARA rules.",
      "Confirmed that events and alerts showed up in Kibana.",
    ],
    flow: ["Collect endpoint events", "Enroll via Fleet", "Index in Elasticsearch", "Inspect in Kibana"],
    tools: ["Elasticsearch", "Kibana", "Fleet", "YARA"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/ELK-Security-Monitoring-Setup",
  },
  {
    id: "pims",
    domain: "Application security",
    title: "PIMS: POS Inventory Management System",
    result: "Keeps each tenant's data separate, from the screen to the database.",
    category: "Application security",
    description: "I led a three-person team and built the access control for a point of sale and inventory system.",
    highlights: [
      "Enforced role-based access in the client, edge middleware, and server APIs.",
      "Scoped tenant data with PostgreSQL Row Level Security and reduced injection risk with Zod validation and parameterized queries.",
      "Hardened sessions and responses with JWT checks, CSP, HSTS, and framing controls.",
    ],
    tools: ["Next.js", "Supabase", "PostgreSQL", "TypeScript", "Zod", "RBAC", "RLS"],
    year: "2026",
    liveUrl: "https://pos-inventory-management-system-pims.vercel.app/login",
    note: "Private repository. The live application requires an account.",
    images: [
      { src: "/projects/pims-frontend.jpg", label: "Administrator dashboard", alt: "PIMS dashboard showing inventory navigation, sales, and stock summaries", width: 1910, height: 916 },
    ],
    flow: ["Sign in", "Validate session", "Authorize role", "Enforce tenant scope in SQL"],
    architecture: "pims",
  },
  {
    id: "residency",
    domain: "Application security",
    title: "NextGen Residency: Smart Housing Society",
    result: "Three role-based portals on one MERN backend.",
    category: "Secure full-stack application",
    description: "Led backend architecture, API security, and deployment for the team-built resident, administrator, and vendor portals.",
    highlights: [
      "Implemented TOTP two-factor authentication, JWT refresh tokens, and role-based portal access.",
      "Added CSRF protection, Helmet security headers, input validation, rate limits, and audit logging.",
    ],
    tools: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Helmet.js"],
    year: "2025",
    githubUrl: "https://github.com/UsmanPrime/Smart-Housing-Society-Website",
    liveUrl: "https://nextgen-residency.vercel.app/",
    images: [
      { src: "/projects/nextgen-residency-frontend.jpg", label: "Residency homepage", alt: "NextGen Residency homepage introducing resident services and facilities", width: 1240, height: 696 },
    ],
    flow: ["Authenticate", "Validate portal role", "Authorize API operation", "Record audit event"],
    architecture: "residency",
  },
  {
    id: "scms",
    domain: "Software",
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
    domain: "Software",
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
];

/** Listed under "More projects", in the order shown. */
export const additionalProjects: readonly Project[] = [
  {
    id: "argus-x",
    title: "ARGUS-X",
    domain: "Detection and response",
    category: "EDR & DFIR architecture",
    description: "Designed an endpoint detection and forensics platform around a time-aware provenance graph. The architecture specifies how to link endpoint events to evidence and policy-gated response.",
    result: "Architecture and design study for endpoint investigation.",
    highlights: ["Documented the telemetry model, threat model, architecture decisions and implementation roadmap."],
    flow: ["Endpoint sensors", "Normalize telemetry", "Link provenance events", "Preserve evidence"],
    tools: ["Go", "eBPF", "ETW", "gRPC"],
    year: "2026",
  },
  {
    id: "secureshop",
    domain: "Application security",
    title: "SecureShop",
    result: "Multi-factor authentication and injection-resistant input handling.",
    category: "Secure Shopping Platform",
    description: "Constructed a secure shopping platform with multi-factor authentication and input-sanitization routines blocking injection-style attacks.",
    highlights: [
      "Multi-factor authentication with input validation",
      "Modular architecture with O(log n) search",
    ],
    tools: ["C++", "File I/O", "Authentication"],
    year: "2024",
    githubUrl: "https://github.com/UsmanPrime/SecureShop",
  },
  {
    id: "skillsync-skillit",
    title: "SkillSYNC × SkillIT",
    domain: "Software",
    category: "Community and agency website",
    description: "Co-developed a responsive dual-brand site for a training community and student-run digital agency.",
    result: "One site for workshops, agency work and volunteer onboarding.",
    highlights: ["Built a maintainable content structure for workshops, projects, team profiles and reviews."],
    flow: ["Choose a training or agency path", "Browse workshops or projects", "Apply or get in touch"],
    tools: ["React", "TypeScript", "TanStack Router", "Framer Motion"],
    year: "2026",
    liveUrl: "https://skillsync-test.vercel.app/",
  },
  {
    id: "calx",
    title: "CalX",
    domain: "Software",
    category: "Mobile application",
    description: "Cross-platform nutrition tracking app with guided onboarding, meal logging and progress views.",
    result: "Track calorie and macro targets through a guided mobile workflow.",
    highlights: ["The mobile experience brings personalized targets, food entry and progress tracking together."],
    flow: ["Set goals", "Review a daily target", "Log meals", "Track progress"],
    tools: ["Flutter", "Dart"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/CalX",
  },
  {
    id: "cybersecurity-portfolio",
    domain: "Software",
    title: "Cybersecurity Portfolio",
    result: "Prerendered content with an interactive security lab",
    category: "Frontend Portfolio",
    description: "Designed and deployed a cybersecurity portfolio with responsive UI and type-safe React components.",
    highlights: [
      "Configured HTTP security headers (CSP, HSTS, X-Frame-Options) and CORS scoped to the production domain.",
      "Built a serverless contact API with server-side input validation and IP-based rate limiting on each warm instance.",
      "Prerendered the homepage and added an interactive 3D network simulation that also works without WebGL and with motion turned off.",
    ],
    tools: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    year: "2025",
    liveUrl: "https://usmanprime-portfolio.vercel.app/",
    githubUrl: "https://github.com/UsmanPrime/Portfolio",
  },
  {
    id: "enterprise-multi-area-network-architecture",
    domain: "Networks",
    title: "Enterprise Multi-Area Network Architecture",
    result: "11 LANs and 22 WAN links across 19 routers.",
    category: "Network Engineering",
    description: "Engineered a complex enterprise-grade multi-area network topology supporting 11 LANs and 22 WAN links across 19 routers and 11 switches.",
    highlights: [
      "Engineered a multi-area network topology across 19 routers and 11 switches. It uses mutual route redistribution, Static NAT, and Extended ACLs for host and subnet-level security policies.",
    ],
    tools: ["Cisco Packet Tracer", "OSPF", "EIGRP", "RIPv2", "NAT", "ACLs"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Multi-Area-Network-Design-Implementation",
  },
  {
    id: "xonix-game-professional-edition",
    domain: "Systems",
    title: "Xonix Game: Professional Edition",
    result: "10+ custom data structures powering multiplayer gameplay.",
    category: "Multiplayer Arcade Game",
    description: "Engineered a multiplayer arcade game in C++11 utilizing SFML for graphics, audio, and physics, supporting single-player AI and local competitive gameplay.",
    highlights: [
      "Designed and integrated 10+ custom data structures including Hash Tables for average-case constant-time account lookup, AVL Trees for leaderboards, and Min-Heaps for rankings",
      "Single-player AI and local competitive gameplay modes",
    ],
    tools: ["C++11", "SFML", "CMake", "OOP", "Data Structures"],
    year: "2025",
    githubUrl: "https://github.com/UsmanPrime/Xonix-Game",
  },
  {
    id: "dizzy-walk-maze-adventure-game",
    domain: "Systems",
    title: "Dizzy Walk: Maze Adventure Game",
    result: "A graphical maze game in 2,700+ lines of assembly.",
    category: "x86 Assembly Application",
    description: "Developed a real-time graphical maze-adventure game entirely in x86 Assembly Language (2,700+ lines of MASM32), featuring a 20×30 obstacle grid rendered through the Windows GDI.",
    highlights: [
      "Designed 8 custom data structures, 6 reusable macros, and 35+ procedures using STDCALL calling convention",
      "Proper stack frame management with Win32 API and GDI rendering",
    ],
    tools: ["x86 Assembly", "MASM32", "Win32 API", "GDI"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Dizzy-Walk",
  },
  {
    id: "osim-organizational-simulation-system",
    domain: "Systems",
    title: "OSIM: Organizational Simulation System",
    result: "1,000+ records persisted across 12+ class hierarchies.",
    category: "Enterprise Simulation",
    description: "Architected an enterprise-style simulation with 12+ class hierarchies following SOLID principles; implemented file-based persistence for 1,000+ records.",
    highlights: [
      "Modeled 5 distinct business entity types with complex inter-class relationships",
      "File-based persistence with modular architecture",
    ],
    tools: ["C++", "OOP", "SOLID", "File I/O"],
    year: "2025",
    githubUrl: "https://github.com/UsmanPrime/OSIM---Organizational-Simulation",
  },
];
