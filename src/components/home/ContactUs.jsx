import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      return;
    }

    setIsSubmitting(true);
    setIsSubmitted(false);

    try {
      const response = await fetch('http://localhost:4000/api/messages/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSubmitted(true);
        setToastMessage('Thank you! Your message has been received');
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: ''
        });
      } else {
        setToastMessage(result.message || 'Failed to send message. Please try again.');
      }
    } catch {
      setToastMessage('Unable to connect to the server. Please try again later.');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setToastMessage('');
      }, 5000);
    }
  };

  return (
    <section id="contact-us" className="w-full bg-[#FAF7F2] text-stone-900 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-stone-300/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#182322] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-stone-700 font-sans text-sm animate-fade-in">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C25E37]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#C25E37] font-sans mb-3">
            GET IN TOUCH
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-stone-900 tracking-tight leading-[1.15]">
            Contact Our Concierge
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
            Have questions about private dining, dietary accommodations, or special celebrations? Send us a message and our hospitality team will gladly assist you.
          </p>
        </div>

        {/* Two-Column Grid: Info & Details on Left, Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* ============================================================ */}
          {/* Left Column: Direct Inquiries & Dining Room Information     */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-[0_4px_24px_-4px_rgba(28,25,23,0.06)] flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C25E37]" />
                <h3 className="font-serif text-2xl font-normal text-[#182322]">
                  Brio Dining Atelier
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans mb-8">
                Located in San Francisco's historic Jackson Square. Dedicated to artisanal hearth gastronomy, living soil sourcing, and warm California hospitality.
              </p>

              {/* Contact Information List */}
              <div className="space-y-6 font-sans text-xs sm:text-sm border-t border-stone-100 pt-6">
                
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-center shrink-0 text-[#C25E37]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-semibold text-stone-900">Atelier Address</span>
                    <span className="text-stone-500 leading-relaxed">
                      742 Montgomery Street, Financial District<br />
                      San Francisco, CA 94111
                    </span>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-center shrink-0 text-[#C25E37]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-semibold text-stone-900">Direct Telephone</span>
                    <a href="tel:+14158903420" className="text-stone-500 hover:text-[#C25E37] transition-colors">
                      (415) 890-3420
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-center shrink-0 text-[#C25E37]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-semibold text-stone-900">Electronic Mail</span>
                    <a href="mailto:concierge@brio-dining.com" className="text-stone-500 hover:text-[#C25E37] transition-colors">
                      concierge@brio-dining.com
                    </a>
                  </div>
                </div>

                {/* Service Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-center shrink-0 text-[#C25E37]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-semibold text-stone-900">Service Hours</span>
                    <span className="text-stone-500 leading-relaxed">
                      Tue – Sat: 5:00 PM – 10:30 PM<br />
                      Sun: 4:30 PM – 9:30 PM • Mon: Farm Visits
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Response Time Guarantee Pill */}
            <div className="mt-8 pt-6 border-t border-stone-100 flex items-center gap-2 text-xs text-stone-500 font-sans">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Concierge desk responds within 2-4 hours</span>
            </div>
          </div>

          {/* ============================================================ */}
          {/* Right Column: Interactive Contact Us Form                    */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/90 shadow-[0_4px_24px_-4px_rgba(28,25,23,0.06)]">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 mb-2">
              Send a Message
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 font-sans mb-8">
              Fill in your details below and our reservations concierge will personally get back to you.
            </p>

            {isSubmitted && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 font-sans text-xs sm:text-sm flex items-center gap-3 animate-fade-in">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
                <span>
                  Thank you! Your message has been sent successfully. We look forward to welcoming you.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 font-sans text-xs sm:text-sm">
              
              {/* Full Name Field */}
              <div>
                <label htmlFor="contact-name" className="block font-semibold text-stone-800 mb-2">
                  Full Name <span className="text-[#C25E37]">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alexander Hamilton"
                  className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37] focus:border-[#C25E37] transition-all"
                />
              </div>

              {/* Two-column Row: Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone Number Field */}
                <div>
                  <label htmlFor="contact-phone" className="block font-semibold text-stone-800 mb-2">
                    Phone Number <span className="text-[#C25E37]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. (415) 555-0199"
                    className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37] focus:border-[#C25E37] transition-all"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="contact-email" className="block font-semibold text-stone-800 mb-2">
                    Email Address <span className="text-[#C25E37]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alexander@example.com"
                    className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37] focus:border-[#C25E37] transition-all"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="contact-message" className="block font-semibold text-stone-800 mb-2">
                  Message <span className="text-[#C25E37]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we make your visit memorable? Mention private dining, celebration details, or dietary preferences..."
                  className="w-full bg-[#FAF7F2] border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#C25E37] focus:border-[#C25E37] transition-all leading-relaxed"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#182322] hover:bg-[#C25E37] text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 cursor-pointer shadow-sm disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <span>→</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactUs;

