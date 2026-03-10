import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { BUSINESS, SITE } from '../businessConfig';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const onHome = location.pathname === '/';

  // Build nav items based on multiPage mode
  const sectionPrefix = SITE.multiPage && !onHome ? '/' : '';
  const navItems = [
    { label: 'Services', href: `${sectionPrefix}#services` },
    { label: 'Reviews', href: `${sectionPrefix}#reviews` },
    { label: 'FAQ', href: `${sectionPrefix}#faq` },
    { label: 'Blog', href: `${sectionPrefix}#blog` },
    ...(SITE.multiPage && SITE.pages.about ? [{ label: 'About', href: '/about' }] : []),
    ...(SITE.multiPage && SITE.pages.contact ? [{ label: 'Contact', href: '/contact' }] : [{ label: 'Contact', href: '#contact' }]),
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-200/50 py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo — falls back to business name text if no logo file is set */}
        <div className="flex items-center">
          <a href="/" className="flex items-center cursor-pointer">
            {(isScrolled ? BUSINESS.logoDark : BUSINESS.logoLight) ? (
              <img
                src={isScrolled ? BUSINESS.logoDark : BUSINESS.logoLight}
                alt={BUSINESS.name}
                className="h-16 w-auto object-contain transition-all duration-300"
              />
            ) : (
              <span className={`font-bebas text-2xl tracking-wide transition-colors duration-300 ${isScrolled ? 'text-blue-700' : 'text-white drop-shadow-lg'
                }`}>
                {BUSINESS.name}
              </span>
            )}
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 font-semibold text-xs tracking-wide">
          {navItems.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={`cursor-pointer hover:text-blue-500 transition-colors duration-200 relative group ${isScrolled ? 'text-slate-700' : 'text-white/90'}`}
            >
              {label.toUpperCase()}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-200"></span>
            </a>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {/* Phone */}
          <a
            href={`tel:${BUSINESS.phoneDial}`}
            className={`cursor-pointer hidden xl:flex items-center gap-1.5 text-xs font-bold transition-colors duration-200 ${isScrolled ? 'text-blue-700 hover:text-blue-900' : 'text-white hover:text-blue-300'}`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
            {BUSINESS.phone}
          </a>

          {/* Account dropdown */}
          <div className="relative" ref={accountRef}>
            <button
              onClick={() => setAccountOpen(!accountOpen)}
              className={`cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-xs border transition-all duration-200 ${isScrolled
                ? accountOpen
                  ? 'bg-slate-100 border-slate-300 text-slate-900'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-100 hover:border-slate-400 hover:text-slate-900'
                : accountOpen
                  ? 'bg-white/20 border-white/50 text-white'
                  : 'border-white/40 text-white/90 hover:bg-white/10 hover:border-white/70'
                }`}
              aria-label="Account menu"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>MY ACCOUNT</span>
              <svg className={`w-3 h-3 transition-transform duration-200 ${accountOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown panel */}
            {accountOpen && (
              <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                {/* Header label */}
                <div className="px-5 pt-4 pb-3 border-b border-slate-50">
                  <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">My Account</p>
                </div>

                {/* Sign In */}
                <a
                  href={BUSINESS.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setAccountOpen(false)}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 group-hover:bg-blue-600 flex items-center justify-center transition-colors duration-200 flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 text-sm leading-tight">Sign In</div>
                    <div className="text-xs text-slate-400 mt-0.5">Returning customer</div>
                  </div>
                  <svg className="w-4 h-4 text-slate-300 ml-auto group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>

                {/* Divider */}
                <div className="mx-5 border-t border-slate-100"></div>

                {/* Create Account */}
                <Link
                  to={SITE.pages.worksheet ? "/worksheet" : "/"}
                  onClick={() => setAccountOpen(false)}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-green-50 group-hover:bg-green-500 flex items-center justify-center transition-colors duration-200 flex-shrink-0">
                    <svg className="w-4 h-4 text-green-600 group-hover:text-white transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 text-sm leading-tight">Create Account</div>
                    <div className="text-xs text-slate-400 mt-0.5">New customer</div>
                  </div>
                  <svg className="w-4 h-4 text-slate-300 ml-auto group-hover:text-green-500 group-hover:translate-x-0.5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            )}
          </div>

          {/* Quote CTA */}
          <a
            href={BUSINESS.quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full font-bold text-xs transition-all duration-200 shadow-lg hover:shadow-blue-500/30 hover:scale-105 active:scale-95"
          >
            REQUEST A QUOTE
          </a>

          {/* Mobile menu button */}
          <button
            className="lg:hidden cursor-pointer p-2 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className={`w-6 h-6 transition-colors ${isScrolled ? 'text-slate-900' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-xl">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            {navItems.map(({ label, href }) => (
              <a key={label} href={href} className="cursor-pointer font-bold text-slate-700 hover:text-blue-600 transition-colors py-2 border-b border-slate-100">
                {label.toUpperCase()}
              </a>
            ))}
            <a href={`tel:${BUSINESS.phoneDial}`} className="cursor-pointer font-bold text-blue-700 py-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
              {BUSINESS.phone}
            </a>
            <div className="flex gap-3 pb-2">
              <a href={BUSINESS.loginUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center border border-slate-200 text-slate-700 font-bold py-2.5 rounded-full text-sm hover:border-blue-400 hover:text-blue-600 transition-colors">
                Sign In
              </a>
              <Link to={SITE.pages.worksheet ? "/worksheet" : "/"} onClick={() => setMobileOpen(false)} className="flex-1 text-center bg-blue-600 text-white font-bold py-2.5 rounded-full text-sm hover:bg-blue-500 transition-colors">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
