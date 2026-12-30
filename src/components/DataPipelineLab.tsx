"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { PIPELINE_STAGES } from "@/data/portfolio";

export function DataPipelineLab() {
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const stage = PIPELINE_STAGES[stageIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStageIdx((prev) => {
        if (prev >= PIPELINE_STAGES.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => clearInterval(timer);
  }, [playing]);

  const handleTogglePlay = () => {
    if (stageIdx === PIPELINE_STAGES.length - 1 && !playing) {
      setStageIdx(0);
    }
    setPlaying((p) => !p);
  };

  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-title"
      className="no-print py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-amber)]">
              <Sparkles className="h-3.5 w-3.5" />
              New Interactive Concept · ETL Simulator
            </span>
            <h2 id="pipeline-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Watch raw rows become executive insight.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Step through how a messy export with duplicates, casing drift, and NULL values transforms into a clean, 3NF-normalized, BI-ready aggregate.{" "}
              <span className="font-mono text-[var(--accent)]">Illustrative demo data.</span>
            </p>
          </motion.div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[var(--accent)]/25 transition hover:brightness-110"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{playing ? "Pause Flow" : stageIdx === 3 ? "Replay Pipeline" : "Auto-Run Pipeline"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStageIdx(0);
              }}
              aria-label="Reset pipeline"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Stage Stepper */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STAGES.map((s, idx) => {
            const active = idx === stageIdx;
            const done = idx < stageIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStageIdx(idx);
                }}
                className={`relative rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-sm"
                    : done
                    ? "border-emerald-500/35 bg-[var(--surface)]"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    STEP {s.step}
                  </span>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : active ? (
                    <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                  ) : null}
                </div>
                <div className="mt-1.5 font-display text-base font-bold text-[var(--text)]">
                  {s.title}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {s.tool}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Data Quality Bar + Table Card */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-card)]">
          {/* Status bar */}
          <div className="flex flex-col gap-4 border-b border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold">
                {stage.qualityScore < 70 ? (
                  <TriangleAlert className="h-4 w-4 text-rose-500" />
                ) : (
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                )}
                <span className="text-[var(--text)]">{stage.anomaliesFixed}</span>
              </div>
              <p className="max-w-xl text-xs text-[var(--text-muted)]">{stage.summary}</p>
            </div>

            {/* Animated Data Quality Gauge */}
            <div className="min-w-[190px] shrink-0">
              <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                <span className="text-[var(--text-muted)]">Data Quality Score</span>
                <span
                  className={`font-bold ${
                    stage.qualityScore < 70
                      ? "text-rose-500"
                      : stage.qualityScore < 95
                      ? "text-[var(--accent-amber)]"
                      : "text-emerald-500"
                  }`}
                >
                  {stage.qualityScore}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                <motion.div
                  animate={{ width: `${stage.qualityScore}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  className={`h-full rounded-full ${
                    stage.qualityScore < 70
                      ? "bg-rose-500"
                      : stage.qualityScore < 95
                      ? "bg-[var(--accent-amber)]"
                      : "bg-emerald-500"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Animated Table Preview */}
          <div className="overflow-x-auto p-5">
            <AnimatePresence mode="wait">
              <motion.table
                key={stage.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28 }}
                className="w-full min-w-[520px] border-collapse text-left font-mono text-xs"
              >
                <thead>
                  <tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {stage.headers.map((h) => (
                      <th key={h} className="px-3 py-2.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {stage.rows.map((row, rIdx) => (
                    <motion.tr
                      key={`${stage.id}-${rIdx}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: rIdx * 0.05 }}
                      className="transition hover:bg-[var(--surface-elevated)]"
                    >
                      {row.cells.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-3">
                          {cell.status ? (
                            <span
                              className={`inline-block rounded-md px-2 py-0.5 font-semibold ${
                                cell.status === "bad"
                                  ? "bg-rose-500/15 text-rose-500 ring-1 ring-rose-500/30"
                                  : cell.status === "fixed"
                                  ? "bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30"
                                  : cell.status === "key"
                                  ? "bg-sky-500/15 text-sky-400 ring-1 ring-sky-500/30"
                                  : "bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] ring-1 ring-[var(--accent-amber)]/30"
                              }`}
                            >
                              {cell.value}
                            </span>
                          ) : (
                            <span className="text-[var(--text-secondary)]">{cell.value}</span>
                          )}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </motion.table>
            </AnimatePresence>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
              <div className="flex flex-wrap gap-3 font-mono text-[10.5px]">
                <span className="text-rose-500">● Anomaly</span>
                <span className="text-emerald-500">● Cleaned / Valid</span>
                <span className="text-sky-400">● Relational Key</span>
                <span className="text-[var(--accent-amber)]">● Aggregated KPI</span>
              </div>
              {stageIdx < PIPELINE_STAGES.length - 1 && (
                <button
                  type="button"
                  onClick={() => setStageIdx((s) => Math.min(s + 1, PIPELINE_STAGES.length - 1))}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                >
                  Next step <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
