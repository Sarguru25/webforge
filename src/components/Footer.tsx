import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/5 bg-[#0a0a0a]/80 backdrop-blur-sm relative z-20 px-8 md:px-16 py-10 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">

        <div className="flex flex-col items-center md:items-start gap-2">
          <h2 className="text-xl font-bold tracking-wider text-white">Web_Forge</h2>
          <p className="text-[10px] text-[#808080] font-medium tracking-widest uppercase">© 2026 Web-Forge // TERMINAL_ACCESS</p>
        </div>

        <div className="flex items-center gap-6 md:gap-8 text-sm font-medium">
          <a href="mailto:webforge.freelance@gmail.com" className="text-[#a0a0a0] hover:text-white transition-colors">Email</a>
          <a href="https://www.instagram.com/web_forge__official" className="text-[#a0a0a0] hover:text-white transition-colors">Instagram</a>
          <a href="https://www.linkedin.com/in/sarguru25/" className="text-[#a0a0a0] hover:text-white transition-colors">LinkedIn</a>
          <a href="https://wa.me/917010126911" className="text-[#a0a0a0] hover:text-white transition-colors">Whatsapp</a>
        </div>

        <div className="bg-[#111111] border border-white/5 px-5 py-2.5 rounded-md flex items-center">
          <p className="text-[9px] text-[#a0a0a0] font-semibold tracking-[0.2em] uppercase leading-relaxed">
            Encrypted<br/>Connection
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;