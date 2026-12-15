import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// 6 Signature dishes curated for the 2x3 matrix
const matrixDishes = [
  {
    id: 'g-crudo',
    name: 'Pacific Yellowtail Crudo',
    category: 'Raw Bar',
    price: '$26',
    badge: 'Bodega Bay Catch',
    image: '/images/menu/crudo.jpg',
    desc: 'Thinly sliced hamachi, fermented finger lime pearls, sea buckthorn dashi, and cold-pressed shiso oil.'
  },
  {
    id: 'g-pasta',
    name: 'Hand-Spun Truffle Tagliatelle',
    category: 'Primi',
    price: '$34',
    badge: 'Handmade Daily',
    image: '/images/menu/pasta.jpg',
    desc: 'California pasture egg yolk pasta, 36-month Reggiano emulsion, and shaved NorCal Perigord winter truffles.'
  },
  {
    id: 'g-duck',
    name: 'Dry-Aged Sonoma Duck Breast',
    category: 'Hearth Fire',
    price: '$56',
    badge: 'Liberty Farms',
    image: '/images/menu/duck.jpg',
    desc: 'Two-week dry-aged duck roasted over almond embers with charred chicory and caramelized parsnip silk.'
  },
  {
    id: 'g-seabass',
    name: 'Pan-Seared Chilean Sea Bass',
    category: 'Hearth Fire',
    price: '$48',
    badge: 'Line-Caught',
    image: '/images/menu/seabass.jpg',
    desc: 'Buttery flaked sea bass, smooth celeriac silk, golden chanterelles, and aromatic botanical verbena jus.'
  },
  {
    id: 'g-wagyu',
    name: 'A5 Miyazaki Wagyu Ribeye',
    category: 'Hearth Fire',
    price: '$68',
    badge: 'Binchotan Charcoal',
    image: '/images/menu/wagyu.jpg',
    desc: 'Charred over white oak and almond embers, fermented elderberry glaze, and smoked bone marrow potato fondant.'
  },
  {
    id: 'g-millefeuille',
    name: 'Meyer Lemon Mille-Feuille',
    category: 'Patisserie',
    price: '$17',
    badge: 'Citrus Atelier',
    image: '/images/menu/millefeuille.jpg',
    desc: 'Caramelized pastry wafers, winter citrus curd, toasted bee pollen, and fior di latte gelato.'
  }
];

const FoodGallery = () => {
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <section id="food-gallery" className="w-full bg-[#FAF7F2] text-stone-900 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-stone-300/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#C25E37] font-sans mb-3">
              CULINARY ATELIER & REPERTOIRE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-stone-900 tracking-tight leading-[1.15]">
              Real Plates, Pure Craft
            </h2>
            <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
              A 2×3 visual showcase of our signature wood-fired hearth entrées, ocean raw bar catches, and daily hand-spun pastas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-[#182322] hover:bg-[#C25E37] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer shadow-sm font-sans"
            >
              <span>Explore Full Menu</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* 2x3 Matrix Grid (6 items: 3 columns x 2 rows on lg/md screens) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {matrixDishes.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setSelectedDish(item)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-stone-200/90 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.06)] hover:shadow-[0_16px_36px_-6px_rgba(28,25,23,0.16)] transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-1.5"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[16/11] overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                />

                {/* Subtle dark gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white" />

                {/* Top Badge */}
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-stone-800 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm border border-stone-200/70 font-sans pointer-events-none group-hover:bg-[#C25E37] group-hover:text-white group-hover:border-transparent transition-colors">
                  {item.badge}
                </span>

                {/* Price Pill */}
                <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs font-serif px-2.5 py-0.5 rounded-full pointer-events-none">
                  {item.price}
                </span>

                {/* Quick view button overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="bg-white/95 text-stone-900 text-xs font-semibold px-4 py-2 rounded-full shadow-lg font-sans backdrop-blur-sm flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <svg className="w-3.5 h-3.5 text-[#C25E37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                    <span>View Plate Details</span>
                  </span>
                </div>
              </div>

              {/* Bottom Card Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C25E37] font-sans">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-stone-400 font-sans font-medium">
                      Plate 0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-stone-900 leading-snug group-hover:text-[#C25E37] transition-colors mb-2">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-sans">
                  <span className="text-stone-400 font-medium">Click to inspect</span>
                  <span className="text-[#C25E37] font-semibold group-hover:translate-x-1 transition-transform">
                    View Plate →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ============================================================ */}
        {/* Lightbox Modal for Selected Plate                            */}
        {/* ============================================================ */}
        {selectedDish && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
            onClick={() => setSelectedDish(null)}
          >
            <div
              className="bg-[#FAF7F2] text-stone-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 relative flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                ✕
              </button>

              {/* Left Image */}
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto relative bg-stone-200">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-[#182322]/90 backdrop-blur-sm text-white text-[11px] font-medium px-3 py-1 rounded-full font-sans">
                  {selectedDish.badge}
                </span>
              </div>

              {/* Right Content */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C25E37] font-sans">
                      {selectedDish.category}
                    </span>
                    <span className="font-serif text-2xl font-normal text-stone-900">
                      {selectedDish.price}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 mb-3 leading-snug">
                    {selectedDish.name}
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed font-sans mb-6">
                    {selectedDish.desc}
                  </p>

                  <div className="border-t border-stone-200/80 pt-4 mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 font-sans block mb-1">
                      Preparation Technique
                    </span>
                    <p className="text-xs text-stone-700 font-sans leading-relaxed">
                      Hand-prepared at our Montgomery Street open hearth utilizing California almond embers, binchotan heat, and regenerative micro-farm produce.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Link
                    to="/menu"
                    onClick={() => setSelectedDish(null)}
                    className="flex-1 text-center bg-[#C25E37] hover:bg-[#9C3E1B] text-white text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl transition-colors font-sans shadow-sm"
                  >
                    View in Full Menu
                  </Link>
                  <button
                    onClick={() => setSelectedDish(null)}
                    className="border border-stone-300 hover:bg-stone-200/60 text-stone-700 text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl transition-colors font-sans"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default FoodGallery;
