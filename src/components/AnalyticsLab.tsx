"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Check,
  Copy,
  Database,
  GitBranch,
  LineChart,
  Send,
  Sparkles,
} from "lucide-react";
import {
  NL_PROMPT_SUGGESTIONS,
  NORM_STAGES,
  type SalesRecord,
} from "@/data/portfolio";
import {
  executeSqlQuery,
  formatINR,
  highlightPython,
  highlightSQL,
  parseNaturalLanguage,
  type RegionFilter,
  type SqlPreset,
} from "@/lib/sql-engine";
import { useApp } from "./ThemeProvider";

type LabTab = "sql" | "norm" | "python";
type PyMode = "distribution" | "heatmap" | "scatter";

const PY_CONFIG: Record<
  PyMode,
  { title: string; badge: string; insight: string; code: string }
> = {
  distribution: {
    title: "Order Value Distribution",
    badge: "Seaborn · histplot",
    insight:
      "Most sample orders cluster between ₹60k–₹1.2L, highlighting a healthy mid-ticket core with a smaller high-value tail.",
    code: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.read_csv('sample_orders.csv')
df['order_value'] = df['units'] * df['unit_price']

sns.histplot(df['order_value'], bins=6, kde=True, color='#14B8A6')
plt.title('Order Value Distribution')
plt.xlabel('Order Value (INR)')
plt.ylabel('Order Count')
plt.tight_layout()
plt.show()`,
  },
  heatmap: {
    title: "Numeric Feature Correlation Matrix",
    badge: "Seaborn · heatmap",
    insight:
      "Unit price correlates strongly with revenue (+0.78) and gross margin (+0.69), while higher volume skews toward lower-priced items (-0.61).",
    code: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

cols = ['units', 'unit_price', 'revenue', 'margin_pct']
corr = df[cols].corr()

sns.heatmap(corr, annot=True, fmt='.2f',
            cmap='coolwarm', vmin=-1, vmax=1)
plt.title('Feature Correlation Heatmap')
plt.tight_layout()
plt.show()`,
  },
  scatter: {
    title: "Gross Margin % vs Units Sold",
    badge: "Seaborn · scatterplot",
    insight:
      "Software and cloud offerings cluster in the high-margin band (45%–56%), while hardware and accessories drive volume at 28%–41% margin.",
    code: `import seaborn as sns
import matplotlib.pyplot as plt

sns.scatterplot(
    data=product_summary,
    x='units_sold',
    y='margin_pct',
    hue='category',
    s=95
)
plt.title('Gross Margin % vs Units Sold')
plt.tight_layout()
plt.show()`,
  },
};

export function AnalyticsLab() {
  const { copyText } = useApp();
  const [labTab, setLabTab] = useState<LabTab>("sql");

  // SQL Workbench & Natural-Language state
  const [preset, setPreset] = useState<SqlPreset>("category");
  const [region, setRegion] = useState<RegionFilter>("ALL");
  const [catFilter, setCatFilter] = useState<SalesRecord["category"][] | null>(null);
  const [nlPrompt, setNlPrompt] = useState("");
  const [nlNote, setNlNote] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  // Normalization state
  const [normKey, setNormKey] = useState<"0NF" | "1NF" | "2NF" | "3NF">("0NF");

  // Python EDA state
  const [pyMode, setPyMode] = useState<PyMode>("distribution");
  const [pyTip, setPyTip] = useState<string | null>(null);

  const sqlResult = useMemo(
    () => executeSqlQuery(preset, region, catFilter),
    [preset, region, catFilter]
  );

  const normStage = NORM_STAGES.find((s) => s.key === normKey)!;
  const pyInfo = PY_CONFIG[pyMode];

  const handleCopy = (id: string, text: string, label: string) => {
    copyText(text, label);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const applyNaturalPrompt = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setNlPrompt(text);
    const parsed = parseNaturalLanguage(text);
    setPreset(parsed.preset);
    setRegion(parsed.region);
    setCatFilter(parsed.categoryFilter);
    setNlNote(parsed.note);
  };

  const maxChartVal = Math.max(...sqlResult.rows.map((r) => r.value), 1) * 1.14;

  return (
    <section
      id="lab"
      aria-labelledby="lab-title"
      className="no-print border-y border-[var(--border)] bg-[var(--bg-alt)]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-8"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            03 / Interactive Analytics Lab
          </span>
          <h2 id="lab-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Ask in English. Inspect the SQL, schema &amp; visuals.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Hands-on demonstrations powered purely by client-side logic.{" "}
            <span className="rounded bg-[var(--accent-amber-soft)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--accent-amber)]">
              Illustrative sample dataset — not production client data
            </span>
          </p>
        </motion.div>

        <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-card)]">
          {/* Lab Tabs */}
          <div className="flex flex-wrap border-b border-[var(--border)] bg-[var(--surface-elevated)] px-3 pt-3" role="tablist">
            {[
              { id: "sql" as const, num: "01", label: "NL → SQL Workbench", icon: <Database className="h-4 w-4" /> },
              { id: "norm" as const, num: "02", label: "Schema Normalization (0NF→3NF)", icon: <GitBranch className="h-4 w-4" /> },
              { id: "python" as const, num: "03", label: "Python EDA & Visuals", icon: <LineChart className="h-4 w-4" /> },
            ].map((t) => {
              const active = labTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLabTab(t.id)}
                  className={`relative flex items-center gap-2 rounded-t-xl px-4 py-3 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lab-tab-indicator"
                      className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-[var(--accent)]"
                    />
                  )}
                  <span className="font-mono text-[11px] text-[var(--accent)]">{t.num}</span>
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-7">
            <AnimatePresence mode="wait">
              {/* MODULE 1: NATURAL LANGUAGE -> SQL WORKBENCH */}
              {labTab === "sql" && (
                <motion.div
                  key="sql-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Natural Language Prompt Bar */}
                  <div className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/60 p-4">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        applyNaturalPrompt(nlPrompt);
                      }}
                      className="flex flex-col gap-2.5 sm:flex-row"
                    >
                      <div className="relative flex-1">
                        <Sparkles className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--accent)]" />
                        <input
                          type="text"
                          value={nlPrompt}
                          onChange={(e) => setNlPrompt(e.target.value)}
                          placeholder='Ask a question, e.g. "Quarterly trend in West" or "Highest margin products"...'
                          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] py-2.5 pr-4 pl-10 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Run SQL</span>
                      </button>
                    </form>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Try:
                      </span>
                      {NL_PROMPT_SUGGESTIONS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => applyNaturalPrompt(s)}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    {nlNote && (
                      <p className="mt-2.5 font-mono text-[11px] text-[var(--accent)]">
                        {nlNote}
                      </p>
                    )}
                  </div>

                  {/* Manual controls */}
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                        Query Preset
                      </span>
                      <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
                        {[
                          { id: "category" as const, label: "Category Revenue" },
                          { id: "monthly" as const, label: "Quarterly Trend" },
                          { id: "segment" as const, label: "Top Products" },
                          { id: "margin" as const, label: "Gross Margin %" },
                        ].map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setPreset(p.id);
                              setCatFilter(null);
                              setNlNote(null);
                            }}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                              preset === p.id
                                ? "bg-[var(--accent)] text-white"
                                : "text-[var(--text-muted)] hover:text-[var(--text)]"
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="labRegion" className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                        Region Filter (WHERE)
                      </label>
                      <select
                        id="labRegion"
                        value={region}
                        onChange={(e) => {
                          setRegion(e.target.value as RegionFilter);
                          setNlNote(null);
                        }}
                        className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                      >
                        <option value="ALL">All Regions</option>
                        <option value="West">West (Gujarat &amp; MH)</option>
                        <option value="North">North</option>
                        <option value="South">South</option>
                      </select>
                    </div>
                  </div>

                  {/* Code + Live Animated Chart */}
                  <div className="grid gap-5 lg:grid-cols-12">
                    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] lg:col-span-6">
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                        <span className="font-mono text-[11px] text-slate-400">
                          analysis.sql · MySQL 8.0
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy("sql", sqlResult.sql, "SQL query")}
                          className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-1 font-mono text-[10.5px] text-slate-300 transition hover:bg-white/10"
                        >
                          {copiedId === "sql" ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedId === "sql" ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <pre
                        className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[var(--code-text)]"
                        dangerouslySetInnerHTML={{ __html: highlightSQL(sqlResult.sql) }}
                      />
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 lg:col-span-6">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <BarChart3 className="h-4 w-4 text-[var(--accent)]" />
                          <span className="text-sm font-bold text-[var(--text)]">
                            {sqlResult.chartTitle}
                            {region !== "ALL" ? ` · ${region}` : ""}
                          </span>
                        </div>
                        <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                          {sqlResult.rows.length} rows · {sqlResult.sourceCount} src
                        </span>
                      </div>

                      {/* Animated Bar Visualization */}
                      <div className="space-y-3 py-1">
                        {sqlResult.rows.map((row, idx) => {
                          const pct = Math.max(4, (row.value / maxChartVal) * 100);
                          const isTop = idx === 0;
                          const displayVal =
                            sqlResult.valueUnit === "pct"
                              ? `${row.value}%`
                              : formatINR(row.value);
                          return (
                            <div
                              key={row.label}
                              onMouseEnter={() => setHoveredBar(row.label)}
                              onMouseLeave={() => setHoveredBar(null)}
                              className="space-y-1"
                            >
                              <div className="flex items-center justify-between text-xs">
                                <span className="truncate font-medium text-[var(--text-secondary)]">
                                  {row.label}
                                </span>
                                <span className="font-mono font-semibold text-[var(--text)]">
                                  {displayVal}
                                </span>
                              </div>
                              <div className="h-3.5 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ type: "spring", stiffness: 120, damping: 20, delay: idx * 0.04 }}
                                  className="h-full rounded-full transition-opacity"
                                  style={{
                                    backgroundColor: isTop ? "var(--accent-amber)" : "var(--accent)",
                                    opacity: hoveredBar && hoveredBar !== row.label ? 0.45 : 1,
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <p className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                        <strong className="text-[var(--accent)]">Insight:</strong> {sqlResult.summary}
                      </p>
                    </div>
                  </div>

                  {/* Result Table */}
                  <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
                    <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                      <thead className="border-b border-[var(--border)] bg-[var(--surface-elevated)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        <tr>
                          {sqlResult.columns.map((col) => (
                            <th
                              key={col.key}
                              className={`px-4 py-3 font-semibold ${col.num ? "text-right" : ""}`}
                            >
                              {col.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {sqlResult.rows.map((r) => (
                          <tr key={r.label} className="transition hover:bg-[var(--surface-elevated)]">
                            {sqlResult.columns.map((col) => {
                              let content: string | number = "";
                              if (col.key === "label") content = r.label;
                              else if (col.key === "secondary") content = r.secondary ?? "";
                              else if (col.key === "orders") content = r.orders;
                              else if (col.key === "units") content = r.units;
                              else if (col.key === "value")
                                content =
                                  sqlResult.valueUnit === "pct"
                                    ? `${r.value}%`
                                    : formatINR(r.value);
                              else if (col.key === "avg")
                                content = formatINR(r.value / Math.max(r.orders, 1));
                              return (
                                <td
                                  key={col.key}
                                  className={`px-4 py-3 ${
                                    col.num
                                      ? "text-right font-mono font-medium text-[var(--text)]"
                                      : "font-medium text-[var(--text-secondary)]"
                                  }`}
                                >
                                  {content}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {/* MODULE 2: SCHEMA NORMALIZATION EXPLORER */}
              {labTab === "norm" && (
                <motion.div
                  key="norm-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
                      {NORM_STAGES.map((s) => (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => setNormKey(s.key)}
                          className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition ${
                            normKey === s.key
                              ? "bg-[var(--accent)] text-white"
                              : "text-[var(--text-muted)] hover:text-[var(--text)]"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                        normStage.warn
                          ? "bg-rose-500/15 text-rose-500 ring-1 ring-rose-500/30"
                          : "bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30"
                      }`}
                    >
                      {normStage.badge}
                    </span>
                  </div>

                  <p className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {normStage.explanation}
                  </p>

                  <div className="grid gap-5 lg:grid-cols-12">
                    <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                      <AnimatePresence mode="popLayout">
                        {normStage.tables.map((tbl) => (
                          <motion.div
                            key={`${normKey}-${tbl.name}`}
                            layout
                            initial={{ opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.28 }}
                            className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)]"
                          >
                            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
                              <span className="font-mono text-xs font-bold text-[var(--accent)]">
                                {tbl.name}
                              </span>
                              {tbl.note && (
                                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                                  {tbl.note}
                                </span>
                              )}
                            </div>
                            <ul className="divide-y divide-[var(--border)] font-mono text-[11.5px]">
                              {tbl.cols.map((col) => (
                                <li
                                  key={col.name}
                                  className="flex items-center justify-between px-3.5 py-2 text-[var(--text-secondary)]"
                                >
                                  <span>{col.name}</span>
                                  {col.tag && (
                                    <span
                                      className={`rounded px-1.5 py-0.5 text-[9.5px] font-bold ${
                                        col.tag === "PK"
                                          ? "bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]"
                                          : col.tag === "FK"
                                          ? "bg-sky-500/15 text-sky-400"
                                          : "bg-rose-500/15 text-rose-500"
                                      }`}
                                    >
                                      {col.tag}
                                    </span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </motion.div>

                    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] lg:col-span-5">
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                        <span className="font-mono text-[11px] text-slate-400">
                          schema_ddl.sql · MySQL
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy("ddl", normStage.ddl, "MySQL DDL")}
                          className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-1 font-mono text-[10.5px] text-slate-300 transition hover:bg-white/10"
                        >
                          {copiedId === "ddl" ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedId === "ddl" ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <pre
                        className="overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed text-[var(--code-text)]"
                        dangerouslySetInnerHTML={{ __html: highlightSQL(normStage.ddl) }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* MODULE 3: PYTHON EDA & VISUALIZATIONS */}
              {labTab === "python" && (
                <motion.div
                  key="python-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
                      {[
                        { id: "distribution" as const, label: "Order Distribution" },
                        { id: "heatmap" as const, label: "Correlation Heatmap" },
                        { id: "scatter" as const, label: "Margin vs Volume" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setPyMode(m.id);
                            setPyTip(null);
                          }}
                          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                            pyMode === m.id
                              ? "bg-[var(--accent)] text-white"
                              : "text-[var(--text-muted)] hover:text-[var(--text)]"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {pyTip ?? "Hover chart marks to inspect values"}
                    </span>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-12">
                    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] lg:col-span-6">
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                        <span className="font-mono text-[11px] text-slate-400">
                          eda_analysis.ipynb · Python
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy("py", pyInfo.code, "Python snippet")}
                          className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-1 font-mono text-[10.5px] text-slate-300 transition hover:bg-white/10"
                        >
                          {copiedId === "py" ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedId === "py" ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <pre
                        className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[var(--code-text)]"
                        dangerouslySetInnerHTML={{ __html: highlightPython(pyInfo.code) }}
                      />
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 lg:col-span-6">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-bold text-[var(--text)]">{pyInfo.title}</span>
                        <span className="font-mono text-[10.5px] text-[var(--accent)]">{pyInfo.badge}</span>
                      </div>

                      <div className="my-2">
                        {pyMode === "distribution" && (
                          <svg viewBox="0 0 420 210" className="w-full" role="img" aria-label="Order value histogram">
                            {[0, 2, 4, 6].map((v) => {
                              const y = 172 - (v / 6) * 145;
                              return (
                                <g key={v}>
                                  <line x1="38" y1={y} x2="404" y2={y} stroke="var(--border)" strokeDasharray={v === 0 ? "" : "3 3"} />
                                  <text x="30" y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-jetbrains), monospace">{v}</text>
                                </g>
                              );
                            })}
                            {[
                              { label: "50–70k", count: 3 },
                              { label: "70–90k", count: 4 },
                              { label: "90–110k", count: 5 },
                              { label: "110–130k", count: 4 },
                              { label: "130–150k", count: 2 },
                            ].map((b, i) => {
                              const h = (b.count / 6) * 145;
                              const x = 52 + i * 70;
                              return (
                                <g key={b.label}>
                                  <motion.rect
                                    initial={{ height: 0, y: 172 }}
                                    animate={{ height: h, y: 172 - h }}
                                    transition={{ delay: i * 0.06, type: "spring", stiffness: 140 }}
                                    x={x}
                                    width="48"
                                    rx="6"
                                    fill="var(--accent)"
                                    opacity={0.7 + b.count * 0.06}
                                    className="cursor-pointer transition hover:opacity-100"
                                    onMouseEnter={() => setPyTip(`Range ₹${b.label}: ${b.count} orders`)}
                                    onMouseLeave={() => setPyTip(null)}
                                  />
                                  <text x={x + 24} y="192" textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-jetbrains), monospace">
                                    {b.label}
                                  </text>
                                </g>
                              );
                            })}
                            <motion.polyline
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.7 }}
                              points="76,97 146,72 216,48 286,72 356,120"
                              fill="none"
                              stroke="var(--accent-amber)"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}

                        {pyMode === "heatmap" && (
                          <svg viewBox="0 0 340 212" className="mx-auto w-full max-w-[360px]" role="img" aria-label="Correlation heatmap">
                            {["Units", "Price", "Revenue", "Margin %"].map((lbl, i) => (
                              <g key={lbl}>
                                <text x="82" y={56 + i * 40} textAnchor="end" fontSize="10.5" fill="var(--text-secondary)" fontFamily="var(--font-jetbrains), monospace">{lbl}</text>
                                <text x={112 + i * 48} y="24" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)" fontFamily="var(--font-jetbrains), monospace">{lbl}</text>
                              </g>
                            ))}
                            {[
                              [1.0, -0.61, 0.24, -0.28],
                              [-0.61, 1.0, 0.78, 0.69],
                              [0.24, 0.78, 1.0, 0.54],
                              [-0.28, 0.69, 0.54, 1.0],
                            ].map((row, r) =>
                              row.map((val, c) => {
                                const names = ["Units", "Price", "Revenue", "Margin %"];
                                const alpha = Math.abs(val) * 0.8 + 0.14;
                                const bg = val >= 0 ? `rgba(20, 184, 166, ${alpha.toFixed(2)})` : `rgba(245, 158, 11, ${alpha.toFixed(2)})`;
                                return (
                                  <g
                                    key={`${r}-${c}`}
                                    className="cursor-pointer"
                                    onMouseEnter={() => setPyTip(`${names[r]} × ${names[c]}: r = ${val.toFixed(2)}`)}
                                    onMouseLeave={() => setPyTip(null)}
                                  >
                                    <rect x={90 + c * 48} y={34 + r * 40} width="44" height="36" rx="6" fill={bg} />
                                    <text x={112 + c * 48} y={56 + r * 40} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={Math.abs(val) > 0.45 ? "#fff" : "var(--text)"} fontFamily="var(--font-jetbrains), monospace">
                                      {val.toFixed(2)}
                                    </text>
                                  </g>
                                );
                              })
                            )}
                          </svg>
                        )}

                        {pyMode === "scatter" && (
                          <svg viewBox="0 0 420 212" className="w-full" role="img" aria-label="Gross margin vs volume scatter plot">
                            {[25, 35, 45, 55].map((v) => {
                              const y = 172 - ((v - 22) / 38) * 145;
                              return (
                                <g key={v}>
                                  <line x1="42" y1={y} x2="404" y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                                  <text x="34" y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-jetbrains), monospace">{v}%</text>
                                </g>
                              );
                            })}
                            {[
                              { name: "Team Vault 5TB", x: 33, y: 55.5, color: "#14b8a6" },
                              { name: "SQL Archive 1TB", x: 89, y: 52.0, color: "#14b8a6" },
                              { name: "ETL Scheduler", x: 71, y: 48.7, color: "#34d399" },
                              { name: "BI Connector Pro", x: 73, y: 45.0, color: "#34d399" },
                              { name: "Desk Mat XL", x: 64, y: 41.0, color: "#f59e0b" },
                              { name: "Ergonomic Stand", x: 86, y: 36.5, color: "#f59e0b" },
                              { name: "Mechanical Keypad", x: 43, y: 30.5, color: "#fb7185" },
                              { name: "USB-C Dock Hub", x: 60, y: 28.5, color: "#fb7185" },
                            ].map((p, i) => {
                              const cx = 48 + ((p.x - 20) / 80) * 340;
                              const cy = 172 - ((p.y - 22) / 38) * 145;
                              return (
                                <motion.circle
                                  key={p.name}
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 0.92 }}
                                  transition={{ delay: i * 0.05, type: "spring" }}
                                  cx={cx}
                                  cy={cy}
                                  r="8"
                                  fill={p.color}
                                  stroke="var(--surface)"
                                  strokeWidth="2"
                                  className="cursor-pointer"
                                  whileHover={{ scale: 1.45 }}
                                  onMouseEnter={() => setPyTip(`${p.name} · ${p.x} units · ${p.y}% margin`)}
                                  onMouseLeave={() => setPyTip(null)}
                                />
                              );
                            })}
                            <text x="224" y="198" textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font-jetbrains), monospace">
                              Total Units Sold
                            </text>
                          </svg>
                        )}
                      </div>

                      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                        {pyInfo.insight}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
