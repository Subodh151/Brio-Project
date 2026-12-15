import React from 'react';

const AboutHero = () => {
  return (
    <section className="w-full bg-[#FAF7F2] text-stone-900 font-sans py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* ============================================================ */}
          {/* 1. Left Column (Text Content & Stats)                        */}
          {/* ============================================================ */}
          <div className="flex flex-col">
            
            {/* Overline / Meta Row */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-stone-700 bg-stone-200/70 px-3 py-1 rounded-full border border-stone-300/40 font-sans">
                ESTABLISHED 2021 • 742 MONTGOMERY STREET, SAN FRANCISCO
              </span>
              <span className="text-stone-400 select-none">•</span>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#a34828] font-sans">
                3-STAR GASTRONOMIC STANDARD
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-normal text-[#0d2217] leading-[1.14] tracking-tight mb-6">
              The Convergence of Living Soil & <span className="italic font-serif">Three-Star</span> Precision
            </h1>

            {/* Body Text */}
            <p className="font-sans text-sm sm:text-base text-stone-600 leading-relaxed mb-8 max-w-xl">
              Founded on the belief that peak gastronomy begins 12 inches below the earth's surface. Céleste Kitchen bridges Northern California's finest biodynamic micro-farms with the uncompromising technique of fine-dining ateliers.
            </p>

            {/* Action Row (CTAs) */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-6 mb-8">
              <button 
                onClick={() => {
                  const el = document.getElementById('brigade-section') || document.getElementById('about-story');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-[#a34828] hover:bg-[#88381d] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-lg shadow-sm transition-all duration-200 cursor-pointer group"
              >
                <span>Meet the Brigade</span>
                <span className="text-base transition-transform duration-200 group-hover:translate-x-1">→</span>
              </button>

              <a
                href="#charter"
                className="text-xs sm:text-sm font-semibold text-[#0d2217] hover:text-[#a34828] underline underline-offset-4 transition-colors"
              >
                Soil & Carbon Charter
              </a>
            </div>

            {/* Divider */}
            <div className="w-full border-t border-stone-200/80 my-4" />

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-4">
              <div>
                <span className="block font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#0d2217] tracking-tight">
                  14
                </span>
                <span className="block font-sans text-xs text-stone-500 font-medium mt-1">
                  Family Micro-Farms
                </span>
              </div>

              <div>
                <span className="block font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#0d2217] tracking-tight">
                  120 mi
                </span>
                <span className="block font-sans text-xs text-stone-500 font-medium mt-1">
                  Max Sourcing Radius
                </span>
              </div>

              <div>
                <span className="block font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#a34828] tracking-tight">
                  0 kg
                </span>
                <span className="block font-sans text-xs text-stone-500 font-medium mt-1">
                  Single-Use Plastics
                </span>
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* 2. Right Column (Media & Captions)                           */}
          {/* ============================================================ */}
          <div className="w-full">
            {/* Image Card Container */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/90 shadow-[0_12px_36px_-8px_rgba(28,25,23,0.08)] flex flex-col">
              
              {/* Image Wrapper */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-stone-100 group">
                <img
                  src="/images/about/kitchen.jpg"
                  alt="Chef Patron Nicolas Vane and Sous Chef Elena during evening service prep"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Top-Left Badge */}
                <div className="absolute top-4 left-4 bg-[#0a2517]/90 backdrop-blur-sm text-white text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md border border-white/10">
                  <svg className="w-3 h-3 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.316.492-.474.99-.544 1.488-.138.983-.008 1.954.264 2.872.274.921.69 1.77 1.18 2.502.486.726 1.045 1.33 1.637 1.782.593.453 1.207.755 1.794.885.586.13 1.144.07 1.638-.178.496-.25.88-.667 1.134-1.217.255-.55.35-1.22.28-1.996a1 1 0 00-.73-.896c-.328-.094-.657-.156-.98-.186a7.228 7.228 0 00-1.044.025 8.948 8.948 0 01-.84-2.138 9.946 9.946 0 01-.212-2.31c-.04-.452-.084-.875-.15-1.265z" clipRule="evenodd" />
                  </svg>
                  <span>THE MONTGOMERY OPEN HEARTH ATELIER</span>
                </div>

                {/* Bottom-Right Badge */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-stone-800 text-[10px] sm:text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-md border border-stone-200/60">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live Service Preparation</span>
                </div>
              </div>

              {/* Caption Area */}
              <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                <p className="italic text-stone-500 leading-snug">
                  Chef Patron Nicolas Vane and Sous Chef Elena during evening service prep at the Montgomery hearth.
                </p>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-800 shrink-0 font-sans">
                  PLATE NO. 04 — SONOMA QUAIL & FORAGED MORELS
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutHero;
