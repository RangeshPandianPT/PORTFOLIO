import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { AlertCircle, ArrowUpRight, CheckCircle2, FileText, Github, Linkedin, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error" | "unconfigured">("idle");
  const [feedback, setFeedback] = useState("");

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const isEmailJsConfigured =
    Boolean(serviceId && templateId && publicKey) &&
    serviceId !== "service_xxxxxxx" &&
    templateId !== "template_xxxxxxx" &&
    publicKey !== "your_public_key_here";

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please enter a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isEmailJsConfigured) {
      setStatus("unconfigured");
      setFeedback(
        "EmailJS backend credentials are not configured in this environment. Use the direct email link below to send your message."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          title: form.subject.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey }
      );
      setStatus("sent");
      setFeedback("Message transmitted successfully. I will get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch (err: unknown) {
      const emailErr = err as { text?: string; status?: number; message?: string };
      const msg =
        emailErr?.text ||
        emailErr?.message ||
        (err instanceof Error ? err.message : "Network or EmailJS configuration error.");
      setStatus("error");
      setFeedback(`Submission failed${emailErr?.status ? ` (${emailErr.status})` : ""}: ${msg}`);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left: Headline + Direct Links */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
                <span>[09]</span>
                <span className="h-px w-8 bg-outline-2" />
                <span>Establish_Connection</span>
              </div>
              <h2
                id="contact-heading"
                className="font-display-ax text-4xl leading-[0.9] text-accent sm:text-6xl"
              >
                Have Something Interesting to Build?
              </h2>
              <p className="mt-5 font-body text-sm leading-relaxed text-accent/75 sm:text-base">
                Whether it's an AI-powered product, an innovative research idea, or a full-stack
                application, let's build something meaningful.
              </p>
            </div>

            <div className="space-y-3 border-t border-outline pt-6">
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="hover"
                className="flex items-center justify-between rounded border border-outline bg-charcoal/60 px-4 py-3 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted" />
                  <span className="font-mono text-xs text-accent">{PROFILE.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-dim" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-between rounded border border-outline bg-charcoal/60 px-4 py-3 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-muted" />
                  <span className="font-mono text-xs text-accent">LinkedIn Profile</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-dim" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-between rounded border border-outline bg-charcoal/60 px-4 py-3 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-muted" />
                  <span className="font-mono text-xs text-accent">GitHub · RangeshPandianPT</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-dim" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-between rounded border border-outline bg-charcoal/60 px-4 py-3 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-muted" />
                  <span className="font-mono text-xs text-accent">View Resume (PDF)</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-dim" />
              </a>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="rounded-md border border-outline-2 bg-charcoal/90 p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-outline pb-4 font-mono text-micro uppercase tracking-[0.22em]">
              <span className="text-accent">Transmission_Form</span>
              <span className="text-dim">
                {isEmailJsConfigured ? "EMAILJS_READY" : "MAILTO_FALLBACK"}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-micro uppercase tracking-[0.2em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded border border-outline-2 bg-void/80 px-3.5 py-2.5 font-body text-sm text-accent placeholder:text-dim focus:border-accent focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-micro text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-micro uppercase tracking-[0.2em] text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full rounded border border-outline-2 bg-void/80 px-3.5 py-2.5 font-body text-sm text-accent placeholder:text-dim focus:border-accent focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-micro text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-micro uppercase tracking-[0.2em] text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Research collaboration, full-stack project, or inquiry"
                  className="w-full rounded border border-outline-2 bg-void/80 px-3.5 py-2.5 font-body text-sm text-accent placeholder:text-dim focus:border-accent focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono text-micro text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-micro uppercase tracking-[0.2em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about your project, timeline, or research idea..."
                  className="w-full rounded border border-outline-2 bg-void/80 px-3.5 py-2.5 font-body text-sm text-accent placeholder:text-dim focus:border-accent focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-micro text-red-400">{errors.message}</p>
                )}
              </div>

              {status !== "idle" && feedback && (
                <div
                  role="status"
                  className={`flex flex-col gap-2 rounded border p-3.5 font-body text-xs ${
                    status === "sent"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {status === "sent" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
                    )}
                    <span>{feedback}</span>
                  </div>
                  {(status === "unconfigured" || status === "error") && (
                    <a
                      href={mailtoHref}
                      className="inline-flex w-fit items-center gap-1.5 rounded border border-current px-3 py-1 font-mono text-micro uppercase tracking-widest hover:bg-white/10"
                    >
                      <Mail className="h-3 w-3" />
                      <span>Open in Email Client</span>
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                data-cursor="hover"
                className="inline-flex items-center gap-2.5 rounded border border-accent bg-accent px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-void transition-all hover:bg-transparent hover:text-accent disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status === "submitting" ? "Transmitting..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
