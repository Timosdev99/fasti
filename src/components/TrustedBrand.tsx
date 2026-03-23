"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform, wrap } from "framer-motion";

const brands = [
  {
    name: "Ethereum",
    color: "#627EEA",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 1.75l-6.25 10.5L12 15.25l6.25-3L12 1.75z" fill="#627EEA" opacity="0.7" />
        <path d="M5.75 13.5L12 22.25l6.25-8.75L12 17 5.75 13.5z" fill="#627EEA" opacity="0.7" />
        <path d="M12 15.25l6.25-3L12 1.75v13.5z" fill="#627EEA" opacity="0.35" />
        <path d="M12 17l6.25-3.5L12 22.25V17z" fill="#627EEA" opacity="0.35" />
      </svg>
    ),
  },
  {
    name: "Solana",
    color: "#9945FF",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M4 16.5h13.5a.5.5 0 01.35.85l-2.5 2.5a.5.5 0 01-.35.15H4a.5.5 0 01-.35-.85l2.5-2.5A.5.5 0 014 16.5z" fill="#9945FF" />
        <path d="M4 10.5h13.5a.5.5 0 01.35.85l-2.5 2.5a.5.5 0 01-.35.15H4a.5.5 0 01-.35-.85l2.5-2.5A.5.5 0 014 10.5z" fill="#14F195" />
        <path d="M17.5 4.5H4a.5.5 0 00-.35.85l2.5 2.5a.5.5 0 00.35.15h13.5a.5.5 0 00.35-.85l-2.5-2.5a.5.5 0 00-.35-.15z" fill="#9945FF" />
      </svg>
    ),
  },
  {
    name: "Polygon",
    color: "#8247E5",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#8247E5">
        <path d="M16.5 9l-4.5-2.6-4.5 2.6v5.2L12 16.8l4.5-2.6V9zm-4.5 5.2l-2.7-1.6V9.4l2.7-1.6 2.7 1.6v3.2l-2.7 1.6z" />
        <path d="M12 2L3 7v10l9 5 9-5V7L12 2zm7 14.1l-7 3.9-7-3.9V7.9l7-3.9 7 3.9v8.2z" />
      </svg>
    ),
  },
  {
    name: "Avalanche",
    color: "#E84142",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 3L2 20h6l4-7 4 7h6L12 3z" fill="#E84142" />
        <path d="M9 20h6l-3-5.25L9 20z" fill="#fff" opacity="0.25" />
      </svg>
    ),
  },
  {
    name: "Chainlink",
    color: "#375BD2",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 2l-3 1.7v3.5L6 9v6l3 1.7 3 1.7 3-1.7 3-1.7V9l-3-1.8V3.7L12 2zm0 2.3l1.5.87v2.6L12 6.9l-1.5.87V4.7l1.5-.87zM7.5 9.87L9 9v3.5l-1.5.87v-3.5zm9 3.5L15 13V9.5l1.5.87v3.5zM12 15.1l1.5-.87v-3.5l-1.5.87-1.5-.87v3.5l1.5.87z" fill="#375BD2" />
      </svg>
    ),
  },
  {
    name: "Uniswap",
    color: "#FF007A",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="9" cy="7" r="3" fill="#FF007A" opacity="0.8" />
        <path d="M9 10c3 0 7 1.5 7 6" stroke="#FF007A" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2.5" fill="#FF007A" />
      </svg>
    ),
  },
  {
    name: "Aave",
    color: "#B6509E",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 3L4 19h3.5l1.5-3.5h6L16.5 19H20L12 3zm0 5.5l2 5h-4l2-5z" fill="#B6509E" />
      </svg>
    ),
  },
  {
    name: "Base",
    color: "#0052FF",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="9" fill="#0052FF" opacity="0.12" />
        <circle cx="12" cy="12" r="9" stroke="#0052FF" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" fill="#0052FF" />
      </svg>
    ),
  },
  {
    name: "BNB Chain",
    color: "#F3BA2F",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 3l2.5 2.5L12 8 9.5 5.5 12 3z" fill="#F3BA2F" />
        <path d="M7 8l2.5 2.5L7 13l-2.5-2.5L7 8z" fill="#F3BA2F" />
        <path d="M17 8l2.5 2.5L17 13l-2.5-2.5L17 8z" fill="#F3BA2F" />
        <path d="M12 13l2.5 2.5L12 18l-2.5-2.5L12 13z" fill="#F3BA2F" />
        <path d="M12 9.5l2.5 2.5-2.5 2.5-2.5-2.5 2.5-2.5z" fill="#F3BA2F" />
      </svg>
    ),
  },
  {
    name: "Arbitrum",
    color: "#28A0F0",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="#28A0F0" opacity="0.12" />
        <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" stroke="#28A0F0" strokeWidth="1.5" />
        <path d="M9 15l3-9 3 9M10.5 12h3" stroke="#28A0F0" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Optimism",
    color: "#FF0420",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="9" fill="#FF0420" opacity="0.1" />
        <circle cx="12" cy="12" r="9" stroke="#FF0420" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" fill="#FF0420" />
      </svg>
    ),
  },
  {
    name: "Cosmos",
    color: "#6F7390",
    logo: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="2.5" fill="#6F7390" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#6F7390" strokeWidth="1.3" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#6F7390" strokeWidth="1.3" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#6F7390" strokeWidth="1.3" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
];


function InfiniteMarquee({ items, speed = 40, direction = 1 }: { items: any, speed?: number, direction?: number }) {
  const x = useMotionValue(0);
  const containerRef = useRef(null);
  const copyWidth = useRef(0);

  useAnimationFrame((_, delta) => {
    const moveBy = direction * (speed * delta) / 1000;
    if (!copyWidth.current && containerRef.current) {
      copyWidth.current = containerRef.current.scrollWidth / 2;
    }
    const next = x.get() - moveBy;
    x.set(wrap(-copyWidth.current, 0, next));
  });

  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden relative">
      <motion.div
        ref={containerRef}
        style={{ x }}
        className="flex w-max"
      >
        {doubled.map((brand, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            title={brand.name}
            className="
              flex items-center gap-2.5
              mx-2 px-5 py-3
              min-w-[148px] h-[56px]
              bg-white/10 backdrop-blur-md
              border border-white/10
              rounded-2xl
              text-slate-200 text-sm font-medium
              shadow-[0_10px_28px_rgba(2,6,23,0.4)] hover:border-white/20 hover:bg-white/20
              flex-shrink-0 select-none cursor-default
              transition-shadow duration-300
            "
          >
            {brand.logo}
            <span>{brand.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Web3TrustedBrands() {
  const shuffled = [...brands].sort(() => Math.random() - 0.5);

  return (
    <section className="relative bg-transparent overflow-hidden pb-10 -mt-8">

      <div className="pointer-events-none absolute -top-12 left-0 right-0 h-24 z-10 bg-gradient-to-b from-[#05060b] to-transparent" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-[10%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.22),rgba(2,6,23,0))] blur-3xl" />
        <div className="absolute -bottom-28 right-[8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.18),rgba(2,6,23,0))] blur-3xl" />
      </div>


      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-[#05060b] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-[#05060b] to-transparent" />


      <motion.div
        className="relative z-10 text-center mb-12 px-4"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-400 mb-3">
          Powered by
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Leading Web3 chains &amp; protocols
        </h2>
      </motion.div>


      <div className="relative z-10 flex flex-col gap-4">
        <InfiniteMarquee items={brands} speed={35} direction={1} />
        <InfiniteMarquee items={shuffled} speed={28} direction={-1} />
      </div>

      <motion.p
        className="relative z-10 text-center text-[11px] tracking-widest uppercase text-slate-400 mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Multichain · Trustless · Permissionless
      </motion.p>
    </section>
  );
}
