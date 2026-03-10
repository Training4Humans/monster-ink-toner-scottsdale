
import React from 'react';
import { BUSINESS, STATS } from '../businessConfig';

const HowItWorks: React.FC = () => {
  const steps = [
    { number: "01", title: "Free Consultation", desc: "Call us for a free assessment of your current fleet and printing costs.", icon: "📋" },
    { number: "02", title: "Customized Plan", desc: "We design a supply or leasing strategy tailored to your volume.", icon: "📐" },
    { number: "03", title: "Seamless Delivery", desc: `Get your genuine OEM supplies delivered locally in ${BUSINESS.city} within 24 hours.`, icon: "🚚" },
    { number: "04", title: "Ongoing Support", desc: "Proactive maintenance and automatic supply replenishment.", icon: "🛡️" }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Logo/Images/office-bkdrd004.jpg"
          alt="Office Background"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-slate-900/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/90"></div>
      </div>

      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-800/10 rounded-full blur-3xl z-0"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">The {BUSINESS.name} Experience</h2>
          <h3 className="text-4xl md:text-6xl font-bebas leading-tight">WE TAKE THE HASSLE OUT OF PRINTING</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">

          {steps.map((step, idx) => (
            <div key={idx} className="relative group p-8 bg-slate-800/70 backdrop-blur-md border border-slate-700/50 rounded-3xl shadow-xl hover:shadow-[0_20px_60px_-10px_rgba(59,130,246,0.35)] hover:border-blue-500 hover:bg-slate-800 hover:-translate-y-5 transition-all duration-300">
              {/* Step number bubble */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-700 group-hover:border-blue-500 group-hover:bg-blue-600 flex items-center justify-center transition-all duration-300">
                  <span className="font-bebas text-2xl text-blue-400 group-hover:text-white transition-colors duration-300">{step.number}</span>
                </div>
              </div>
              <h4 className="text-xl font-bold mb-3 text-white group-hover:text-blue-300 transition-colors duration-200">{step.title}</h4>
              <p className="text-slate-400 group-hover:text-slate-200 leading-relaxed text-sm transition-colors duration-300">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-3xl sm:text-5xl md:text-7xl font-bebas mb-1 leading-tight">READY TO OPTIMIZE YOUR OFFICE?</h4>
            <p className="text-slate-300 text-base md:text-lg">Join {STATS.happyCustomers} local businesses who trust {BUSINESS.name}.</p>
          </div>
          <a
            href={BUSINESS.quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-bold transition-all duration-200 shadow-xl shadow-blue-900/40 hover:shadow-blue-500/30 hover:scale-105 active:scale-95 shrink-0 text-center"
          >
            GET A CUSTOM QUOTE
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
