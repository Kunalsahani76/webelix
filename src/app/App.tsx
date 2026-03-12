import { useEffect, useRef } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import websiteSound from "../assets/sound.mp3";

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.volume = 1;
    audio.load();

    const tryPlayAudio = async () => {
      try {
        await audio.play();
        return true;
      } catch {
        return false;
      }
    };

    void tryPlayAudio();

    const handleInteraction = () => {
      void tryPlayAudio().then((didPlay) => {
        if (didPlay) {
          window.removeEventListener("pointerdown", handleInteraction);
          window.removeEventListener("touchstart", handleInteraction);
          window.removeEventListener("keydown", handleInteraction);
        }
      });
    };

    window.addEventListener("pointerdown", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <audio ref={audioRef} src={websiteSound} autoPlay loop preload="auto" playsInline />
      <Navigation />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="portfolio">
          <Portfolio />
        </section>

        <section id="why-us">
          <WhyChooseUs />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
