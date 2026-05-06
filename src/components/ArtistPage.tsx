import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import NavBar from "./artist/NavBar";
import HeroSection from "./artist/HeroSection";
import BioSection from "./artist/BioSection";
import AchievementsSection from "./artist/AchievementsSection";
import PerformanceSection from "./artist/PerformanceSection";
import AdvertisingSection from "./artist/AdvertisingSection";
import VideosSection from "./artist/VideosSection";
import BrandsSection from "./artist/BrandsSection";
import MusicSection from "./artist/MusicSection";
import CareerSection from "./artist/CareerSection";
import FaqSection from "./artist/FaqSection";
import TestimonialsSection from "./artist/TestimonialsSection";
import ContactSection from "./artist/ContactSection";

const SECTIONS = [
  "profile",
  "bio",
  "achievements",
  "performance",
  "advertising",
  "videos",
  "brands",
  "music",
  "career",
  "faq",
  "testimonials",
  "contact",
];

export default function ArtistPage() {
  const [activeSection, setActiveSection] = useState("profile");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = SECTIONS[0];

      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#0E0E10",
        color: "#F0EEE8",
        fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
      }}
    >
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "#1A1A1F",
            border: "1px solid #C9A96E",
            color: "#F0EEE8",
          },
        }}
      />
      <NavBar activeSection={activeSection} />
      <HeroSection />
      <BioSection />
      <AchievementsSection />
      <PerformanceSection />
      <AdvertisingSection />
      <VideosSection />
      <BrandsSection />
      <MusicSection />
      <CareerSection />
      <FaqSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
