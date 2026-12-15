import React from 'react';
import { Link } from 'react-router-dom';
import AboutHero from '../components/about/AboutHero';
import Footer from '../components/home/footer/Footer';

const brigadeMembers = [
  {
    name: 'Nicolas Vane',
    role: 'Chef Patron & Founder',
    origin: 'Menton & San Francisco',
    bio: 'Two decades at three-star Michelin establishments across Provence and California. Nicolas directs the Montgomery hearth with an unwavering commitment to regenerative microbiology.'
  },
  {
    name: 'Elena Rostova',
    role: 'Head of Hearth & Sous Chef',
    origin: 'Sonoma Valley',
    bio: 'Specialist in binchotan wood-combustion and open-fire foraging. Elena leads daily liaison with our fourteen Sonoma and Marin micro-farm partners.'
  },
  {
    name: 'Marcus Thorne',
    role: 'Director of Biodynamics & Cellar',
    origin: 'Napa & Burgundy',
    bio: 'Master Sommelier specializing in low-intervention, lunar-calendar viniculture and closed-loop kitchen composting.'
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 font-sans flex flex-col">
      {/* Top Header / Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 hover:text-[#a34828] transition-colors">
              Brio
            </Link>
            <div className="hidden sm:block h-4 w-px bg-stone-300" />
            <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#a34828]">
              Céleste Kitchen Atelier
            </span>
          </div>

          <nav className="flex items-center gap-6 text-xs sm:text-sm font-medium text-stone-700">
            <Link to="/" className="hover:text-stone-900 transition-colors">Home</Link>
            <Link to="/about" className="text-[#a34828] font-semibold">About</Link>
            <Link to="/menu" className="hover:text-stone-900 transition-colors">Menu</Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 border border-stone-300 rounded-full px-3.5 py-1.5 transition-colors"
            >
              <span>←</span>
              <span>Home</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* About Hero Section */}
        <AboutHero />

        {/* Brigade Section */}
        <section id="brigade-section" className="py-20 px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#a34828] mb-2">
              THE BRIGADE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0d2217] font-normal mb-4">
              Artisans of the Hearth
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Every evening service at 742 Montgomery Street represents the synchrony of farmers, foragers, and culinary craftsmen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brigadeMembers.map((member) => (
              <div 
                key={member.name}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/90 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.05)] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#a34828] block mb-1">
                    {member.role}
                  </span>
                  <h3 className="font-serif text-2xl text-[#0d2217] font-normal mb-1">
                    {member.name}
                  </h3>
                  <span className="text-xs text-stone-400 block mb-4">
                    {member.origin}
                  </span>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Soil & Carbon Charter Highlight */}
        <section id="charter" className="bg-white border-y border-stone-200 py-16 px-4 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a34828] block mb-3">
              OUR PLEDGE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#0d2217] font-normal mb-4">
              The Living Soil & Carbon Charter
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-6">
              Every gram of organic matter utilized at Céleste Kitchen is tracked from regenerative seed planting through closed-loop vermicomposting, ensuring zero landfill waste and certified carbon-negative dining.
            </p>
            <div className="inline-flex items-center gap-3 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>Certified Biodynamic Gastronomy • Demeter Standards</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
