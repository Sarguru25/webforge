"use client";

import Link from "next/link";
import { useRef } from "react";
import { useParallaxAnimation } from "@/hooks/useScrollAnimations";

const Hero = () => {
  const parallaxRef1 = useRef<HTMLDivElement>(null);
  const parallaxRef2 = useRef<HTMLDivElement>(null);
  
  // Slower parallax for back element, faster for front
  useParallaxAnimation(parallaxRef1, 0.2);
  useParallaxAnimation(parallaxRef2, -0.4);

  return (
    <section className="flex flex-col items-center justify-center text-center px-4 relative z-10 w-full max-w-5xl mx-auto py-20">
      
      {/* Parallax Elements */}
      <div 
        ref={parallaxRef1}
        className="absolute top-10 left-10 w-32 h-32 bg-[#d4ff3f]/5 rounded-full blur-3xl pointer-events-none"
      />
      <div 
        ref={parallaxRef2}
        className="absolute bottom-20 right-10 w-48 h-48 bg-[#4fa834]/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="flex items-center gap-3 bg-[#11130a] border border-[#262c16] px-4 py-1.5 rounded-full mb-10">
        <span className="w-2 h-2 rounded-full bg-[#d4ff3f] shadow-[0_0_8px_#d4ff3f]"></span>
        <span className="text-[#d4ff3f] text-xs font-semibold tracking-widest uppercase">System Online: Web Forge</span>
      </div>

      <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
        Websites & Software That Help <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4ff3f] to-[#ffe566] italic font-serif">
          Businesses Grow Faster
        </span>
      </h1>

      <p className="text-[#a0a0a0] max-w-3xl text-sm md:text-lg ld:text-lg mb-10 leading-relaxed font-medium">
        Web Forge design and develop modern websites and business solutions using Next.js, MERN, TypeScript, and scalable backend systems. From portfolios to business automation — We build products that solve real problems.
      </p>

      <div className="flex flex-row items-center gap-4 mb-10">
        <Link href="#contact" className="flex text-sm md:text-lg ld:text-lg items-center justify-center gap-2 w-full sm:w-auto bg-[#d4ff3f] hover:bg-[#c2ef38] text-black font-semibold px-8 py-3.5 rounded transition-colors cursor-pointer tracking-wide">
          Call Now
        </Link>
        <Link href="#projects" className="flex text-sm md:text-lg ld:text-lg items-center justify-center gap-2 w-full sm:w-auto bg-[#111111] border border-white/20 hover:bg-white/5 text-white font-semibold px-8 py-3.5 rounded transition-colors cursor-pointer tracking-wide">
          <span className="-mr-1 md:mr-0">View</span>Projects
        </Link>
      </div>

      <div className="flex items-center gap-2 md:gap-4 text-[#808080] text-[10px] md:text-xs font-bold tracking-widest uppercase">
        <span>2+ Years Experience</span>
        <span className="w-1 h-1 rounded-full bg-[#444]"></span>
        <span>8+ Projects Built</span>
        <span className="w-1 h-1 rounded-full bg-[#444]"></span>
        <span>Based in Tamil Nadu</span>
      </div>
      
      {/* Decorative vertical line indicating scroll down */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-white/20 to-transparent hidden md:block"></div>
    </section>
  );
};

export default Hero;