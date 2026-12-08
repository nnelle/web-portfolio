
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />

      <main
        id="home"
        className="relative min-h-screen flex-1 overflow-hidden"
      >
        <Hero />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
