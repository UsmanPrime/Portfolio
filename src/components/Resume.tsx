import { ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <section id="resume" aria-labelledby="resume-heading" className="section-dense relative bg-secondary/30">
      <div className="layout-container">
        <div className="content-reading">
          <header className="section-heading">
            <h2 id="resume-heading" className="section-title">Resume</h2>
          </header>
          <div className="grid gap-4 sm:grid-cols-2">
            {resumes.map(({ title, focus, file }) => (
              <article key={title} className="panel-static p-5 sm:p-6">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{focus}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" asChild>
                    <a href={file} download aria-label={`Download PDF for ${title}`}>
                      <Download className="mr-2 size-4" aria-hidden="true" /> Download PDF
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href={file} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} resume PDF`}>
                      View <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
