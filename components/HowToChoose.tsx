import React from 'react';
import { BUSINESS, SITE } from '../businessConfig';

const HowToChoose: React.FC = () => {
    const steps = [
        {
            number: "01",
            title: "Fill Out the Form Here",
            body: (
                <>
                    Fill out the <a href={SITE.pages.worksheet ? "/worksheet" : "#"} className="text-blue-600 font-bold hover:underline">worksheet here</a>. Give us all your contact info.
                </>
            ),
            color: "bg-blue-600",
        },
        {
            number: "02",
            title: "Add Each Printer",
            body: "Find the manufacturer and model number for each printer in your office (HP, Brother, Canon, etc.). Just click \"Add\" for each new machine.",
            color: "bg-blue-700",
        },
        {
            number: "03",
            title: "Add Customization",
            body: "Assign optional nicknames (e.g., \"Front Desk Copier\") or designate departments (like \"Sales\") to make identifying your printers effortless.",
            color: "bg-blue-800",
        },
        {
            number: "04",
            title: "That's it, we do the rest.",
            body: "We'll build your personalized portal. You'll quickly receive a welcome email with simple login instructions and a one-click desktop icon.",
            color: "bg-blue-900",
        },
    ];

    return (
        <section className="py-20 bg-slate-50 border-y border-slate-200">
            <div className="container mx-auto px-6">
                <div className="text-center mb-14">
                    <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-3 uppercase">Toner Guys Guide</h2>
                    <h3 className="text-4xl md:text-5xl font-bebas text-slate-900">HOW TO GET YOUR OWN EASYORDER ACCOUNT</h3>
                    <p className="mt-4 text-slate-500 max-w-xl mx-auto">Not sure how to get started? We make it simple. Give us your printer inventory and we set up your account for you. All you do is order!</p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group flex flex-col">
                            {/* Colored top bar */}
                            <div className={`${step.color} px-6 py-5`}>
                                <span className="font-bebas text-5xl text-white/30 leading-none block">{step.number}</span>
                            </div>
                            <div className="p-6 flex-1">
                                <h4 className="font-bold text-slate-900 text-lg mb-3 leading-tight">{step.title}</h4>
                                <p className="text-slate-500 text-sm leading-relaxed">{step.body}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-12 text-center">
                    <p className="text-slate-600 mb-4 font-medium">Ready to get your custom ordering portal?</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href={SITE.pages.worksheet ? "/worksheet" : "#"} className="cursor-pointer inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-full font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-blue-200">
                            Build My Order Form
                        </a>
                        <a href={BUSINESS.loginUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300 px-8 py-3.5 rounded-full font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm">
                            Sign In to EasyOrder
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowToChoose;
