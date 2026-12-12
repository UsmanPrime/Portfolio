import { CheckCircle, Clock, ExternalLink, FileText } from "lucide-react";
import { useCredentialCount } from "@/hooks/useCredentialCount";

interface Certification {
  name: string;
  issuer: string;
  status: "completed" | "in-progress";
  date?: string;
  verifyUrl?: string;
  pdfPath?: string;
}

interface CertDomain {
  domain: string;
  certs: Certification[];
}

const certDomains: CertDomain[] = [
  {
    domain: "Digital Forensics",
    certs: [
      {
        name: "Advanced Digital Forensics Techniques",
        issuer: "Belkasoft",
        status: "completed",
        date: "2025-01-31",
        pdfPath: "/Advanced%20Digital%20Forensics%20Techniques.pdf",
      },
      {
        name: "Windows Forensics",
        issuer: "Belkasoft",
        status: "completed",
        date: "2025-02-15",
        pdfPath: "/Windows%20Forensics.pdf",
      },
      {
        name: "Advanced SQLite Queries",
        issuer: "Belkasoft",
        status: "completed",
        date: "2026-06-27",
        verifyUrl: "https://belkasoft.thinkific.com/certificates/zpnbi76ql4",
      },
    ],
  },
  {
    domain: "Security Operations",
    certs: [
      {
        name: "Security Operations Center (SOC)",
        issuer: "Cisco Networking Academy",
        status: "completed",
        date: "2025-07-14",
        verifyUrl: "https://www.coursera.org/account/accomplishments/verify/91E5K3WV26JN",
      },
      {
        name: "Certified Defensive Security Analyst (CDSA)",
        issuer: "Hack The Box",
        status: "in-progress",
      },
    ],
  },
  {
    domain: "Network & Infrastructure",
    certs: [
      {
        name: "Network Security",
        issuer: "Cisco Networking Academy",
        status: "completed",
        date: "2025-10-04",
        verifyUrl: "https://www.coursera.org/account/accomplishments/verify/8DAHTAJ77LDD",
      },
      {
        name: "Computer Networks and Network Security",
        issuer: "IBM",
        status: "completed",
        date: "2025-08-14",
        verifyUrl: "https://www.coursera.org/account/accomplishments/verify/99LSL4EZGGW8",
      },
    ],
  },
  {
    domain: "Standards & Compliance",
    certs: [
      {
        name: "ISO/IEC 27001:2022 Information Security Associate",
        issuer: "SkillFront",
        status: "completed",
        date: "2025-12-14",
        verifyUrl: "https://www.skillfront.com/Badges/86998107514629",
      },
    ],
  },
];

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short" });

const evidencedCredentials = certDomains.flatMap(group => group.certs)
  .filter(cert => cert.status === "completed" && (cert.verifyUrl || cert.pdfPath)).length;

const Certifications = () => {
  const { ref: countRef, count } = useCredentialCount(evidencedCredentials);

  return (
    <section id="certifications" className="section-dense relative overflow-hidden">
      <div className="layout-container relative z-10">
        <div className="content-reading">
          {/* Header */}
          <div
            className="section-heading"
          >
            <h2 className="section-title">Certifications</h2>
            <p className="section-subtitle mt-4">
              Industry certifications and continuous learning across defensive security, forensics, and networking
            </p>
          </div>

          <p ref={countRef} className="credential-proof"><strong className="primary-fact" aria-hidden="true">{count}</strong><span className="sr-only">{evidencedCredentials}</span> completed credentials with linked evidence.</p>
          <div className="credential-ledger panel-static relative">
            {certDomains.map(group => (
              <section key={group.domain} className="cert-group panel-static" aria-label={group.domain}>
                <h3 className="cert-domain-header">{group.domain}</h3>
                {group.certs.map(cert => {
                  const url = cert.verifyUrl ?? cert.pdfPath;
                  const inProgress = cert.status === "in-progress";
                  return (
                    <div key={cert.name} className="cert-row" data-status={cert.status}>
                      <div>
                        <p className="cert-name">{cert.name}</p>
                        <p className="cert-meta">{cert.issuer}{cert.date && ` · ${fmtDate(cert.date)}`}</p>
                      </div>
                      <span className="cert-status" data-in-progress={inProgress}>
                        {inProgress ? <Clock aria-hidden="true" /> : <CheckCircle aria-hidden="true" />}
                        {inProgress ? "In progress" : "Completed"}
                      </span>
                      {url && (
                        <a className="cert-evidence" href={url} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${cert.name}`}>
                          View certificate
                          {cert.pdfPath ? <FileText aria-hidden="true" /> : <ExternalLink aria-hidden="true" />}
                        </a>
                      )}
                    </div>
                  );
                })}
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
