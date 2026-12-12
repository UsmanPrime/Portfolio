import { ArrowUpRight, Download, FileText } from "lucide-react";

const resumes = [
  {
    title: "Cybersecurity",
    focus: "Security research, SOC operations, detection engineering, and digital forensics.",
    file: "/Usman_Ibrahim.pdf",
  },
  {
    title: "Software Development",
    focus: "Backend APIs, full-stack applications, database design, and application security.",
    file: "/Usman_Ibrahim_Software_Development.pdf",
  },
];

export default function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-heading" className="section-standard resume-section">
      <div className="layout-container">
        <div className="content-standard record-layout">
          <header className="record-intro">
            <h2 id="resume-heading" className="section-title">Resume</h2>
            <p className="section-subtitle">Two one-page PDFs tailored to security and software roles.</p>
          </header>
          <div className="resume-files">
            {resumes.map(({ title, focus, file }) => (
              <article key={title} className="resume-file">
                <span className="resume-file-icon" aria-hidden="true"><FileText /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{focus}</p>
                </div>
                <div className="resume-file-actions">
                  <a href={file} target="_blank" rel="noopener noreferrer" aria-label={`View PDF for ${title}`}>
                    View PDF <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a href={file} download aria-label={`Download ${title} resume PDF`}>
                    Download <Download aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
