"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Copy, Download, GraduationCap, MapPin, Printer, X, Zap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/sql-engine";
import { useApp } from "./ThemeProvider";

export function RecruiterBriefModal() {
  const { briefOpen, setBriefOpen, copyText, showToast } = useApp();

  return (
    <AnimatePresence>
      {briefOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setBriefOpen(false)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="15-Second Recruiter Brief"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-gradient-to-r from-[var(--accent-soft)] to-[var(--accent-amber-soft)] px-6 py-4">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-[var(--accent-amber)]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                  15-Second Recruiter Brief
                </span>
              </div>
              <button
                type="button"
                onClick={() => setBriefOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                  {PROFILE.name} — {PROFILE.role}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{PROFILE.location} · Open to Roles &amp; Internships</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                    Education
                  </div>
                  <div className="mt-1 font-semibold text-[var(--text)]">M.Sc. IT (Pursuing)</div>
                  <div className="text-[11px] text-[var(--text-muted)]">BCA · 8.43 / 10 CGPA</div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    <Award className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                    Credentials
                  </div>
                  <div className="mt-1 font-semibold text-[var(--text)]">Google Data Analytics</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Deloitte Virtual Exp.</div>
                </div>
              </div>

              <div>
                <div className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Top Technical Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["SQL (MySQL)", "Python", "Power BI", "Data Modeling (3NF)", "MongoDB", "Matplotlib", "Seaborn", "MS Excel", "Git / GitHub"].map(
                    (s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {s}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, "Email")}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadVCard();
                    showToast("Contact card (.vcf) downloaded");
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Save .vcf
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBriefOpen(false);
                    setTimeout(() => window.print(), 100);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  PDF
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
