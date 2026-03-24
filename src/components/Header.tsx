'use client'
export default function Header() {
  return (
    <nav className="sticky top-0 z-30 flex items-center justify-between px-8 py-5 bg-slate-950/60 backdrop-blur-xl backdrop-saturate-150 border-b border-white/5">

      <a href="#" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M12 3L21 8.5V15.5L12 21L3 15.5V8.5L12 3Z" fill="white" opacity="0.9" />
            <path d="M12 8L16 10.5V13.5L12 16L8 13.5V10.5L12 8Z" fill="#2563EB" />
          </svg>
        </div>
        <span className="text-[25px] font-semibold text-slate-100 tracking-tight">FastLab</span>
      </a>


      <div className="flex items-center gap-8">
        <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">Tools</a>
        <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">Products</a>
        <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">Research</a>

      </div>


      <div className="flex items-center gap-3">
        <div className="p-[2px] rounded-[10px] animate-border-rotate"
          style={{
            background: 'linear-gradient(90deg, #fff, #a855f7, #06b6d4, #f97316, #fff, #a855f7)',
            backgroundSize: '300% 300%',
            animation: 'borderRotate 3s ease infinite',
          }}
        >
          <button className="relative flex items-center gap-2 bg-[#0a0a0a] text-white font-semibold px-5 py-3 rounded-[8px] text-sm overflow-hidden hover:bg-[#111] transition-colors group">
            <span className="absolute inset-0 pointer-events-none"
              style={{ animation: 'shimmer 2.2s ease-in-out infinite' }}
            />
            Use FastPay
            <svg className="w-[14px] h-[14px] transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </button>
        </div>
      </div>

      <style jsx >{`
@keyframes borderRotate {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes shimmer {
  0%   { transform: translateX(-100%) skewX(-12deg); }
  100% { transform: translateX(250%) skewX(-12deg); }
}
`}</style>
    </nav>
  );
}
