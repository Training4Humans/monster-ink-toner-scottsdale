
import React, { useState } from 'react';
import { FAQS } from '../constants';
import { BUSINESS } from '../businessConfig';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Support</h2>
          <h3 className="text-4xl font-bebas text-slate-900">FREQUENTLY ASKED QUESTIONS</h3>
          <p className="mt-4 text-slate-500">Quick answers to the questions we hear most from {BUSINESS.city} businesses.</p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-2xl border overflow-hidden shadow-sm transition-all duration-200 ${openIndex === idx ? 'border-blue-200 shadow-blue-100/50' : 'border-slate-200 hover:border-slate-300'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="cursor-pointer w-full text-left px-8 py-6 flex justify-between items-center gap-4"
              >
                <span className={`font-bold text-lg transition-colors duration-200 ${openIndex === idx ? 'text-blue-600' : 'text-slate-800 hover:text-blue-600'}`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${openIndex === idx ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
              >
                <div className="px-8 pb-8 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center p-8 bg-blue-50 rounded-3xl border border-blue-100">
          <p className="text-slate-700 font-semibold mb-4">Still have questions? We're here to help.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${BUSINESS.phoneDial}`} className="cursor-pointer inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-blue-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
              Call {BUSINESS.phone}
            </a>
            <a href="#" className="cursor-pointer inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300 px-8 py-3 rounded-full font-bold transition-all duration-200 hover:scale-105 active:scale-95">
              Send a Message
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
