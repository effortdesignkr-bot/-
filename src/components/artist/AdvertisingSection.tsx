import { useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { Tv2, Share2, Crown, ArrowRight } from "lucide-react";

const adCategories = [
  { icon: Tv2, label: "CF 광고" },
  { icon: Share2, label: "SNS 콘텐츠" },
  { icon: Crown, label: "브랜드 앰배서더" },
  { icon: Tv2, label: "디지털 광고" },
  { icon: Share2, label: "인플루언서 마케팅" },
  { icon: Crown, label: "화보 촬영" },
];

const pastBrands = [
  "Samsung", "LG", "Hyundai", "Nike", "Louis Vuitton", "Chanel",
  "Dior", "Laneige", "Innisfree", "Etude", "Starbucks", "Pepsi",
];

export default function AdvertisingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.15 });

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="advertising"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0A0A0C] overflow-hidden"
    >
      <span className="section-ghost-number">05</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            05 — ADVERTISING
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 광고 섭외
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        <div
          className={`rounded-2xl border border-[#2E2E35] bg-[#1A1A1F] overflow-hidden transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-[#C9A96E]/60 to-transparent" />

          <div className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Left */}
              <div>
                <p
                  className="text-[#F0EEE8]/50 font-medium mb-4"
                  style={{ fontSize: "14px" }}
                >
                  광고 카테고리
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {adCategories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <div
                        key={cat.label}
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#2E2E35] bg-[#0E0E10] hover:border-[#C9A96E]/50 hover:bg-[#C9A96E]/5 transition-all duration-300 group cursor-default"
                      >
                        <Icon size={14} className="text-[#C9A96E]" />
                        <span
                          className="text-[#F0EEE8]/80 group-hover:text-[#F0EEE8] font-medium"
                          style={{ fontSize: "14px" }}
                        >
                          {cat.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-4">
                  <p
                    className="text-[#F0EEE8] font-semibold"
                    style={{ fontSize: "18px" }}
                  >
                    왜 웬디인가요?
                  </p>
                  <ul className="space-y-3">
                    {[
                      "500만+ 팔로워의 강력한 영향력",
                      "10대~30대 핵심 타겟층 보유",
                      "다양한 브랜드 협업 경험",
                      "높은 신뢰도와 긍정적 이미지",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2 w-1.5 h-1.5 flex-shrink-0 rounded-full bg-[#C9A96E]" />
                        <span className="text-[#F0EEE8]/70" style={{ fontSize: "15px" }}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right — Brand logos */}
              <div>
                <p
                  className="text-[#F0EEE8]/50 font-medium mb-4"
                  style={{ fontSize: "14px" }}
                >
                  협업 브랜드
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {pastBrands.map((brand) => (
                    <div
                      key={brand}
                      className="flex items-center justify-center h-14 rounded-xl border border-[#2E2E35] bg-[#0E0E10] hover:border-[#C9A96E]/40 transition-all duration-300 group cursor-default"
                    >
                      <span
                        className="text-[#F0EEE8]/30 group-hover:text-[#F0EEE8]/70 font-bold transition-all duration-300"
                        style={{ fontSize: "13px", letterSpacing: "0.05em" }}
                      >
                        {brand}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#2E2E35] flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={scrollToContact}
                className="flex items-center gap-3 px-8 py-4 bg-[#C9A96E] text-[#0E0E10] font-bold rounded-full hover:bg-[#D4B87A] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(201,169,110,0.4)] active:scale-[0.97]"
                style={{ fontSize: "16px" }}
              >
                광고 협의 문의하기
                <ArrowRight size={18} />
              </button>
              <p className="text-[#F0EEE8]/40" style={{ fontSize: "13px" }}>
                * 광고 단가는 캠페인 규모 및 계약 기간에 따라 다릅니다
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
