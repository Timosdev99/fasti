import FastPayHero from "@/components/LandingPage";
import Web3TrustedBrands from "@/components/TrustedBrand";
import Header from "@/components/Header";
import Flow from "@/components/flow";

function DotGridBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" fill="#94A3B8" opacity="0.18" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative">
      <DotGridBackground />
      <main className="relative">
        <Header />
        <FastPayHero />
        <Web3TrustedBrands />
      </main>
    </div>
  );
}
