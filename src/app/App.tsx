import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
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
import websiteSound from "../assets/sound.mpeg";

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userInteractedRef = useRef(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.volume = 1;

    const tryPlayAudio = async () => {
      try {
        await audio.play();
        setIsAudioPlaying(true);
        return true;
      } catch {
        // Mobile browsers often block sound until a valid user gesture.
        setIsAudioPlaying(false);
        return false;
      }
    };

    void tryPlayAudio();

    const handleInteraction = async () => {
      userInteractedRef.current = true;
      const didPlay = await tryPlayAudio();
      if (didPlay) {
        window.removeEventListener("pointerdown", handleInteraction);
        window.removeEventListener("keydown", handleInteraction);
        window.removeEventListener("touchstart", handleInteraction);
      }
    };

    const handleCanPlay = () => {
      if (userInteractedRef.current && audio.paused) {
        void tryPlayAudio();
      }
    };

    const handlePause = () => {
      setIsAudioPlaying(false);
    };

    const handlePlay = () => {
      setIsAudioPlaying(true);
    };

    window.addEventListener("pointerdown", handleInteraction);
    window.addEventListener("keydown", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);
    audio.addEventListener("canplaythrough", handleCanPlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    return () => {
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      audio.removeEventListener("canplaythrough", handleCanPlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    userInteractedRef.current = true;

    if (audio.paused) {
      try {
        await audio.play();
        setIsAudioPlaying(true);
      } catch {
        setIsAudioPlaying(false);
      }
      return;
    }

    audio.pause();
    setIsAudioPlaying(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <audio ref={audioRef} src={websiteSound} loop preload="auto" />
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

      <button
        type="button"
        onClick={() => {
          void toggleAudio();
        }}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/80 px-4 py-3 text-sm font-medium text-white shadow-lg backdrop-blur-md transition hover:bg-slate-900"
        aria-pressed={isAudioPlaying}
        aria-label={isAudioPlaying ? "Turn sound off" : "Turn sound on"}
      >
        {isAudioPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        <span>{isAudioPlaying ? "Sound On" : "Sound Off"}</span>
      </button>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
