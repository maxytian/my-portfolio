"use client";

import type { Locale } from "@/data/portfolio";

interface Props {
  locale: Locale;
  label: string;
  caption: string;
}

export default function SystemDataflowDiagram({ locale, label, caption }: Props) {
  const isZh = locale === "zh";

  return (
    <div className="rounded-xl border border-lab-border bg-lab-card p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-wider uppercase text-lab-muted">
          {label}
        </span>
        <span className="font-mono text-[11px] text-lab-ref">
          schema: simdiff.trace.v1
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 820 198"
          className="w-full min-w-[640px] h-auto block"
          role="img"
          aria-label="LeRUA to SimDiff Architecture Topology"
        >
          <defs>
            <marker
              id="arrow-ref"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-ref)" />
            </marker>
            <marker
              id="arrow-ghost"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-ghost)" />
            </marker>
          </defs>

          {/* Box 1: LeRUA */}
          <rect
            x="10"
            y="14"
            width="256"
            height="128"
            rx="8"
            fill="var(--surface)"
            stroke="var(--accent-ref)"
            strokeWidth="1.4"
          />
          <text
            x="24"
            y="36"
            fontSize="11"
            fontWeight="700"
            fill="var(--accent-ref)"
            fontFamily="var(--font-mono), monospace"
          >
            01 // LeRUA (ENV &amp; GUARDRAIL)
          </text>
          <rect
            x="24"
            y="48"
            width="228"
            height="24"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="138"
            y="64"
            textAnchor="middle"
            fontSize="10.5"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            BaseRobotEnv (MJCF + USD)
          </text>

          <rect
            x="24"
            y="80"
            width="71"
            height="48"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="59.5"
            y="101"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            MuJoCo
          </text>
          <text
            x="59.5"
            y="116"
            textAnchor="middle"
            fontSize="9"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            Shadow-Sim
          </text>

          <rect
            x="102.5"
            y="80"
            width="71"
            height="48"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="138"
            y="101"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            Isaac Lab
          </text>
          <text
            x="138"
            y="116"
            textAnchor="middle"
            fontSize="9"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            PhysX GPU
          </text>

          <rect
            x="181"
            y="80"
            width="71"
            height="48"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="216.5"
            y="101"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            B601-RS
          </text>
          <text
            x="216.5"
            y="116"
            textAnchor="middle"
            fontSize="9"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            125Hz + MCP
          </text>

          {/* Arrow 1 -> 2 */}
          <line
            x1="268"
            y1="78"
            x2="314"
            y2="78"
            stroke="var(--accent-ref)"
            strokeWidth="1.6"
            markerEnd="url(#arrow-ref)"
          />

          {/* Box 2: SimDiff Trace v1 Contract */}
          <rect
            x="318"
            y="26"
            width="184"
            height="104"
            rx="8"
            fill="var(--card)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <text
            x="410"
            y="48"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            SimDiff Trace v1
          </text>
          <text
            x="410"
            y="71"
            textAnchor="middle"
            fontSize="10"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            meta.json (T_B_C, hash)
          </text>
          <text
            x="410"
            y="91"
            textAnchor="middle"
            fontSize="10"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            telemetry.parquet (30Hz)
          </text>
          <text
            x="410"
            y="111"
            textAnchor="middle"
            fontSize="10"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            rgb.mp4 / wrist.mp4
          </text>

          {/* Arrow 2 -> 3 */}
          <line
            x1="504"
            y1="78"
            x2="550"
            y2="78"
            stroke="var(--accent-ghost)"
            strokeWidth="1.6"
            markerEnd="url(#arrow-ghost)"
          />

          {/* Box 3: SimDiff */}
          <rect
            x="554"
            y="14"
            width="256"
            height="128"
            rx="8"
            fill="var(--surface)"
            stroke="var(--accent-ghost)"
            strokeWidth="1.4"
          />
          <text
            x="568"
            y="36"
            fontSize="11"
            fontWeight="700"
            fill="var(--accent-ghost)"
            fontFamily="var(--font-mono), monospace"
          >
            02 // SimDiff (VERIFIER &amp; SYSID)
          </text>
          <rect
            x="568"
            y="48"
            width="228"
            height="24"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="682"
            y="64"
            textAnchor="middle"
            fontSize="10"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            3-Ch Gap: Delay · Contact · DINOv2
          </text>

          <rect
            x="568"
            y="80"
            width="110"
            height="48"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="623"
            y="101"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            Ghost-Arm 3D
          </text>
          <text
            x="623"
            y="116"
            textAnchor="middle"
            fontSize="9"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            Rerun / NumPy FK
          </text>

          <rect
            x="686"
            y="80"
            width="110"
            height="48"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="741"
            y="101"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--fg)"
            fontFamily="var(--font-mono), monospace"
          >
            CI &amp; SysID
          </text>
          <text
            x="741"
            y="116"
            textAnchor="middle"
            fontSize="9"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            Wilson CI / Patch
          </text>

          {/* Closed-Loop Calibration Feedback Path */}
          <path
            d="M 682 142 L 682 174 L 138 174 L 138 146"
            fill="none"
            stroke="var(--accent-ghost)"
            strokeWidth="1.4"
            strokeDasharray="5 4"
            markerEnd="url(#arrow-ghost)"
          />
          <rect
            x="275"
            y="162"
            width="270"
            height="22"
            rx="4"
            fill="var(--card)"
            stroke="var(--border)"
          />
          <text
            x="410"
            y="177"
            textAnchor="middle"
            fontSize="10"
            fill="var(--fg-secondary)"
            fontFamily="var(--font-mono), monospace"
          >
            {isZh
              ? "Auto-SysID 物理参数与 DR 补丁闭环写回 MJCF / USD"
              : "Closed-Loop SysID & DR Patch -> MJCF / USD"}
          </text>
        </svg>
      </div>

      <p className="text-xs text-lab-muted leading-relaxed">{caption}</p>
    </div>
  );
}
