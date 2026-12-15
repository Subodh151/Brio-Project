import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { specialCategories } from '../data/specialCategories';
import Footer from '../components/home/footer/Footer';

// First Courses & Raw Bar data (All items now feature high-res photography)
const rawBarItems = [
  {
    id: 'crudo-1',
    name: 'Pacific Yellowtail Crudo',
    price: '$26',
    badge: 'GF • DF',
    badgeType: 'neutral',
    image: '/images/menu/crudo.jpg',
    origin: 'Bodega Bay, CA',
    desc: 'Thinly sliced hamachi, fermented finger lime pearls, dashi vinaigrette, compressed baby cucumber, and nasturtium oil.'
  },
  {
    id: 'beet-carpaccio',
    name: 'Heirloom Beet Carpaccio',
    price: '$22',
    badge: 'Organic Vegan',
    badgeType: 'warm',
    image: '/images/menu/beet.jpg',
    origin: 'Green Gulch Farm',
    desc: 'Salt-roasted golden and chioggia beets, whipped goat milk curd, toasted pistachios, aged blackberry gastrique, and sorrel.'
  },
  {
    id: 'oysters-ice',
    name: 'Point Reyes Oysters on Ice',
    price: '$28',
    badge: 'House Classic',
    badgeType: 'sage',
    image: '/images/menu/oysters.jpg',
    origin: 'Point Reyes Seafarms',
    desc: 'Half dozen fresh Tomales Bay bivalves, white ponzu granita, pickled shallot pearls, and fresh grated wasabi root.'
  }
];

// Chef's Seven-Course Repertoire (All 7 courses now have dish thumbnails)
const tastingMenuCourses = [
  {
    num: '01',
    name: 'Bodega Bay Hamachi Crudo',
    service: 'First Service',
    image: '/images/menu/crudo.jpg',
    desc: 'Compressed white peach, pickled wild ramps, sea buckthorn dashi, cold-pressed shiso oil.',
    pairing: 'Pairing: 2021 Domaine Huet Vouvray Le Haut-Lieu Demi-Sec, Loire'
  },
  {
    num: '02',
    name: 'Velouté of Foraged Morels',
    service: 'Warm Infusion',
    image: '/images/menu/soup.jpg',
    desc: 'Crispy Mendocino sunchokes, black garlic sabayon, cultured butter brioche soldiers.',
    pairing: 'Pairing: 2020 Domaine Leflaive Bourgogne Blanc, Burgundy'
  },
  {
    num: '03',
    name: 'Hand-Spun Truffle Tagliatelle',
    service: 'Primi',
    image: '/images/menu/pasta.jpg',
    desc: 'NorCal Perigord winter truffles, 36-month Reggiano emulsion, pasture egg emulsion.',
    pairing: 'Pairing: 2019 Vietti Barolo Castiglione, Piedmont'
  },
  {
    num: '04',
    name: 'Chilean Sea Bass & Golden Chanterelles',
    service: 'Poisson',
    image: '/images/menu/seabass.jpg',
    desc: 'Pan-crisped skin, smooth celeriac silk, wild coastal greens, botanical verbena jus.',
    pairing: 'Pairing: 2022 Kistler Les Noisetiers Chardonnay, Sonoma Coast'
  },
  {
    num: '05',
    name: 'A5 Miyazaki Wagyu & Roasted Salsify',
    service: 'Viande',
    image: '/images/menu/wagyu.jpg',
    desc: 'Binchotan grilled, fermented elderberry glaze, smoked bone marrow potato fondant.',
    pairing: 'Pairing: 2017 Château Pontet-Canet Grand Cru Classé, Pauillac'
  },
  {
    num: '06',
    name: 'Marin French Triple Crème & Honeycomb',
    service: 'Fromage',
    image: '/images/menu/cheese.jpg',
    desc: 'Wild buckwheat lavender honey, charred mission figs, walnut levain wafer.',
    pairing: 'Pairing: NV Rare Wine Co. New York Malmsey Madeira'
  },
  {
    num: '07',
    name: 'Meyer Lemon & Bay Laurel Mille-Feuille',
    service: 'Finale',
    isFinale: true,
    image: '/images/menu/millefeuille.jpg',
    desc: 'Caramelized puff pastry, winter citrus curd, toasted bee pollen, fior di latte gelato.',
    pairing: "Pairing: 2018 Château d'Yquem Sauternes"
  }
];

// Mains & Hearth Fire data (All 4 mains now have full food photography)
const hearthMains = [
  {
    id: 'duck-breast',
    name: 'Dry-Aged Sonoma Duck Breast',
    price: '$56',
    badge: 'CULINARY SIGNATURE',
    badgeType: 'warm',
    image: '/images/menu/duck.jpg',
    desc: 'Two-week dry-aged Liberty Farms duck roasted over almond embers. Served with charred winter chicory, caramelized parsnip silk, and spiced sour elderberry jus.',
    tags: ['Liberty Farms, Petaluma', '2-Week Dry Aged', 'Wood-Roasted'],
    pairing: 'Recommended: 2018 Domaine Dujac Morey-Saint-Denis'
  },
  {
    id: 'wagyu-ribeye',
    name: 'Stemple Creek Wagyu Ribeye',
    price: '$68',
    badge: 'REGENERATIVE CATTLE',
    badgeType: 'sage',
    image: '/images/menu/wagyu.jpg',
    desc: 'Grass-fed, grain-finished prime ribeye charred over white oak with confit shallot bone marrow jus and watercress salad.',
    tags: ['Marin County', 'Carbon Negative Farm'],
    pairing: 'Pair with Napa Cabernet'
  },
  {
    id: 'chilean-seabass',
    name: 'Pan-Seared Chilean Sea Bass',
    price: '$48',
    badge: 'Fresh Catch',
    badgeType: 'neutral',
    image: '/images/menu/seabass.jpg',
    desc: 'Crisp golden skin with buttery flaked sea bass, pomme purée, sautéed golden chanterelles, and aromatic lemongrass broth.',
    tags: ['Sustainable Line-Caught', 'Pacific Coast'],
    pairing: 'Pair with Sonoma Coast Chardonnay'
  },
  {
    id: 'lions-mane',
    name: "Wood-Roasted Lion's Mane & Farro",
    price: '$38',
    badge: 'Plant-Based Harvest',
    badgeType: 'warm',
    image: '/images/menu/mushroom.jpg',
    desc: 'Charred lion’s mane mushroom steak, heirloom Sonora farrotto, black garlic sabayon, glazed cipollini onions, and mushroom jus.',
    tags: ['Mendocino Foraged', 'Organic Ancient Grains'],
    pairing: 'Pair with Oregon Pinot Noir'
  }
];

// Special category items for when coming from homepage cards
const specialCategoryDishes = {
  pizza: [
    { id: 'p1', name: 'Truffle & Forest Funghi Pizza', price: '$26', badge: 'Stone-Baked', image: '/images/categories/pizza.jpg', desc: 'Fior di latte, roasted chanterelles, shaved black truffles, aged fontina and thyme on fermented sourdough crust.' },
    { id: 'p2', name: 'Prosciutto di Parma & Burrata', price: '$28', badge: 'Artisanal', image: '/images/categories/pizza.jpg', desc: 'San Marzano DOP, creamy pugliese burrata, 24-month prosciutto di Parma, wild baby arugula, cold-pressed olive oil.' },
    { id: 'p3', name: 'Calabrian Salami & Hot Honey', price: '$24', badge: 'House Favourite', image: '/images/categories/pizza.jpg', desc: 'Spiced soppressata, fermented wildflower hot honey, smoked caciocavallo, Castelvetrano olive crush.' },
    { id: 'p4', name: 'Heritage Margherita D.O.P', price: '$22', badge: 'Classic', image: '/images/categories/pizza.jpg', desc: 'Sun-sweetened Vesuvio tomatoes, buffalo mozzarella campana, torn sweet basil, sea salt.' }
  ],
  burgers: [
    { id: 'b1', name: 'The Brio Wagyu Reserve Burger', price: '$29', badge: 'Signature Cut', image: '/images/categories/burger.jpg', desc: 'A5 Miyazaki blend patty, Cave-aged Gruyère, bone marrow shallot marmalade, black truffle aioli on toasted brioche.' },
    { id: 'b2', name: 'Dry-Aged Smoked Bacon & Blue', price: '$25', badge: 'Prime Beef', image: '/images/categories/burger.jpg', desc: 'Double heritage beef blend, applewood thick-cut bacon, Point Reyes blue cheese, crisp watercress.' },
    { id: 'b3', name: 'Crispy Sonoma Chicken Brioche', price: '$23', badge: 'Poultry', image: '/images/categories/burger.jpg', desc: 'Buttermilk soaked organic chicken, pickled fresno chili slaw, smoked garlic emulsion, butter lettuce.' }
  ],
  indian: [
    { id: 'i1', name: 'Royal Awadhi Dum Biryani', price: '$32', badge: 'Heritage Recipe', image: '/images/categories/indian.jpg', desc: 'Slow-cooked saffron basmati rice, tender spiced spring lamb, rose water and roasted nuts sealed with dough crust.' },
    { id: 'i2', name: 'Old Delhi Charcoal Butter Chicken', price: '$28', badge: 'Clay Oven', image: '/images/categories/indian.jpg', desc: 'Tandoor-charred chicken simmered in velvet strained tomato, toasted fenugreek and cultured churned butter.' },
    { id: 'i3', name: 'Kashmiri Rogan Josh', price: '$30', badge: 'Slow Braised', image: '/images/categories/indian.jpg', desc: 'Slow-simmered pasture lamb with rattan jot root, hand-ground Kashmiri chilies, and whole green cardamom.' }
  ],
  desserts: [
    { id: 'd1', name: 'Valrhona Grand Cru Dark Soufflé', price: '$19', badge: 'Warm Finale', image: '/images/categories/dessert.jpg', desc: 'Molten 72% chocolate center, Grand Marnier infused crème anglaise, Tahitian vanilla bean gelato.' },
    { id: 'd2', name: 'Meyer Lemon & Bay Laurel Mille-Feuille', price: '$17', badge: 'Patisserie', image: '/images/menu/millefeuille.jpg', desc: 'Caramelized pastry layers, winter citrus curd, toasted bee pollen, fior di latte gelato.' },
    { id: 'd3', name: 'Saffron Cardamom Panna Cotta', price: '$16', badge: 'Silk Cream', image: '/images/categories/dessert.jpg', desc: 'Velvet cream infused with organic Kashmiri saffron threads, roasted almond slivers, edible 24k gold leaf.' }
  ],
  specials: [
    { id: 's1', name: 'Pan-Seared Hokkaido Scallops', price: '$36', badge: "Chef's Catch", image: '/images/menu/crudo.jpg', desc: 'Cauliflower silk, Iberian pancetta crisp, Oscietra caviar, brown butter verbena emulsion.' },
    { id: 's2', name: 'Dry-Aged Sonoma Duck Breast', price: '$56', badge: 'Hearth Roasted', image: '/images/menu/duck.jpg', desc: 'Two-week dry-aged Liberty Farms duck roasted over almond embers with caramelized parsnip silk.' },
    { id: 's3', name: 'Hand-Spun Black Truffle Tagliatelle', price: '$34', badge: 'Handmade Pasta', image: '/images/menu/pasta.jpg', desc: 'Hand-rolled egg pasta, Normandy churned butter, 36-month Parmigiano-Reggiano, freshly shaved Perigord truffles.' }
  ]
};

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('category');
  const [orderCount, setOrderCount] = useState(0);
  const [toastMessage, setToastMessage] = useState('');

  const handleOrderAdd = (itemName) => {
    setOrderCount((prev) => prev + 1);
    setToastMessage(`Added "${itemName}" to order`);
    setTimeout(() => {
      setToastMessage('');
    }, 2800);
  };

  // Badge pill style helper
  const getBadgeStyle = (type) => {
    switch (type) {
      case 'warm':
        return 'bg-amber-100/80 text-amber-900 border-amber-200/60';
      case 'sage':
        return 'bg-stone-200/70 text-stone-700 border-stone-300/60';
      default:
        return 'bg-stone-100 text-stone-600 border-stone-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 selection:bg-[#C25E37]/20 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-stone-700 animate-fade-in font-sans text-sm">
          <span className="w-2 h-2 rounded-full bg-[#C25E37]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header & Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-8 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 hover:text-[#C25E37] transition-colors">
              Brio
            </Link>
            <div className="hidden sm:block h-4 w-px bg-stone-300" />
            <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C25E37]">
              Epicurean Repertoire
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-xs sm:text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors flex items-center gap-1.5"
            >
              <span>←</span>
              <span>Back to Home</span>
            </Link>

            <button
              onClick={() => {
                if (orderCount === 0) {
                  setToastMessage('Your order is currently empty. Add dishes below!');
                  setTimeout(() => setToastMessage(''), 2500);
                } else {
                  setToastMessage(`Viewing ${orderCount} items in order`);
                  setTimeout(() => setToastMessage(''), 2500);
                }
              }}
              className="relative inline-flex items-center gap-2 bg-stone-900 hover:bg-[#C25E37] text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-colors cursor-pointer shadow-sm"
            >
              <span>Order</span>
              <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-[11px] font-semibold">
                {orderCount}
              </span>
            </button>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="max-w-7xl mx-auto mt-4 pt-2 border-t border-stone-200/50 flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
          <button
            onClick={() => setSearchParams({})}
            className={`px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all cursor-pointer font-medium ${
              !currentCategory
                ? 'bg-[#C25E37] text-white shadow-sm'
                : 'bg-stone-200/70 text-stone-700 hover:bg-stone-300/80'
            }`}
          >
            All Courses
          </button>
          <a
            href="#first-courses"
            className="px-3.5 py-1.5 rounded-full whitespace-nowrap bg-stone-200/70 text-stone-700 hover:bg-stone-300/80 transition-all font-medium"
          >
            First Courses & Raw Bar
          </a>
          <a
            href="#tasting-experience"
            className="px-3.5 py-1.5 rounded-full whitespace-nowrap bg-stone-200/70 text-stone-700 hover:bg-stone-300/80 transition-all font-medium"
          >
            Chef's Seven-Course Repertoire
          </a>
          <a
            href="#mains-hearth"
            className="px-3.5 py-1.5 rounded-full whitespace-nowrap bg-stone-200/70 text-stone-700 hover:bg-stone-300/80 transition-all font-medium"
          >
            Mains & Hearth Fire
          </a>
          <div className="h-3 w-px bg-stone-300 mx-1" />
          {specialCategories.map((cat) => {
            const catKey = cat.slug.split('=')[1];
            const isActive = currentCategory === catKey;
            return (
              <button
                key={cat.id}
                onClick={() => setSearchParams({ category: catKey })}
                className={`px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all cursor-pointer font-medium ${
                  isActive
                    ? 'bg-[#C25E37] text-white shadow-sm'
                    : 'bg-stone-200/70 text-stone-700 hover:bg-stone-300/80'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Menu Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-20 lg:space-y-24">

        {/* Dynamic Category View if coming from Homepage Signature Categories */}
        {currentCategory && specialCategoryDishes[currentCategory] && (
          <section className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-12 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-stone-100">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C25E37] mb-2">
                  CURATED DOMAIN
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal">
                  {specialCategories.find(c => c.slug.includes(currentCategory))?.title || 'Signature Category'}
                </h1>
              </div>
              <button
                onClick={() => setSearchParams({})}
                className="text-xs font-semibold text-[#C25E37] hover:underline cursor-pointer"
              >
                View Full Multi-Course Menu →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {specialCategoryDishes[currentCategory].map((dish) => (
                <div key={dish.id} className="rounded-2xl bg-white border border-stone-200/90 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.05)] hover:shadow-[0_12px_28px_-6px_rgba(28,25,23,0.1)] transition-all duration-300 flex flex-col overflow-hidden">
                  {dish.image && (
                    <div className="w-full aspect-[16/9] overflow-hidden bg-stone-100">
                      <img src={dish.image} alt={dish.name} className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500 ease-out" />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 border border-stone-200/60">
                          {dish.badge}
                        </span>
                        <span className="font-serif text-xl text-stone-900 font-medium">{dish.price}</span>
                      </div>
                      <h3 className="font-serif text-xl text-stone-900 mb-2">{dish.name}</h3>
                      <p className="text-sm text-stone-600 leading-relaxed mb-4">{dish.desc}</p>
                    </div>
                    <button
                      onClick={() => handleOrderAdd(dish.name)}
                      className="self-end text-xs font-semibold text-[#C25E37] hover:text-[#9C3E1B] transition-colors cursor-pointer"
                    >
                      + Add to Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* SECTION 1: APPETIZERS & CRUDO (First Courses & The Raw Bar) */}
        {/* ============================================================ */}
        <section id="first-courses" className="scroll-mt-36">
          {/* Header */}
          <div className="mb-8">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C25E37] mb-2">
              APPETIZERS & CRUDO
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-stone-900 tracking-tight mb-2">
              First Courses & The Raw Bar
            </h2>
            <p className="text-sm sm:text-base text-stone-600">
              Light, vibrant expressions of Pacific tidepools and coastal garden soil.
            </p>
          </div>

          {/* Cards Grid: 3 columns with consistent food photography */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rawBarItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.05)] hover:shadow-[0_12px_28px_-6px_rgba(28,25,23,0.1)] transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Top Food Image */}
                {item.image && (
                  <div className="w-full aspect-[16/10] overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                )}

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Badge & Price Header */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span
                        className={`text-[11px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full border ${getBadgeStyle(
                          item.badgeType
                        )}`}
                      >
                        {item.badge}
                      </span>
                      <span className="font-serif text-2xl font-normal text-stone-900">
                        {item.price}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-serif text-xl sm:text-[22px] font-normal text-stone-900 mb-2 leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom Origin & Action */}
                  <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-stone-400 font-medium">{item.origin}</span>
                    <button
                      onClick={() => handleOrderAdd(item.name)}
                      className="font-semibold text-[#C25E37] hover:text-[#9C3E1B] transition-colors cursor-pointer"
                    >
                      + Add to Order
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 2: THE SIGNATURE EXPERIENCE (Seven-Course Repertoire)*/}
        {/* ============================================================ */}
        <section id="tasting-experience" className="scroll-mt-36">
          <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 lg:p-12 shadow-[0_4px_24px_-4px_rgba(28,25,23,0.06)]">
            {/* Header: Title and Pricing */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-stone-100">
              <div className="max-w-2xl">
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C25E37] mb-2">
                  THE SIGNATURE EXPERIENCE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-stone-900 tracking-tight leading-tight mb-3">
                  Chef's Seven-Course Repertoire
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  An unhurried journey through regenerative Northern California micro-climates. Prepared course-by-course at our open hearth.
                </p>
              </div>

              <div className="lg:text-right">
                <div className="flex items-baseline lg:justify-end gap-1.5">
                  <span className="font-serif text-3xl sm:text-4xl font-normal text-stone-900">$175</span>
                  <span className="text-sm text-stone-500 font-sans">/ guest</span>
                </div>
                <span className="block text-xs font-semibold text-[#C25E37] mt-1">
                  Sommelier Reserve Pairing +$95
                </span>
              </div>
            </div>

            {/* Courses 01 to 06: Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8 py-8 border-b border-stone-100">
              {tastingMenuCourses.slice(0, 6).map((course) => (
                <div key={course.num} className="flex gap-4 items-start">
                  {/* Dish Thumbnail */}
                  {course.image && (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl overflow-hidden bg-stone-100 border border-stone-200/60">
                      <img src={course.image} alt={course.name} className="w-full h-full object-cover" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        {/* Number Badge */}
                        <span className="w-6 h-6 rounded-full bg-[#182322] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                          {course.num}
                        </span>
                        <h3 className="font-serif text-base sm:text-lg font-normal text-stone-900 truncate">
                          {course.name}
                        </h3>
                      </div>
                      <span className="text-[11px] uppercase tracking-wider text-stone-400 font-medium shrink-0">
                        {course.service}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-1.5">
                      {course.desc}
                    </p>
                    <p className="text-xs italic text-stone-500 font-serif">
                      {course.pairing}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Course 07: Finale Service (Full Width) */}
            <div className="py-8 border-b border-stone-100">
              {(() => {
                const finale = tastingMenuCourses[6];
                return (
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {finale.image && (
                        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl overflow-hidden bg-stone-100 border border-stone-200/60">
                          <img src={finale.image} alt={finale.name} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div>
                        <div className="flex items-baseline gap-3 mb-1">
                          <span className="w-6 h-6 rounded-full bg-[#C25E37] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                            {finale.num}
                          </span>
                          <h3 className="font-serif text-lg sm:text-xl font-normal text-stone-900">
                            {finale.name}
                          </h3>
                          <span className="text-[11px] uppercase tracking-wider text-[#C25E37] font-semibold">
                            {finale.service}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-1.5">
                          {finale.desc}
                        </p>
                        <p className="text-xs italic text-stone-500 font-serif">
                          {finale.pairing}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Footer of Tasting Experience */}
            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <span className="text-stone-500">
                *Plant-based and pescatarian tasting repertoire available with 24 hours advance notice.
              </span>
              <button
                onClick={() => handleOrderAdd("Chef's Seven-Course Repertoire")}
                className="inline-flex items-center justify-center bg-[#182322] hover:bg-[#C25E37] text-white font-medium px-6 py-2.5 rounded-full transition-colors cursor-pointer shadow-sm self-start sm:self-auto"
              >
                Book Tasting Experience
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 3: HEARTH & IRON (Mains & Hearth Fire)              */}
        {/* ============================================================ */}
        <section id="mains-hearth" className="scroll-mt-36">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C25E37] mb-2">
                HEARTH & IRON
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-normal text-stone-900 tracking-tight mb-2">
                Mains & Hearth Fire
              </h2>
              <p className="text-sm sm:text-base text-stone-600">
                Cooked over California almond wood, almond embers, and seasoned Japanese binchotan.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-stone-600 bg-stone-200/50 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
              <span className="text-amber-700">🔥</span>
              <span>Oak-Fired Hearth Kitchen</span>
            </div>
          </div>

          {/* 2x2 Grid of Mains: Every dish now features full food photography */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hearthMains.map((main) => (
              <article
                key={main.id}
                className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.05)] hover:shadow-[0_12px_28px_-6px_rgba(28,25,23,0.1)] transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Top Food Image */}
                {main.image && (
                  <div className="w-full aspect-[16/9] overflow-hidden bg-stone-100">
                    <img
                      src={main.image}
                      alt={main.name}
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                )}

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Badge and Price */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span
                        className={`text-[11px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full border ${getBadgeStyle(
                          main.badgeType
                        )}`}
                      >
                        {main.badge}
                      </span>
                      <span className="font-serif text-2xl font-normal text-stone-900">
                        {main.price}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-xl sm:text-[22px] font-normal text-stone-900 mb-2 leading-snug">
                      {main.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-stone-600 leading-relaxed mb-4">
                      {main.desc}
                    </p>

                    {/* Pill Tags */}
                    {main.tags && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {main.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-medium bg-stone-100 text-stone-600 px-2.5 py-0.5 rounded-full border border-stone-200/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom Bar: Recommendation + Order Button */}
                  <div className="pt-5 border-t border-stone-100 flex items-center justify-between gap-3 text-xs">
                    <span className="text-stone-500 italic font-serif truncate">
                      {main.pairing}
                    </span>
                    <button
                      onClick={() => handleOrderAdd(main.name)}
                      className="shrink-0 bg-[#182322] hover:bg-[#C25E37] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer shadow-sm"
                    >
                      Order Entrée
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Menu;
