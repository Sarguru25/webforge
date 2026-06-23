"use client";

import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/pages/Hero";
import Services from "@/pages/Services";
import About from "@/pages/About";
import Process from "@/pages/Process";
import Case from "@/pages/Case";
import Projects from "@/pages/Projects";
import Faq from "@/pages/Faq";
import Contact from "@/pages/Contact";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";
import { useRevealAnimation, useScrollAnimation } from "@/hooks/useScrollAnimations";

// Wrapper component to apply scroll animations to each section
const SectionWrapper = ({ children, type, id }: { children: React.ReactNode, type: any, id: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  useScrollAnimation(ref, type);
  return <div ref={ref} id={id}>{children}</div>;
};

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);

  useRevealAnimation(mainRef, !showSplash);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      <div 
        ref={mainRef}
        className={`flex flex-col min-h-screen z-10 relative ${showSplash ? 'opacity-0 invisible' : 'opacity-100 visible'}`}
      >
        <Navbar />
        <main className="flex-1 flex flex-col justify-center overflow-hidden">
          <SectionWrapper id="home" type="fade-up"><Hero /></SectionWrapper>
          <SectionWrapper id="services" type="slide-left"><Services /></SectionWrapper>
          <SectionWrapper id="about" type="scale-in"><About /></SectionWrapper>
          <SectionWrapper id="process" type="slide-right"><Process /></SectionWrapper>
          <SectionWrapper id="work" type="reveal-mask"><Case /></SectionWrapper>
          <SectionWrapper id="projects" type="fade-up"><Projects /></SectionWrapper>
          <SectionWrapper id="faq" type="scale-in"><Faq /></SectionWrapper>
          <SectionWrapper id="contact" type="fade-up"><Contact /></SectionWrapper>
        </main>
        <Footer />
      </div>
    </>
  );
}
