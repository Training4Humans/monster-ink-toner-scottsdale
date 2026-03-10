
import React from 'react';
import HowItWorks from '../components/HowItWorks';
import { BUSINESS, STATS } from '../businessConfig';

const AboutPage: React.FC = () => (
    <main className="flex-grow pt-20">

        {/* Hero */}
        <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
            <div className="container mx-auto px-6 relative z-10">
                <div className={`grid gap-12 items-center ${BUSINESS.dealerPhoto ? 'lg:grid-cols-2' : ''}`}>

                    {/* Left: text */}
                    <div>
                        <p className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">Who We Are</p>
                        <h1 className="font-bebas text-6xl md:text-8xl leading-none mb-6">
                            {BUSINESS.city}'s Most Trusted <span className="text-blue-400">Print Partner</span>
                        </h1>
                        <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                            For over {BUSINESS.yearsInBusiness} years, {BUSINESS.name} has helped {BUSINESS.city} businesses
                            keep their printers running, their costs down, and their teams productive,
                            with genuine OEM supplies, expert on-site service, and flexible equipment leasing.
                        </p>
                    </div>

                    {/* Right: dealer photo — only rendered if set in businessConfig */}
                    {BUSINESS.dealerPhoto && (
                        <div className="flex justify-center lg:justify-end">
                            <img
                                src={BUSINESS.dealerPhoto}
                                alt={`${BUSINESS.name} dealer`}
                                className="w-72 h-80 lg:w-80 lg:h-96 object-cover rounded-3xl shadow-2xl shadow-black/40"
                            />
                        </div>
                    )}

                </div>
            </div>
        </section>

        {/* Key stats strip */}
        <section className="bg-blue-700 py-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
                    {[
                        { value: STATS.ordersShipped, label: 'Orders Shipped' },
                        { value: STATS.happyCustomers, label: 'Happy Customers' },
                        { value: `${STATS.googleRating}★`, label: 'Google Rating' },
                        { value: BUSINESS.yearsInBusiness, label: `Years in ${BUSINESS.city}` },
                    ].map((s, i) => (
                        <div key={i}>
                            <div className="font-bebas text-5xl text-white">{s.value}</div>
                            <div className="text-blue-200 text-sm font-bold uppercase tracking-widest">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Mission */}
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Our Mission</p>
                        <h2 className="font-bebas text-5xl text-slate-900 mb-6 leading-tight">
                            KEEPING {BUSINESS.city.toUpperCase()} BUSINESSES PRINTING WITHOUT INTERRUPTION
                        </h2>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            We believe your printer should never be the reason your team slows down. That's why we stock
                            genuine OEM supplies, dispatch certified technicians same-day, and offer leasing plans that
                            grow with your business, all from our local {BUSINESS.city} office.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            Unlike big-box retailers, we know your name, your fleet, and your preferences. When you call
                            {BUSINESS.name}, you reach a local expert, not a call center.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            {
                                title: 'Authorized Dealer',
                                desc: 'Official OEM dealer for HP, Brother, Canon, Xerox & more.',
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                ),
                            },
                            {
                                title: 'Same-Day Response',
                                desc: 'Technicians dispatched within hours, not days.',
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                ),
                            },
                            {
                                title: 'Local Delivery',
                                desc: `Free same-day delivery throughout the ${BUSINESS.region}.`,
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
                                ),
                            },
                            {
                                title: 'Long-Term Partner',
                                desc: `${BUSINESS.yearsInBusiness} years serving ${BUSINESS.city} businesses.`,
                                icon: (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                ),
                            },
                        ].map((item, i) => (
                            <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all duration-200">
                                <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center mb-4 shadow-sm">
                                    {item.icon}
                                </div>
                                <div className="font-bold text-slate-900 mb-1">{item.title}</div>
                                <div className="text-slate-500 text-sm leading-relaxed">{item.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* How It Works */}
        <HowItWorks />

    </main>
);

export default AboutPage;
