
import React from 'react';
import { BUSINESS } from '../businessConfig';

const ShippingStrip: React.FC = () => {
    const items = [
        {
            icon: (
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: "Ships Today",
            sub: "Place your order by 5:00 PM",
            accent: "from-blue-400/20 to-blue-500/10",
        },
        {
            icon: (
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            ),
            title: "Free Local Delivery",
            sub: `${BUSINESS.region}, same day`,
            accent: "from-blue-400/20 to-blue-500/10",
        },
        {
            icon: (
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            title: "Certified Technicians",
            sub: "On-site service, most brands",
            accent: "from-blue-400/20 to-blue-500/10",
        },
    ];

    return (
        <div className="bg-blue-700 py-6 border-b border-blue-800">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {items.map((item, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-5 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 rounded-2xl px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 group"
                        >
                            {/* Icon bubble */}
                            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-blue-600 group-hover:bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-900/30 transition-colors duration-200">
                                {item.icon}
                            </div>
                            <div>
                                <div className="font-bold text-white text-base leading-tight">{item.title}</div>
                                <div className="text-blue-200 text-sm mt-0.5">{item.sub}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShippingStrip;
