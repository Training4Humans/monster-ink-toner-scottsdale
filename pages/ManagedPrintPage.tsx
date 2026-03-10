
import React from 'react';
import { BUSINESS } from '../businessConfig';

// ---------------------------------------------------------------------------
// Feature card
// ---------------------------------------------------------------------------
interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    desc: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, desc }) => (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-200 p-8 flex flex-col gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-sm shadow-blue-200 flex-shrink-0">
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
        </div>
    </div>
);

// ---------------------------------------------------------------------------
// Program card
// ---------------------------------------------------------------------------
interface ProgramCardProps {
    badge: string;
    title: string;
    children: React.ReactNode;
    bullets?: string[];
}

const ProgramCard: React.FC<ProgramCardProps> = ({ badge, title, children, bullets }) => (
    <div className="bg-slate-50 rounded-3xl border border-slate-100 p-8 hover:border-blue-100 hover:shadow-md transition-all duration-200">
        <span className="inline-block bg-blue-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
            {badge}
        </span>
        <h3 className="font-bebas text-2xl text-slate-900 mb-4 tracking-wide">{title}</h3>
        <div className="text-slate-600 leading-relaxed space-y-3">{children}</div>
        {bullets && (
            <ul className="mt-4 space-y-2">
                {bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-slate-600 text-sm">{b}</span>
                    </li>
                ))}
            </ul>
        )}
    </div>
);

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const ManagedPrintPage: React.FC = () => (
    <main className="flex-grow pt-20">

        {/* ── Hero ── */}
        <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-20 w-64 h-64 bg-blue-800/10 rounded-full blur-2xl" />
            <div className="container mx-auto px-6 relative z-10 max-w-5xl">
                <p className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">Complete Print Management</p>
                <h1 className="font-bebas text-6xl md:text-8xl leading-none mb-6">
                    Managed <span className="text-blue-400">Print Services</span>
                </h1>
                <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mb-10">
                    Optimize your printing infrastructure with {BUSINESS.name}'s Managed Print Services.
                    Tailored solutions designed for efficient, cost-effective, and streamlined document
                    management, ensuring seamless workflow excellence for your {BUSINESS.city} business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <a
                        href={`tel:${BUSINESS.phoneDial}`}
                        className="inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-blue-500/30 hover:scale-105 active:scale-95"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        Call {BUSINESS.phone}
                    </a>
                    <a
                        href={`mailto:${BUSINESS.email}`}
                        className="inline-flex items-center justify-center gap-2.5 border-2 border-white/30 hover:border-white/60 text-white font-bold px-8 py-4 rounded-full transition-all duration-200"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Get a Free Assessment
                    </a>
                </div>
            </div>
        </section>

        {/* ── What is MPS ── */}
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Tailored Print Solutions</p>
                        <h2 className="font-bebas text-5xl text-slate-900 mb-6 leading-tight">
                            Optimal Efficiency for Every {BUSINESS.city} Business
                        </h2>
                        <p className="text-slate-600 leading-relaxed mb-5">
                            At {BUSINESS.name}, we offer a full range of managed print service programs tailored to
                            fit the size and need of any organization. We take all the guesswork out of your
                            printing needs.
                        </p>
                        <p className="text-slate-600 leading-relaxed mb-5">
                            Our managed print services are a cost-effective way to streamline your company's
                            printing without suffering from unnecessary limitations. This popular solution covers a
                            combination of service, supply, and hardware needs, custom-designed around your unique
                            business, making it incredibly easy to properly budget and manage your printing costs.
                        </p>
                        <a
                            href={`tel:${BUSINESS.phoneDial}`}
                            className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800 transition-colors group"
                        >
                            Get Started Today
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            {
                                title: 'Remote Monitoring',
                                desc: 'We remotely monitor your fleet 24/7 so issues are caught and resolved before they interrupt your workflow.',
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                ),
                            },
                            {
                                title: 'Repair & Maintenance',
                                desc: 'Certified technicians dispatch quickly to handle any hardware repair so your team never misses a beat.',
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                ),
                            },
                            {
                                title: 'Supply Management',
                                desc: 'We track toner levels and automatically ship replacements, genuine OEM supplies, delivered before you run out.',
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                ),
                            },
                            {
                                title: 'Recycling Program',
                                desc: 'Environmentally responsible cartridge recycling included, we handle collection and proper disposal.',
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                ),
                            },
                        ].map((item, i) => (
                            <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all duration-200">
                                <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center mb-4 shadow-sm">
                                    {item.icon}
                                </div>
                                <div className="font-bold text-slate-900 mb-1 text-sm">{item.title}</div>
                                <div className="text-slate-500 text-sm leading-relaxed">{item.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* ── Core features ── */}
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-16">
                    <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">What's Included</p>
                    <h2 className="font-bebas text-5xl text-slate-900">Everything Your Fleet Needs</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    <FeatureCard
                        title="Print Assessment"
                        desc={`We visit your ${BUSINESS.city} office, audit every printer in your fleet, and deliver a clear report on costs, inefficiencies, and recommended improvements, all at no charge.`}
                        icon={
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        }
                    />
                    <FeatureCard
                        title="Mobile Print"
                        desc="Print from any device, smartphone, tablet, laptop, on any printer in your fleet without managing multiple drivers. Perfect for hybrid and remote teams."
                        icon={
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                        }
                    />
                    <FeatureCard
                        title="Cost Visibility"
                        desc="Monthly reporting gives you a clear breakdown of printing costs by department, printer, or user, so you can budget accurately and stop overspending."
                        icon={
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        }
                    />
                    <FeatureCard
                        title="Genuine OEM Supplies"
                        desc="Every toner and cartridge we deliver is 100% original equipment manufacturer, protecting your printer warranties and guaranteeing consistent print quality."
                        icon={
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        }
                    />
                    <FeatureCard
                        title="Certified Technicians"
                        desc={`Our ${BUSINESS.city}-based technicians service HP, Konica Minolta, Xerox, Brother, and most major brands, same-day response, on-site when you need it.`}
                        icon={
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        }
                    />
                    <FeatureCard
                        title="Scalable Plans"
                        desc="Whether you run 3 printers or 300, our plans scale with your business. Add machines, locations, or users without renegotiating your contract."
                        icon={
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                            </svg>
                        }
                    />
                </div>
            </div>
        </section>

        {/* ── Programs ── */}
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-16">
                    <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Our Programs</p>
                    <h2 className="font-bebas text-5xl text-slate-900">Solutions Built Around You</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <ProgramCard badge="Popular" title="Printer Plus Program">
                        <p>
                            Enroll in our Printer Plus Program and receive <strong className="text-slate-800">free service labor</strong> on
                            your printers. You'll never need to worry about unexpected repair bills again.
                        </p>
                        <p>
                            To qualify, simply purchase your machines' toner from {BUSINESS.name} at our guaranteed
                            low pricing, that's it. No complicated contracts, no fine print.
                        </p>
                    </ProgramCard>

                    <ProgramCard badge="Flexible" title="Mobile Print Services">
                        <p>
                            Our mobile print solution lets your team print in every popular format, on any
                            printer, from any device, without managing multiple print drivers.
                        </p>
                        <p>IT administrators love it because it eliminates the complexity of cross-device printing while giving them full visibility and control of the entire fleet.</p>
                        <ul className="mt-4 space-y-2">
                            {[
                                'Print in every popular format',
                                'Print on any printer from any device',
                                'No multiple print driver management',
                                'Full IT administrator control',
                            ].map((b, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-slate-600 text-sm">{b}</span>
                                </li>
                            ))}
                        </ul>
                    </ProgramCard>

                    <ProgramCard badge="Hardware" title="New & Refurbished Printers">
                        <p>
                            We carry new and refurbished laser printers at competitive prices from the brands
                            your team already knows and trusts.
                        </p>
                        <p>Popular brands include <strong className="text-slate-800">Brother, HP, Kyocera,</strong> and <strong className="text-slate-800">Lexmark</strong>, all fully vetted and ready to deploy.</p>
                    </ProgramCard>

                    <ProgramCard badge="Full Service" title="Partners-First Support">
                        <p>
                            {BUSINESS.name} partners receive the print services and support they need so their
                            company can focus on meeting their customers' needs, not managing printers.
                        </p>
                        <ul className="mt-4 space-y-2">
                            {[
                                'Remote monitoring included',
                                'On-site service nationwide',
                                'Cartridge recycling program',
                                'Same-day response for critical issues',
                            ].map((b, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-slate-600 text-sm">{b}</span>
                                </li>
                            ))}
                        </ul>
                    </ProgramCard>
                </div>
            </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-blue-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl" />
            <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center text-white">
                <p className="text-sm font-bold tracking-[0.3em] text-blue-200 mb-4 uppercase">Ready to Simplify Your Print Environment?</p>
                <h2 className="font-bebas text-6xl mb-6">
                    Let's Talk About Your <span className="text-blue-300">Print Needs</span>
                </h2>
                <p className="text-blue-100 leading-relaxed mb-10 max-w-xl mx-auto">
                    Schedule a free print assessment and we'll come to your {BUSINESS.city} office, audit
                    your fleet, and show you exactly how much you can save.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                        href={`tel:${BUSINESS.phoneDial}`}
                        className="inline-flex items-center justify-center gap-2.5 bg-white text-blue-700 font-bold px-8 py-4 rounded-full transition-all duration-200 hover:bg-blue-50 hover:scale-105 active:scale-95 shadow-lg"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        Call {BUSINESS.phone}
                    </a>
                    <a
                        href={`mailto:${BUSINESS.email}`}
                        className="inline-flex items-center justify-center gap-2.5 border-2 border-white/40 hover:border-white text-white font-bold px-8 py-4 rounded-full transition-all duration-200"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email Us
                    </a>
                </div>
            </div>
        </section>

    </main>
);

export default ManagedPrintPage;
