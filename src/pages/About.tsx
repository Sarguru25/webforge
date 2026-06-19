import Image from "next/image";

const About = () => {
  return (
    <section className="flex flex-col items-center px-4 md:px-8 lg:px-16 w-full max-w-7xl mx-auto py-24 relative z-10">

      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full mb-32 items-center">

        {/* Left Content */}
        <div className="flex flex-col items-start text-left">
          <div className="bg-[#11130a] border border-[#262c16] px-3 py-1 rounded-sm mb-8">
            <span className="text-[#d4ff3f] text-xs font-bold tracking-[0.15em] uppercase">INIT_BIO_V3.0</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-8 leading-[1.1]">
            We build <span className="text-[#d4ff3f] italic font-serif">high-octane</span> systems with precision.
          </h2>

          <div className="text-[#a0a0a0] text-sm md:text-md ld:text-lg mb-12 leading-relaxed font-medium space-y-4">
            <p>Hi, I'm Sarguru.</p>
            <p>I'm a MERN and Next.js developer with 2 years of experience building websites and software solutions. I enjoy solving complex backend challenges and creating systems that help businesses operate more efficiently. <br /><br />

              Web Forge is ready to turn your ideas into powerful, scalable software solutions that drive business growth.
            </p>
            <p className="text-white font-semibold">My focus is simple: Build products that create measurable value.</p>
          </div>

          {/* Badges */}
          {/* <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-3 bg-[#111111] border border-white/5 px-4 py-2.5 rounded-sm">
              <svg className="w-4 h-4 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              <span className="text-white text-sm font-semibold tracking-wide">Problem-Solver</span>
            </div>
            <div className="flex items-center gap-3 bg-[#111111] border border-white/5 px-4 py-2.5 rounded-sm">
              <svg className="w-4 h-4 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              <span className="text-white text-sm font-semibold tracking-wide">Team Player</span>
            </div>
            <div className="flex items-center gap-3 bg-[#111111] border border-white/5 px-4 py-2.5 rounded-sm">
              <svg className="w-4 h-4 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              <span className="text-white text-sm font-semibold tracking-wide">Continuous Learner</span>
            </div>
          </div> */}
        </div>

        {/* Right Content - Image Placeholder */}
        {/* Added a subtle tilt effect to match the image */}
        <div className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] bg-[#0c0c0c] border border-white/5 overflow-hidden transform -rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">

          {/* Grayscale profile placeholder - replace src with actual image */}
          <div className="absolute inset-0 bg-zinc-900 bg-cover bg-center grayscale opacity-80 mix-blend-luminosity">
            {/* <div className="absolute inset-0 flex items-center justify-center text-[#222222]"> */}
            <Image src="/profile3.jpg" alt="Profile" width={550} height={500}></Image>
            {/* </div> */}
          </div>

          <div className="absolute bottom-6 left-6 flex items-center gap-2 z-10">
            <span className="text-[#d4ff3f] text-sm font-bold tracking-widest uppercase bg-[#050505]/50 px-2 py-1 rounded backdrop-blur-sm">
              SARGURU // WEB_FORGE
            </span>
          </div>
        </div>

      </div>

      {/* Core Values / Why Work With Web Forge Section */}
      <div className="w-full flex flex-col items-start mt-10">
        <h3 className="text-3xl font-bold text-white mb-2">Why Work With <span className="text-[#d4ff3f] italic font-serif">Web Forge ?</span> </h3>
        <p className="text-[#808080] text-[11px] tracking-[0.2em] uppercase font-bold mb-10">Principles of Execution</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">

          {/* Card 1 */}
          <div className="bg-[#0c0c0c] border border-white/5 p-8 rounded-sm flex flex-col items-start group hover:border-white/10 transition-all hover:-translate-y-1">
            <div className="bg-[#11130a] p-3 rounded mb-6 group-hover:bg-[#1a1c12] transition-colors border border-transparent group-hover:border-[#262c16]">
              <svg className="w-5 h-5 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h4 className="text-white text-xl font-bold mb-3">Problem First Approach</h4>
            <p className="text-[#808080] text-sm leading-relaxed">
              I don't just create websites. I understand business challenges and build solutions around them.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0c0c0c] border border-white/5 p-8 rounded-sm flex flex-col items-start group hover:border-white/10 transition-all hover:-translate-y-1">
            <div className="bg-[#11130a] p-3 rounded mb-6 group-hover:bg-[#1a1c12] transition-colors border border-transparent group-hover:border-[#262c16]">
              <svg className="w-5 h-5 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
            </div>
            <h4 className="text-white text-xl font-bold mb-3">Modern Tech Stack</h4>
            <p className="text-[#808080] text-sm leading-relaxed">
              Next.js, MERN, TypeScript, Three.js and scalable backend architecture.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0c0c0c] border border-white/5 p-8 rounded-sm flex flex-col items-start group hover:border-white/10 transition-all hover:-translate-y-1">
            <div className="bg-[#11130a] p-3 rounded mb-6 group-hover:bg-[#1a1c12] transition-colors border border-transparent group-hover:border-[#262c16]">
              <svg className="w-5 h-5 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h4 className="text-white text-xl font-bold mb-3">Performance Focused</h4>
            <p className="text-[#808080] text-sm leading-relaxed">
              Fast loading, clean architecture, production-ready code.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#0c0c0c] border border-white/5 p-8 rounded-sm flex flex-col items-start group hover:border-white/10 transition-all hover:-translate-y-1">
            <div className="bg-[#11130a] p-3 rounded mb-6 group-hover:bg-[#1a1c12] transition-colors border border-transparent group-hover:border-[#262c16]">
              <svg className="w-5 h-5 text-[#d4ff3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h4 className="text-white text-xl font-bold mb-3">Long-Term Thinking</h4>
            <p className="text-[#808080] text-sm leading-relaxed">
              Build once. Scale later.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
};

export default About;