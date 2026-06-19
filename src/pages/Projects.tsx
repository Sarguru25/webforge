"use client"
import React, { useState } from 'react';

const projects = [
  {
    title: 'Timetable Generator',
    desc: 'A timetable generator for schools and colleges using the MERN stack, with Python optimization algorithms for efficient scheduling.',
    img: '/projects/timetable.png',
    tags: ['React.js', 'MongoDB', 'Node.js', 'Express', 'Python'],
    category: 'WEB_APPS',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/timetable',
  },
  {
    title: 'Portfolio Website',
    desc: 'A modern and responsive personal portfolio website developed using Next.js to showcase skills, projects, and contact information.',
    img: '/projects/portfolio.png',
    tags: ['Next.js', 'Particles.js', 'Tailwind CSS'],
    category: 'WEB_APPS',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/portfolio',
  },
  {
    title: 'Food Ordering App',
    desc: 'A full-stack food ordering application built with the MERN stack, featuring user authentication and cart functionality.',
    img: '/projects/food.png',
    tags: ['React.js', 'MongoDB', 'Express', 'Node.js'],
    category: 'WEB_APPS',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/food-order-app',
  },
  {
    title: 'Photographer Portfolio Website',
    desc: 'A responsive portfolio website designed for photographers, built using React.js to showcase photography work beautifully.',
    img: '/projects/photographer.png',
    tags: ['React.js', 'CSS'],
    category: 'WEB_APPS',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/photographer-portfolio',
  },
  {
    title: 'Resume Builder',
    desc: 'A resume builder application built with the MERN stack and AI integration to generate professional resumes.',
    img: '/projects/resume.png',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express', 'Gemini API'],
    category: 'WEB_APPS',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/resume',
  },
  {
    title: 'Access Control & Cost Optimization for Zoho Books',
    desc: 'A custom internal finance access platform integrated with Zoho Books APIs to reduce licensing costs and provide controlled financial visibility across teams.',
    img: '/case/case-1.png',
    tags: ['Next.js', 'Zoho Books API', 'RBAC', 'Dashboard'],
    category: 'AUTOMATION',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/Quotation',
  },
  {
    title: 'HRMS Platform',
    desc: 'A complete employee management and HRMS solution built to automate attendance, payroll, leave tracking, and internal employee workflows.',
    img: '/case/case-2.png',
    tags: ['Next.js', 'MongoDB', 'Node.js', 'Automation'],
    category: 'AUTOMATION',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/Attendance',
  },
  {
    title: 'Interactive 3D Product Visualization',
    desc: 'An immersive 3D product visualization platform that allows customers to explore products interactively before making decisions.',
    img: '/case/case-3.png',
    tags: ['Next.js', 'React Three Fiber', 'Three.js', '3D Rendering'],
    category: '3D_VISUALS',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sarguru25/Acoustics-3D',
  },
  {
   title: 'Automated Quotation Generation System',
   desc: 'A business workflow platform that automates quotation generation and standardizes quotation creation across teams.',
   img: '/case/case-4.png',
   tags: ['Next.js', 'PDF Generation', 'Workflow Automation', 'Dashboard'],
   category: 'AUTOMATION',
   liveUrl: '#',
   githubUrl: '#',
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('ALL_PROJECTS');

  const filteredProjects = projects.filter(project => 
    filter === 'ALL_PROJECTS' || project.category === filter
  );

  return (
    <section className="flex flex-col items-center px-4 md:px-8 lg:px-16 w-full max-w-7xl mx-auto py-24 relative z-10">
      
      {/* Header */}
      <div className="w-full flex flex-col items-start text-left mb-10 border-b border-white/5 pb-10">
        <div className="flex items-center gap-3 mb-6">
           <div className="h-px w-8 bg-[#d4ff3f]"></div>
           <span className="text-[#d4ff3f] text-[10px] font-bold tracking-[0.2em] uppercase">REPOSITORY V4.0</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
          Engineering <br />
          <span className="text-[#d4ff3f] italic font-serif">Digital Precision.</span>
        </h2>

        <p className="text-[#a0a0a0] max-w-2xl text-base leading-relaxed font-medium">
          A curated gallery of high-octane technical solutions, ranging from complex full-stack architectures to minimalist web experiments.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="flex flex-wrap items-center gap-2">
          {['ALL_PROJECTS', 'WEB_APPS', '3D_VISUALS', 'AUTOMATION'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-bold text-[10px] tracking-widest uppercase px-5 py-2.5 rounded-sm transition-colors cursor-pointer border ${
                filter === cat 
                  ? 'bg-[#d4ff3f] text-black border-[#d4ff3f]' 
                  : 'bg-[#0c0c0c] border-white/10 text-white hover:bg-[#111111]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-6 text-[10px] text-[#808080] font-mono tracking-widest uppercase hidden lg:flex">
          <div className="flex items-center gap-2">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
            ROOT_ACCESS
          </div>
          <div className="w-px h-3 bg-white/20"></div>
          <div className="flex items-center gap-2">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
            8GB_VRAM
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-32 pb-4 scrollbar-hide">
        {filteredProjects.map((project, idx) => (
          <div key={idx} className="min-w-[85vw] sm:min-w-[70vw] md:min-w-0 snap-center bg-[#080808] border border-white/5 flex flex-col group hover:border-white/20 transition-all duration-300 overflow-hidden rounded-sm hover:-translate-y-1 shadow-2xl shadow-black/50">
            
            {/* Project Image Placeholder / Graphic */}
            <div className="w-full aspect-[16/10] bg-[#111111] border-b border-white/5 relative overflow-hidden flex items-center justify-center">
               <img 
                 src={project.img} 
                 alt={project.title} 
                 className="absolute inset-0 w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105 opacity-80" 
                 onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                 }}
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80"></div>
               
               <svg className="w-10 h-10 text-white/10 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>

            {/* Project Info */}
            <div className="p-6 flex flex-col flex-1">
               <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-white text-xl font-bold leading-tight">{project.title}</h3>
                  <svg className="w-5 h-5 text-[#d4ff3f] flex-shrink-0 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
               </div>
               
               <p className="text-[#808080] text-sm leading-relaxed mb-6 line-clamp-3">
                  {project.desc}
               </p>
               
               {/* Tags */}
               <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[9px] text-[#d4ff3f] font-mono tracking-widest uppercase px-2 py-1 bg-[#11130a] border border-[#262c16] rounded-sm">
                      {tag}
                    </span>
                  ))}
               </div>
               
               {/* Link */}
               <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-white text-[10px] font-bold tracking-[0.2em] uppercase flex items-center justify-between w-full hover:text-[#d4ff3f] transition-colors group/link mt-auto pt-4 border-t border-white/5">
                  <span>VIEW_PROJECT.EXE</span>
                  <svg className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
               </a>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA Section */}
      {/* <div className="w-full flex flex-col items-center text-center pb-12 border-b border-white/5">
         <p className="text-[#d4ff3f] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">END OF STREAM</p>
         <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-6">
            Ready to initiate a new build?
         </h3>
         <p className="text-[#a0a0a0] max-w-xl text-sm leading-relaxed mb-10">
            I am currently accepting select freelance partnerships and full-time technical leadership roles.
         </p>
         <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="bg-[#d4ff3f] hover:bg-[#c2ef38] text-black font-bold text-[10px] tracking-[0.2em] uppercase px-8 py-4 rounded-sm transition-colors cursor-pointer">
               OPEN PROJECT CHANNEL
            </button>
            <button className="bg-[#050505] hover:bg-[#111111] border border-white/10 hover:border-white/30 text-white font-bold text-[10px] tracking-[0.2em] uppercase px-8 py-4 rounded-sm transition-colors cursor-pointer">
               VIEW STACK DOCUMENTATION
            </button>
         </div>
      </div> */}

    </section>
  );
};

export default Projects;