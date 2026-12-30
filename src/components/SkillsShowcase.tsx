"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Database,
  Grid,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillCategoryId,
  type SkillItem,
} from "@/data/portfolio";

const CATEGORY_ICONS: Record<SkillCategory["id"], React.ReactNode> = {
  querying: <Database className="h-5 w-5" />,
  database: <Grid className="h-5 w-5" />,
  programming: <Code2 className="h-5 w-5" />,
  viz: <BarChart3 className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
};

const FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "querying", label: "Querying" },
  { id: "database", label: "Databases" },
  { id: "programming", label: "Programming" },
  { id: "viz", label: "Visualization" },
  { id: "tools", label: "Tools" },
];

const PIPELINE_NODES = [
  { id: "programming" as const, x: 100, y: 62, label: "Python / ETL", sub: "Extract" },
  { id: "database" as const, x: 270, y: 62, label: "MySQL / 3NF", sub: "Model" },
  { id: "querying" as const, x: 440, y: 62, label: "SQL Queries", sub: "Aggregate" },
  { id: "viz" as const, x: 610, y: 62, label: "Power BI / EDA", sub: "Visualize" },
  { id: "tools" as const, x: 780, y: 62, label: "Git & Excel", sub: "Deliver" },
];

function SpotlightSkillCard({
  category,
  index,
  selectedSkill,
  onSelectSkill,
}: {
  category: SkillCategory;
  index: number;
  selectedSkill: { catId: string; item: SkillItem } | null;
  onSelectSkill: (catId: string, item: SkillItem) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const activeItem = selectedSkill?.catId === category.id ? selectedSkill.item : null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        layout: { type: "spring", stiffness: 260, damping: 28 },
        duration: 0.45,
        delay: index * 0.05,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos((p) => ({ ...p, active: false }))}
      className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-shadow hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)] ${
        category.wide ? "md:col-span-2" : ""
      }`}
    >
      {/* Cursor-tracking radial spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: mousePos.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${mousePos.x}px ${mousePos.y}px, ${category.accent}22, transparent 62%)`,
        }}
      />

      <div className="relative z-10">
        {/* Card header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <motion.span
              whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
              transition={{ duration: 0.4 }}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] shadow-sm"
              style={{
                backgroundColor: `${category.accent}18`,
                color: category.accent,
              }}
            >
              {CATEGORY_ICONS[category.id]}
            </motion.span>
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {category.pipelineStage}
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text)]">
                {category.title}
              </h3>
            </div>
          </div>

          <span
            className="hidden rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold sm:inline-block"
            style={{
              backgroundColor: `${category.accent}18`,
              color: category.accent,
            }}
          >
            {category.emphasisLabel}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {category.desc}
        </p>

        {/* Animated Focus Meter */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
            <span>Core Focus Index</span>
            <span style={{ color: category.accent }} className="font-semibold">
              {category.emphasis}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-alt)]">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${category.emphasis}%` }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.05, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${category.accent}99, ${category.accent})`,
              }}
            >
              <motion.span
                aria-hidden="true"
                animate={{ x: ["-100%", "220%"] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              />
            </motion.div>
          </div>
        </div>

        {/* Spring-animated interactive skill tags */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {category.tags.map((item, tIdx) => {
            const isSelected = activeItem?.name === item.name;
            return (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.06 * tIdx, duration: 0.25 }}
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectSkill(category.id, item)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-white shadow-sm"
                      : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: category.accent,
                          borderColor: category.accent,
                        }
                      : undefined
                  }
                >
                  {item.name}
                </motion.button>
              </motion.li>
            );
          })}
        </ul>

        {/* Contextual animated usage note on click */}
        <AnimatePresence mode="wait">
          {activeItem ? (
            <motion.div
              key={activeItem.name}
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 14 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <div
                className="flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                style={{
                  borderColor: `${category.accent}44`,
                  backgroundColor: `${category.accent}10`,
                }}
              >
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: category.accent }} />
                <div>
                  <strong className="font-mono text-[var(--text)]">{activeItem.name}:</strong>{" "}
                  {activeItem.usage}
                </div>
              </div>
            </motion.div>
          ) : (
            <p className="mt-3.5 font-mono text-[10.5px] text-[var(--text-muted)] opacity-75">
              Tap any skill badge to inspect how it&apos;s applied
            </p>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function SkillsShowcase() {
  const [filter, setFilter] = useState<SkillCategoryId>("all");
  const [selectedSkill, setSelectedSkill] = useState<{ catId: string; item: SkillItem } | null>({
    catId: "querying",
    item: SKILL_CATEGORIES[0].tags[0],
  });

  const visibleCategories =
    filter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === filter);

  const handleSelectSkill = (catId: string, item: SkillItem) => {
    setSelectedSkill((prev) =>
      prev?.catId === catId && prev.item.name === item.name ? null : { catId, item }
    );
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="no-print border-y border-[var(--border)] bg-[var(--bg-alt)]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Animated Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              02 / Animated Technical Stack
            </span>
            <h2 id="skills-title" className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Skills across the full data lifecycle.
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Interactive skill constellation — click any node or badge to explore real analytical usage.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter skills"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active ? "text-white" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-xl bg-[var(--accent)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual-row Infinite Smooth Tech Marquee */}
        <div className="marquee-wrapper marquee-mask mt-10 space-y-2.5 overflow-hidden py-1" aria-label="Core skills ticker">
          <div className="marquee-track-left gap-3">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((label, idx) => (
              <span
                key={`r1-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] shadow-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                {label}
              </span>
            ))}
          </div>
          <div className="marquee-track-right gap-3">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((label, idx) => (
              <span
                key={`r2-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] shadow-sm transition hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Animated Skill Constellation Flow SVG */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-8 hidden overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 md:block"
        >
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
              Live Data-Flow Skill Constellation
            </span>
            <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
              Click a node to filter below
            </span>
          </div>

          <svg viewBox="0 0 880 124" className="w-full" role="img" aria-label="Animated skill flow diagram">
            {/* Base connecting line */}
            <line
              x1="100"
              y1="62"
              x2="780"
              y2="62"
              stroke="var(--border-strong)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {/* Animated glowing signal pulse along the pipeline */}
            <motion.circle
              r="5"
              cy="62"
              fill="var(--accent-bright)"
              initial={{ cx: 100, opacity: 0 }}
              animate={{ cx: [100, 780], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              r="4"
              cy="62"
              fill="var(--accent-amber)"
              initial={{ cx: 100, opacity: 0 }}
              animate={{ cx: [100, 780], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 4.2, delay: 2.1, repeat: Infinity, ease: "linear" }}
            />

            {PIPELINE_NODES.map((node) => {
              const isHighlighted = filter === "all" || filter === node.id;
              return (
                <g
                  key={node.id}
                  className="cursor-pointer"
                  onClick={() => setFilter((prev) => (prev === node.id ? "all" : node.id))}
                >
                  <motion.rect
                    x={node.x - 68}
                    y={node.y - 28}
                    width="136"
                    height="56"
                    rx="14"
                    fill="var(--surface-elevated)"
                    stroke={isHighlighted ? "var(--accent)" : "var(--border)"}
                    strokeWidth={isHighlighted ? 2 : 1}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    opacity={isHighlighted ? 1 : 0.42}
                  />
                  <text
                    x={node.x}
                    y={node.y - 5}
                    textAnchor="middle"
                    fill="var(--text)"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-space), sans-serif"
                    opacity={isHighlighted ? 1 : 0.5}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 14}
                    textAnchor="middle"
                    fill="var(--accent)"
                    fontSize="10"
                    fontFamily="var(--font-jetbrains), monospace"
                    opacity={isHighlighted ? 1 : 0.45}
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Animated Bento Skill Cards */}
        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => (
              <SpotlightSkillCard
                key={cat.id}
                category={cat}
                index={idx}
                selectedSkill={selectedSkill}
                onSelectSkill={handleSelectSkill}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-5 text-center font-mono text-[11px] text-[var(--text-muted)]">
          * Core Focus Index reflects curriculum &amp; portfolio emphasis areas rather than external test scores.
        </p>
      </div>
    </section>
  );
}
