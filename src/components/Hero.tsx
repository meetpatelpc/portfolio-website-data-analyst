"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Sparkles, Terminal, Zap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useApp } from "./ThemeProvider";

type HeroTab = "sql" | "visual" | "schema";

const TABS: { id: HeroTab; label: string }[] = [
  { id: "sql", label: "SQL" },
  { id: "visual", label: "BI Chart" },
  { id: "schema", label: "3NF" },
];

export function Hero() {
  const [tab, setTab] = useState<HeroTab>("sql");
  const { setBriefOpen, setPaletteOpen } = useApp();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="no-print relative overflow-hidden border-b border-[var(--border)] pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Animated tech grid & ambient gradient orbs */}
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
      <motion.div
        animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[var(--accent)]/15 blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        animate={{ x: [0, -24, 0], y: [0, 22, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[var(--accent-amber)]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/85 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm backdrop-blur-md"
          >
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{PROFILE.shortLocation}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="font-mono text-[var(--accent)]">M.Sc. (IT) Candidate</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-6xl"
          >
            {PROFILE.name}
            <span className="mt-2 block bg-gradient-to-r from-[var(--accent)] via-sky-400 to-[var(--accent-amber)] bg-clip-text text-2xl font-semibold text-transparent sm:text-4xl">
              Data Analyst &amp; SQL Architect
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.shortLead}
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#lab"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/25 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>Launch Analytics Lab</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setBriefOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Zap className="h-4 w-4 text-[var(--accent-amber)]" />
              <span>15s Recruiter Brief</span>
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3.5 py-2.5 text-xs font-mono text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)] sm:hidden"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Ask Meet</span>
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Metrics strip */}
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {PROFILE.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-3.5 backdrop-blur-sm transition hover:border-[var(--accent)]/40"
              >
                <dt className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {m.label}
                </dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[var(--text)]">
                  {m.value}{" "}
                  <span className="text-[11px] font-normal text-[var(--text-muted)]">{m.sub}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right column — Interactive Workbench Card */}
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.16, type: "spring", stiffness: 120 }}
          className="lg:col-span-5"
          aria-label="Analytical discipline preview"
        >
          <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-card)]">
            {/* Top window bar */}
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)]">
                  ANALYST_WORKBENCH.VIEW
                </span>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] p-0.5" role="tablist">
                {TABS.map((t) => {
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(t.id)}
                      className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                        active ? "text-white" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-tab-pill"
                          transition={{ type: "spring", stiffness: 450, damping: 32 }}
                          className="absolute inset-0 -z-0 rounded-full bg-[var(--accent)]"
                        />
                      )}
                      <span className="relative z-10">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Body */}
            <div className="min-h-[250px] p-5">
              <AnimatePresence mode="wait">
                {tab === "sql" && (
                  <motion.div
                    key="sql"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <pre className="overflow-x-auto rounded-xl bg-[var(--code-bg)] p-4 font-mono text-[12px] leading-relaxed text-[var(--code-text)]">
                      <code>
                        <span className="tok-kw">SELECT</span> category,{"\n"}
                        {"       "}
                        <span className="tok-fn">COUNT</span>(<span className="tok-kw">DISTINCT</span> order_id) <span className="tok-kw">AS</span> orders,{"\n"}
                        {"       "}
                        <span className="tok-fn">ROUND</span>(<span className="tok-fn">SUM</span>(revenue), <span className="tok-num">2</span>) <span className="tok-kw">AS</span> total_rev{"\n"}
                        <span className="tok-kw">FROM</span> fact_sales s{"\n"}
                        <span className="tok-kw">JOIN</span> dim_product p{"\n"}
                        {"  "}
                        <span className="tok-kw">ON</span> s.product_id = p.product_id{"\n"}
                        <span className="tok-kw">GROUP BY</span> category{"\n"}
                        <span className="tok-kw">ORDER BY</span> total_rev <span className="tok-kw">DESC</span>;
                      </code>
                    </pre>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
                        MySQL · Optimized Join
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        Illustrative snippet
                      </span>
                    </div>
                  </motion.div>
                )}

                {tab === "visual" && (
                  <motion.div
                    key="visual"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--text)]">Quarterly Trend Index</span>
                      <span className="rounded bg-[var(--accent-amber-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-amber)]">
                        Illustrative
                      </span>
                    </div>
                    <svg viewBox="0 0 320 155" className="w-full" role="img" aria-label="Quarterly trend bar and line chart">
                      <g stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1">
                        <line x1="24" y1="24" x2="306" y2="24" />
                        <line x1="24" y1="62" x2="306" y2="62" />
                        <line x1="24" y1="100" x2="306" y2="100" />
                        <line x1="24" y1="128" x2="306" y2="128" />
                      </g>
                      {[
                        { x: 40, h: 40, label: "Q1", color: "var(--accent)" },
                        { x: 92, h: 58, label: "Q2", color: "var(--accent)" },
                        { x: 144, h: 48, label: "Q3", color: "var(--accent)" },
                        { x: 196, h: 78, label: "Q4", color: "var(--accent)" },
                        { x: 248, h: 96, label: "Q1'", color: "var(--accent-amber)" },
                      ].map((bar, i) => (
                        <g key={bar.label}>
                          <motion.rect
                            initial={{ height: 0, y: 128 }}
                            animate={{ height: bar.h, y: 128 - bar.h }}
                            transition={{ delay: i * 0.06, type: "spring", stiffness: 180, damping: 20 }}
                            x={bar.x}
                            width="32"
                            rx="5"
                            fill={bar.color}
                            opacity="0.9"
                          />
                          <text
                            x={bar.x + 16}
                            y="146"
                            textAnchor="middle"
                            fill="var(--text-muted)"
                            fontSize="10"
                            fontFamily="var(--font-jetbrains), monospace"
                          >
                            {bar.label}
                          </text>
                        </g>
                      ))}
                      <motion.polyline
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.25 }}
                        points="56,82 108,64 160,74 212,44 264,26"
                        fill="none"
                        stroke="var(--text)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
                        Power BI · Matplotlib
                      </span>
                      <a href="#lab" className="text-xs font-semibold text-[var(--accent)] hover:underline">
                        Open full lab →
                      </a>
                    </div>
                  </motion.div>
                )}

                {tab === "schema" && (
                  <motion.div
                    key="schema"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs">
                      <span className="font-mono font-semibold text-[var(--text)]">dim_customer</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        <b className="text-[var(--accent-amber)]">PK</b> customer_id · region
                      </span>
                    </div>
                    <div className="text-center font-mono text-[10px] text-[var(--accent)]">↓ 1 : N</div>
                    <div className="flex items-center justify-between rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs">
                      <span className="font-mono font-semibold text-[var(--accent)]">fact_orders</span>
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                        <b className="text-[var(--accent-amber)]">PK</b> order_id · <b className="text-sky-400">FK</b> ids
                      </span>
                    </div>
                    <div className="text-center font-mono text-[10px] text-[var(--accent)]">↑ N : 1</div>
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs">
                      <span className="font-mono font-semibold text-[var(--text)]">dim_product</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        <b className="text-[var(--accent-amber)]">PK</b> product_id · category
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
                        Relational Normalization
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">Zero redundancy</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom workflow bar */}
            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-2.5 font-mono text-[11px] text-[var(--text-muted)]">
              <span>Raw Data</span>
              <span className="text-[var(--accent)]">→</span>
              <span>SQL &amp; Python</span>
              <span className="text-[var(--accent)]">→</span>
              <span className="font-semibold text-[var(--text)]">Insights</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
