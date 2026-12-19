import Navbar from "@/components/core/Navbar";
import Loading from "@/components/sections/Loading";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Numbers from "@/components/sections/Numbers";
import Skills from "@/components/sections/Skills";
import Timeline from "@/components/sections/Timeline";
import Projects from "@/components/sections/Projects";
import VibeCoding from "@/components/sections/VibeCoding";
import Advantages from "@/components/sections/Advantages";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import SectionDivider from "@/components/core/SectionDivider";
import SiteBackground from "@/components/core/SiteBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05070d] text-stone-100">
      <SiteBackground />
      <Loading />
      <Navbar />

      <div className="relative z-10">
        <Hero />
        <SectionDivider variant="wire" />
        <About />
        <SectionDivider variant="wire" />
        <Numbers />
        <SectionDivider variant="wire" />
        <Skills />
        <SectionDivider variant="wire" />
        <Timeline />
        <SectionDivider variant="wire" />
        <Projects />
        <SectionDivider variant="slash" />
        <VibeCoding />
        <SectionDivider variant="wave" />
        <Advantages />
        <SectionDivider variant="wire" />
        <Contact />
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}