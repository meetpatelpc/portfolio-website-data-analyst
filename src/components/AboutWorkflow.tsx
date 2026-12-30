"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Mail, MapPin } from "lucide-react";
import { PROFILE, WORKFLOW_STEPS } from "@/data/portfolio";
import { useApp } from "./ThemeProvider";

export function AboutWorkflow() {
  const { copyText } = useApp();

  return (
    <section id="about" aria-labelledby="about-title" className="no-print py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            01 / Profile
          </span>
          <h2 id="about-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Analytical rigor rooted in database architecture.
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left prose */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <p className="text-lg font-medium leading-relaxed text-[var(--text)]">
              Detail-oriented Data Analyst pursuing{" "}
              <span className="text-[var(--accent)]">M.Sc. (IT)</span> with a strong foundation in SQL database querying, relational data modeling, dynamic reporting, and data processing.
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Proficient in Python for data analysis, writing optimized database queries, analyzing structured datasets, and creating impactful business visualizations. Adept at transforming raw data into actionable insights to support strategic decision-making.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{PROFILE.shortLocation}</span>
              </div>
              <button
                type="button"
                onClick={() => copyText(PROFILE.email, "Email")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{PROFILE.email}</span>
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
                <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>English, Hindi, Gujarati</span>
              </div>
            </div>
          </motion.div>

          {/* Right workflow bento */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.article
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]/45 hover:shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-xs font-bold text-[var(--accent)]">{step.num}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[var(--text)]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {step.desc}
                </p>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-[var(--accent)]/5 transition-transform duration-300 group-hover:scale-150" />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
