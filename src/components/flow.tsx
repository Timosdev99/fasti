"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";


const T = {
  bg: "#05060b",
  surface: "rgba(255,255,255,0.04)",
  border: "rgba(255,255,255,0.08)",
  teal: "#22D3EE",
  cyan: "#67E8F9",
  green: "#34D399",
  amber: "#FBBF24",
  purple: "#A78BFA",
  pink: "#F472B6",
  indigo: "#818CF8",
  white: "#E6EEF9",
  muted: "rgba(226,232,240,0.5)",
};


interface ParticleProps {
  pathId: string;
  color: string;
  dur: number;
  delay: number;
  r?: number;
}

function Particle({ pathId, color, dur, delay, r = 3 }: ParticleProps) {
  return (
    <circle r={r} fill={color} style={{ filter: `drop-shadow(0 0 ${r * 2}px ${color})` }}>
      <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" rotate="auto">
        <mpath href={`#${pathId}`} />
      </animateMotion>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1"
        dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
    </circle>
  );
}


interface NodeProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  color: string;
  emoji: string;
  label: string;
  sub?: string;
  floatDelay?: number;
  pulsePhase?: number | null;
  cycleDur: number;
}

function Node({ x, y, w = 108, h = 72, color, emoji, label, sub, floatDelay = 0, pulsePhase, cycleDur }: NodeProps) {
  const r = 10;
  const s = typeof pulsePhase === "number" ? pulsePhase : null;
  const s2 = s !== null ? Math.min(s + 0.02, 0.98) : null;
  const e = s !== null ? Math.min(s + 0.12, 0.95) : null;
  const e2 = e !== null ? Math.min(e + 0.02, 0.99) : null;
  return (
    <g className="flow-node" style={{ animationDelay: `${floatDelay}s` }}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={r}
        fill={color} opacity="0.06" />

      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={r}
        fill="rgba(5,6,11,0.85)" stroke={color} strokeWidth="1"
        style={{ filter: `drop-shadow(0 0 8px ${color}55)` }}
      />
      <rect x={x - w / 2 + r} y={y - h / 2} width={w - r * 2} height="2" rx="1" fill={color} opacity="0.6" />


      <text x={x} y={y - 10} textAnchor="middle" dominantBaseline="middle"
        fontSize="16" style={{ userSelect: "none" }}>{emoji}</text>
      <text x={x} y={y + 8} textAnchor="middle" dominantBaseline="middle"
        fontSize="8.5" fontWeight="700" letterSpacing="1.5"
        fill={color} style={{ fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>
        {label}
      </text>

      {sub && (
        <text x={x} y={y + 20} textAnchor="middle" dominantBaseline="middle"
          fontSize="6.5" fill={T.muted} style={{ fontFamily: "'DM Mono', monospace" }}>
          {sub}
        </text>
      )}
      {s !== null && cycleDur ? (
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={r}
          fill="none" stroke={color} strokeWidth="1.6" opacity="0"
          style={{ filter: `drop-shadow(0 0 12px ${color})` }}>
          <animate attributeName="opacity"
            values="0;0;1;1;0;0"
            keyTimes={`0;${s};${s2};${e};${e2};1`}
            dur={`${cycleDur}s`}
            repeatCount="indefinite"
          />
        </rect>
      ) : null}
    </g>
  );
}


interface PipeProps {
  id: string;
  d: string;
  color: string;
  dashed?: boolean;
  phaseStart?: number;
  cycleDur: number;
}

function Pipe({ id, d, color, dashed, phaseStart, cycleDur }: PipeProps) {
  const s = typeof phaseStart === "number" ? phaseStart : 0;
  const s2 = Math.min(s + 0.02, 0.98);
  const e = Math.min(s + 0.12, 0.95);
  const e2 = Math.min(e + 0.02, 0.99);
  return (
    <>
      <path id={id} d={d} fill="none"
        stroke={color} strokeWidth="1.2"
        strokeDasharray={dashed ? "5 4" : undefined}
        opacity="0.3"
        style={{ filter: `drop-shadow(0 0 3px ${color}60)` }}
      />
      <path d={d} fill="none"
        stroke={color} strokeWidth="2.2"
        strokeDasharray="180 1200"
        strokeLinecap="round"
        opacity="0"
        style={{ filter: `drop-shadow(0 0 8px ${color})` }}
      >
        <animate attributeName="stroke-dashoffset" values="0;-1200" dur={`${cycleDur}s`} repeatCount="indefinite" calcMode="linear" />
        <animate attributeName="opacity"
          values="0;0;0.75;0.75;0;0"
          keyTimes={`0;${s};${s2};${e};${e2};1`}
          dur={`${cycleDur}s`}
          repeatCount="indefinite"
        />
      </path>
    </>
  );
}


interface StepBadgeProps {
  x: number;
  y: number;
  n: string;
  color: string;
  label: string;
}

function StepBadge({ x, y, n, color, label }: StepBadgeProps) {
  return (
    <g>
      <rect x={x - 52} y={y - 10} width={104} height={20} rx={10}
        fill="rgba(6,13,18,0.9)" stroke={color} strokeWidth="0.8" opacity="0.85" />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle"
        fontSize="7" fill={color} fontWeight="600"
        style={{ fontFamily: "'DM Mono', monospace" }}>
        {`${n}  ${label}`}
      </text>
    </g>
  );
}


const W = 860, H = 560;
const P = {
  user: { x: 108, y: 180 },
  gaia: { x: 340, y: 88 },
  lp: { x: 580, y: 180 },
  relayer: { x: 580, y: 390 },
  escrow: { x: 340, y: 295 },
  bankLp: { x: 752, y: 295 },
  bankU: { x: 108, y: 390 },
  wallet: { x: 340, y: 475 },
};


const paths = {
  onramp: {
    order: `M ${P.user.x + 54}  ${P.user.y}    Q 220 ${P.user.y}   ${P.gaia.x - 55}  ${P.gaia.y}`,
    match: `M ${P.gaia.x + 55}  ${P.gaia.y}    Q 460 88            ${P.lp.x - 54}    ${P.lp.y}`,
    lpRelay: `M ${P.lp.x}       ${P.lp.y + 36}   L ${P.relayer.x}    ${P.relayer.y - 36}`,
    relEsc: `M ${P.relayer.x - 54} ${P.relayer.y} Q 460 390          ${P.escrow.x + 55} ${P.escrow.y + 14}`,
    bankMon: `M ${P.lp.x + 54}    ${P.lp.y + 10}   Q 700 220          ${P.bankLp.x - 54} ${P.bankLp.y}`,
    bankConf: `M ${P.bankLp.x - 54} ${P.bankLp.y + 10} Q 560 ${P.escrow.y} ${P.escrow.x + 55} ${P.escrow.y}`,
    escWal: `M ${P.escrow.x}   ${P.escrow.y + 36} L ${P.wallet.x}   ${P.wallet.y - 36}`,
    walUser: `M ${P.wallet.x - 60} ${P.wallet.y}  Q 200 475          ${P.bankU.x + 54}  ${P.bankU.y}`,
  },
  offramp: {
    walEsc: `M ${P.wallet.x}   ${P.wallet.y - 36} L ${P.escrow.x}   ${P.escrow.y + 36}`,
    escGaia: `M ${P.escrow.x - 30} ${P.escrow.y - 36} Q 200 170        ${P.gaia.x - 55}  ${P.gaia.y}`,
    gaiaLp: `M ${P.gaia.x + 55}  ${P.gaia.y}    Q 460 88            ${P.lp.x - 54}    ${P.lp.y}`,
    lpBank: `M ${P.lp.x - 54}    ${P.lp.y + 20}   Q 340 330          ${P.bankU.x + 54}  ${P.bankU.y}`,
    bankConf: `M ${P.bankU.x + 54} ${P.bankU.y - 10} Q 200 ${P.escrow.y} ${P.escrow.x - 55} ${P.escrow.y}`,
    escRel: `M ${P.escrow.x + 55} ${P.escrow.y - 10} Q 560 295        ${P.relayer.x - 54} ${P.relayer.y}`,
    relLp: `M ${P.relayer.x}  ${P.relayer.y - 36} L ${P.lp.x}      ${P.lp.y + 36}`,
  }
};

export default function Flow() {
  const [mode, setMode] = useState("onramp");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isOn = mode === "onramp";

  const cycleDur = 10;
  const stepsOn = 8;
  const stepsOff = 7;
  const phase = (i: number, total: number) => i / total;

  return (
    <section className="relative w-full py-20 overflow-hidden flex flex-col items-center text-slate-100 bg-transparent">


      <div className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{ backgroundImage: "radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />


      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[360px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(14,165,233,0.18) 0%, transparent 70%)" }} />
      <div className="absolute -bottom-24 right-[10%] w-[420px] h-[320px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(16,185,129,0.14) 0%, transparent 70%)" }} />


      <motion.div
        className="relative z-10 text-center mb-10 px-4"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >


        <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4 tracking-tight"
          style={{ color: T.white }}>
          Powering{" "}
          <span style={{
            background: `linear-gradient(90deg, ${T.cyan}, ${T.green}, ${T.cyan})`,
            backgroundSize: "200% 100%",
            animation: "flowGradient 6s ease-in-out infinite",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            {isOn ? "on-ramp" : "off-ramp"} settlement
          </span>
          <br />
          for everyone, everywhere
        </h2>


        <p className="text-base max-w-xl mx-auto mb-8 leading-relaxed"
          style={{ color: "rgba(200,230,240,0.5)" }}>
          {isOn
            ? "Fiat hits the bank — crypto lands in your wallet. Instant, trustless, transparent."
            : "Crypto locks in escrow — fiat lands in your bank. Settled on-chain, every time."}
        </p>


        <div className="inline-flex rounded-full p-1"
          style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${T.border}` }}>
          {["onramp", "offramp"].map(m => (
            <button key={m} onClick={() => setMode(m)}
              className="px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300"
              style={{
                background: mode === m
                  ? `linear-gradient(90deg, ${T.teal}, ${T.cyan})`
                  : "transparent",
                color: mode === m ? "#060d12" : "rgba(200,230,240,0.45)",
              }}>
              {m === "onramp" ? "On-Ramp" : "Off-Ramp"}
            </button>
          ))}
        </div>
      </motion.div>


      <div className="relative z-10 w-full max-w-4xl px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ overflow: "visible" }}>
              <defs>
                <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>


              {isOn ? (
                <>
                  <Pipe id="p1" d={paths.onramp.order} color={T.amber} cycleDur={cycleDur} phaseStart={phase(0, stepsOn)} />
                  <Pipe id="p2" d={paths.onramp.match} color={T.teal} cycleDur={cycleDur} phaseStart={phase(1, stepsOn)} />
                  <Pipe id="p3" d={paths.onramp.lpRelay} color={T.green} cycleDur={cycleDur} phaseStart={phase(2, stepsOn)} />
                  <Pipe id="p4" d={paths.onramp.relEsc} color={T.indigo} cycleDur={cycleDur} phaseStart={phase(3, stepsOn)} />
                  <Pipe id="p5" d={paths.onramp.bankMon} color={T.pink} dashed cycleDur={cycleDur} phaseStart={phase(4, stepsOn)} />
                  <Pipe id="p6" d={paths.onramp.bankConf} color={T.pink} dashed cycleDur={cycleDur} phaseStart={phase(5, stepsOn)} />
                  <Pipe id="p7" d={paths.onramp.escWal} color={T.purple} cycleDur={cycleDur} phaseStart={phase(6, stepsOn)} />
                  <Pipe id="p8" d={paths.onramp.walUser} color={T.cyan} cycleDur={cycleDur} phaseStart={phase(7, stepsOn)} />
                </>
              ) : (
                <>
                  <Pipe id="p1" d={paths.offramp.walEsc} color={T.amber} cycleDur={cycleDur} phaseStart={phase(0, stepsOff)} />
                  <Pipe id="p2" d={paths.offramp.escGaia} color={T.purple} cycleDur={cycleDur} phaseStart={phase(1, stepsOff)} />
                  <Pipe id="p3" d={paths.offramp.gaiaLp} color={T.teal} cycleDur={cycleDur} phaseStart={phase(2, stepsOff)} />
                  <Pipe id="p4" d={paths.offramp.lpBank} color={T.green} cycleDur={cycleDur} phaseStart={phase(3, stepsOff)} />
                  <Pipe id="p5" d={paths.offramp.bankConf} color={T.pink} dashed cycleDur={cycleDur} phaseStart={phase(4, stepsOff)} />
                  <Pipe id="p6" d={paths.offramp.escRel} color={T.purple} cycleDur={cycleDur} phaseStart={phase(5, stepsOff)} />
                  <Pipe id="p7" d={paths.offramp.relLp} color={T.indigo} cycleDur={cycleDur} phaseStart={phase(6, stepsOff)} />
                </>
              )}



              <Node {...P.user} color={T.amber} emoji="👤" label="USER" sub="Initiates order" floatDelay={0.0}
                pulsePhase={isOn ? phase(0, stepsOn) : phase(6, stepsOff)} cycleDur={cycleDur} />
              <Node {...P.gaia} color={T.teal} emoji="⚡" label="GAIA" sub="Aggregator · Matcher" w={118} floatDelay={0.6}
                pulsePhase={isOn ? phase(1, stepsOn) : phase(1, stepsOff)} cycleDur={cycleDur} />
              <Node {...P.lp} color={T.green} emoji="🏦" label="LP" sub="Liquidity Provider" floatDelay={1.1}
                pulsePhase={isOn ? phase(2, stepsOn) : phase(2, stepsOff)} cycleDur={cycleDur} />
              <Node {...P.relayer} color={T.indigo} emoji="🔀" label="RELAYER" sub="Moves funds" floatDelay={0.3}
                pulsePhase={isOn ? phase(3, stepsOn) : phase(5, stepsOff)} cycleDur={cycleDur} />
              <Node {...P.escrow} color={T.purple} emoji="🔐" label="ESCROW" sub="Smart Contract" w={118} floatDelay={0.9}
                pulsePhase={isOn ? phase(3, stepsOn) : phase(0, stepsOff)} cycleDur={cycleDur} />
              <Node {...P.bankLp} color={T.pink} emoji="📡" label="OPEN BANKING" sub="LP acct monitor" w={118} floatDelay={1.4}
                pulsePhase={isOn ? phase(4, stepsOn) : null} cycleDur={cycleDur} />
              <Node {...P.bankU} color={T.cyan} emoji="💳" label="USER BANK" sub={isOn ? "Receives fiat" : "Receives fiat"} w={118} floatDelay={1.8}
                pulsePhase={isOn ? phase(7, stepsOn) : phase(4, stepsOff)} cycleDur={cycleDur} />
              <Node {...P.wallet} color={T.purple} emoji="👛" label="USER WALLET" sub={isOn ? "Receives crypto" : "Sends crypto"} w={124} floatDelay={0.5}
                pulsePhase={isOn ? phase(6, stepsOn) : phase(0, stepsOff)} cycleDur={cycleDur} />


              {isOn ? (
                <>
                  <StepBadge x={220} y={145} n="①" color={T.amber} label="Create Order" />
                  <StepBadge x={462} y={70} n="②" color={T.teal} label="Match LP Intent" />
                  <StepBadge x={622} y={288} n="③" color={T.green} label="Fund Escrow" />
                  <StepBadge x={692} y={245} n="④" color={T.pink} label="Monitor Bank" />
                  <StepBadge x={280} y={440} n="⑤" color={T.purple} label="Release to Wallet" />
                </>
              ) : (
                <>
                  <StepBadge x={240} y={446} n="①" color={T.amber} label="Lock in Escrow" />
                  <StepBadge x={210} y={185} n="②" color={T.purple} label="Find LP via GAIA" />
                  <StepBadge x={350} y={315} n="③" color={T.green} label="Send Fiat to User" />
                  <StepBadge x={160} y={320} n="④" color={T.pink} label="Confirm Receipt" />
                  <StepBadge x={530} y={320} n="⑤" color={T.purple} label="Release to LP" />
                </>
              )}
            </svg>
          </motion.div>
        </AnimatePresence>
      </div>


      <motion.div
        className="relative z-10 mt-8 flex flex-wrap justify-center gap-3 px-4 max-w-2xl"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
      >
        {[
          { color: T.amber, label: "User Flow" },
          { color: T.teal, label: "GAIA Aggregator" },
          { color: T.green, label: "LP Flow" },
          { color: T.indigo, label: "Relayer" },
          { color: T.purple, label: "Escrow Contract" },
          { color: T.pink, label: "Open Banking" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.04)", border: `1px solid rgba(255,255,255,0.07)` }}>
            <div className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
            <span className="text-[10px]" style={{ color: T.muted, fontFamily: "monospace" }}>{label}</span>
          </div>
        ))}
      </motion.div>

      <style jsx>{`
        @keyframes floatNode {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }
        @keyframes flowGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .flow-node {
          animation: floatNode 6s ease-in-out infinite;
          transition: transform 200ms ease;
        }
        .flow-node:hover {
          transform: translateY(-2px) scale(1.01);
        }
      `}</style>
    </section>
  );
}
