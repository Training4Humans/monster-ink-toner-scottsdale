
import React from 'react';
import { BRANDS } from '../constants';

const BrandCarousel: React.FC = () => {
  // Duplicate for seamless loop
  const allBrands = [...BRANDS, ...BRANDS];

  return (
    <div id="brands" className="bg-white py-10 border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-6 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">Authorized Dealer For</p>
      </div>
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex items-center gap-16 animate-marquee" style={{ width: 'max-content' }}>
          {allBrands.map((brand, i) => (
            <img
              key={i}
              src={brand.url}
              alt={brand.name}
              className="h-10 md:h-14 w-auto object-contain transition-opacity duration-300 cursor-pointer flex-shrink-0"
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default BrandCarousel;
