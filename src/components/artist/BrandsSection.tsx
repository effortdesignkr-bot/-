import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const brands = [
  "Samsung", "LG Electronics", "Hyundai Motor", "Nike Korea", "Louis Vuitton",
  "Chanel Beauty", "Dior Korea", "Laneige", "Innisfree", "Sulwhasoo",
  "Starbucks Korea", "Pepsi Korea", "Coca-Cola", "Apple Korea", "Google",
  "Adidas Korea", "Puma", "MCM", "Versace", "Burberry",
];

export default function BrandsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.15 });

  return (
    <section
      id="brands"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0A0A0C] overflow-hidden"
    >
      <span className="section-ghost-number">07</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            07 — BRAND COLLABORATIONS
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 협업 브랜드
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
          <p
            className="mt-4 text-[#F0EEE8]/50"
            style={{ fontSize: "16px" }}
          >
            국내외 최상위 브랜드들과의 파트너십
          </p>
        </div>

        <div
          className={`flex flex-wrap gap-3 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {brands.map((brand, i) => (
            <div
              key={brand}
              className="group px-5 py-3 rounded-xl border border-[#2E2E35] bg-[#1A1A1F] cursor-default transition-all duration-400 hover:border-[#C9A96E]/50 hover:bg-[#C9A96E]/5 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(201,169,110,0.1)]"
              style={{
                opacity: inView ? 1 : 0,
                transition: `all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.04}s`,
              }}
            >
              <span
                className="text-[#F0EEE8]/30 group-hover:text-[#C9A96E] font-bold transition-all duration-300"
                style={{ fontSize: "14px", letterSpacing: "0.05em" }}
              >
                {brand}
              </span>
            </div>
          ))}
        </div>

        {/* Decorative line */}
        <div className="mt-16 flex items-center gap-4">
          <div className="flex-1 h-px bg-[#2E2E35]" />
          <span className="text-[#F0EEE8]/20 font-semibold" style={{ fontSize: "12px", letterSpacing: "0.2em" }}>
            AND MORE
          </span>
          <div className="flex-1 h-px bg-[#2E2E35]" />
        </div>
      </div>
    </section>
  );
}
