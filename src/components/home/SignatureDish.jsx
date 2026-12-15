import React from 'react';
import { Link } from 'react-router-dom';
import { specialCategories } from '../../data/specialCategories';

/**
 * Reusable card component for a special dish category
 */
const SpecialCategoryCard = ({ category }) => {
  return (
    <article className="group relative flex flex-col h-full bg-white rounded-2xl border border-stone-200/80 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.06)] hover:shadow-[0_16px_32px_-6px_rgba(28,25,23,0.12)] hover:border-stone-300 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden motion-reduce:hover:transform-none motion-reduce:transition-none focus-within:ring-2 focus-within:ring-[#C25E37] focus-within:ring-offset-2">
      {/* Category Image Container */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={category.image}
          alt={category.alt || `${category.title} dishes`}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out motion-reduce:group-hover:scale-100"
          onError={(e) => {
            // Graceful fallback image if local asset fails
            e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Dish Count Badge */}
        <span 
          className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-stone-800 text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-full shadow-sm border border-stone-200/70 font-sans pointer-events-none"
          aria-label={`${category.dishCount} available dishes in this category`}
        >
          {category.badge || `${category.dishCount} Dishes`}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-serif text-xl sm:text-[22px] font-normal text-stone-900 tracking-tight group-hover:text-[#C25E37] transition-colors duration-300 mb-2 leading-snug">
            {category.title}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed">
            {category.description}
          </p>
        </div>

        {/* Bottom Action Link */}
        <div className="pt-4 mt-auto border-t border-stone-100/80">
          <Link
            to={category.slug}
            aria-label={`View ${category.title} category with ${category.dishCount} dishes`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#C25E37] hover:text-[#9C3E1B] transition-colors duration-200 font-sans focus:outline-none focus-visible:underline"
          >
            <span>View category</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
};

/**
 * Signature Dish Categories Section
 */
const SignatureDish = () => {
  return (
    <section 
      id="signature-dishes"
      aria-labelledby="signature-dishes-heading"
      className="w-full bg-[#FAF7F2] text-stone-900 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 border-t border-stone-300/40"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header: Eyebrow + Heading (Left) and Supporting Text (Right) */}
        <header className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-14 lg:mb-16">
          <div className="max-w-xl">
            <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#C25E37] font-sans mb-3">
              BRIO SIGNATURE COLLECTION
            </span>
            <h2 
              id="signature-dishes-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-stone-900 tracking-tight leading-[1.15]"
            >
              Explore Our Signature Dishes
            </h2>
          </div>

          <div className="lg:max-w-md lg:text-right">
            <p className="font-sans text-sm sm:text-base text-stone-600 leading-relaxed">
              Discover handcrafted favourites, timeless recipes and chef-curated flavours made to turn every meal into an experience.
            </p>
          </div>
        </header>

        {/* Five Category Cards Grid */}
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6 items-stretch"
          role="region"
          aria-label="Signature Food Categories"
        >
          {specialCategories.map((category) => (
            <SpecialCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureDish;