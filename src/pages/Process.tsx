import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Understand goals and business requirements. Aligning on vision and technical constraints.'
  },
  {
    num: '02',
    title: 'Plan',
    desc: 'Define architecture and user experience. Blueprinting the system design.'
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Develop scalable and maintainable systems using modern tech stacks.'
  },
  {
    num: '04',
    title: 'Launch',
    desc: 'Deploy, optimize, and support. Ensuring smooth transition to production.'
  }
];

const Process = () => {
  return (
    <section className="flex flex-col items-center px-4 md:px-8 lg:px-16 w-full max-w-7xl mx-auto py-24 relative z-10 border-t border-white/5">
      <div className="w-full flex flex-col items-center text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Development <span className="text-[#d4ff3f] italic font-serif">Process</span>
        </h2>
        <p className="text-[#a0a0a0] max-w-2xl text-base leading-relaxed font-medium">
          A systematic approach to turning complex business logic into seamless digital experiences.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-around items-center gap-8 w-full">
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-start relative">
            {/* Connecting Line for LG screens */}
            {idx < steps.length - 1 && (
              <div className="hidden lg:block absolute top-6 left-12 right-0 h-px bg-white/10 -z-10"></div>
            )}
            <div className="flex flex-row md:flex-col max-w-[350px] w-full gap-3">
              <div className="bg-[#111111] border border-white/10 w-12 h-12 flex items-center justify-center rounded-sm mb-6 shadow-xl relative z-10">
                <span className="text-[#d4ff3f] font-mono font-bold">{step.num}</span>
              </div>
              <div className='flex-1'>
                <h3 className="text-white text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-[#808080] text-sm leading-relaxed">{step.desc}</p>
              </div>  
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
