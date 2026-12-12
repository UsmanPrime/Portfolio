import { netraLinkPeriod } from "@/data/profile";
import LiveTerminal from "./LiveTerminal";

const focusAreas = [
    {
      title: "SOC Operations",
      description: "Triaged 30+ daily alerts in Wazuh and Splunk, correlating events against MITRE ATT&CK TTPs to classify IOCs and escalate incidents.",
      metric: "30+ alerts/day",
    },
    {
      title: "Digital Forensics",
      description: "Analyzed memory, endpoint telemetry, and network artifacts using Volatility 3, Autopsy, and Belkasoft to identify compromise indicators.",
      metric: "5+ lab scenarios",
    },
    {
      title: "Full-Stack Development",
      description: "Building production MERN applications with secure authentication (JWT, TOTP, reCAPTCHA), RBAC, and hardened APIs with Helmet.js and CSRF protection.",
      metric: "Next.js / MERN",
    },
    {
      title: "Systems Programming",
      description: "Engineering low-level systems in x86 Assembly and C++ with custom data structures, Win32 API integration, and SFML-based game physics.",
      metric: "x86 MASM / C++",
    },
    {
      title: "AI Solution Support",
      description: "Supporting AI opportunity discovery and proposal preparation across RAG, LLMs, Deep Learning, Generative AI, Voice AI, and Agentic AI.",
      metric: "B2B / RAG",
    },
  ];

const About = () => (
  <section id="about" aria-labelledby="about-heading" className="section-narrative">
    <div className="layout-container">
      <div className="content-standard">
        <header className="about-introduction">
          <h2 id="about-heading" className="section-title">About</h2>
          <p className="about-summary">
            I study cybersecurity at FAST NUCES Islamabad and work across secure software, detection engineering, and incident investigation.
          </p>
        </header>
        <div className="about-layout">
          <div className="about-narrative">
            <figure className="about-profile">
              <div className="about-portrait panel-static">
                <picture>
                  <source type="image/avif" srcSet="/portrait/usman-192.avif 192w, /portrait/usman-384.avif 384w" sizes="(max-width: 1066px) 128px, (max-width: 1600px) 12vw, 192px" />
                  <source type="image/webp" srcSet="/portrait/usman-192.webp 192w, /portrait/usman-384.webp 384w" sizes="(max-width: 1066px) 128px, (max-width: 1600px) 12vw, 192px" />
                  <img src="/portrait/usman-192.jpg" srcSet="/portrait/usman-192.jpg 192w, /portrait/usman-384.jpg 384w" sizes="(max-width: 1066px) 128px, (max-width: 1600px) 12vw, 192px" loading="lazy" decoding="async" width={192} height={192} alt="Usman Ibrahim" />
                </picture>
              </div>
              <figcaption>
                <p className="text-foreground font-medium">Usman Ibrahim</p>
                <p>BS Cyber Security</p>
                <p>FAST NUCES Islamabad '28</p>
                <p>Blue Team · Detection Engineering</p>
              </figcaption>
            </figure>
            <div className="about-bio">
              <p>In <a className="editorial-link" href="#rootsentinel">RootSentinel DLP</a>, I led development of the transfer gateway, staging agent, and verifiable audit trail. My work on <a className="editorial-link" href="#scms">SCMS</a> applied the same attention to authorization and integrity to database transactions and financial reconciliation.</p>
              <p>At <a className="editorial-link" href="#experience">NetraLink Solutions</a>, I worked on analytics, auditing, and reporting for a DNS firewall. At ITSOLERA, I worked on Wazuh and Elastic deployments, endpoint detections, indicator enrichment, and alert automation.</p>
              <p>I serve as Head of Operations at Cyber Space Legion and have authored memory forensics challenges for national CTFs.</p>
            </div>
          </div>
          <aside className="about-support" aria-label="Profile and current focus">
            <section className="about-status panel-static" aria-labelledby="about-status-heading">
              <h3 id="about-status-heading">system_status.sh</h3>
              <dl>
                <div><dt>[FOCUS]</dt><dd>Security Engineering · SOC/DFIR</dd></div>
                <div><dt>[ROLE]</dt><dd>Detection Engineering</dd></div>
                <div><dt>[RECENT]</dt><dd>NetraLink Solutions · {netraLinkPeriod}</dd></div>
                <div><dt className="text-warning">[LATEST]</dt><dd>CDSA Certification (In Progress)</dd></div>
              </dl>
            </section>
            <LiveTerminal />
            <p className="about-credentials">
              ISO/IEC 27001:2022
              <span className="text-warning">CDSA — In Progress</span>
            </p>
          </aside>
        </div>
        <section className="about-manifest" aria-labelledby="about-competencies-heading">
          <header>
            <h3 id="about-competencies-heading">Core Competencies</h3>

          </header>
          <dl>
            {focusAreas.map((area) => (
              <div key={area.title} className="about-manifest-row">
                <dt>{area.title}</dt>
                <dd>
                  <span className="about-manifest-context">{area.metric}</span>
                  <p>{area.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  </section>
);

export default About;
