
import React, { useState } from 'react';
import { BUSINESS, STATS } from '../businessConfig';

const PRINTER_FAQS = [
    { question: "What causes streaks on the page when I print?", answer: "Streaks on the page can be caused by low-quality or worn-out toner cartridges, dirty print head, or clogged nozzles." },
    { question: "Why are there lines on my printed pages?", answer: "Lines on the printed pages can be caused by a worn-out or damaged fuser unit, dirty or worn-out rollers, or a dirty print head." },
    { question: "How do I fix a paper jam in my printer?", answer: "To fix a paper jam, turn off the printer, remove the paper that is causing the jam, and carefully clear any debris from the paper feed rollers and the paper tray." },
    { question: "What is a fuser unit and what causes issues with it?", answer: "The fuser unit is a component in a laser printer that heats and presses the toner onto the paper. Issues with the fuser unit can be caused by worn-out or damaged rollers, dirty or worn-out fuser unit, or a problem with the heating element." },
    { question: "What should I do when I run out of ink in my printer?", answer: "When you run out of ink, you should replace the empty cartridge with a new one to ensure that your prints are of high quality." },
    { question: "Why isn't my copier working (ADF)?", answer: "The automatic document feeder (ADF) may not work if there is a paper jam, if the rollers are worn out or dirty, or if there is a problem with the scanning mechanism." },
    { question: "Why should I replace my maintenance kit?", answer: "A maintenance kit should be replaced periodically to ensure that your printer is functioning at its best. This kit includes essential components such as the fuser unit, transfer roller, and pick-up rollers." },
    { question: "What does the Supplies Memory Error mean on my printer?", answer: "The Supplies Memory Error message usually indicates that the printer is unable to communicate with the toner cartridge or that the cartridge is not compatible with the printer." },
    { question: "What does the Toner Low message mean on my printer?", answer: "The Toner Low message indicates that the toner cartridge in your printer is running low and needs to be replaced soon." },
    { question: "What does the Memory Overflow message mean on my printer?", answer: "The Memory Overflow message means that the printer's memory is full and cannot process any more data. This can be caused by a large print job or a memory leak in the printer software." }
];

const PrinterRepairPage: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main className="flex-grow pt-20">

            {/* ── Hero ── */}
            <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-20 w-64 h-64 bg-blue-800/10 rounded-full blur-2xl" />
                <div className="container mx-auto px-6 relative z-10 max-w-5xl">
                    <p className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">Expert Service</p>
                    <h1 className="font-bebas text-6xl md:text-8xl leading-none mb-6">
                        Printer <span className="text-blue-400">Repair</span>
                    </h1>
                    <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mb-10">
                        We offer printer repairs in and around {BUSINESS.region}. Does your printer have a paper jam, error message, or poor print quality? Contact {BUSINESS.name}! Our certified techs have over {BUSINESS.yearsInBusiness} years of experience repairing printers in the {BUSINESS.city} area. Simply put, we can fix your printer!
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
                            Request Service
                        </a>
                    </div>
                </div>
            </section>

            {/* ── Content ── */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Best Printer Repair Service</p>
                            <h2 className="font-bebas text-5xl text-slate-900 mb-6 leading-tight">
                                {BUSINESS.city}'s Top Choice for Printer Service
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-5">
                                More than {STATS.happyCustomers} customers have trusted our certified printer repair techs. If you need help with a printer near {BUSINESS.city}, {BUSINESS.state}, contact {BUSINESS.name} today!
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-5">
                                At {BUSINESS.name}, our goal is to be {BUSINESS.city}'s top choice for printer repairs and service. We have repaired printers for businesses in and around {BUSINESS.city} for more than {BUSINESS.yearsInBusiness} years. Our certified techs have successfully fixed thousands of printers during this time.
                            </p>
                            <p className="text-slate-600 leading-relaxed font-bold">
                                So if you are looking for the best printer repair company in {BUSINESS.city}, give us a call. Our printer specialists are here and ready to help. We are your best choice for printer repair and service near {BUSINESS.city}, {BUSINESS.state}.
                            </p>
                        </div>
                        <div className="bg-slate-50 rounded-3xl border border-slate-100 p-8 shadow-sm">
                            <div className="mb-10">
                                <h3 className="font-bebas text-3xl text-slate-900 mb-4 tracking-wide">Brands We Service</h3>
                                <p className="text-slate-600 mb-4 text-sm">We repair all major printer and copier brands, including but not limited to:</p>
                                <div className="flex flex-wrap gap-2">
                                    {['HP', 'Brother', 'Canon', 'Lexmark', 'Kyocera', 'Xerox', 'Konica Minolta', 'Ricoh', 'Dell', 'Epson'].map((brand) => (
                                        <span key={brand} className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-slate-600 text-sm font-medium shadow-sm">
                                            {brand}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <h3 className="font-bebas text-3xl text-slate-900 mb-6 tracking-wide">Common Issues We Fix</h3>
                            <ul className="space-y-4">
                                {[
                                    'Paper jams and feed issues',
                                    'Poor print quality or smudging',
                                    'Error codes and connectivity problems',
                                    'Toner or ink cartridge errors',
                                    'Strange noises during printing',
                                    'Routine maintenance and cleaning'
                                ].map((issue, idx) => (
                                    <li key={idx} className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-slate-700 font-medium pt-1">{issue}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Signs You Need Maintenance ── */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="text-center mb-16">
                        <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Watch for these signs</p>
                        <h2 className="font-bebas text-5xl text-slate-900 mb-6">Does your printer need maintenance?</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
                            A printer is a crucial piece of equipment in any office, but it's often taken for granted until it stops working. To ensure that your printer continues to function optimally, watch out for these signs:
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: 'Poor Print Quality', desc: 'Smudges, smears, or streaks on the page can indicate worn components or a need for deep cleaning.' },
                            { title: 'Frequent Paper Jams', desc: 'Often caused by worn-out or dirty rollers, or a misaligned paper feed mechanism.' },
                            { title: 'Error Messages', desc: 'Persistent messages like "Toner Low" or "Memory Overflow" are clear signs maintenance is required.' },
                            { title: 'Slow Printing Speed', desc: 'Taking longer than usual? It may be a clogged print head, worn fuser, or low-quality toner.' },
                            { title: 'Noisy Operation', desc: 'Unusual grinding or rattling sounds indicate mechanical issues that need professional attention.' },
                            { title: 'Rapid Consumable Use', desc: 'If you are frequently replacing cartridges, parts of your printer may be failing.' }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md transition-all duration-200">
                                <h3 className="font-bold text-slate-900 text-lg mb-3">{item.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center max-w-3xl mx-auto text-slate-600 leading-relaxed bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                        By addressing these signs early, you can reduce the risk of costly repairs and downtime. Our certified technicians can take care of all your maintenance needs and keep everything running smoothly.
                    </div>
                </div>
            </section>


            {/* ── Local Maintenance Guarantee ── */}
            <section className="py-24 bg-white border-b border-slate-100">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <h2 className="font-bebas text-4xl text-slate-900 mb-6">Printer Maintenance Near {BUSINESS.city}</h2>
                    <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                        {BUSINESS.name} located in {BUSINESS.city}, {BUSINESS.state} offers comprehensive printer maintenance services that will help you never have to worry about fixing a printer again. From expert technicians to high-quality supplies and cost-effective solutions, we are your ideal local choice for all printer maintenance needs.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Expert Technicians', 'Comprehensive Services', 'High-Quality Supplies', 'Cost-Effective Solutions', 'Personalized Service'].map((badge) => (
                            <span key={badge} className="px-5 py-2.5 bg-slate-50 text-slate-700 font-semibold border border-slate-200 rounded-full shadow-sm text-sm">
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 max-w-3xl">
                    <div className="text-center mb-16">
                        <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Got Questions?</p>
                        <h2 className="font-bebas text-5xl text-slate-900">Printer Maintenance FAQ</h2>
                    </div>
                    <div className="space-y-4">
                        {PRINTER_FAQS.map((faq, idx) => (
                            <div
                                key={idx}
                                className={`bg-white rounded-2xl border overflow-hidden shadow-sm transition-all duration-200 ${openFaq === idx ? 'border-blue-200 shadow-blue-100/50' : 'border-slate-200 hover:border-slate-300'}`}
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                    className="cursor-pointer w-full text-left px-8 py-6 flex justify-between items-center gap-4"
                                >
                                    <span className={`font-bold text-lg transition-colors duration-200 ${openFaq === idx ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'}`}>
                                        {faq.question}
                                    </span>
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${openFaq === idx ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                        <svg
                                            className={`w-4 h-4 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`}
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </button>
                                <div
                                    className={`transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
                                >
                                    <div className="px-8 pb-8 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </main>
    );
};

export default PrinterRepairPage;
