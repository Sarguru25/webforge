"use client"
import React, { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Process', href: '#process' },
  { name: 'Work', href: '#work' },
  { name: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' } // Adjust to trigger when section is near top
    );

    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });

    // Also observe contact for the button
    const contactEl = document.querySelector('#contact');
    if (contactEl) observer.observe(contactEl);

    return () => observer.disconnect();
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="w-full h-[60px] flex items-center justify-between px-8 md:px-16 border-b border-white/5 bg-[#001707]/80 backdrop-blur-md relative z-50 sticky top-0">
      <div
        className="w-54 h-54 bg-[#caf03fd2] transition-colors duration-300 hover:bg-[#c8ff00]" 
        style={{
          WebkitMaskImage: 'url(/logo.png)',
          WebkitMaskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskImage: 'url(/logo.png)',
          maskSize: 'contain',
          maskRepeat: 'no-repeat',
          maskPosition: 'center',
        }}
        aria-label="logo"
      />
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleScroll(e, link.href)}
            className={`group relative text-sm font-medium transition-colors duration-300 ${activeSection === link.href.substring(1)
              ? "text-white"
              : "text-[#a0a0a0] hover:text-white"
              }`}
          >
            {link.name}
            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-[#d4ff3f] transition-transform duration-500 ease-out ${activeSection === link.href.substring(1)
                ? "scale-x-100 origin-left"
                : "scale-x-0 origin-right"
                } w-full`}
            />
          </a>
        ))}
      </div>

      <button
        onClick={(e) => handleScroll(e, '#contact')}
        className="bg-[#d4ff3f] hover:bg-[#c2ef38] text-black font-semibold text-sm px-6 py-2 rounded transition-colors cursor-pointer"
      >
        Start a Project
      </button>
    </nav>
  );
};

export default Navbar;