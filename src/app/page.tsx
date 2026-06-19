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

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen z-10 relative">
      <Navbar />
      <main className="flex-1 flex flex-col justify-center">
        <div id="home"><Hero /></div>
        <div id="services"><Services /></div>
        <div id="about"><About /></div>
        <div id="process"><Process /></div>
        <div id="work"><Case /></div>
        <div id="projects"><Projects /></div>
        <div id="faq"><Faq /></div>
        <div id="contact"><Contact /></div>
      </main>
      <Footer />
    </div>
  );
}
