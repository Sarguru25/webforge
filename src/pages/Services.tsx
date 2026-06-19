import React from 'react';

const services = [
  {
    title: 'Website Development',
    desc: 'Fast, responsive, SEO-friendly websites built for growth.',
    icon: (
      <svg className="w-6 h-6 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
    )
  },
  {
    title: 'Business Software Solutions',
    desc: 'Custom systems that reduce manual work and improve operations.',
    icon: (
      <svg className="w-6 h-6 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
    )
  },
  {
    title: 'E-commerce Development',
    desc: 'Scalable online stores with modern architecture.',
    icon: (
      <svg className="w-6 h-6 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
    )
  },
  {
    title: 'UI + Development',
    desc: 'From concept to deployment. Seamless user experiences.',
    icon: (
      <svg className="w-6 h-6 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
    )
  },
  {
    title: 'Backend Engineering',
    desc: 'Complex logic, APIs, automation, integrations, and performance optimization.',
    icon: (
      <svg className="w-6 h-6 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>
    )
  }
];

const Services = () => {
  return (
    <section className="flex flex-col items-center px-4 md:px-8 lg:px-16 w-full max-w-7xl mx-auto py-24 relative z-10 border-t border-white/5">
      <div className="w-full flex flex-col items-start text-left mb-16">
        <div className="bg-[#11130a] border border-[#262c16] px-3 py-1.5 rounded-sm mb-6 inline-block">
          <span className="flex items-center gap-2 text-[#d4ff3f] text-[10px] font-bold tracking-[0.2em] uppercase">
             <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff3f]"></span>
             CORE COMPETENCIES
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
          What We <span className="text-[#d4ff3f] italic font-serif">Do ?</span>
        </h2>
        <p className="text-[#a0a0a0] max-w-2xl text-base leading-relaxed font-medium">
          Comprehensive technical solutions spanning from interface design to deep backend architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {services.map((service, idx) => (
          <div key={idx} className="bg-[#080808] border border-white/5 p-8 rounded-sm flex flex-col group hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
            <div className="bg-[#11130a] w-14 h-14 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#1a1c12] transition-colors border border-transparent group-hover:border-[#262c16]">
              {service.icon}
            </div>
            <h3 className="text-white text-xl font-bold mb-3 group-hover:text-[#d4ff3f] transition-colors">{service.title}</h3>
            <p className="text-[#808080] text-sm leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
