
import React from 'react';
import { BUSINESS, STATS } from '../businessConfig';

const TrustBar: React.FC = () => {
  const stats = [
    {
      label: "ORDERS SHIPPED", value: STATS.ordersShipped, sub: "Nationwide delivery", icon: (
        <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
      )
    },
    {
      label: "HAPPY CUSTOMERS", value: STATS.happyCustomers, sub: "Businesses served", icon: (
        <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      )
    },
    {
      label: "GOOGLE RATING", value: `${STATS.googleRating}★`, sub: `Based on ${STATS.reviewCount} reviews`, icon: (
        <svg className="w-12 h-12 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
      )
    },
    {
      label: STATS.yearsLabel.toUpperCase(), value: BUSINESS.yearsInBusiness, sub: "Local expertise", icon: (
        <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
      )
    },
  ];

  return (
    <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-100 py-16 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-slate-200">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center px-4 py-6 hover:-translate-y-1 transition-transform duration-200 group">
              <div className="mb-3 p-3 bg-blue-50 rounded-2xl group-hover:bg-blue-100 transition-colors duration-200">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-6xl lg:text-7xl font-bebas text-blue-700 mb-1 tracking-wider">{stat.value}</div>
              <div className="text-xs font-bold text-slate-800 tracking-widest mb-1">{stat.label}</div>
              <div className="text-xs text-slate-500 uppercase font-semibold hidden sm:block">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
