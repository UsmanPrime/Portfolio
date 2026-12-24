export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface TourStep {
  image: ProjectImage;
  /** The part to zoom into: x, y, width and height in image pixels. */
  area: readonly [x: number, y: number, width: number, height: number];
  title: string;
  text: string;
  proof?: string;
}

export const rootSentinelLinks = {
  source: "https://github.com/UsmanPrime/rootsentinel-dlp",
  live: "https://rootsentinel-dlp.onrender.com/",
};

const attackLab = { label: "Try the attack lab", url: "#lab" };

export const domains = ["Detection and response", "Application security", "Software", "Networks", "Systems"] as const;

export interface Project {
  /** The URL fragment, so changing it breaks shared links. */
  id: string;
  /** An older URL fragment that still opens this project. */
  formerId?: string;
  domain: (typeof domains)[number];
  title: string;
  result: string;
  category: string;
  description: string;
  highlights: readonly string[];
  tools: readonly string[];
  year: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  sourceLabel?: string;
  links?: readonly { label: string; url: string }[];
  note?: string;
  tour?: readonly TourStep[];
  flow?: readonly string[];
  architecture?: "pims" | "residency";
}

const shot = (name: string, width: number, height: number, alt: string): ProjectImage =>
  ({ src: `/projects/tour/${name}.webp`, width, height, alt });

const mazeInPlay = shot("dw-play", 1327, 711, "Dizzy Walk window with the maze grid on the left and the player's coins, key, steps and mode on the right");

/** The main list, in the order shown. */
export const caseStudies: readonly Project[] = [
  {
    id: "rootsentinel",
    domain: "Detection and response",
    title: "RootSentinel DLP",
    result: "Stops protected source code from leaving in file transfers.",
    category: "Data loss prevention",
    description: "I led the team and built the gateway, staging agent, authentication, integrity checks and audit log.",
    highlights: [
      "Exact and block matching with SHA-256. The team added content-defined chunks and Winnowing to catch moved and partly copied code.",
      "In a separate 24-case pilot of the newest policy, detection rose from 8 of 18 cases to 18 of 18, with no false alarms on 6 harmless files.",
      "An allowed file can be released once, to the user who asked, and only if its bytes and the policy have not changed.",
      "Decisions go into a tamper-evident log with signed Merkle proofs.",
    ],
    tools: ["Python", "FastAPI", "React", "PostgreSQL"],
    year: "2026",
    liveUrl: rootSentinelLinks.live,
    liveLabel: "Live app",
    githubUrl: rootSentinelLinks.source,
    links: [{ label: "Technical report", url: "https://github.com/UsmanPrime/rootsentinel-dlp/blob/main/docs/academic/RootSentinel_DLP_Technical_Report.pdf" }],
    note: "After the demo starts, choose Explore as visitor. The host can take about a minute to wake up.",
    tour: [
      {
        image: shot("rs-gateway", 1440, 1100, "RootSentinel transfer gateway with a form for choosing a file and the active policy beside it"),
        area: [270, 280, 690, 660],
        title: "A file is sent",
        text: "Every file leaves through one gateway. It freezes the bytes first, so nothing can change while they are checked.",
      },
      {
        image: shot("rs-verdict", 1440, 1100, "RootSentinel transfer record marked Blocked, with the policy, the matched asset and 2.0 KiB of matched bytes"),
        area: [270, 318, 1134, 510],
        title: "It gets blocked",
        text: "The analyst sees why: which protected asset matched, how many bytes, and which policy decided.",
        proof: "2.0 KiB matched",
      },
      {
        image: shot("rs-incident", 1440, 1545, "RootSentinel incident page with file hashes, the block reason and an investigation timeline"),
        area: [270, 1012, 1134, 380],
        title: "An incident opens",
        text: "Every block starts an investigation, with its evidence and a timeline that analysts add to.",
      },
      {
        image: shot("rs-merkle", 1440, 1500, "RootSentinel integrity explorer showing a Merkle tree with the path from chunk 2 to the root highlighted"),
        area: [300, 835, 1076, 580],
        title: "The proof holds",
        text: "Each file is stored as a hash tree. The explorer proves that a chunk really belongs to the original.",
      },
      {
        image: shot("rs-audit", 1440, 1500, "RootSentinel audit page showing a verified result through sequence 21 above the list of events"),
        area: [270, 545, 1134, 265],
        title: "The log checks itself",
        text: "One click verifies the whole chain of audit events, so a changed record cannot hide.",
        proof: "21 events intact",
      },
      {
        image: shot("rs-eval", 1440, 1400, "RootSentinel evaluation page with bar charts of detection rate and latency for five policy versions"),
        area: [270, 378, 1134, 462],
        title: "It is measured",
        text: "The first five policy versions ran against 79 labelled cases. Detection rose each time, with no false alarms on the 9 harmless files.",
        proof: "14% to 71%",
      },
    ],
  },
  {
    id: "wazuh",
    domain: "Detection and response",
    title: "Wazuh SOC Home Lab",
    result: "My own SOC, with detection rules I wrote and tested.",
    category: "SIEM and detection",
    description: "I deployed Wazuh on limited hardware, enrolled Windows and Linux endpoints, wrote the rules and published the setup as a guide.",
    highlights: [
      "Collected Sysmon, Windows Defender and file integrity events.",
      "Wrote four custom rules covering decoded PowerShell, repeated failed logins, a cleared event log and PowerShell launches.",
      "Confirmed the PowerShell launch rule by launching PowerShell on the Windows endpoint.",
    ],
    tools: ["Wazuh", "Sysmon", "Windows Defender", "Linux"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Wazuh-Setup",
    sourceLabel: "Setup guide",
    links: [{ label: "Alert evidence", url: "https://github.com/UsmanPrime/Wazuh-Setup/blob/HEAD/screenshots/custom_alert_dashboard.png" }, attackLab],
    tour: [
      {
        image: shot("wz-agents", 1917, 779, "Wazuh endpoints page listing four agents: three Windows machines and one Kali Linux machine"),
        area: [14, 380, 1100, 394],
        title: "Machines report in",
        text: "Windows and Kali Linux machines are enrolled and send their events to one place.",
        proof: "4 enrolled",
      },
      {
        image: shot("wz-fim", 1912, 874, "Wazuh file integrity monitoring table with six alerts for files added, modified and deleted"),
        area: [10, 512, 1336, 346],
        title: "A file changes",
        text: "I added, changed and deleted test files. Each action raised an alert on the right machine.",
        proof: "6 alerts",
      },
      {
        image: shot("wz-defender", 1906, 861, "Wazuh Discover showing Windows Defender events for virus_test.txt with severity Severe"),
        area: [730, 552, 1110, 154],
        title: "Malware is found",
        text: "A harmless test virus set off Windows Defender, and Wazuh raised it as severe.",
        proof: "Severe",
      },
      {
        image: shot("wz-rules", 1912, 870, "Wazuh rule editor with local_rules.xml open, showing the custom detection rules"),
        area: [90, 190, 1110, 570],
        title: "I write the rules",
        text: "They watch for decoded PowerShell, repeated failed logins, a cleared event log and PowerShell launches.",
        proof: "4 custom rules",
      },
      {
        image: shot("wz-alerts", 1915, 867, "Wazuh Discover showing 448 events in 24 hours, with Sysmon process details for the latest two"),
        area: [418, 180, 1462, 672],
        title: "Events come in",
        text: "After I launched programs on the Windows machine, their Sysmon events appeared in the dashboard.",
        proof: "448 events",
      },
    ],
  },
  {
    id: "elastic",
    domain: "Detection and response",
    title: "Elastic Security Lab",
    result: "Defender, Sysmon and YARA events in one place.",
    category: "Endpoint monitoring",
    description: "I ran Elasticsearch, Kibana and Fleet Server on Windows, enrolled a Linux agent and wrote custom YARA rules.",
    highlights: [
      "Collected Windows Defender and Sysmon events, and wrote custom YARA rules.",
      "Confirmed that events and alerts showed up in Kibana.",
    ],
    tools: ["Elasticsearch", "Kibana", "Fleet", "YARA"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/ELK-Security-Monitoring-Setup",
    links: [attackLab],
    tour: [
      {
        image: shot("el-fleet", 1911, 718, "Elastic Fleet page listing two agents, both marked Healthy"),
        area: [190, 370, 1155, 208],
        title: "Agents are healthy",
        text: "A Windows machine and an Ubuntu machine both report through Fleet.",
        proof: "2 of 2 healthy",
      },
      {
        image: shot("el-defender", 1910, 703, "Kibana Discover with a search for defender returning 139 Windows Defender events"),
        area: [300, 225, 1115, 454],
        title: "Defender events",
        text: "Searching the logs brings up what Windows Defender detected and updated.",
      },
      {
        image: shot("el-sysmon", 1902, 714, "Kibana Discover with a search for sysmon returning three Sysmon events"),
        area: [292, 228, 1119, 412],
        title: "Sysmon events",
        text: "Process activity from Sysmon arrives in the same place, ready to search.",
      },
      {
        image: shot("el-yara", 1917, 710, "Kibana Discover showing two YARA matches, for fake_malware.txt and fake_malware2.txt"),
        area: [305, 386, 1091, 190],
        title: "YARA matches",
        text: "My rule caught both of the fake malware files I planted.",
        proof: "2 of 2 caught",
      },
    ],
  },
  {
    id: "pims",
    domain: "Application security",
    title: "PIMS",
    result: "Point of sale and inventory, with each tenant’s data kept apart.",
    category: "Application security",
    description: "I led a three-person team and built the access control in the client, middleware, server and database.",
    highlights: [
      "Enforced role-based access in the client, edge middleware, and server APIs.",
      "Scoped tenant data with PostgreSQL Row Level Security and reduced injection risk with Zod validation and parameterized queries.",
      "Hardened sessions and responses with JWT checks, CSP, HSTS, and framing controls.",
    ],
    tools: ["Next.js", "Supabase", "PostgreSQL", "TypeScript", "Zod"],
    year: "2026",
    liveUrl: "https://pos-inventory-management-system-pims.vercel.app/login",
    liveLabel: "Live app (needs an account)",
    architecture: "pims",
    tour: [
      {
        image: shot("pm-dash", 1910, 832, "PIMS dashboard with a navigation sidebar and four summary cards, filled with test data"),
        area: [345, 255, 1525, 205],
        title: "The shop at a glance",
        text: "Revenue, sales, balances and low stock, shown here with test data.",
      },
      {
        image: shot("pm-users", 1464, 823, "PIMS admin list with the role and status of each account, and buttons to set permissions or switch an account off"),
        area: [313, 310, 1063, 513],
        title: "Who gets in",
        text: "One super admin manages every other admin account and can switch any of them off.",
      },
      {
        image: shot("pm-perms", 1464, 823, "PIMS permissions window for a test admin, with separate checkboxes for invoices, customers, products and reports"),
        area: [545, 42, 374, 500],
        title: "What each admin can do",
        text: "Creating an invoice, voiding one and viewing reports are separate permissions, checked again on the server.",
        proof: "19 permissions",
      },
      {
        image: shot("pm-audit", 1464, 823, "PIMS audit log with filters above a table of logins and product changes, each with a time, user and record"),
        area: [297, 290, 1096, 533],
        title: "Who did what",
        text: "Logins, sales and product changes are recorded with the time, the account and the record that changed.",
        proof: "203 entries",
      },
      {
        image: shot("pm-sales", 1464, 823, "PIMS invoices page with totals above a table of sales and returns, with customer names covered"),
        area: [265, 195, 1159, 628],
        title: "Sales and returns",
        text: "Each invoice tracks what was paid and what is still owed. Customer names are hidden here.",
      },
    ],
  },
  {
    id: "residency",
    domain: "Application security",
    title: "NextGen Residency: Smart Housing Society",
    result: "Three role-based portals on one MERN backend.",
    category: "Secure full-stack application",
    description: "I led the backend, API security and deployment for our team’s resident, admin and vendor portals.",
    highlights: [
      "Implemented TOTP two-factor authentication, JWT refresh tokens, and role-based portal access.",
      "Added CSRF protection, Helmet security headers, input validation, rate limits, and audit logging.",
    ],
    tools: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Helmet.js"],
    year: "2025",
    githubUrl: "https://github.com/UsmanPrime/Smart-Housing-Society-Website",
    liveUrl: "https://nextgen-residency.vercel.app/",
    architecture: "residency",
    tour: [
      {
        image: shot("ng-approve", 1908, 867, "NextGen Residency admin dashboard with one pending resident registration and buttons to approve or reject it"),
        area: [183, 280, 725, 255],
        title: "Approval comes first",
        text: "A new resident registers, then waits until an admin approves or rejects the account.",
      },
      {
        image: shot("ng-resident", 1908, 865, "NextGen Residency resident dashboard with cards for profile, complaints, payments, bookings and announcements"),
        area: [153, 325, 1600, 540],
        title: "The resident’s portal",
        text: "Residents see only their own profile, complaints, payments and bookings.",
        proof: "3 portals",
      },
      {
        image: shot("ng-complaint", 1906, 865, "NextGen Residency complaints page with a request form beside a list of complaints and their status"),
        area: [968, 286, 690, 512],
        title: "Report a problem",
        text: "Each complaint has a priority and a status, and shows when a vendor has been assigned.",
      },
      {
        image: shot("ng-vendor", 1903, 590, "NextGen Residency vendor dashboard with two repair requests in progress beside a list of services"),
        area: [151, 150, 785, 422],
        title: "The vendor’s portal",
        text: "Vendors get the jobs assigned to them, without the admin tools.",
      },
      {
        image: shot("ng-audit", 1908, 864, "NextGen Residency audit log with date, user and action filters above a table of logins and registrations"),
        area: [545, 459, 640, 405],
        title: "Who did what",
        text: "Logins and registrations are recorded with the user and the time. Admins can filter and export them.",
      },
    ],
  },
  {
    id: "scms",
    domain: "Software",
    title: "SCMS Dealership MIS",
    result: "One SQL Server system for five dealership roles.",
    category: "Database systems",
    description: "I led a two-person team and developed the database and its Node.js integration, with a 50-table schema.",
    highlights: [
      "Worked on requirements, schema design, transactions, triggers and indexes across a 50-table schema.",
      "Used short-lived, single-use capabilities and enforced role, branch and operation scope in SQL.",
      "Two recorded local runs with 50 clients racing to book the same vehicle each left one active booking.",
    ],
    tools: ["SQL Server 2022", "T-SQL", "Node.js", "ODBC"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/scms-dealership-mis",
    links: [{ label: "Architecture", url: "https://github.com/UsmanPrime/scms-dealership-mis/blob/main/docs/Architecture_and_Workflows.md" }],
    tour: [
      {
        image: shot("sc-sales", 1440, 900, "SCMS sales report with delivered and invoiced sales for the ISB-01 and LHR-01 branches"),
        area: [288, 155, 1115, 670],
        title: "Sales by branch",
        text: "Managers see delivered sales and invoices for every branch.",
      },
      {
        image: shot("sc-leads", 1440, 900, "SCMS open inquiries page for a sales consultant, with inquiry cards and a status chart"),
        area: [288, 155, 1115, 500],
        title: "Each role, its own work",
        text: "This is a sales consultant’s view. Inventory, workshop, finance and admin staff get their own.",
        proof: "5 roles",
      },
      {
        image: shot("sc-recon", 1440, 900, "SCMS financial reconciliation table comparing expected and actual amounts, with each row marked Reconciled"),
        area: [288, 155, 1115, 735],
        title: "The money is checked",
        text: "Payments, refunds and stock movements are matched to their records, and gaps are flagged.",
      },
      {
        image: shot("sc-race", 1480, 960, "SQL Server query results for two vehicles, each with 1 committed booking, 49 rejected and 50 attempts"),
        area: [2, 752, 880, 112],
        title: "50 buyers, one car",
        text: "I sent 50 booking requests for the same car, twice. Each time the database accepted one and refused the rest.",
        proof: "1 booked, 49 refused",
      },
    ],
  },
  {
    id: "routecast",
    domain: "Software",
    title: "Routecast",
    result: "Compares truck routes using the weather on arrival.",
    category: "Geospatial application",
    description: "I built the route planner: a Django API that joins truck routes with hourly forecasts, and the React and MapLibre map.",
    highlights: [
      "Derived checkpoint arrival times from routing-provider travel times and matched them to hourly weather.",
      "Applied cargo-sensitive wind rules and kept missing forecast data visible in the recommendation.",
      "Built a 49-frame weather corridor map and keyboard-accessible route and checkpoint lists.",
    ],
    tools: ["Django", "React", "TypeScript", "MapLibre", "OpenRouteService", "Open-Meteo"],
    year: "2026",
    liveUrl: "https://spotter-weather-routing-jm1n.onrender.com/",
    liveLabel: "Live app",
    githubUrl: "https://github.com/UsmanPrime/Weather-Aware-Truck-Routing",
    links: [{ label: "Video walkthrough", url: "https://www.loom.com/share/4a1e612e342d42c49437a2e5b26c9be0" }],
    tour: [
      {
        image: shot("rt-plan", 1440, 900, "Routecast route planner with fields for origin, destination, departure time and cargo weight beside a map"),
        area: [30, 100, 318, 760],
        title: "Plan the trip",
        text: "Enter the route, departure time and cargo weight. Heavier loads change what counts as safe wind.",
      },
      {
        image: shot("rt-map", 1440, 900, "Routecast map of routes from Fort Worth to Dallas with wind, rain and snow at a checkpoint"),
        area: [370, 142, 1040, 615],
        title: "Weather on arrival",
        text: "The forecast is for the hour the truck reaches each point, not for right now.",
      },
      {
        image: shot("rt-rank", 1440, 900, "Routecast comparison of three routes by travel time, severe miles, high-risk miles and average risk"),
        area: [365, 235, 1050, 395],
        title: "A ranked answer",
        text: "Routes are ranked by dangerous miles and average risk first, then by travel time.",
        proof: "3 routes compared",
      },
    ],
  },
  {
    id: "dizzy-walk",
    formerId: "dizzy-walk-maze-adventure-game",
    domain: "Systems",
    title: "Dizzy Walk",
    result: "A maze game written in assembly language.",
    category: "x86 Assembly",
    description: "I helped build it: 2,700+ lines of MASM32 with a real-time loop, collisions, file saving and graphics.",
    highlights: [
      "Designed 8 custom data structures, 6 reusable macros, and 35+ procedures using STDCALL calling convention",
      "Proper stack frame management with Win32 API and GDI rendering",
    ],
    tools: ["x86 Assembly", "MASM32", "Win32 API", "GDI"],
    year: "2026",
    githubUrl: "https://github.com/UsmanPrime/Dizzy-Walk",
    tour: [
      {
        image: mazeInPlay,
        area: [0, 28, 902, 601],
        title: "The maze",
        text: "Every wall, lake and coin is drawn from assembly through the Windows graphics API.",
        proof: "2,700+ lines",
      },
      {
        image: mazeInPlay,
        area: [905, 24, 418, 600],
        title: "Live game state",
        text: "Coins, key, steps and mode update as the game ticks every 180 ms.",
      },
      {
        image: shot("dw-over", 1320, 707, "Dizzy Walk window with a message box that says: Fell into a pit! Adventure is over."),
        area: [864, 486, 268, 178],
        title: "One wrong step",
        text: "Falling into a pit ends the game and shows a Windows message box.",
      },
    ],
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
