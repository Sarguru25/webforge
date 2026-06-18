import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col relative bg-[#001707] text-white selection:bg-[#d4ff3f] selection:text-black">
        <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" style={{
            backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
        }}></div>
        {children}
      </body>
    </html>
  );
}
