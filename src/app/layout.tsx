import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import LiquidEther from '@/components/LiquidEther';
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata = {
  title: "Web Forge",
  description: "Unleash your creative potential with Web_Forge, the ultimate platform for building and showcasing your digital presence",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("scroll-smooth", "font-sans", inter.variable)}>
      <body className="antialiased min-h-screen flex flex-col relative bg-[#001507] text-white selection:bg-[#d4ff3f] selection:text-black">
        <div className="fixed inset-0 z-0 opacity-60 pointer-events-none" style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}>

          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <LiquidEther
              colors={['#D4FF3F', '#4fa834', '#d4ff3f']}
              mouseForce={20}
              cursorSize={100}
              isViscous
              viscous={30}
              iterationsViscous={32}
              iterationsPoisson={32}
              resolution={0.5}
              isBounce={false}
              autoDemo
              autoSpeed={0.5}
              autoIntensity={2.2}
              takeoverDuration={0.25}
              autoResumeDelay={3000}
              autoRampDuration={0.6}
            />
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
