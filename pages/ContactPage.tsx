
import React from 'react';
import { BUSINESS } from '../businessConfig';

// Only render a social icon if the URL has been filled in
const SocialLink: React.FC<{ href: string; label: string; children: React.ReactNode }> = ({ href, label, children }) => {
    if (!href) return null;
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            className="w-10 h-10 rounded-xl bg-blue-100 hover:bg-blue-600 flex items-center justify-center transition-colors duration-200 group">
            <span className="text-blue-600 group-hover:text-white transition-colors">{children}</span>
        </a>
    );
};

const ContactPage: React.FC = () => (
    <main className="flex-grow pt-20">

        {/* Page header */}
        <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="container mx-auto px-6 relative z-10">
                <p className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">Reach Us</p>
                <h1 className="font-bebas text-6xl md:text-8xl leading-none mb-4">CONTACT <span className="text-blue-400">US</span></h1>
            </div>
        </section>

        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-stretch">

                    {/* ── Left column: intro text ── */}
                    <div>
                        <h2 className="font-bebas text-3xl text-slate-900 mb-4">WE ARE HERE TO HELP!</h2>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            No matter how you choose to contact us, we'll respond promptly. During business hours
                            ({BUSINESS.officeHours.days}, {BUSINESS.officeHours.hours} {BUSINESS.officeHours.timezone}),
                            a phone call or live chat will have you connected to a helpful and friendly human within minutes,
                            and we respond to emails within the hour.
                        </p>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            If you'd like to learn more about us, please visit our{' '}
                            <a href="/about" className="text-blue-600 hover:underline font-semibold">About Us</a> page.
                        </p>
                        <p className="text-slate-500 text-sm leading-relaxed border-l-4 border-blue-200 pl-4 italic">
                            Outside of business hours, emails and social media messages are answered within 24 hours.
                        </p>

                        {/* CTA Buttons */}
                        <div className="mt-6 flex flex-row gap-3">
                            <a href={BUSINESS.quoteUrl} target="_blank" rel="noopener noreferrer"
                                className="w-full text-center bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all duration-200 shadow-lg shadow-blue-200 hover:scale-105 active:scale-95">
                                REQUEST A QUOTE
                            </a>
                            <a href={BUSINESS.loginUrl} target="_blank" rel="noopener noreferrer"
                                className="w-full text-center bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold transition-all duration-200 hover:scale-105 active:scale-95">
                                SIGN IN TO REORDER
                            </a>
                        </div>
                    </div>

                    {/* ── Right: All contact methods ── */}
                    <div className="h-full">

                        {/* Contact methods card */}
                        <div className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden h-full flex flex-col">
                            <div className="bg-blue-700 px-8 py-5">
                                <h3 className="font-bebas text-2xl text-white tracking-wide">ALL THE WAYS TO CONTACT US</h3>
                            </div>

                            <div className="divide-y divide-slate-100 flex-1">
                                {/* Phone */}
                                <div className="flex items-center gap-6 px-8 py-5 hover:bg-white transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                                        <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                    </div>
                                    <div className="w-28 text-xs font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">Phone</div>
                                    <a href={`tel:${BUSINESS.phoneDial}`} className="font-bold text-slate-900 hover:text-blue-600 transition-colors text-lg">{BUSINESS.phone}</a>
                                </div>

                                {/* Fax */}
                                <div className="flex items-center gap-6 px-8 py-5 hover:bg-white transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                                        <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                                    </div>
                                    <div className="w-28 text-xs font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">Fax</div>
                                    <span className="font-bold text-slate-900 text-lg">{BUSINESS.fax}</span>
                                </div>

                                {/* Email */}
                                <div className="flex items-center gap-6 px-8 py-5 hover:bg-white transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                                        <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </div>
                                    <div className="w-28 text-xs font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">Email</div>
                                    <a href={`mailto:${BUSINESS.email}`} className="font-bold text-slate-900 hover:text-blue-600 transition-colors text-lg">{BUSINESS.email}</a>
                                </div>

                                {/* Address */}
                                <div className="flex items-start gap-6 px-8 py-5 hover:bg-white transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center flex-shrink-0 transition-colors duration-200 mt-1">
                                        <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    </div>
                                    <div className="w-28 text-xs font-bold text-slate-400 uppercase tracking-widest flex-shrink-0 mt-1">Address</div>
                                    <a href={BUSINESS.googleMapsLink} target="_blank" rel="noopener noreferrer"
                                        className="font-bold text-slate-900 hover:text-blue-600 transition-colors leading-relaxed">
                                        {BUSINESS.name}<br />
                                        {BUSINESS.address}<br />
                                        {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                                    </a>
                                </div>

                                {/* Social Media — only shown if at least one URL is set in businessConfig */}
                                {(BUSINESS.social.facebook || BUSINESS.social.twitter || BUSINESS.social.instagram || BUSINESS.social.linkedin || BUSINESS.social.youtube) && (
                                    <div className="flex items-center gap-6 px-8 py-5 hover:bg-white transition-colors">
                                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                                        </div>
                                        <div className="w-28 text-xs font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">Social Media</div>
                                        <div className="flex items-center gap-3">
                                            <SocialLink href={BUSINESS.social.facebook} label="Facebook">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                                            </SocialLink>
                                            <SocialLink href={BUSINESS.social.twitter} label="Twitter / X">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>
                                            </SocialLink>
                                            <SocialLink href={BUSINESS.social.instagram} label="Instagram">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                                            </SocialLink>
                                            <SocialLink href={BUSINESS.social.linkedin} label="LinkedIn">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
                                            </SocialLink>
                                            <SocialLink href={BUSINESS.social.youtube} label="YouTube">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98l5.75 3.02-5.75 3.02z" /></svg>
                                            </SocialLink>
                                        </div>
                                    </div>
                                )}

                                {/* Office Hours — separated at bottom of card */}
                                <div className="border-t-4 border-blue-100">
                                    <div className="flex items-center gap-6 px-8 py-5 hover:bg-white transition-colors group">
                                        <div className="w-10 h-10 rounded-xl bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                                            <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        </div>
                                        <div className="w-28 text-xs font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">Office Hours</div>
                                        <div>
                                            <div className="font-bold text-slate-900">{BUSINESS.officeHours.days}</div>
                                            <div className="text-slate-500 text-sm">{BUSINESS.officeHours.hours} <span className="text-slate-400">{BUSINESS.officeHours.timezone}</span></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>

        {/* Map */}
        <div className="w-full h-[400px] border-t border-slate-200">
            <iframe
                title={`${BUSINESS.name} Location`}
                src={BUSINESS.googleMapsEmbed}
                width="100%" height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </div>
    </main>
);

export default ContactPage;
