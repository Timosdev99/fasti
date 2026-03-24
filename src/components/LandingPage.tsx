"use client";
import Web3TrustedBrands from "./TrustedBrand";
import { useEffect, useRef, useState } from "react";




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




          <h1 className={`text-5xl md:text-6xl font-bold text-white leading-[1.12] tracking-tight mb-6 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "100ms" }}>
            <span className="text-cyan-300">Fastdriving</span>{" "}
            the future of{" "}
            <br className="hidden md:block" />
            <span className="text-emerald-300">decentralized financial</span>{" "}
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


        </div>

      </div>

      <Web3TrustedBrands />
      <button className="fixed bottom-6 right-6 z-30 w-12 h-12 bg-white/10 hover:bg-white/20 transition-colors text-white rounded-full flex items-center justify-center shadow-[0_10px_24px_rgba(2,6,23,0.6)] text-lg font-bold border border-white/10">
        ?
      </button>
    </div>
  );
}
