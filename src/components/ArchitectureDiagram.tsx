"use client";

import React, { useEffect, useState } from "react";
import type { ArchitectureSpec, SvgArchNode } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Cpu } from "lucide-react";

const ACCENT_STYLES: Record<
  SvgArchNode["accent"],
  { stroke: string; fill: string; badge: string }
> = {
  indigo: {
    stroke: "#6366f1",
    fill: "rgba(99, 102, 241, 0.14)",
    badge: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
  },
  cyan: {
    stroke: "#22d3ee",
    fill: "rgba(34, 211, 238, 0.13)",
    badge: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  },
  emerald: {
    stroke: "#10b981",
    fill: "rgba(16, 185, 129, 0.13)",
    badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  amber: {
    stroke: "#f59e0b",
    fill: "rgba(245, 158, 11, 0.13)",
    badge: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
};

export function ArchitectureDiagram({ spec }: { spec: ArchitectureSpec }) {
  const { pick, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(
    spec.nodes[0]?.id ?? ""
  );

  useEffect(() => {
    setSelectedId(spec.nodes[0]?.id ?? "");
  }, [spec]);

  const activeNode =
    spec.nodes.find((n) => n.id === selectedId) ?? spec.nodes[0];

  const nodeById = new Map(spec.nodes.map((n) => [n.id, n]));

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium tracking-wide text-[var(--text-secondary)]">
          {pick(spec.title)}
        </span>
        <span className="text-xs text-[var(--text-muted)]">
          {t.projects.modalArchHint}
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
        <svg
          viewBox="0 0 760 220"
          className="h-auto min-w-[620px] w-full select-none"
          role="group"
          aria-label={pick(spec.title)}
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />
            </marker>
          </defs>

          {/* Directed Edges */}
          {spec.edges.map((edge) => {
            const source = nodeById.get(edge.from);
            const target = nodeById.get(edge.to);
            if (!source || !target) return null;

            const x1 = source.x + source.width;
            const y1 = source.y + source.height / 2;
            const x2 = target.x;
            const y2 = target.y + target.height / 2;
            const midX = (x1 + x2) / 2;
            const isHighlighted =
              source.id === activeNode?.id || target.id === activeNode?.id;

            const d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2 - 4} ${y2}`;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={isHighlighted ? "#22d3ee" : "rgba(161, 161, 170, 0.42)"}
                  strokeWidth={isHighlighted ? 2.2 : 1.5}
                  strokeDasharray={isHighlighted ? undefined : "4 3"}
                  markerEnd="url(#arch-arrow)"
                />
                {edge.label ? (
                  <text
                    x={midX}
                    y={(y1 + y2) / 2 - 7}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    {edge.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {/* Interactive Clickable Nodes */}
          {spec.nodes.map((node) => {
            const isSelected = node.id === activeNode?.id;
            const palette = ACCENT_STYLES[node.accent];

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${node.label}: ${node.sublabel}`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer transition-opacity focus:outline-none"
              >
                {isSelected ? (
                  <rect
                    x={node.x - 4}
                    y={node.y - 4}
                    width={node.width + 8}
                    height={node.height + 8}
                    rx={14}
                    fill="none"
                    stroke={palette.stroke}
                    strokeOpacity={0.45}
                    strokeWidth={2}
                  />
                ) : null}

                <rect
                  x={node.x}
                  y={node.y}
                  width={node.width}
                  height={node.height}
                  rx={11}
                  fill={isSelected ? palette.fill : "var(--bg-card)"}
                  stroke={isSelected ? palette.stroke : "var(--border-strong)"}
                  strokeWidth={isSelected ? 2 : 1.2}
                />

                <circle
                  cx={node.x + 15}
                  cy={node.y + 20}
                  r={4}
                  fill={palette.stroke}
                />

                <text
                  x={node.x + 26}
                  y={node.y + 24}
                  fill="var(--text-primary)"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-sans)"
                >
                  {node.label}
                </text>

                <text
                  x={node.x + 14}
                  y={node.y + 45}
                  fill="var(--text-muted)"
                  fontSize="10.5"
                  fontFamily="var(--font-sans)"
                >
                  {node.sublabel}
                </text>

                <text
                  x={node.x + 14}
                  y={node.y + 67}
                  fill={palette.stroke}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  {node.metric}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Node Inspector Panel */}
      {activeNode ? (
        <div
          aria-live="polite"
          className="mt-3 flex flex-col gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Cpu className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {activeNode.label}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                · {activeNode.sublabel}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {pick(activeNode.role)}
            </p>
          </div>
          <span
            className={`shrink-0 self-start rounded-md border px-2.5 py-1 font-mono text-xs font-medium sm:self-center ${
              ACCENT_STYLES[activeNode.accent].badge
            }`}
          >
            {activeNode.metric}
          </span>
        </div>
      ) : null}
    </div>
  );
}
