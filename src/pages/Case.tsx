import React from 'react';

const caseStudies = [
  {
    id: "01",
    tag: "BUSINESS AUTOMATION",
    title: "Quote Flow",
    problem: "Providing financial visibility across teams required purchasing additional Zoho Books user licenses, increasing operational cost and making access management difficult.",
    solution: "Built a custom web platform integrated with Zoho Books APIs to create a secure access layer, allowing teams to access only the required financial data.",
    technology: [
      "/skills/next.svg",
      "/skills/tailwind.svg",
      "/skills/typescript.svg",
      "/skills/mongodb.svg"
    ],
    outcome: "Reduced licensing dependency & improved accessibility"
  },
  {
    id: "02",
    tag: "INTERNAL PLATFORM",
    title: "People Track",
    problem: "Manual HR operations including attendance tracking, payroll processing, leave management, and employee workflows consumed time and introduced operational overhead.",
    solution: "Designed and developed a centralized HRMS platform to streamline employee operations and reduce dependency on external subscription tools.",
    technology: [
      "/skills/next.svg",
      "/skills/typescript.svg",
      "/skills/tailwind.svg",
      "/skills/mongodb.svg"
    ],
    outcome: "Centralized HR workflows & efficiency"
  },
  {
    id: "03",
    tag: "INTERACTIVE EXPERIENCE",
    title: "3D Product Visualization",
    problem: "Customers relied on repeated calls and additional photos because static product images could not accurately communicate product appearance and details.",
    solution: "Developed an immersive 3D web experience using Next.js and React Three Fiber, enabling customers to explore products interactively before making decisions.",
    technology: [
      "/skills/next.svg",
      "/skills/three.svg",
      "/skills/tailwind.svg",
      "/skills/typescript.svg"
    ],
    outcome: "Improved understanding & reduced inquiries"
  },
  {
    id: "04",
    tag: "WORKFLOW AUTOMATION",
    title: "Quotation Maker",
    problem: "Quotation preparation was handled manually, creating delays, repetitive work, and inconsistent document generation across the sales process.",
    solution: "Built an automated quotation generation system that creates professional quotations instantly through configurable business rules and workflows.",
    technology: [
      "/skills/next.svg",
      "/skills/tailwind.svg",
      "/skills/typescript.svg",
      "/skills/mongodb.svg"
    ],
    outcome: "Faster quotation creation & consistent process"
  }
];

const Case = () => {
  return (
    <section className="flex flex-col items-center px-4 md:px-8 lg:px-16 w-full max-w-7xl mx-auto py-24 relative z-10">
      
      {/* Header Section */}
      <div className="w-full flex flex-col items-start text-left mb-16">
        <div className="bg-[#11130a] border border-[#262c16] px-3 py-1.5 rounded-sm mb-6 inline-block">
          <span className="flex items-center gap-2 text-[#d4ff3f] text-[10px] font-bold tracking-[0.2em] uppercase">
             <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff3f]"></span>
             FEATURED CASE STUDIES
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
          Real-World <span className="text-[#d4ff3f] italic font-serif pr-2">Solutions</span> &<br/>
          Technical Deployments
        </h2>

        <p className="text-[#a0a0a0] max-w-2xl text-base leading-relaxed font-medium">
          A detailed breakdown of complex challenges solved through modern architecture. Leveraging low-latency systems, automation, and immersive rendering to build the next generation of web infrastructure.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mb-24">
        {caseStudies.map((study) => (
          <div key={study.id} className="bg-[#0c0c0c] border border-white/5 p-8 rounded-sm flex flex-col group hover:border-white/10 transition-colors relative overflow-hidden">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-white/5 pb-6">
              <div className="flex items-center gap-3">
                <span className="text-[#d4ff3f] font-mono text-sm font-bold">{study.id}//</span>
                <h3 className="text-white text-2xl font-bold">{study.title}</h3>
              </div>
              <span className="text-[9px] text-[#808080] font-bold tracking-[0.2em] uppercase px-3 py-1.5 bg-white/5 rounded-sm self-start sm:self-auto border border-white/5">
                {study.tag}
              </span>
            </div>

            {/* Content Body */}
            <div className="flex-1 space-y-6 mb-10">
              <div>
                <span className="text-[#d4ff3f] text-[10px] font-bold tracking-[0.2em] uppercase block mb-2 opacity-80">THE PROBLEM</span>
                <p className="text-[#808080] text-sm leading-relaxed">{study.problem}</p>
              </div>
              
              <div>
                <span className="text-[#d4ff3f] text-[10px] font-bold tracking-[0.2em] uppercase block mb-2 opacity-80">THE SOLUTION</span>
                <p className="text-[#a0a0a0] text-sm leading-relaxed">{study.solution}</p>
              </div>

              <div>
                <span className="text-[#d4ff3f] text-[10px] font-bold tracking-[0.2em] uppercase block mb-2 opacity-80">THE OUTCOME</span>
                <div className="bg-[#11130a] border-l-2 border-[#d4ff3f] pl-4 py-3 mt-2 rounded-r-sm border-y border-r border-[#262c16]">
                   <p className="text-white text-sm font-semibold">{study.outcome}</p>
                </div>
              </div>
            </div>

            {/* Technologies */}
            <div className="mt-auto flex flex-col gap-4">
              <span className="text-[#808080] text-[10px] font-bold tracking-[0.2em] uppercase">TECHNOLOGY STACK</span>
              <div className="flex flex-wrap gap-3">
                {study.technology.map((tech, idx) => (
                  <div key={idx} className="bg-[#111111] border border-white/5 p-2 rounded-sm flex items-center justify-center w-10 h-10 hover:border-white/20 transition-all hover:-translate-y-1">
                     <img src={tech} alt="technology icon" className="w-6 h-6 object-contain filter grayscale group-hover:grayscale-0 transition-all opacity-60 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Bottom Button */}
            <div className="mt-8 border-t border-white/5 pt-6 w-full">
               <button className="text-white text-[10px] font-bold tracking-widest uppercase flex items-center justify-between w-full hover:text-[#d4ff3f] transition-colors group/btn">
                  <span>VIEW DETAILS</span>
                  <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
               </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Case;