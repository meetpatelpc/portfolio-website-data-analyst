"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, Github, Languages } from "lucide-react";
import { CERTIFICATIONS, PROFILE } from "@/data/portfolio";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="no-print border-y border-[var(--border)] bg-[var(--bg-alt)]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            05 / Certifications &amp; Languages
          </span>
          <h2 id="credentials-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Verified learning &amp; communication.
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl font-display text-xl font-bold text-white shadow-md ${
                    cert.accent === "teal"
                      ? "bg-gradient-to-br from-teal-500 to-cyan-700"
                      : "bg-gradient-to-br from-amber-500 to-orange-600"
                  }`}
                >
                  {cert.monogram}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
                  <Award className="h-3.5 w-3.5" />
                  {cert.type}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[var(--text)]">
                {cert.title}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-[var(--accent)]">
                {cert.issuer}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {cert.desc}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Languages & GitHub CTA */}
        <div className="mt-6 grid gap-5 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:col-span-5"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Languages className="h-4 w-4 text-[var(--accent)]" />
              <span>Spoken &amp; Written Languages</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {PROFILE.languages.map((lang) => (
                <div
                  key={lang.code}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3 text-center transition hover:border-[var(--accent)]/40"
                >
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    {lang.code}
                  </span>
                  <div className="mt-1 text-sm font-semibold text-[var(--text)]">
                    {lang.name}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface)] to-[var(--accent-soft)] p-6 sm:flex-row sm:items-center md:col-span-7"
          >
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Code &amp; Notebooks
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[var(--text)]">
                Explore repositories on GitHub
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                View SQL scripts, notebooks, and coursework directly on{" "}
                <code className="font-mono text-xs text-[var(--accent)]">{PROFILE.githubHandle}</code>.
              </p>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" />
              <span>Visit GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
