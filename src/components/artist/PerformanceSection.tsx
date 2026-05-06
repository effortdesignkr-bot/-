import { useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { Mic2, Music, Building2, Radio, ArrowRight } from "lucide-react";

const performanceTypes = [
  { icon: Mic2, label: "콘서트" },
  { icon: Music, label: "페스티벌" },
  { icon: Building2, label: "기업행사" },
  { icon: Radio, label: "방송출연" },
  { icon: Mic2, label: "팬미팅" },
  { icon: Building2, label: "시상식" },
  { icon: Music, label: "갈라쇼" },
  { icon: Radio, label: "대학축제" },
];

const pricingTiers = [
  {
    tier: "Basic",
    label: "기본 공연",
    desc: "소규모 기업행사 · 내부 행사",
    price: "협의",
    features: ["공연 시간 30분", "기본 음향 지원", "이동비 별도"],
    highlight: false,
  },
  {
    tier: "Standard",
    label: "단독 콘서트",
    desc: "중규모 공연 · 페스티벌 출연",
    price: "협의",
    features: ["공연 시간 60분", "전문 음향·조명 협의", "리허설 포함", "이동비 포함"],
    highlight: true,
  },
  {
    tier: "Premium",
    label: "VIP 단독 공연",
    desc: "대형 기업행사 · 프리미엄 이벤트",
    price: "협의",
    features: ["공연 시간 협의", "풀 프로덕션 지원", "VIP 포토타임", "맞춤 셋리스트", "전담 매니저"],
    highlight: false,
  },
];

export default function PerformanceSection() {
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
      id="performance"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0E0E10] overflow-hidden"
    >
      <span className="section-ghost-number">04</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            04 — PERFORMANCE BOOKING
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 공연 섭외
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        {/* Main card */}
        <div
          className={`rounded-2xl border border-[#2E2E35] bg-[#1A1A1F] overflow-hidden transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Top accent */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#C9A96E]/60 to-transparent" />

          <div className="p-8 md:p-12">
            {/* Performance type tags */}
            <div className="mb-10">
              <p
                className="text-[#F0EEE8]/50 font-medium mb-4"
                style={{ fontSize: "14px" }}
              >
                공연 유형
              </p>
              <div className="flex flex-wrap gap-3">
                {performanceTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <div
                      key={type.label}
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#2E2E35] bg-[#0E0E10] hover:border-[#C9A96E]/50 hover:bg-[#C9A96E]/5 transition-all duration-300 group cursor-default"
                    >
                      <Icon size={14} className="text-[#C9A96E]" />
                      <span
                        className="text-[#F0EEE8]/80 group-hover:text-[#F0EEE8] font-medium"
                        style={{ fontSize: "14px" }}
                      >
                        {type.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pricing table */}
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {pricingTiers.map((tier) => (
                <div
                  key={tier.tier}
                  className={`relative rounded-xl p-6 border transition-all duration-300 ${
                    tier.highlight
                      ? "border-[#C9A96E]/50 bg-gradient-to-b from-[#C9A96E]/5 to-transparent shadow-[0_0_30px_rgba(201,169,110,0.1)]"
                      : "border-[#2E2E35] bg-[#0E0E10]/60"
                  }`}
                >
                  {tier.highlight && (
                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#C9A96E] text-[#0E0E10] font-bold rounded-full"
                      style={{ fontSize: "11px", letterSpacing: "0.05em" }}
                    >
                      POPULAR
                    </div>
                  )}
                  <div
                    className="text-[#C9A96E] font-bold mb-1"
                    style={{ fontSize: "12px", letterSpacing: "0.15em" }}
                  >
                    {tier.tier.toUpperCase()}
                  </div>
                  <div
                    className="text-[#F0EEE8] font-bold mb-1"
                    style={{ fontSize: "20px" }}
                  >
                    {tier.label}
                  </div>
                  <div
                    className="text-[#F0EEE8]/50 mb-4"
                    style={{ fontSize: "13px" }}
                  >
                    {tier.desc}
                  </div>
                  <div
                    className="text-[#C9A96E] font-black mb-5"
                    style={{ fontSize: "28px" }}
                  >
                    {tier.price}
                  </div>
                  <ul className="space-y-2">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                        <span className="text-[#F0EEE8]/70" style={{ fontSize: "14px" }}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={scrollToContact}
                className="flex items-center gap-3 px-8 py-4 bg-[#C9A96E] text-[#0E0E10] font-bold rounded-full hover:bg-[#D4B87A] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(201,169,110,0.4)] active:scale-[0.97]"
                style={{ fontSize: "16px" }}
              >
                공연 섭외 문의하기
                <ArrowRight size={18} />
              </button>
              <p className="text-[#F0EEE8]/40" style={{ fontSize: "13px" }}>
                * 가격은 행사 규모 및 조건에 따라 협의 가능합니다
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
