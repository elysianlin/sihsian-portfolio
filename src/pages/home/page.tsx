import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SiteNav from "@/components/feature/SiteNav";
import SiteFooter from "@/components/feature/SiteFooter";
import Marquee from "@/components/feature/Marquee";
import Hero from "@/pages/home/components/Hero";
import About from "@/pages/home/components/About";
import Experience from "@/pages/home/components/Experience";
import Projects from "@/pages/home/components/Projects";
import WebWork from "@/pages/home/components/WebWork";
import Skills from "@/pages/home/components/Skills";
import Resume from "@/pages/home/components/Resume";
import Contact from "@/pages/home/components/Contact";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background-50">
      <SiteNav />
      <main className="w-full flex-1">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <WebWork />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}