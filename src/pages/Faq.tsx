"use client"
import React, { useState } from 'react';

const faqs = [
  {
    q: 'Do you work with local businesses?',
    a: 'Yes, especially businesses across Tamil Nadu and India.'
  },
  {
    q: 'Can you redesign existing websites?',
    a: 'Yes. I can audit your current architecture and implement modern UI/UX and performance upgrades.'
  },
  {
    q: 'Do you provide maintenance?',
    a: 'Yes. I offer ongoing technical support, stack compliance checks, and feature updates.'
  },
  {
    q: 'Can you build custom business software?',
    a: 'Yes. From ERPs to specialized internal dashboards, I build tools that eliminate friction in your workflow.'
  },
  {
    q: 'Do you work with agencies?',
    a: 'Yes. I partner with agencies requiring specialized full-stack development or technical leadership.'
  }
];

const Faq = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="flex flex-col items-center px-4 md:px-8 lg:px-16 w-full max-w-4xl mx-auto py-24 relative z-10 border-t border-white/5">
      <div className="w-full flex flex-col items-center text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
          Frequently Asked <span className="text-[#d4ff3f] italic font-serif">Questions</span>
        </h2>
      </div>

      <div className="w-full flex flex-col gap-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx} 
            className="bg-[#080808] border border-white/5 rounded-sm overflow-hidden"
          >
            <button 
              className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-[#111111] transition-colors"
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            >
              <span className="text-white font-bold text-sm md:text-base">{faq.q}</span>
              <svg 
                className={`w-5 h-5 text-[#d4ff3f] transform transition-transform duration-300 ${openIdx === idx ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div 
              className={`px-6 overflow-hidden transition-all duration-300 ${openIdx === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="text-[#a0a0a0] text-sm leading-relaxed">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
