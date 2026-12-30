"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Download,
  Moon,
  Printer,
  Search,
  Sparkles,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { ASK_MEET_QA, PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/sql-engine";
import { useApp } from "./ThemeProvider";

export function CommandPalette() {
  const {
    paletteOpen,
    setPaletteOpen,
    theme,
    toggleTheme,
    copyText,
    showToast,
    setBriefOpen,
  } = useApp();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  // Instant "Ask Meet" local knowledge match
  const matchedAnswers = useMemo(() => {
    if (!q) return [];
    return ASK_MEET_QA.filter(
      (item) =>
        item.keywords.some((kw) => q.includes(kw) || kw.includes(q)) ||
        item.title.toLowerCase().includes(q)
    );
  }, [q]);

  const actions = [
    {
      label: "Open 15s Recruiter Quick-Brief",
      hint: "Modal",
      icon: <Zap className="h-4 w-4 text-[var(--accent-amber)]" />,
      run: () => setBriefOpen(true),
    },
    {
      label: "Jump to Animated Skills",
      hint: "#skills",
      icon: <Sparkles className="h-4 w-4 text-[var(--accent)]" />,
      run: () => (window.location.hash = "#skills"),
    },
    {
      label: "Launch ETL Pipeline Simulator",
      hint: "#pipeline",
      icon: <ArrowRight className="h-4 w-4 text-[var(--accent)]" />,
      run: () => (window.location.hash = "#pipeline"),
    },
    {
      label: "Open NL → SQL Analytics Lab",
      hint: "#lab",
      icon: <ArrowRight className="h-4 w-4 text-[var(--accent)]" />,
      run: () => (window.location.hash = "#lab"),
    },
    {
      label: `Copy Email (${PROFILE.email})`,
      hint: "Clipboard",
      icon: <Copy className="h-4 w-4 text-[var(--text-muted)]" />,
      run: () => copyText(PROFILE.email, "Email"),
    },
    {
      label: "Download Contact Card (.vcf)",
      hint: "File",
      icon: <Download className="h-4 w-4 text-[var(--text-muted)]" />,
      run: () => {
        downloadVCard();
        showToast("Contact card (.vcf) downloaded");
      },
    },
    {
      label: "Print / Save 1-Page Resume PDF",
      hint: "Print",
      icon: <Printer className="h-4 w-4 text-[var(--text-muted)]" />,
      run: () => window.print(),
    },
    {
      label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
      hint: "Theme",
      icon: theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[var(--accent)]" />,
      run: () => toggleTheme(),
    },
  ].filter((a) => !q || a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q));

  const closeAnd = (fn: () => void) => {
    setPaletteOpen(false);
    setQuery("");
    setTimeout(fn, 60);
  };

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setPaletteOpen(false)}
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette and Ask Meet"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Input bar */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Ask about Meet ("CGPA", "SQL", "certifications") or run a command...'
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Close palette"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-3">
              {/* Instant Ask Meet Answers */}
              {matchedAnswers.length > 0 && (
                <div className="mb-3 space-y-2">
                  <div className="px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Ask Meet · Instant Answer
                  </div>
                  {matchedAnswers.map((ans) => (
                    <div
                      key={ans.title}
                      className="rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-3.5"
                    >
                      <div className="text-xs font-bold text-[var(--text)]">{ans.title}</div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {ans.answer}
                      </p>
                      <button
                        type="button"
                        onClick={() => closeAnd(() => (window.location.hash = ans.href))}
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline"
                      >
                        {ans.actionLabel} <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Quick suggestions when empty */}
              {!q && (
                <div className="mb-3 px-2">
                  <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Try asking
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Skills", "CGPA", "Certifications", "Languages", "Contact"].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setQuery(chip)}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="px-2 pb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Quick Commands
              </div>
              <ul className="space-y-0.5">
                {actions.map((action) => (
                  <li key={action.label}>
                    <button
                      type="button"
                      onClick={() => closeAnd(action.run)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-secondary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
                    >
                      <span className="flex items-center gap-2.5">
                        {action.icon}
                        <span>{action.label}</span>
                      </span>
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                        {action.hint}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-[10.5px] text-[var(--text-muted)]">
              <span>Zero external APIs · Instant local search</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
