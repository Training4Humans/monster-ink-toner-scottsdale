
import React from 'react';
import { BUSINESS, SITE } from '../businessConfig';

const ServiceGrid: React.FC = () => {
  const services = [
    {
      title: "ORDER SUPPLIES",
      desc: "Shop genuine OEM toner for HP, Brother, Canon, and more. Free local next-day delivery on all bulk orders.",
      cta: "Shop Toner & Ink",
      accent: "from-blue-500 to-blue-700",
      iconBg: "bg-blue-500/10",
      href: BUSINESS.loginUrl,
      isExternal: true,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    },
    {
      title: "SCHEDULE SERVICE",
      desc: "Same-day on-site repair and maintenance for your printer fleet. Certified technicians available 24/7.",
      cta: "Book a Technician",
      accent: "from-blue-500 to-blue-700",
      iconBg: "bg-blue-500/10",
      href: SITE.multiPage && SITE.pages.printerRepair ? "/printer-repair" : "#contact",
      isExternal: false,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: "LEASE EQUIPMENT",
      desc: "Modernize your office with high-speed Konica Minolta MFP fleets. Zero-down leasing plans for growing teams.",
      cta: "View Leasing Plans",
      accent: "from-blue-500 to-blue-700",
      iconBg: "bg-blue-500/10",
      href: SITE.multiPage && SITE.pages.leasingPlans ? "/leasing-plans" : "#service",
      isExternal: false,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      )
    }
  ];

  return (
    <section id="service" className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Logo/Images/office-bkdrd001.jpg"
          alt="Our Capabilities"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-slate-900/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/90"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">Our Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-bebas text-white tracking-tight">SOLUTIONS FOR THE MODERN OFFICE</h3>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">Everything your office needs, from supplies to service to equipment, under one roof.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <a
              href={service.href}
              {...(service.isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              key={idx}
              className="group block bg-slate-800/70 backdrop-blur-md border border-slate-700/50 p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-blue-900/40 hover:bg-slate-800/90 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden cursor-pointer"
            >
              {/* Gradient top accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

              <div className={`mb-8 p-4 ${service.iconBg} w-fit rounded-2xl transition-colors duration-300 text-blue-400 group-hover:text-white group-hover:bg-gradient-to-br group-hover:${service.accent}`}>
                {service.icon}
              </div>
              <h4 className="text-2xl font-bebas tracking-wide mb-4 text-white group-hover:text-blue-400 transition-colors duration-200">{service.title}</h4>
              <p className="text-slate-400 leading-relaxed mb-8">{service.desc}</p>
              <div className="flex items-center gap-2 font-bold text-blue-400 group-hover:text-blue-300 transition-colors duration-200 group/btn">
                {service.cta}
                <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
