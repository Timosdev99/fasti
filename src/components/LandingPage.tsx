"use client";

import { useEffect, useRef, useState } from "react";


function Chip({ className, children }: any) {
  return (
    <div
      className={`absolute flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/10 shadow-[0_6px_24px_rgba(2,6,23,0.5)] rounded-full px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap select-none ${className}`}
    >
      {children}
    </div>
  );
}


export default function FastPayHero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="relative min-h-screen overflow-hidden font-sans text-slate-100">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.35),rgba(2,6,23,0))] blur-3xl" />
        <div className="absolute bottom-[-220px] right-[-120px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.3),rgba(2,6,23,0))] blur-3xl" />
        <div className="absolute bottom-[-240px] left-[-120px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.25),rgba(2,6,23,0))] blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 pb-32">


        <div className="relative w-full max-w-4xl mx-auto">


          <Chip className={`-top-10 left-[15%] transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
            style={{ transitionDelay: "200ms" }}>
            <span className="w-4 h-4 rounded-full bg-emerald-400 flex items-center justify-center text-white text-[9px] font-black">$</span>
            4
          </Chip>

          <Chip className={`-top-8 right-[12%] transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
            style={{ transitionDelay: "350ms" }}>
            <img src="https://flagcdn.com/w20/ng.png" className="w-4 h-3 rounded-sm object-cover" alt="flag" />
            baby boy
          </Chip>

          <Chip className={`top-36 left-[2%] transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
            style={{ transitionDelay: "150ms" }}>
            <span className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
              <svg viewBox="0 0 16 16" className="w-2.5 h-2.5" fill="white">
                <path d="M8 1v14M1 8h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
            Send USDT
          </Chip>


          <h1 className={`text-5xl md:text-6xl font-bold text-white leading-[1.12] tracking-tight mb-6 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "100ms" }}>
            <span className="text-cyan-300">Fastdriving</span>{" "}
            the future of{" "}
            <br className="hidden md:block" />
            <span className="text-emerald-300">decentralized payment</span>{" "}
            systems
          </h1>

          <p className={`text-slate-300 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "250ms" }}>
            We give individuals and all businesses the power to innovate and drive
            global financial transformation of the future onchain.
          </p>


          <div className={`flex items-center justify-center gap-3 mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "350ms" }}>
            <button className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 active:from-cyan-500 active:to-blue-600 text-slate-950 font-semibold px-6 py-3 rounded-xl text-sm transition-colors duration-200 shadow-[0_12px_30px_rgba(14,165,233,0.35)]">
              Get started
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-slate-200 font-semibold px-6 py-3 rounded-xl text-sm border border-white/20 transition-colors duration-200">
              View docs
            </button>
          </div>


          <Chip className={`bottom-0 right-[8%] transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            style={{ transitionDelay: "500ms" }}>
            <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 text-blue-400" fill="none">
              <path d="M10 2L18 6.5V13.5L10 18L2 13.5V6.5L10 2Z" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>5000 NGN</span>
            <span className="text-white/30">|</span>
            <span className="text-cyan-300 font-semibold cursor-pointer hover:text-cyan-200">Send</span>
          </Chip>

          <Chip className={`-bottom-10 left-[5%] transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            style={{ transitionDelay: "450ms" }}>
            <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 text-slate-400" fill="none">
              <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 8h16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>578 USDT</span>
            <span className="text-white/30">|</span>
            <span className="text-cyan-300 font-semibold cursor-pointer hover:text-cyan-200">Max</span>
          </Chip>

          <Chip className={`-bottom-20 left-[35%] transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            style={{ transitionDelay: "600ms" }}>
            <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 text-slate-400" fill="none">
              <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            1 USDT ~ 1400 NGN
          </Chip>

          <Chip className={`-bottom-32 right-[20%] transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            style={{ transitionDelay: "700ms" }}>
            <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center">
              <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
                <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Create intent
          </Chip>
        </div>
      </div>


      <button className="fixed bottom-6 right-6 z-30 w-12 h-12 bg-white/10 hover:bg-white/20 transition-colors text-white rounded-full flex items-center justify-center shadow-[0_10px_24px_rgba(2,6,23,0.6)] text-lg font-bold border border-white/10">
        ?
      </button>
    </div>
  );
}
