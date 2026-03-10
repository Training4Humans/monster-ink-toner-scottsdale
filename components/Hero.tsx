
import React, { useState } from 'react';
import { BUSINESS, STATS } from '../businessConfig';

const Hero: React.FC = () => {
  const [heroImage] = useState(() => {
    const graphics = BUSINESS.images.heroGraphics || [];
    if (graphics.length === 0) return '';
    return graphics[Math.floor(Math.random() * graphics.length)];
  });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-12">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={BUSINESS.images.heroBackground}
          alt="Modern Office Environment"
          className="w-full h-full object-cover object-center"
        />
        {/* Rich multi-stop gradient for cinematic depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/75 to-slate-900/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
      </div>

      {/* Subtle animated background accent */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse z-0"></div>

      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">

          {/* Left: Text content */}
          <div className="w-full max-w-2xl text-white">

            {/* Full heading */}
            <h1 className="font-bebas text-7xl sm:text-7xl md:text-9xl leading-none drop-shadow-2xl mb-4">
              {BUSINESS.city.toUpperCase()}'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">TONER &amp; PRINTER</span> EXPERTS
            </h1>

            {/* Printer image — mobile only, after heading, before body text */}
            <div className="block lg:hidden my-4 -mx-6">
              <img
                src={heroImage}
                alt="Printer"
                className="w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)]"
              />
            </div>

            <p className="text-base md:text-xl text-slate-300 mb-8 leading-relaxed">
              Stop overpaying for supplies. Get premium toner at up to 40% off, plus local service and flexible enterprise leasing right here in {BUSINESS.city}.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href={BUSINESS.quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-xl shadow-blue-900/40 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 text-center"
              >
                REQUEST A FREE QUOTE
              </a>
              <a
                href={BUSINESS.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer w-full sm:w-auto bg-green-500 hover:bg-green-400 text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-xl shadow-green-900/40 hover:shadow-green-500/40 hover:scale-105 active:scale-95 text-center"
              >
                REORDER SUPPLIES
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-8">
              <div className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <svg className="w-16 h-5" viewBox="0 0 272 92" xmlns="http://www.w3.org/2000/svg">
                    <path d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#EA4335" /><path d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" fill="#FBBC05" /><path d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z" fill="#4285F4" /><path d="M225 3v65h-9.5V3h9.5z" fill="#34A853" /><path d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z" fill="#EA4335" /><path d="M35.29 41.41V32h31.96c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.46.36 15.03 16.32-.43 35.55-.43c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.74.01z" fill="#4285F4" />
                  </svg>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-bold text-sm">{STATS.googleRating}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(i => (
                      <svg key={i} className="w-3.5 h-3.5 fill-yellow-400" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                    ))}
                  </div>
                  <span className="text-slate-400 text-xs">{STATS.reviewCount} reviews</span>
                </div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col items-start">
                <span className="text-2xl font-bebas text-blue-400">{BUSINESS.yearsInBusiness}</span>
                <span className="text-[10px] font-bold text-slate-300 tracking-widest">YEARS IN {BUSINESS.city.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Right: Printer image — desktop only */}
          <div className="hidden lg:flex flex-1 justify-center items-end">
            <img
              src={heroImage}
              alt="Printer"
              className="w-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
            />
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;
