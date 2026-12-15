import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('brio_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const isSignup = mode === 'signup';

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setSuccessMessage('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSignOut = () => {
    localStorage.removeItem('brio_user');
    setCurrentUser(null);
    setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    if ((isSignup && !formData.name.trim()) || !emailValid || !formData.password) {
      setSuccessMessage('');
      setError('Please fill in all required fields with a valid email.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSuccessMessage('');

    const url = isSignup
      ? 'http://localhost:4000/api/accounts/register'
      : 'http://localhost:4000/api/accounts/login';

    const payload = isSignup
      ? { name: formData.name.trim(), email: formData.email.trim(), password: formData.password }
      : { email: formData.email.trim(), password: formData.password };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuccessMessage(result.message);
        if (result.user) {
          setCurrentUser(result.user);
          localStorage.setItem('brio_user', JSON.stringify(result.user));
        }
        setFormData({ name: '', email: '', password: '' });
      } else {
        setError(result.message || 'Authentication failed. Please try again.');
      }
    } catch {
      setError('Unable to connect to the server. Make sure backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF9F4] text-[#1C1C19] font-['Instrument_Sans',sans-serif] antialiased">
      {/* Top Site Header */}
      <header className="border-b border-[#DFBFB8] bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <Link to="/" className="inline-flex items-center gap-2 text-[#1C1C19]">
            <span className="material-symbols-outlined text-[#972A11]" style={{ fontSize: '24px' }}>
              skillet
            </span>
            <span className="font-['Playfair_Display',serif] text-[22px] font-semibold tracking-tight">
              Brio
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-6 text-sm font-semibold">
            <Link to="/" className="text-[#58413C] hover:text-[#1C1C19] transition-colors">
              Home
            </Link>
            <Link to="/menu" className="text-[#58413C] hover:text-[#1C1C19] transition-colors">
              Menu
            </Link>
            <Link to="/about" className="hidden sm:inline-block text-[#58413C] hover:text-[#1C1C19] transition-colors">
              About
            </Link>
            <Link
              to="/profile"
              aria-current="page"
              className="inline-flex items-center gap-1 px-3 sm:px-4 py-1 rounded-full bg-[#FDDBD4] text-[#58413C]"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                person
              </span>
              <span>Profile</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 sm:py-12 flex flex-col gap-8">
        {/* Page Title */}
        <section className="flex flex-col gap-1 max-w-prose">
          <h1 className="font-['Playfair_Display',serif] text-[28px] sm:text-[36px] font-semibold text-[#1C1C19]">
            Your Brio kitchen profile
          </h1>
          <p className="text-base text-[#58413C]">
            Sign in to sync your saved recipes, dietary preferences, and small-batch pantry orders.
          </p>
        </section>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Sign In / Create Account Card */}
          <section className="lg:col-span-7">
            <article className="w-full rounded-lg bg-white border border-[#DFBFB8] p-6 sm:p-8 flex flex-col gap-6">
              {/* Mode Tabs */}
              <div role="tablist" aria-label="Account access" className="grid grid-cols-2 p-1 rounded bg-[#F0EDE9] border border-[#DFBFB8]">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isSignup}
                  onClick={() => switchMode('signin')}
                  className={`py-2 px-4 rounded-sm text-sm font-semibold transition-colors cursor-pointer ${
                    !isSignup ? 'bg-white text-[#1C1C19]' : 'text-[#58413C] hover:text-[#1C1C19]'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSignup}
                  onClick={() => switchMode('signup')}
                  className={`py-2 px-4 rounded-sm text-sm font-semibold transition-colors cursor-pointer ${
                    isSignup ? 'bg-white text-[#1C1C19]' : 'text-[#58413C] hover:text-[#1C1C19]'
                  }`}
                >
                  Create account
                </button>
              </div>

              {/* Feedback Banners */}
              {successMessage && (
                <div role="status" className="rounded bg-[#C5E9C5] text-[#4A6A4D] px-4 py-2 flex items-center gap-2 text-xs">
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                    check_circle
                  </span>
                  <span>{successMessage}</span>
                </div>
              )}

              {error && (
                <p role="alert" className="rounded bg-[#FFDAD6] text-[#93000A] px-4 py-2 text-xs">
                  {error}
                </p>
              )}

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                {isSignup && (
                  <div>
                    <label className="block text-xs font-medium mb-1">Full name</label>
                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Claire Moreau"
                      className="w-full min-h-[44px] px-4 py-2 rounded bg-white border border-[#DFBFB8] text-sm focus:outline-none focus:border-[#972A11]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium mb-1">Email address</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="claire@kitchenmail.com"
                    className="w-full min-h-[44px] px-4 py-2 rounded bg-white border border-[#DFBFB8] text-sm focus:outline-none focus:border-[#972A11]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">Password</label>
                  <div className="relative flex items-center">
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="w-full min-h-[44px] pl-4 pr-11 py-2 rounded bg-white border border-[#DFBFB8] text-sm focus:outline-none focus:border-[#972A11]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2 text-[#58413C] hover:text-[#1C1C19] cursor-pointer"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                  {isSignup && (
                    <p className="mt-1 text-[11px] text-[#58413C]">
                      Use 8–20 chars with uppercase, lowercase, number, and symbol (@$!%*?&amp;).
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[44px] px-6 py-2 rounded bg-[#972A11] hover:bg-[#B84227] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting
                    ? 'Please wait...'
                    : isSignup
                      ? 'Create Brio account'
                      : 'Sign in to profile'}
                </button>
              </form>

              <div className="flex items-center gap-4 text-xs text-[#58413C]">
                <div className="h-px flex-1 bg-[#DFBFB8]" />
                <span>or</span>
                <div className="h-px flex-1 bg-[#DFBFB8]" />
              </div>

              {/* Social Sign-In Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] rounded bg-white border border-[#DFBFB8] hover:bg-[#F6F3EE] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] rounded bg-white border border-[#DFBFB8] hover:bg-[#F6F3EE] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M17.05 20.28c-.98.95-2.05.8-3.08.35c-1.09-.46-2.09-.48-3.24 0c-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8c1.18-.24 2.31-.93 3.57-.84c1.51.12 2.65.72 3.4 1.8c-3.12 1.87-2.38 5.98.48 7.13c-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25c.29 2.58-2.34 4.5-3.74 4.25Z"
                    />
                  </svg>
                  <span>Apple</span>
                </button>
              </div>
            </article>
          </section>

          {/* Right Column: Member Kitchen Profile Summary */}
          <aside className="lg:col-span-5">
            <article className="w-full rounded-lg bg-[#F6F3EE] border border-[#DFBFB8] p-6 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrAM_JMNdwobXoy_0k3MFY4PVb9nSwSjN4-U6YBouvwI9K0GaHuz2p0Lv28PwZQBID7zOJP0GSbMKi40Afy0OFe3iozFLlynNmIsYd_VX3uf6rRytlN4NVAYduF8oDcjvlUHm8wQoYLPD9EQF3pLY9_n1zhfVLriipxijze5tUttCXjgK7V-VYWsy0mF9ikNzeBnGZ2IT9mdK6WAS2C9ag4PIa2zaRZ8xHjjrEXrYoh7cpHJq6md8w"
                  alt="Claire Moreau in a sunlit kitchen"
                  className="w-16 h-16 rounded-full object-cover border border-[#DFBFB8] shrink-0"
                />
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <span className="text-xl font-semibold text-[#1C1C19] truncate">
                    {currentUser ? currentUser.name : 'Claire Moreau'}
                  </span>
                  <span className="font-mono text-xs text-[#58413C] truncate">
                    {currentUser ? currentUser.email : '@claire.kitchen'}
                  </span>
                </div>
                {currentUser && (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="text-xs font-semibold text-[#972A11] hover:underline cursor-pointer shrink-0"
                  >
                    Sign out
                  </button>
                )}
              </div>

              <p className="text-sm text-[#58413C]">
                Home baker &amp; seasonal cook in Portland. Collecting sourdough formulas and late-harvest vegetable tarts.
              </p>

              {/* Kitchen Preferences */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium text-[#1C1C19]">Kitchen preferences</span>
                <div className="flex flex-wrap gap-2">
                  {['Sourdough', 'Vegetarian', 'Seasonal Pantry'].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1 rounded-full bg-white border border-[#DFBFB8] text-xs font-medium text-[#1C1C19]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#DFBFB8]">
                <div className="flex flex-col gap-1">
                  <span className="font-['Playfair_Display',serif] text-[22px] font-semibold tabular-nums">
                    24
                  </span>
                  <span className="text-xs text-[#58413C]">Saved recipes</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-['Playfair_Display',serif] text-[22px] font-semibold tabular-nums">
                    3
                  </span>
                  <span className="text-xs text-[#58413C]">Pantry orders</span>
                </div>
              </div>

              {/* Recently Saved */}
              <div className="rounded bg-white border border-[#DFBFB8] p-2 flex items-center gap-4">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrC9EfGhB4d4A9_FqIwn5oS2IaX_67v35GJBczrpab3ekOmKHzEl4z3hh4W9sPAOneNwCG6rFZQrNOe3pAdiWwKYLEfTky0-6La5Zdu8CLgK8uyPIi3PFfVVe_WawkER2iZwYuDHT5XedSLvWQanpFxQy8GOBNE8pxVYUrdvebLLef-wmqQOZek3JdGJwK-mYAA1ywLR8dJUs0wHzIzZnwL3Xxsmwi_xtqYZIwL7UvSIaqkafZJ0SGH9mENUBOEOAg"
                  alt="Heirloom tomato tart"
                  className="w-14 h-14 rounded-sm object-cover shrink-0"
                />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-[11px] font-medium text-[#466649] uppercase tracking-wider">
                    Recently saved
                  </span>
                  <span className="text-base font-semibold text-[#1C1C19]">
                    Heirloom tomato tart
                  </span>
                </div>
              </div>
            </article>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Profile;
