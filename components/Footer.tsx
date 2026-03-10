
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS, SITE } from '../businessConfig';

// ---------------------------------------------------------------------------
// Helpers — render a footer nav item as either a React Router <Link> (for
// internal multi-page routes) or a plain <a> (for anchors / external URLs).
// ---------------------------------------------------------------------------
interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
}

const FooterLink: React.FC<FooterLinkProps> = ({ href, children }) => {
  const isInternal = href.startsWith('/') && !href.startsWith('//');
  const isAnchor = href.startsWith('#');

  if (isInternal) {
    return (
      <Link to={href} className="hover:text-white transition-colors">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className="hover:text-white transition-colors"
      {...(!isAnchor ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
};

// ---------------------------------------------------------------------------
// Footer nav link definitions — smart about multi-page vs single-page mode.
// ---------------------------------------------------------------------------
const getExploreLinks = () => [
  { label: 'Order Supplies', href: BUSINESS.loginUrl },
  // Printer Repairs
  ...(SITE.multiPage && SITE.pages.printerRepair
    ? [{ label: 'Printer Repairs', href: '/printer-repair' }]
    : [{ label: 'Printer Repairs', href: '#services' }]),
  // Leasing Plans
  ...(SITE.multiPage && SITE.pages.leasingPlans
    ? [{ label: 'Leasing Plans', href: '/leasing-plans' }]
    : [{ label: 'Leasing Plans', href: '#services' }]),
  // Managed Print — page link when enabled, anchor otherwise
  ...(SITE.multiPage && SITE.pages.managedPrint
    ? [{ label: 'Managed Print', href: '/managed-print' }]
    : [{ label: 'Managed Print', href: '#services' }]),
  // Blog — links to external blog if configured, scrolls to section otherwise
  { label: 'Blog', href: BUSINESS.blogUrl || '#blog' },
  { label: 'Client Portal', href: BUSINESS.loginUrl },
];

const getSupportLinks = () => [
  // Contact — page link in multi-page mode, anchor in single-page mode
  ...(SITE.multiPage && SITE.pages.contact
    ? [{ label: 'Contact Us', href: '/contact' }]
    : [{ label: 'Contact Us', href: '#contact' }]),
  { label: 'FAQs', href: '#faq' },
  // About — page link in multi-page mode, anchor in single-page mode
  ...(SITE.multiPage && SITE.pages.about
    ? [{ label: 'About Us', href: '/about' }]
    : [{ label: 'About Us', href: '#about' }]),
  // Returns — page link in multi-page mode, plain anchor in single-page mode
  ...(SITE.multiPage && SITE.pages.returns
    ? [{ label: 'Returns', href: '/returns' }]
    : [{ label: 'Returns', href: '#' }]),
  // Shipping Policy
  ...(SITE.multiPage && SITE.pages.shippingPolicy
    ? [{ label: 'Shipping Policy', href: '/shipping-policy' }]
    : [{ label: 'Shipping Policy', href: '#' }]),
  // Privacy Policy
  ...(SITE.multiPage && SITE.pages.privacyPolicy
    ? [{ label: 'Privacy Policy', href: '/privacy-policy' }]
    : [{ label: 'Privacy Policy', href: '#' }]),
];

// ---------------------------------------------------------------------------
// Footer component
// ---------------------------------------------------------------------------
const Footer: React.FC = () => {
  const exploreLinks = getExploreLinks();
  const supportLinks = getSupportLinks();

  // Minimal footer for single-page sites
  if (!SITE.multiPage) {
    return (
      <footer className="bg-slate-900 text-white pt-12 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-bebas text-3xl tracking-wider">
              {BUSINESS.name.toUpperCase().split(' ').map((word, i, arr) =>
                i === arr.length - 1
                  ? <span key={i} className="text-blue-500">{word}</span>
                  : <span key={i}>{word} </span>
              )}
            </div>
            <div className="flex gap-4">
              {BUSINESS.social.facebook && <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg></a>}
              {BUSINESS.social.twitter && <a href={BUSINESS.social.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg></a>}
              {BUSINESS.social.linkedin && <a href={BUSINESS.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg></a>}
              {BUSINESS.social.instagram && <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg></a>}
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/5 text-center text-sm text-slate-500">
            <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. {BUSINESS.city}'s Local Printing Partner Since 2001.</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand / Social */}
          <div className="col-span-1 lg:col-span-1">
            <div className="font-bebas text-4xl mb-8 tracking-wider">
              {BUSINESS.name.toUpperCase().split(' ').map((word, i, arr) =>
                i === arr.length - 1
                  ? <span key={i} className="text-blue-500">{word}</span>
                  : <span key={i}>{word} </span>
              )}
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              {BUSINESS.city}'s premier provider for printer supplies, enterprise printer monitoring, leasing, and expert technical service.
            </p>
            <div className="flex gap-3">
              {BUSINESS.social.facebook && (
                <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                </a>
              )}
              {BUSINESS.social.twitter && (
                <a href={BUSINESS.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>
                </a>
              )}
              {BUSINESS.social.linkedin && (
                <a href={BUSINESS.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
              )}
              {BUSINESS.social.instagram && (
                <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </a>
              )}
              {BUSINESS.social.youtube && (
                <a href={BUSINESS.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98l5.75 3.02-5.75 3.02z" /></svg>
                </a>
              )}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-blue-500">Explore</h4>
            <ul className="space-y-4 text-slate-400">
              {exploreLinks.map(({ label, href }) => (
                <li key={label}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-blue-500">Support</h4>
            <ul className="space-y-4 text-slate-400">
              {supportLinks.map(({ label, href }) => (
                <li key={label}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-blue-500">Contact Us</h4>
            <ul className="space-y-6 text-slate-400">
              {/* Address */}
              <li className="flex gap-4">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <div className="flex flex-col items-start">
                  <span>{BUSINESS.address}<br />{BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}</span>
                  <a
                    href={BUSINESS.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    Get Directions
                  </a>
                </div>
              </li>
              {/* Phone & Fax */}
              <li className="flex flex-col gap-2">
                <div className="flex gap-4">
                  <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <a href={`tel:${BUSINESS.phoneDial}`} className="hover:text-white transition-colors">{BUSINESS.phone}</a>
                </div>
                {BUSINESS.fax && (
                  <div className="flex gap-4">
                    {/* Using a printer/fax-like icon here */}
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                    <span className="text-slate-400">{BUSINESS.fax}</span>
                  </div>
                )}
              </li>
              {/* Hours */}
              <li className="flex gap-4">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <div className="flex flex-col">
                  <span>{BUSINESS.officeHours.days}</span>
                  <span>{BUSINESS.officeHours.hours} {BUSINESS.officeHours.timezone}</span>
                </div>
              </li>
              {/* Email */}
              <li className="flex gap-4">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-white transition-colors">{BUSINESS.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. {BUSINESS.city}'s Local Printing Partner Since 2001.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
