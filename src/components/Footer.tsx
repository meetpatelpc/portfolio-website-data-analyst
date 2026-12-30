"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Clock } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("");
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="no-print border-t border-[var(--border)] bg-[var(--surface)]/70 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--text-muted)]">
          <span className="font-display text-sm font-bold text-[var(--text)]">
            {PROFILE.name}
          </span>
          <span>·</span>
          <span>{PROFILE.role}</span>
          {istTime && (
            <>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                <Clock className="h-3 w-3 text-[var(--accent)]" />
                {istTime} IST
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[var(--text-muted)]">
          <a href="#skills" className="hover:text-[var(--accent)]">Skills</a>
          <a href="#pipeline" className="hover:text-[var(--accent)]">Pipeline</a>
          <a href="#lab" className="hover:text-[var(--accent)]">Analytics Lab</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">LinkedIn</a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ArrowUp className="h-3 w-3" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
