import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Beyond from "@/components/Beyond";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <div className="max-w-6xl mx-auto w-full">
        <Hero />
      </div>
      <div className="w-full border-t border-[var(--border)]" />
      <About />
      <div className="w-full border-t border-[var(--border)]" />
      <Capabilities />
      <div className="w-full border-t border-[var(--border)]" />
      <Education />
      <div className="w-full border-t border-[var(--border)]" />
      <Experience />
      <div className="w-full border-t border-[var(--border)]" />
      <Projects />
      <div className="w-full border-t border-[var(--border)]" />
      <Beyond />
      <Contact />
      <div className="max-w-6xl mx-auto w-full">
        <Footer />
      </div>
    </main>
  );
}
