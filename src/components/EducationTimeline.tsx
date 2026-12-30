"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";

export function EducationTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" aria-labelledby="education-title" className="no-print py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            04 / Education
          </span>
          <h2 id="education-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Academic foundation in IT &amp; computing.
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Background vertical line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] rounded-full bg-[var(--border)] sm:left-4"
          />
          {/* Scroll-linked animated progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-2 bottom-2 left-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-[var(--accent)] via-sky-400 to-[var(--accent-amber)] sm:left-4"
          />

          <ol className="space-y-6">
            {EDUCATION.map((item, idx) => (
              <motion.li
                key={item.degree}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[37px] ${
                    item.active
                      ? "border-[var(--accent-amber)] bg-[var(--accent-amber)] shadow-[0_0_0_5px_var(--accent-amber-soft)]"
                      : "border-[var(--accent)] bg-[var(--surface)]"
                  }`}
                />

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]/40 hover:shadow-[var(--shadow-card)] sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.active
                            ? "bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]"
                            : "bg-[var(--accent-soft)] text-[var(--accent)]"
                        }`}
                      >
                        {item.period}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        {item.badge}
                      </span>
                    </div>
                    {item.score && (
                      <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--text)]">
                        {item.score}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 flex items-center gap-2 font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                    <GraduationCap className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                    <span>{item.degree}</span>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {item.org}
                  </p>

                  {item.detail && (
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.detail}
                    </p>
                  )}

                  {item.tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
