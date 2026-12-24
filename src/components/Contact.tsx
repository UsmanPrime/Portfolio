import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Github, Linkedin, Send, ArrowUpRight, Copy, Check, LoaderCircle, CircleAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const fields = [
  { name: "name", label: "Name", min: 2, max: 100, placeholder: "Your name" },
  { name: "email", label: "Email", min: 1, max: 254, placeholder: "your@email.com" },
  { name: "subject", label: "Subject", min: 3, max: 200, placeholder: "What's this about?" },
  { name: "message", label: "Message", min: 10, max: 5000, placeholder: "Your message" },
] as const;

type Field = (typeof fields)[number]["name"];
type ContactDraft = Record<Field, string>;
type FieldErrors = Partial<Record<Field, string>>;
type Feedback = { kind: "sending" | "success" | "error" | "validation"; text: string };

const emptyDraft: ContactDraft = { name: "", email: "", subject: "", message: "" };
const emailAddress = "i242038@isb.nu.edu.pk";
const deliveryFailure = "Delivery could not be confirmed. Your draft is still here. Try again or use the email link.";

interface ContactResponse {
  success?: boolean;
  error?: string;
  details?: { field: string; message: string }[];
}

function validate(draft: ContactDraft) {
  const errors: FieldErrors = {};
  for (const { name, label, min, max } of fields) {
    const value = draft[name].trim();
    if (!value) errors[name] = (name === "subject" ? "Enter a " : "Enter your ") + label.toLowerCase() + ".";
    else if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[name] = "Enter a valid email address.";
    else if (value.length < min) errors[name] = label + " must be at least " + min + " characters.";
    else if (value.length > max) errors[name] = label + " must be " + max + " characters or fewer.";
  }
  return errors;
}

const Contact = () => {
  const [draft, setDraft] = useState(emptyDraft);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);
  const feedbackRegion = useRef<HTMLParagraphElement>(null);
  const revision = useRef(0);
  const activeRequest = useRef<AbortController | null>(null);
  const isSubmitting = feedback?.kind === "sending";

  useEffect(() => () => {
    activeRequest.current?.abort();
    activeRequest.current = null;
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.currentTarget;
    const field = name as Field;
    revision.current += 1;
    setDraft(previous => ({ ...previous, [field]: value }));
    if (errors[field]) {
      const next = { ...errors, [field]: validate({ ...draft, [field]: value })[field] };
      setErrors(next);
      if (feedback?.kind === "validation" && !Object.values(next).some(Boolean)) setFeedback(null);
    }
    if (feedback?.kind === "success") setFeedback(null);
  };

  const showResult = (next: Feedback, field?: Field) => {
    const active = document.activeElement;
    const shouldFocus = active === document.body || form.current?.contains(active);
    setFeedback(next);
    if (!shouldFocus) return;
    requestAnimationFrame(() => {
      if (active === document.activeElement || document.activeElement === document.body) {
        const target = field ? form.current?.elements.namedItem(field) : feedbackRegion.current;
        if (target instanceof HTMLElement) target.focus();
      }
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (activeRequest.current) return;

    const submittedErrors = validate(draft);
    const firstError = fields.find(({ name }) => submittedErrors[name])?.name;
    setErrors(submittedErrors);
    if (firstError) {
      showResult({ kind: "validation", text: "Check the highlighted fields and try again." }, firstError);
      return;
    }

    const controller = new AbortController();
    activeRequest.current = controller;
    const submittedRevision = revision.current;
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15000);
    setFeedback({ kind: "sending", text: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => null) as ContactResponse | null;
      if (activeRequest.current !== controller) return;

      const edited = revision.current !== submittedRevision;
      if (response.ok && data?.success === true) {
        if (!edited) setDraft(emptyDraft);
        showResult({
          kind: "success",
          text: edited ? "Message sent. Your newer edits are still in the form." : "Message sent. Thank you for reaching out.",
        });
        return;
      }

      const serverErrors: FieldErrors = {};
      if (!edited && Array.isArray(data?.details)) {
        for (const { name } of fields) {
          const detail = data.details.find(item => item?.field === name);
          if (typeof detail?.message === "string") serverErrors[name] = detail.message;
        }
      }
      const firstServerError = fields.find(({ name }) => serverErrors[name])?.name;
      setErrors(serverErrors);
      showResult({
        kind: firstServerError ? "validation" : "error",
        text: firstServerError ? "Check the highlighted fields and try again." : typeof data?.error === "string" && data.error ? data.error : deliveryFailure,
      }, firstServerError);
    } catch {
      if (activeRequest.current !== controller) return;
      showResult({
        kind: "error",
        text: timedOut
          ? "Delivery could not be confirmed before the request timed out. Your draft is still here."
          : deliveryFailure,
      });
    } finally {
      window.clearTimeout(timeout);
      if (activeRequest.current === controller) activeRequest.current = null;
    }
  };

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/UsmanPrime" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/usman-ibrahim-992253276" },
  ];

  const renderField = ({ name, label, min, max, placeholder }: (typeof fields)[number]) => {
    const error = errors[name];
    const props = {
      id: name,
      name,
      required: true,
      minLength: min,
      maxLength: max,
      placeholder,
      value: draft[name],
      onChange: handleInputChange,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? name + "-error" : undefined,
    };

    return (
      <div key={name} className="contact-field">
        <label htmlFor={name} className="data-label block mb-1.5">{label}</label>
        {name === "message" ? (
          <Textarea {...props} rows={4} className="contact-input" />
        ) : (
          <Input {...props} type={name === "email" ? "email" : "text"}
            autoComplete={name === "email" || name === "name" ? name : undefined}
            className="contact-input h-11" />
        )}
        {error && <p id={name + "-error"} className="contact-field-error">{error}</p>}
      </div>
    );
  };

  return (
    <section id="contact" className="section-standard contact-section theme-dark" aria-labelledby="contact-heading">
      <div className="layout-container relative z-10">
        <div className="content-standard contact-layout">
          <div className="contact-details">
            <h2 id="contact-heading" className="section-title">Get in touch</h2>
            <p className="section-subtitle">Hiring for a SOC, detection or security engineering role? Send me a message.</p>
            <div className="contact-address">
              <a href={"mailto:" + emailAddress}>{emailAddress}</a>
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
            <h3 id="contact-form-heading">Send a message</h3>
            <form ref={form} onSubmit={handleSubmit} aria-labelledby="contact-form-heading" aria-busy={isSubmitting} className="space-y-3" noValidate>
              <div className="contact-field-pair">{fields.slice(0, 2).map(renderField)}</div>
              {fields.slice(2).map(renderField)}
              <button type="submit" className="contact-send panel-interactive inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary text-primary-foreground text-sm font-medium h-11 disabled:opacity-50" disabled={isSubmitting}>
                {isSubmitting ? <><LoaderCircle className="contact-spinner" aria-hidden="true" /> Sending…</> : <><Send aria-hidden="true" /> Send message</>}
              </button>
            </form>
            <p ref={feedbackRegion} className="contact-feedback" data-kind={feedback?.kind} role="status" aria-atomic="true" tabIndex={-1}>
              {feedback?.kind === "success" && <Check aria-hidden="true" />}
              {(feedback?.kind === "error" || feedback?.kind === "validation") && <CircleAlert aria-hidden="true" />}
              {feedback?.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
