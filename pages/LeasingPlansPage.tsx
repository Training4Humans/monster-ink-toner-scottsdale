import React from 'react';
import { BUSINESS } from '../businessConfig';

const LeasingPlansPage: React.FC = () => (
    <main className="flex-grow pt-20">
        {/* ── Hero ── */}
        <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-20 w-64 h-64 bg-blue-800/10 rounded-full blur-2xl" />
            <div className="container mx-auto px-6 relative z-10 max-w-5xl">
                <p className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">Predictable Costs & Support</p>
                <h1 className="font-bebas text-6xl md:text-8xl leading-none mb-6">
                    The Printer <span className="text-blue-400">Lease Program</span>
                </h1>
                <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mb-10">
                    Stop worrying about unexpected repair bills and hidden fees. Let us keep your office moving with complete peace of mind.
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
                        Request More Info
                    </a>
                </div>
            </div>
        </section>

        {/* ── Details ── */}
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="mb-6 leading-relaxed text-slate-600 text-lg">
                            When you partner with us for your printing supplies, we actively monitor, maintain, and repair your equipment with <strong className="text-slate-900 font-bold">no additional labor or parts costs</strong>. Simply purchase your everyday toner and ink from {BUSINESS.name}, and we handle the rest.
                        </p>
                        <p className="mb-6 leading-relaxed text-slate-600 text-lg">
                            Avoid the frustration of being put on hold by massive national providers. Our dedicated local experts service the brands you already rely on, delivering rapid, personalized support tailored exactly to your company's workflow.
                        </p>
                        <ul className="space-y-4 mt-8">
                            {[
                                'Complimentary service and parts with your supply purchases',
                                'Fast, in-person support from local certified technicians',
                                'Expert repairs spanning all major commercial printer brands',
                                'Direct contact with our team for immediate troubleshooting'
                            ].map((bullet, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="font-medium text-slate-700">{bullet}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 lg:p-12 text-slate-800 shadow-sm relative">
                        <h3 className="font-bebas text-3xl mb-4 text-slate-900">Eliminate Repair Stress</h3>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            Whether you need to upgrade aging hardware or just want to establish a predictable budget around your daily printing demands, our Printer Lease Program provides the perfect, pain-free solution.
                        </p>
                        <div className="flex flex-col gap-4">
                            <a href={`tel:${BUSINESS.phoneDial}`} className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all shadow-md hover:shadow-lg">
                                Call {BUSINESS.phone}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
);

export default LeasingPlansPage;
