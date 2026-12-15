import React, { useState } from 'react';

const initialReviews = [
  {
    id: 'rev-1',
    author: 'Julian Vance',
    role: 'Lead Dining Critic, SF Chronicle',
    badge: 'Critic Acclaim',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
    rating: 5,
    date: 'October 2024',
    title: 'A triumphant masterclass in California hearth fire',
    comment:
      'The Bodega Bay hamachi crudo and almond-wood roasted duck are a pure masterclass in California terroir. Balanced, bold, and free of pretension — truly one of Montgomery Street’s finest dining rooms.',
    dish: 'Dry-Aged Sonoma Duck & Hamachi'
  },
  {
    id: 'rev-2',
    author: 'Michelin Guide Inspector',
    role: 'California Selection 2024',
    badge: 'Michelin Inspector',
    badgeColor: 'bg-red-50 text-red-800 border-red-200',
    rating: 5,
    date: 'September 2024',
    title: 'Exemplary biodynamics meet three-star precision',
    comment:
      'Precision hearth cooking paired with extraordinary low-intervention cellar selections. Every course in the seven-service repertoire tells an authentic story of northern living soil.',
    dish: 'Seven-Course Tasting Repertoire'
  },
  {
    id: 'rev-3',
    author: 'Eleanor & Thomas Vance',
    role: 'Verified Diners • Table 12',
    badge: 'Anniversary Dinner',
    badgeColor: 'bg-stone-100 text-stone-700 border-stone-200',
    rating: 5,
    date: 'November 2024',
    title: 'The hand-spun truffle pasta was utterly transcendent',
    comment:
      'We celebrated our 10th anniversary with the tasting menu. The hand-spun truffle pasta and Miyazaki wagyu left us speechless. The hospitality and ambient warmth are simply unmatched in the city.',
    dish: 'Truffle Tagliatelle & Wagyu'
  },
  {
    id: 'rev-4',
    author: 'Dr. Marcus Sterling',
    role: 'Verified Diner • Napa Valley',
    badge: 'Cellar Patron',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    rating: 5,
    date: 'October 2024',
    title: 'The finest low-intervention pairing in Northern California',
    comment:
      'The sommelier’s pairings are nothing short of poetic. The way the Vouvray cuts through the crudo and the Barolo balances the wood-fired duck was absolute perfection. A rare culinary gem.',
    dish: 'Sommelier Reserve Pairing'
  },
  {
    id: 'rev-5',
    author: 'Camila Rodriguez',
    role: 'Verified Diner • Hearth Counter',
    badge: 'Chef Counter',
    badgeColor: 'bg-stone-100 text-stone-700 border-stone-200',
    rating: 5,
    date: 'November 2024',
    title: 'Intimate, aromatic, and breathtakingly delicious',
    comment:
      'Watching Chef Elena and the brigade work the binchotan embers right in front of us was mesmerizing. The Meyer lemon mille-feuille alone was worth the visit — delicate, tart, and ethereal.',
    dish: 'Meyer Lemon Mille-Feuille'
  },
  {
    id: 'rev-6',
    author: 'James C. Harrington',
    role: 'Verified Diner • Private Salon',
    badge: 'Private Gathering',
    badgeColor: 'bg-stone-100 text-stone-700 border-stone-200',
    rating: 5,
    date: 'October 2024',
    title: 'Every single plate exceeded our highest expectations',
    comment:
      'Hosted an intimate celebration for ten guests here. From the Point Reyes oysters on ice to the warm molten dark chocolate soufflé, every guest was floored. Impeccable service and pacing.',
    dish: 'Oysters & Valrhona Soufflé'
  }
];

const CustomerReviews = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [filterRating, setFilterRating] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    role: 'Verified Diner',
    rating: 5,
    title: '',
    comment: '',
    dish: ''
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim() || !formData.title.trim()) {
      return;
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      author: formData.name.trim(),
      role: formData.role || 'Verified Diner',
      badge: 'Community Guest',
      badgeColor: 'bg-stone-100 text-stone-700 border-stone-200',
      rating: Number(formData.rating),
      date: 'Just Now',
      title: formData.title.trim(),
      comment: formData.comment.trim(),
      dish: formData.dish.trim() || 'Hearth Selection'
    };

    setReviews([newReview, ...reviews]);
    setShowModal(false);
    setFormData({
      name: '',
      role: 'Verified Diner',
      rating: 5,
      title: '',
      comment: '',
      dish: ''
    });

    setToastMessage('Thank you! Your dining review has been posted.');
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const filteredReviews = filterRating === 'All'
    ? reviews
    : reviews.filter(r => r.rating === Number(filterRating));

  return (
    <section id="reviews-section" className="w-full bg-[#FAF7F2] text-stone-900 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-stone-300/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#182322] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-stone-700 font-sans text-sm animate-fade-in">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C25E37]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#C25E37] font-sans mb-3">
              ACCLAIM & GUEST IMPRESSIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-stone-900 tracking-tight leading-[1.15]">
              Stories from Our Dining Room
            </h2>
            <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
              Reflections from Michelin inspectors, local food critics, and our cherished evening guests at 742 Montgomery Street.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 bg-[#C25E37] hover:bg-[#9C3E1B] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer shadow-sm font-sans"
            >
              <span>+ Share Your Experience</span>
            </button>
          </div>
        </div>

        {/* Accolades & Aggregate Score Banner */}
        <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 mb-12 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.05)]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-stone-200">
            
            {/* Score Block */}
            <div className="flex items-center gap-4 pb-4 md:pb-0 md:pr-4">
              <span className="font-serif text-4xl sm:text-5xl font-normal text-[#182322]">
                4.9
              </span>
              <div>
                <div className="flex text-amber-500 text-base">
                  ★★★★★
                </div>
                <span className="text-xs text-stone-500 font-sans block mt-0.5">
                  Based on 1,420+ guest reviews
                </span>
              </div>
            </div>

            {/* Accolade 1 */}
            <div className="pt-4 md:pt-0 md:px-6">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#C25E37] font-sans">
                MICHELIN GUIDE
              </span>
              <span className="font-serif text-lg text-stone-900 block mt-0.5">
                Recommended Selection
              </span>
              <span className="text-xs text-stone-500 font-sans">
                California 2024 Guide
              </span>
            </div>

            {/* Accolade 2 */}
            <div className="pt-4 md:pt-0 md:px-6">
              <span className="block text-xs font-bold uppercase tracking-wider text-stone-700 font-sans">
                SF CHRONICLE
              </span>
              <span className="font-serif text-lg text-stone-900 block mt-0.5">
                Top 100 Bay Area Dining
              </span>
              <span className="text-xs text-stone-500 font-sans">
                Living Soil & Hearth Cuisine
              </span>
            </div>

            {/* Accolade 3 */}
            <div className="pt-4 md:pt-0 md:pl-6">
              <span className="block text-xs font-bold uppercase tracking-wider text-emerald-800 font-sans">
                DEMETER CERTIFIED
              </span>
              <span className="font-serif text-lg text-stone-900 block mt-0.5">
                Carbon-Negative Dining
              </span>
              <span className="text-xs text-stone-500 font-sans">
                100% Closed-Loop Composting
              </span>
            </div>

          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 text-xs font-sans no-scrollbar">
          {['All', '5'].map((r) => (
            <button
              key={r}
              onClick={() => setFilterRating(r)}
              className={`px-4 py-1.5 rounded-full whitespace-nowrap transition-all duration-200 cursor-pointer font-medium ${
                filterRating === r
                  ? 'bg-[#182322] text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-stone-200/80 hover:bg-stone-100'
              }`}
            >
              {r === 'All' ? 'All Reviews' : '5-Star Reviews ★'}
            </button>
          ))}
        </div>

        {/* Reviews Grid (3 columns on large screens) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/90 shadow-[0_4px_20px_-4px_rgba(28,25,23,0.05)] hover:shadow-[0_12px_28px_-6px_rgba(28,25,23,0.1)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header: Rating & Badge */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex text-amber-500 text-sm tracking-wider">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <span
                    className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border font-sans ${rev.badgeColor}`}
                  >
                    {rev.badge}
                  </span>
                </div>

                {/* Review Title */}
                <h3 className="font-serif text-lg font-medium text-stone-900 leading-snug mb-2">
                  “{rev.title}”
                </h3>

                {/* Review Body */}
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans mb-4">
                  {rev.comment}
                </p>

                {/* Highlighted Dish Pill */}
                {rev.dish && (
                  <div className="inline-flex items-center gap-1.5 bg-[#FAF7F2] border border-stone-200/80 rounded-lg px-2.5 py-1 text-[11px] text-stone-700 font-sans mb-4">
                    <span className="text-[#C25E37]">🍽️</span>
                    <span className="font-medium text-stone-800">{rev.dish}</span>
                  </div>
                )}
              </div>

              {/* Author & Date Footer */}
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-sans">
                <div>
                  <h4 className="font-semibold text-stone-900 leading-tight">
                    {rev.author}
                  </h4>
                  <span className="text-[11px] text-stone-400">
                    {rev.role}
                  </span>
                </div>
                <span className="text-[11px] text-stone-400">
                  {rev.date}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* ============================================================ */}
        {/* Write a Review Modal                                         */}
        {/* ============================================================ */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setShowModal(false)}
          >
            <div
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 relative animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-5 right-5 text-stone-400 hover:text-stone-900 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer text-lg"
              >
                ✕
              </button>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C25E37] font-sans block mb-1">
                GUEST IMPRESSIONS
              </span>
              <h3 className="font-serif text-2xl font-normal text-stone-900 mb-2">
                Share Your Dining Experience
              </h3>
              <p className="text-xs text-stone-500 font-sans mb-6">
                Your feedback helps us continuously refine our seasonal repertoire and hearth service.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-4 font-sans text-xs">
                {/* Name */}
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Your Name / Display Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Michael R."
                    className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37]"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Rating (Stars)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className={`text-2xl transition-colors ${
                          star <= formData.rating ? 'text-amber-500' : 'text-stone-300'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                    <span className="text-stone-500 ml-2 font-medium">
                      {formData.rating} of 5 Stars
                    </span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Headline / Summary *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Unforgettable evening by the open hearth"
                    className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37]"
                  />
                </div>

                {/* Favorite Dish */}
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Favorite Dish / Order (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.dish}
                    onChange={(e) => setFormData({ ...formData, dish: e.target.value })}
                    placeholder="e.g. Sonoma Duck Breast or Truffle Pasta"
                    className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37]"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Detailed Review *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    placeholder="Tell us about the flavors, atmosphere, wine pairing, or service..."
                    className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37]"
                  />
                </div>

                {/* Actions */}
                <div className="pt-2 flex items-center gap-3 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-600 hover:bg-stone-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#C25E37] hover:bg-[#9C3E1B] text-white font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default CustomerReviews;

