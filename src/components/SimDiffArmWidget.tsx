"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import type { PortfolioCopy } from "@/data/portfolio";

interface Props {
  copy: PortfolioCopy["widget"];
}

interface ArmPose {
  elbowX: number;
  elbowY: number;
  wristX: number;
  wristY: number;
  eeX: number;
  eeY: number;
  grip: number; // 0 = closed, 1 = open
  carrying: boolean;
  blockX: number;
  blockY: number;
  slipped: boolean;
}

const BASE_X = 88;
const BASE_Y = 176;
const L1 = 132;
const L2 = 122;
const WRIST_DROP = 22;
const TABLE_Y = 188;
const PICK_X = 196;
const PLACE_X = 310;
const BARRIER_X = 252;
const BLOCK_W = 20;
const BLOCK_H = 24;
const CYCLE_DURATION_MS = 5600;
const INITIAL_DELAY_MS = 66.7;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOut(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function sampleEndEffector(phase: number): {
  x: number;
  y: number;
  grip: number;
  carrying: boolean;
  placed: boolean;
} {
  const p = ((phase % 1) + 1) % 1;

  // Segment 1: Approach above pick -> descend to grasp
  if (p < 0.16) {
    const u = easeInOut(p / 0.16);
    return {
      x: lerp(176, PICK_X, u),
      y: lerp(124, TABLE_Y - BLOCK_H + 6, u),
      grip: 1,
      carrying: false,
      placed: false,
    };
  }
  // Segment 2: Close gripper
  if (p < 0.24) {
    const u = easeInOut((p - 0.16) / 0.08);
    return {
      x: PICK_X,
      y: TABLE_Y - BLOCK_H + 6,
      grip: lerp(1, 0.24, u),
      carrying: u > 0.6,
      placed: false,
    };
  }
  // Segment 3: Lift vertically over barrier height
  if (p < 0.38) {
    const u = easeInOut((p - 0.24) / 0.14);
    return {
      x: PICK_X,
      y: lerp(TABLE_Y - BLOCK_H + 6, 94, u),
      grip: 0.24,
      carrying: true,
      placed: false,
    };
  }
  // Segment 4: Arc across barrier toward target slot
  if (p < 0.58) {
    const u = easeInOut((p - 0.38) / 0.2);
    const arcLift = Math.sin(u * Math.PI) * 16;
    return {
      x: lerp(PICK_X, PLACE_X, u),
      y: 94 - arcLift,
      grip: 0.24,
      carrying: true,
      placed: false,
    };
  }
  // Segment 5: Descend into target slot
  if (p < 0.70) {
    const u = easeInOut((p - 0.58) / 0.12);
    return {
      x: PLACE_X,
      y: lerp(94, TABLE_Y - BLOCK_H + 6, u),
      grip: 0.24,
      carrying: true,
      placed: false,
    };
  }
  // Segment 6: Release block
  if (p < 0.78) {
    const u = easeInOut((p - 0.7) / 0.08);
    return {
      x: PLACE_X,
      y: TABLE_Y - BLOCK_H + 6,
      grip: lerp(0.24, 1, u),
      carrying: false,
      placed: true,
    };
  }
  // Segment 7: Retract up and return to approach
  if (p < 0.88) {
    const u = easeInOut((p - 0.78) / 0.1);
    return {
      x: PLACE_X,
      y: lerp(TABLE_Y - BLOCK_H + 6, 108, u),
      grip: 1,
      carrying: false,
      placed: true,
    };
  }
  const u = easeInOut((p - 0.88) / 0.12);
  return {
    x: lerp(PLACE_X, 176, u),
    y: lerp(108, 124, u),
    grip: 1,
    carrying: false,
    placed: p < 0.96,
  };
}

function solveArmPose(phase: number, injectSlip: boolean): ArmPose {
  const sample = sampleEndEffector(phase);
  const p = ((phase % 1) + 1) % 1;

  const wristX = sample.x;
  const wristY = sample.y - WRIST_DROP;

  const dx = wristX - BASE_X;
  const dy = wristY - BASE_Y;
  const minDist = Math.abs(L1 - L2) + 4;
  const maxDist = L1 + L2 - 4;
  const rawDist = Math.hypot(dx, dy);
  const d = Math.max(minDist, Math.min(maxDist, rawDist));

  const cosA = Math.max(
    -1,
    Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))
  );
  const baseAngle = Math.atan2(dy, dx);
  // Elbow-up configuration in SVG (y-down) coordinates
  const theta1 = baseAngle - Math.acos(cosA);

  const elbowX = BASE_X + L1 * Math.cos(theta1);
  const elbowY = BASE_Y + L1 * Math.sin(theta1);

  // Determine block coordinates (and slip fault physics)
  let blockX = PICK_X;
  let blockY = TABLE_Y - BLOCK_H / 2;
  let slipped = false;

  if (injectSlip) {
    // Low-friction slip: starts lifting slightly then drops back onto tabletop
    if (p >= 0.24 && p < 0.30) {
      const liftU = easeInOut((p - 0.24) / 0.06);
      blockX = PICK_X;
      blockY = lerp(TABLE_Y - BLOCK_H / 2, TABLE_Y - BLOCK_H / 2 - 14, liftU);
    } else if (p >= 0.30 && p < 0.37) {
      const fallU = easeInOut((p - 0.30) / 0.07);
      blockX = PICK_X + 3 * fallU;
      blockY = lerp(TABLE_Y - BLOCK_H / 2 - 14, TABLE_Y - BLOCK_H / 2, fallU);
      slipped = true;
    } else if (p >= 0.37 && p < 0.88) {
      blockX = PICK_X + 3;
      blockY = TABLE_Y - BLOCK_H / 2;
      slipped = true;
    }
  } else if (sample.carrying) {
    blockX = sample.x;
    blockY = sample.y + 6;
  } else if (sample.placed) {
    blockX = PLACE_X;
    blockY = TABLE_Y - BLOCK_H / 2;
  }

  return {
    elbowX,
    elbowY,
    wristX,
    wristY,
    eeX: sample.x,
    eeY: sample.y,
    grip: sample.grip,
    carrying: sample.carrying && !slipped,
    blockX,
    blockY,
    slipped,
  };
}

export default function SimDiffArmWidget({ copy }: Props) {
  const [phase, setPhase] = useState(0.42);
  const [delayMs, setDelayMs] = useState<number>(INITIAL_DELAY_MS);
  const [slipFault, setSlipFault] = useState<boolean>(true);
  const [playing, setPlaying] = useState<boolean>(true);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const alignRafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      lastTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(now - lastTimeRef.current, 64);
      lastTimeRef.current = now;
      setPhase((prev) => (prev + dt / CYCLE_DURATION_MS) % 1);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [playing]);

  useEffect(() => {
    return () => {
      if (alignRafRef.current !== null) cancelAnimationFrame(alignRafRef.current);
    };
  }, []);

  const handleAutoAlign = () => {
    if (alignRafRef.current !== null) cancelAnimationFrame(alignRafRef.current);
    const startVal = delayMs;
    const startTime = performance.now();
    const duration = 520;

    const animate = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const next = startVal * (1 - easeInOut(progress));
      setDelayMs(next < 0.2 ? 0 : Number(next.toFixed(1)));
      if (progress < 1) {
        alignRafRef.current = requestAnimationFrame(animate);
      }
    };
    alignRafRef.current = requestAnimationFrame(animate);
  };

  const handleReset = () => {
    if (alignRafRef.current !== null) cancelAnimationFrame(alignRafRef.current);
    setDelayMs(INITIAL_DELAY_MS);
    setSlipFault(true);
    setPlaying(true);
  };

  const visualPhaseLag = (delayMs / INITIAL_DELAY_MS) * 0.048;
  const refPose = solveArmPose(phase, false);
  const ghostPose = solveArmPose(phase - visualPhaseLag, slipFault);

  // Calibrated readout mapped to verified SimDiff metrics (10.03 mm @ +66.7ms -> 0.06 mm @ 0ms)
  const rawTcpGapPx = Math.hypot(
    refPose.eeX - ghostPose.eeX,
    refPose.eeY - ghostPose.eeY
  );
  const tcpRmseMm =
    delayMs <= 0.1
      ? 0.06
      : Number(
          Math.max(
            0.12,
            (delayMs / INITIAL_DELAY_MS) * 9.85 + rawTcpGapPx * 0.015
          ).toFixed(2)
        );

  const isDelayAligned = delayMs <= 1.5;

  let verdictText = copy.statusAligned;
  let verdictTone: "ok" | "warn" | "fault" = "ok";
  if (!isDelayAligned && slipFault) {
    verdictText = copy.statusLagSlip;
    verdictTone = "fault";
  } else if (!isDelayAligned && !slipFault) {
    verdictText = copy.statusLagOnly;
    verdictTone = "warn";
  } else if (isDelayAligned && slipFault) {
    verdictText = copy.statusSlipIsolated;
    verdictTone = "warn";
  }

  const refJawSpread = 5 + refPose.grip * 7;
  const ghostJawSpread = 5 + ghostPose.grip * 7;

  return (
    <div className="rounded-xl border border-lab-border bg-lab-card overflow-hidden">
      {/* Instrument Header Bar */}
      <div className="px-4 py-3 border-b border-lab-border bg-lab-surface/65 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-lab-muted uppercase">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{
                backgroundColor:
                  verdictTone === "ok"
                    ? "var(--accent-ok)"
                    : "var(--accent-ghost)",
              }}
            />
            <span className="truncate">{copy.instrumentCode}</span>
          </div>
          <div className="text-sm font-medium text-lab-fg mt-0.5 truncate">
            {copy.title}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? copy.pause : copy.play}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-lab-border bg-lab-card hover:border-lab-border-strong text-xs font-mono text-lab-secondary hover:text-lab-fg transition-colors"
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
            <span className="hidden sm:inline">
              {playing ? copy.pause : copy.play}
            </span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            title={copy.reset}
            aria-label={copy.reset}
            className="inline-flex items-center justify-center p-1.5 rounded-md border border-lab-border bg-lab-card hover:border-lab-border-strong text-lab-secondary hover:text-lab-fg transition-colors"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Kinematic Canvas */}
      <div className="relative px-3 pt-3 pb-2 bg-lab-grid">
        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-1 font-mono text-[11px]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-lab-secondary">
              <span
                className="w-3 h-[3px] rounded-full"
                style={{ backgroundColor: "var(--accent-ref)" }}
              />
              {copy.refLegend}
            </span>
            <span className="inline-flex items-center gap-1.5 text-lab-secondary">
              <span
                className="w-3 h-[3px] rounded-full border-b-2 border-dashed"
                style={{ borderColor: "var(--accent-ghost)" }}
              />
              {copy.ghostLegend}
            </span>
          </div>
          <span className="text-lab-muted tabular-nums">
            B601-RS · 30 Hz
          </span>
        </div>

        <svg
          viewBox="0 0 400 206"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="SimDiff Ghost-Arm Latency Alignment Interactive Diagram"
        >
          {/* Ruler ticks along top-left */}
          <g opacity="0.45" stroke="var(--muted)" strokeWidth="1">
            <line x1="20" y1="188" x2="380" y2="188" strokeWidth="1.5" />
            {[80, 140, 200, 260, 320].map((tick) => (
              <line
                key={tick}
                x1={tick}
                y1="188"
                x2={tick}
                y2="193"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Mid-table 40mm barrier */}
          <rect
            x={BARRIER_X - 4}
            y={TABLE_Y - 30}
            width="8"
            height="30"
            rx="1.5"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />

          {/* Target placement tray */}
          <path
            d={`M ${PLACE_X - 24} ${TABLE_Y - 12} L ${PLACE_X - 24} ${TABLE_Y} L ${PLACE_X + 24} ${TABLE_Y} L ${PLACE_X + 24} ${TABLE_Y - 12}`}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.6"
          />
          <text
            x={PLACE_X}
            y="201"
            textAnchor="middle"
            fontSize="9"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            TARGET SLOT
          </text>
          <text
            x={PICK_X}
            y="201"
            textAnchor="middle"
            fontSize="9"
            fill="var(--muted)"
            fontFamily="var(--font-mono), monospace"
          >
            PICK ZONE
          </text>

          {/* Reference Nominal Arc Guide */}
          <path
            d={`M ${PICK_X} 168 L ${PICK_X} 94 Q ${BARRIER_X} 74 ${PLACE_X} 94 L ${PLACE_X} 168`}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.7"
          />

          {/* Robot Base Pedestal */}
          <rect
            x={BASE_X - 18}
            y={BASE_Y}
            width="36"
            height="12"
            rx="2"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <circle
            cx={BASE_X}
            cy={BASE_Y}
            r="6"
            fill="var(--card)"
            stroke="var(--fg)"
            strokeWidth="1.8"
          />

          {/* Candidate Ghost Block (when slipped or offset) */}
          {(ghostPose.slipped ||
            Math.hypot(
              refPose.blockX - ghostPose.blockX,
              refPose.blockY - ghostPose.blockY
            ) > 1.5) && (
            <g opacity={ghostPose.slipped ? 0.92 : 0.6}>
              <rect
                x={ghostPose.blockX - BLOCK_W / 2}
                y={ghostPose.blockY - BLOCK_H / 2}
                width={BLOCK_W}
                height={BLOCK_H}
                rx="2.5"
                fill="var(--accent-ghost-soft)"
                stroke="var(--accent-ghost)"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              {ghostPose.slipped && (
                <g>
                  <line
                    x1={ghostPose.blockX}
                    y1={ghostPose.blockY - BLOCK_H / 2 - 4}
                    x2={ghostPose.eeX}
                    y2={ghostPose.eeY + 10}
                    stroke="var(--accent-ghost)"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                    opacity="0.7"
                  />
                  <rect
                    x={PICK_X - 42}
                    y={TABLE_Y - BLOCK_H - 22}
                    width="84"
                    height="15"
                    rx="3"
                    fill="var(--card)"
                    stroke="var(--accent-ghost)"
                    strokeWidth="1"
                  />
                  <text
                    x={PICK_X}
                    y={TABLE_Y - BLOCK_H - 11.5}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="600"
                    fill="var(--accent-ghost)"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {copy.slipCallout}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Reference Block */}
          <rect
            x={refPose.blockX - BLOCK_W / 2}
            y={refPose.blockY - BLOCK_H / 2}
            width={BLOCK_W}
            height={BLOCK_H}
            rx="2.5"
            fill="var(--accent-ref-soft)"
            stroke="var(--accent-ref)"
            strokeWidth="1.6"
          />

          {/* Candidate Ghost Arm Overlay */}
          <g opacity={isDelayAligned ? 0.52 : 0.88}>
            <line
              x1={BASE_X}
              y1={BASE_Y}
              x2={ghostPose.elbowX}
              y2={ghostPose.elbowY}
              stroke="var(--accent-ghost)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray="6 4"
            />
            <line
              x1={ghostPose.elbowX}
              y1={ghostPose.elbowY}
              x2={ghostPose.wristX}
              y2={ghostPose.wristY}
              stroke="var(--accent-ghost)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="6 4"
            />
            <line
              x1={ghostPose.wristX}
              y1={ghostPose.wristY}
              x2={ghostPose.eeX}
              y2={ghostPose.eeY}
              stroke="var(--accent-ghost)"
              strokeWidth="3"
              strokeDasharray="3 3"
            />
            {/* Ghost Gripper Jaws */}
            <path
              d={`M ${ghostPose.eeX - ghostJawSpread} ${ghostPose.eeY + 12} L ${ghostPose.eeX - ghostJawSpread} ${ghostPose.eeY} L ${ghostPose.eeX + ghostJawSpread} ${ghostPose.eeY} L ${ghostPose.eeX + ghostJawSpread} ${ghostPose.eeY + 12}`}
              fill="none"
              stroke="var(--accent-ghost)"
              strokeWidth="2"
              strokeDasharray="3 2"
            />
            <circle
              cx={ghostPose.elbowX}
              cy={ghostPose.elbowY}
              r="4"
              fill="var(--card)"
              stroke="var(--accent-ghost)"
              strokeWidth="1.8"
            />
          </g>

          {/* Reference Arm (MuJoCo / Authoritative) */}
          <g>
            <line
              x1={BASE_X}
              y1={BASE_Y}
              x2={refPose.elbowX}
              y2={refPose.elbowY}
              stroke="var(--accent-ref)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={refPose.elbowX}
              y1={refPose.elbowY}
              x2={refPose.wristX}
              y2={refPose.wristY}
              stroke="var(--accent-ref)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Wrist vertical link + Orbbec Gemini 2 camera module silhouette */}
            <line
              x1={refPose.wristX}
              y1={refPose.wristY}
              x2={refPose.eeX}
              y2={refPose.eeY}
              stroke="var(--accent-ref)"
              strokeWidth="3.5"
            />
            <rect
              x={refPose.wristX + 5}
              y={refPose.wristY + 4}
              width="12"
              height="7"
              rx="1.5"
              fill="var(--card)"
              stroke="var(--accent-ref)"
              strokeWidth="1.3"
            />
            {/* Reference Parallel Gripper Jaws */}
            <path
              d={`M ${refPose.eeX - refJawSpread} ${refPose.eeY + 12} L ${refPose.eeX - refJawSpread} ${refPose.eeY} L ${refPose.eeX + refJawSpread} ${refPose.eeY} L ${refPose.eeX + refJawSpread} ${refPose.eeY + 12}`}
              fill="none"
              stroke="var(--accent-ref)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Joints */}
            <circle
              cx={refPose.elbowX}
              cy={refPose.elbowY}
              r="4.5"
              fill="var(--card)"
              stroke="var(--accent-ref)"
              strokeWidth="2"
            />
            <circle
              cx={refPose.wristX}
              cy={refPose.wristY}
              r="3.5"
              fill="var(--card)"
              stroke="var(--accent-ref)"
              strokeWidth="1.8"
            />
          </g>

          {/* TCP Divergence Vector */}
          {!isDelayAligned && rawTcpGapPx > 2 && (
            <line
              x1={refPose.eeX}
              y1={refPose.eeY}
              x2={ghostPose.eeX}
              y2={ghostPose.eeY}
              stroke="var(--accent-ghost)"
              strokeWidth="1.5"
            />
          )}
        </svg>
      </div>

      {/* Controls Panel */}
      <div className="px-4 py-3.5 border-t border-lab-border bg-lab-card space-y-3">
        {/* Slider Row */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <label htmlFor="simdiff-delay-slider" className="text-lab-muted">
              {copy.delayLabel}
            </label>
            <span className="text-lab-fg font-semibold tabular-nums">
              +{delayMs.toFixed(1)} ms
            </span>
          </div>
          <input
            id="simdiff-delay-slider"
            type="range"
            min={0}
            max={90}
            step={0.1}
            value={delayMs}
            onChange={(e) => setDelayMs(Number(e.target.value))}
            className="w-full lab-slider"
          />
        </div>

        {/* Action Buttons Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleAutoAlign}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all border"
            style={{
              backgroundColor: isDelayAligned
                ? "var(--accent-ok-soft)"
                : "var(--accent-ref-soft)",
              borderColor: isDelayAligned
                ? "var(--accent-ok)"
                : "var(--accent-ref)",
              color: isDelayAligned ? "var(--accent-ok)" : "var(--accent-ref)",
            }}
          >
            <Sparkles size={12} />
            <span>{copy.autoAlign}</span>
          </button>

          <button
            type="button"
            onClick={() => setSlipFault((s) => !s)}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-mono border border-lab-border bg-lab-surface/60 hover:border-lab-border-strong transition-colors"
          >
            <span className="text-lab-muted">{copy.slipLabel}:</span>
            <span
              className="font-semibold"
              style={{
                color: slipFault ? "var(--accent-ghost)" : "var(--accent-ok)",
              }}
            >
              {slipFault ? copy.slipOn : copy.slipOff}
            </span>
          </button>
        </div>

        {/* 3-Channel Instrument Readouts */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="rounded-md border border-lab-border bg-lab-surface/50 px-2.5 py-2">
            <div className="font-mono text-[10px] tracking-wider text-lab-muted">
              {copy.ch1Label}
            </div>
            <div className="font-mono text-xs sm:text-sm font-semibold text-lab-fg tabular-nums mt-0.5">
              +{delayMs.toFixed(1)} ms
            </div>
          </div>
          <div className="rounded-md border border-lab-border bg-lab-surface/50 px-2.5 py-2">
            <div className="font-mono text-[10px] tracking-wider text-lab-muted">
              {copy.ch2Label}
            </div>
            <div className="font-mono text-xs sm:text-sm font-semibold text-lab-fg tabular-nums mt-0.5">
              {tcpRmseMm.toFixed(2)} mm
            </div>
          </div>
          <div className="rounded-md border border-lab-border bg-lab-surface/50 px-2.5 py-2">
            <div className="font-mono text-[10px] tracking-wider text-lab-muted">
              {copy.ch3Label}
            </div>
            <div
              className="font-mono text-xs font-semibold truncate mt-0.5"
              style={{
                color:
                  verdictTone === "ok"
                    ? "var(--accent-ok)"
                    : "var(--accent-ghost)",
              }}
            >
              {verdictText}
            </div>
          </div>
        </div>

        <p className="text-[11px] leading-relaxed text-lab-muted">
          {copy.caption}
        </p>
      </div>
    </div>
  );
}
