import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3500);
    }
  };

  const footerLinks = [
    { name: 'Sourcing Standards', path: '#' },
    { name: 'Regenerative Farms', path: '#' },
    { name: 'Weekly Menu', path: '/menu', isHighlighted: true },
    { name: 'Culinary Team', path: '/about' },
    { name: 'Packaging & Recycling', path: '#' },
    { name: 'Terms of Gastronomy', path: '#' },
    { name: 'Privacy Policy', path: '#' },
  ];

  return (
    <footer className="w-full bg-[#f8f6f0] text-stone-800 font-sans border-t border-stone-200/70 pt-16 pb-12 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* 1. Top Section (3-Column Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 pb-12">
          
          {/* Column 1: Brand & Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#a34828] inline-block shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#0d2217] tracking-tight">
                Céleste Kitchen
              </h2>
            </div>
            
            <p className="text-sm text-gray-600 leading-relaxed max-w-sm mb-6">
              Michelin-standard gastronomy engineered around regional soil recovery, heirloom seeds, and coastal biodynamics.
            </p>

            <address className="not-italic text-xs text-gray-500 leading-relaxed space-y-1">
              <p>742 Montgomery Street, Financial District</p>
              <p>San Francisco, CA 94111 • (415) 890-3420</p>
            </address>
          </div>

          {/* Column 2: Hours & Location */}
          <div className="flex flex-col space-y-6">
            <div>
              <h3 className="font-semibold text-sm text-[#0d2217] mb-2">
                Dinner Service
              </h3>
              <div className="text-xs text-gray-600 leading-relaxed space-y-1">
                <p>Tuesday – Saturday: 5:00 PM – 10:30 PM</p>
                <p>Sunday: 4:30 PM – 9:30 PM</p>
                <p>Monday: Closed for farm visits</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sm text-[#0d2217] mb-1.5">
                The Hearth Lounge
              </h3>
              <p className="text-xs text-gray-600">
                Walk-ins accepted from 4:30 PM
              </p>
            </div>
          </div>

          {/* Column 3: Newsletter */}
          <div className="flex flex-col">
            <h3 className="font-semibold text-sm text-[#0d2217] mb-2">
              Seasonal Gazette
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed mb-4 max-w-sm">
              Receive monthly menu release dates, farm partner journal notes, and rare cellar allotments.
            </p>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-white border border-stone-300 text-xs text-stone-800 placeholder-stone-400 px-3.5 py-2.5 rounded-md focus:outline-none focus:ring-1 focus:ring-[#0a2517] focus:border-[#0a2517] transition-all"
              />
              <button
                type="submit"
                className="bg-[#0a2517] hover:bg-[#133a25] text-white text-xs font-medium px-5 py-2.5 rounded-md transition-colors cursor-pointer shrink-0"
              >
                {subscribed ? 'Joined' : 'Join'}
              </button>
            </form>
            {subscribed && (
              <span className="text-[11px] text-emerald-800 font-medium mt-2 animate-fade-in">
                Thank you for subscribing to our Seasonal Gazette.
              </span>
            )}
          </div>

        </div>

        {/* 2. Middle Section (Footer Navigation Links) */}
        <div className="pt-8 pb-8 border-t border-stone-200/60">
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  {link.path.startsWith('/') ? (
                    <Link
                      to={link.path}
                      className={`text-sm transition-colors ${
                        link.isHighlighted
                          ? 'font-semibold text-stone-900 hover:text-[#a34828]'
                          : 'text-gray-700 hover:text-stone-900'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.path}
                      className={`text-sm transition-colors ${
                        link.isHighlighted
                          ? 'font-semibold text-stone-900 hover:text-[#a34828]'
                          : 'text-gray-700 hover:text-stone-900'
                      }`}
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* 3. Bottom Section (Copyright & Meta) */}
        <div className="pt-6 border-t border-stone-200/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-500 font-medium">
          <p>
            © 2024 Céleste Kitchen Inc. Regenerative Gastronomy. All rights reserved.
          </p>
          <p className="tracking-wide">
            San Francisco • Napa Valley Atelier
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
