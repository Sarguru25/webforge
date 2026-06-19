"use client"
import React, { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#work' },
  { name: 'Projects', href: '#projects' },
  { name: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // We use a small timeout to ensure the DOM is fully painted and all ids exist
    const timeoutId = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        // A band in the middle of the screen
        { rootMargin: '-40% 0px -40% 0px' } 
      );

      navLinks.forEach((link) => {
        const el = document.querySelector(link.href);
        if (el) observer.observe(el);
      });

      // Also observe contact for the button
      const contactEl = document.querySelector('#contact');
      if (contactEl) observer.observe(contactEl);

      // Store the observer in a ref or a window object if we wanted, 
      // but returning a cleanup function is enough.
      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      if (href.startsWith('#')) {
        setActiveSection(href.substring(1));
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="w-full h-[60px] flex items-center justify-between px-6 md:px-16 border-b border-white/5 bg-[#001707]/80 backdrop-blur-md relative z-50 sticky top-0">
      <div
        className="-ml-8 md:ml-0 w-54 h-54 bg-[#c8ff00] transition-colors duration-300" 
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
        className="hidden md:block bg-[#d4ff3f] hover:bg-[#c2ef38] text-black font-semibold text-sm px-6 py-2 rounded transition-colors cursor-pointer"
      >
        Start a Project
      </button>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white focus:outline-none"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#c2ef38">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#c2ef38">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Menu Dropdown */}
      <div
        className={`absolute top-[60px] left-0 w-full bg-[#001707]/95 backdrop-blur-md border-b border-white/5 flex flex-col items-center py-6 gap-6 md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleScroll(e, link.href)}
            className={`text-lg font-medium transition-colors duration-300 ${
              activeSection === link.href.substring(1) ? "text-white" : "text-[#a0a0a0] hover:text-white"
            }`}
          >
            {link.name}
          </a>
        ))}
        <button
          onClick={(e) => handleScroll(e, '#contact')}
          className="bg-[#d4ff3f] hover:bg-[#c2ef38] text-black font-semibold text-sm px-8 py-3 rounded transition-colors cursor-pointer mt-4"
        >
          Start a Project
        </button>
      </div>
    </nav>
  );
};

export default Navbar;