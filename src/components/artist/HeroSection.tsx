import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollDown = () => {
    const el = document.getElementById("bio");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="profile"
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translateY(${scrollY * 0.4}px)`,
          willChange: "transform",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&q=85"
          alt="Artist Hero"
          className="w-full h-full object-cover object-top"
          style={{ minHeight: "120vh" }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E10]/60 via-[#0E0E10]/30 to-[#0E0E10]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E10]/80 via-transparent to-[#0E0E10]/40" />
      </div>

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03] z-[2]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end min-h-screen pb-20 px-6 md:px-16 max-w-[1400px] mx-auto">
        <div className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Agency tag */}
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-[#C9A96E]/40 rounded-full bg-[#C9A96E]/5 backdrop-blur-sm"
            style={{ fontSize: "12px", letterSpacing: "0.15em" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] animate-pulse" />
            <span className="text-[#C9A96E] font-semibold uppercase">PREMIUM ARTIST</span>
          </div>

          {/* Main name */}
          <h1
            className="text-[#F0EEE8] font-black leading-none mb-4 tracking-tight"
            style={{
              fontSize: "clamp(56px, 12vw, 140px)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
            }}
          >
            WENDY
          </h1>

          {/* Korean name + tagline */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10">
            <span
              className="text-[#C9A96E] font-bold"
              style={{ fontSize: "clamp(20px, 3vw, 32px)" }}
            >
              웬디
            </span>
            <div className="hidden md:block w-px h-8 bg-[#2E2E35]" />
            <span
              className="text-[#F0EEE8]/60 font-light italic"
              style={{ fontSize: "clamp(16px, 2vw, 24px)" }}
            >
              "목소리로 감동을 전하는 아티스트"
            </span>
          </div>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-3">
            {[
              { label: "소속사", value: "SM Entertainment" },
              { label: "장르", value: "R&B · Pop · Ballad" },
              { label: "데뷔", value: "2014년" },
              { label: "활동", value: "솔로 · 그룹" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1F]/80 backdrop-blur-sm border border-[#2E2E35]"
              >
                <span
                  className="text-[#C9A96E] font-semibold"
                  style={{ fontSize: "12px", letterSpacing: "0.05em" }}
                >
                  {stat.label}
                </span>
                <span className="w-px h-3 bg-[#2E2E35]" />
                <span
                  className="text-[#F0EEE8]/80"
                  style={{ fontSize: "13px" }}
                >
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll down indicator */}
        <button
          onClick={handleScrollDown}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#F0EEE8]/40 hover:text-[#C9A96E] transition-all duration-300 group"
        >
          <span style={{ fontSize: "12px", letterSpacing: "0.1em" }}>SCROLL</span>
          <ChevronDown size={20} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}
