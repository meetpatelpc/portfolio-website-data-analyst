"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mail,
  Printer,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/sql-engine";
import { useApp } from "./ThemeProvider";

export function ContactSection() {
  const { copyText, showToast } = useApp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // hidden anti-spam honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sentInfo, setSentInfo] = useState<{ name: string; email: string } | null>(null);
  const [submitError, setSubmitError] = useState<{ message: string; notConfigured?: boolean } | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Please enter a valid email address.";
    if (subject.trim().length < 3) next.subject = "Please add a brief subject.";
    if (message.trim().length < 10)
      next.message = "Please write at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        code?: string;
      };

      if (!response.ok) {
        setSubmitError({
          message:
            data.error ||
            "Could not send your message right now. Please try again shortly.",
          notConfigured: data.code === "NOT_CONFIGURED",
        });
        return;
      }

      setSentInfo({ name: name.trim(), email: email.trim() });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
      showToast("Message sent directly to Meet's inbox!");
    } catch {
      setSubmitError({
        message:
          "Network error while sending your message. Please check your connection and try again.",
      });
    } finally {
      setSending(false);
    }
  };

  const handleCopyDraft = () => {
    const full = `To: ${PROFILE.email}\nSubject: ${
      subject.trim() || "Portfolio Inquiry"
    }\n\n${
      message.trim() ||
      "Hi Meet, I would like to connect regarding a Data Analyst opportunity."
    }\n\n—\n${name.trim() || "(Your Name)"}\n${email.trim() || "(Your Email)"}`;
    copyText(full, "Message draft");
  };

  const mailtoFallbackHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`
  )}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="no-print py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            06 / Contact
          </span>
          <h2 id="contact-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Let&apos;s talk data, SQL &amp; analytics.
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Open to Data Analyst roles, internships, and collaborative analytical projects. Feel free to send a message directly through the form or reach out via email, phone, or LinkedIn.
            </p>

            <div className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, "Email")}
                  className="shrink-0 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Copy
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 p-4">
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    Phone
                  </span>
                  <a
                    href={`tel:${PROFILE.phoneHref}`}
                    className="font-mono text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.phone, "Phone number")}
                  className="shrink-0 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Copy
                </button>
              </div>

              <div className="p-4">
                <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </span>
                <span className="text-sm font-semibold text-[var(--text)]">
                  {PROFILE.location}
                </span>
              </div>

              <div className="p-4">
                <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                  LinkedIn
                </span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  {PROFILE.linkedinHandle}
                </a>
              </div>

              <div className="p-4">
                <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                  GitHub
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  {PROFILE.githubHandle}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  downloadVCard();
                  showToast("Contact card (.vcf) downloaded");
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Save Contact (.vcf)</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Resume PDF</span>
              </button>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {sentInfo ? (
                <motion.div
                  key="sent-success"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex min-h-[340px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                    Message sent!
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                    Thanks, <strong>{sentInfo.name}</strong>. Your message has been delivered directly to{" "}
                    <span className="font-mono text-[var(--accent)]">{PROFILE.email}</span>. Replies will go to{" "}
                    <span className="font-mono">{sentInfo.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSentInfo(null)}
                    className="mt-6 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="mb-2 flex items-center gap-2.5">
                    <Mail className="h-5 w-5 text-[var(--accent)]" />
                    <h3 className="font-display text-xl font-bold text-[var(--text)]">
                      Send a direct message
                    </h3>
                  </div>
                  <p className="mb-6 text-xs text-[var(--text-muted)]">
                    Delivers straight to <span className="font-mono text-[var(--accent)]">{PROFILE.email}</span> via secure server-side email.
                  </p>

                  {/* Hidden honeypot field against bots */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cName" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                        Your Name
                      </label>
                      <input
                        id="cName"
                        type="text"
                        value={name}
                        disabled={sending}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        autoComplete="name"
                        className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                      />
                      {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="cEmail" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                        Email Address
                      </label>
                      <input
                        id="cEmail"
                        type="email"
                        value={email}
                        disabled={sending}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        autoComplete="email"
                        className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                      />
                      {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="cSubject" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      Subject
                    </label>
                    <input
                      id="cSubject"
                      type="text"
                      value={subject}
                      disabled={sending}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Data Analyst Opportunity"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                    />
                    {errors.subject && <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>}
                  </div>

                  <div className="mt-4">
                    <label htmlFor="cMessage" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      Message
                    </label>
                    <textarea
                      id="cMessage"
                      rows={4}
                      value={message}
                      disabled={sending}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hi Meet, I came across your portfolio and would love to discuss..."
                      className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none disabled:opacity-60"
                    />
                    {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-500"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="space-y-1.5">
                        <p>{submitError.message}</p>
                        {submitError.notConfigured && (
                          <a
                            href={mailtoFallbackHref}
                            className="inline-block font-semibold underline hover:opacity-85"
                          >
                            Send via your email app instead →
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={sending}
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--text)] disabled:opacity-60"
                    >
                      <Copy className="h-4 w-4" />
                      <span>Copy Draft</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
