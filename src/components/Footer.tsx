import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const profiles = [
  { icon: Github, label: "GitHub", href: "https://github.com/UsmanPrime" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/usman-ibrahim-992253276/" },
  { icon: Mail, label: "Email", href: "mailto:i242038@isb.nu.edu.pk" },
];

export default function Footer() {
  return (
    <footer className="portfolio-footer theme-dark border-t border-border">
      <div className="layout-container">
        <div className="content-standard">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Usman Ibrahim</p>
          <div className="flex items-center gap-1">
            {profiles.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="panel-interactive p-3 hover:bg-primary/10">
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
            <a href="#home" aria-label="Back to top" className="panel-interactive p-3 hover:bg-primary/10">
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
