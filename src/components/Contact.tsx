import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Send, ArrowUpRight, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface ContactErrorDetail {
  field: string;
  message: string;
}

interface ContactApiErrorResponse {
  success?: boolean;
  error?: string;
  details?: ContactErrorDetail[];
}

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const emailAddress = "i242038@isb.nu.edu.pk";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };
  const revision = useRef(0);
  const activeRequest = useRef<AbortController | null>(null);
  useEffect(() => () => {
    activeRequest.current?.abort();
    activeRequest.current = null;
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    revision.current += 1;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeRequest.current) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    const submittedRevision = revision.current;
    const submittedData = { ...formData };
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15000);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submittedData),
        signal: controller.signal,
      });

      const data = (await response.json()) as ContactApiErrorResponse;
      if (activeRequest.current !== controller) return;

      if (response.ok && data?.success === true) {
        const edited = revision.current !== submittedRevision;
        toast({
          title: "Message Sent",
          description: edited
            ? "Your submitted message was sent. Your newer edits are still in the form."
            : "Thank you for reaching out. I'll respond as soon as possible.",
        });
        if (!edited) setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        const validationMessage =
          Array.isArray(data?.details) && typeof data.details[0]?.message === 'string'
            ? data.details[0].message
            : undefined;
        toast({
          title: "Error",
          description: validationMessage || (typeof data?.error === 'string' ? data.error : "Delivery could not be confirmed. Your message is still in the form; please try again or use the email link."),
          variant: "destructive",
        });
      }
    } catch {
      if (activeRequest.current !== controller) return;
      toast({
        title: timedOut ? "Delivery not confirmed" : "Connection error",
        description: timedOut
          ? "The request timed out. Your message may have been received; your draft is preserved. Please use the email link if you need to follow up."
          : "Delivery could not be confirmed. Your draft is preserved; check your connection or use the email link.",
        variant: "destructive",
      });
    } finally {
      window.clearTimeout(timeout);
      if (activeRequest.current === controller) {
        activeRequest.current = null;
        setIsSubmitting(false);
      }
    }
  };

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/UsmanPrime" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/usman-ibrahim-992253276" },
  ];

  return (
    <section id="contact" className="section-standard contact-section theme-dark" aria-labelledby="contact-heading">
      <div className="layout-container relative z-10">
        <div className="content-standard contact-layout">
          <div className="contact-details">
            <h2 id="contact-heading" className="section-title">Get in touch</h2>
            <p className="section-subtitle">I'm open to cybersecurity and software development roles.</p>
            <div className="contact-address">
              <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
              <button type="button" aria-label="Copy email address" onClick={() => void copyEmail()}>
                {copyStatus === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              </button>
            </div>
            <p className="contact-copy-status" role="status">{copyStatus === "copied" ? "Email address copied." : copyStatus === "failed" ? "Use the email link or select the address to copy it." : ""}</p>
            <div className="contact-links">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" /> {label} <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="contact-form-panel">
            <h3>Send a message</h3>
            <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="name" className="data-label block mb-1.5">Name</label>
                    <Input
                      id="name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={100}
                      value={formData.name} onChange={handleInputChange} placeholder="Your name"
                      className="bg-secondary/30 border-border focus:border-primary rounded-sm text-sm transition duration-200 h-11 focus:shadow-[0_0_0_2px_hsl(var(--primary)/0.1)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="data-label block mb-1.5">Email</label>
                    <Input
                      id="email" name="email" type="email" autoComplete="email" spellCheck={false} maxLength={254} required
                      value={formData.email} onChange={handleInputChange} placeholder="your@email.com"
                      className="bg-secondary/30 border-border focus:border-primary rounded-sm text-sm transition duration-200 h-11 focus:shadow-[0_0_0_2px_hsl(var(--primary)/0.1)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="data-label block mb-1.5">Subject</label>
                  <Input
                    id="subject" name="subject" type="text" required minLength={3} maxLength={200}
                    value={formData.subject} onChange={handleInputChange} placeholder="What's this about?"
                    className="bg-secondary/30 border-border focus:border-primary rounded-sm text-sm transition duration-200 h-11 focus:shadow-[0_0_0_2px_hsl(var(--primary)/0.1)]"
                  />
                </div>

                <div className="contact-message-field">
                  <label htmlFor="message" className="data-label block mb-1.5">Message</label>
                  <Textarea
                    id="message" name="message" required rows={4} minLength={10} maxLength={5000}
                    value={formData.message} onChange={handleInputChange} placeholder="Your message…"
                    className="bg-secondary/30 border-border focus:border-primary resize-none rounded-sm text-sm transition duration-200 focus:shadow-[0_0_0_2px_hsl(var(--primary)/0.1)]"
                  />
                </div>

                <Button
                  type="submit"
                  className="contact-send panel-interactive w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2 rounded-sm text-sm h-11"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>{" "}<span className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-sm animate-spin" /> Sending…{" "}</>
                  ) : (
                    <><Send className="w-3.5 h-3.5" /> Send Message</>
                  )}
                </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
