import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

export default function BioSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.2 });

  return (
    <section
      id="bio"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0E0E10] overflow-hidden"
    >
      {/* Ghost number */}
      <span className="section-ghost-number">02</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        {/* Section label */}
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            02 — ARTIST BIO
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 소개
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — Portrait */}
          <div
            className={`relative transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            <div className="relative rounded-[20px] overflow-hidden aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80"
                alt="Artist Portrait"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-[#C9A96E]" />
                  <span
                    className="text-[#C9A96E] font-semibold"
                    style={{ fontSize: "12px", letterSpacing: "0.15em" }}
                  >
                    WENDY · 웬디
                  </span>
                </div>
              </div>
            </div>
            {/* Accent border frame */}
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 border-r-2 border-b-2 border-[#C9A96E]/30 rounded-br-[20px]"
            />
          </div>

          {/* Right — Bio text */}
          <div
            className={`relative transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            {/* Vertical rule */}
            <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#C9A96E]/60 via-[#C9A96E]/20 to-transparent -ml-8" />

            <div className="space-y-6">
              <p
                className="text-[#F0EEE8] font-bold leading-relaxed"
                style={{ fontSize: "20px" }}
              >
                "목소리 하나로 무대를 지배하는 아티스트,<br />
                <span className="text-[#C9A96E]">웬디</span>의 이야기"
              </p>

              <p
                className="text-[#F0EEE8]/70 leading-relaxed"
                style={{ fontSize: "16px", lineHeight: "1.9" }}
              >
                웬디는 2014년 Red Velvet의 멤버로 데뷔하여, 독보적인 보컬 실력으로 대한민국을 대표하는 
                아티스트로 자리매김했습니다. 강렬한 고음부터 섬세한 감성 표현까지, 장르를 초월하는 
                음악적 역량을 갖추고 있습니다.
              </p>

              <p
                className="text-[#F0EEE8]/70 leading-relaxed"
                style={{ fontSize: "16px", lineHeight: "1.9" }}
              >
                솔로 활동을 통해 R&B, 팝, 발라드 등 다양한 장르를 소화하며 음악적 스펙트럼을 
                넓혀왔습니다. 수많은 브랜드 앰배서더, 방송 광고, 대형 공연 무대에 올라 
                대중과 활발히 소통하고 있습니다.
              </p>

              <p
                className="text-[#F0EEE8]/70 leading-relaxed"
                style={{ fontSize: "16px", lineHeight: "1.9" }}
              >
                기업 행사, 콘서트, 페스티벌 등 다양한 공연 현장에서 검증된 퍼포먼스를 
                선보이며 주최 측과 관객 모두를 만족시키는 최상의 결과를 이끌어냅니다.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2E2E35]">
                {[
                  { num: "10+", label: "활동 년수" },
                  { num: "50+", label: "브랜드 협업" },
                  { num: "200+", label: "무대 공연" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div
                      className="text-[#C9A96E] font-black"
                      style={{ fontSize: "28px" }}
                    >
                      {s.num}
                    </div>
                    <div
                      className="text-[#F0EEE8]/50 font-medium"
                      style={{ fontSize: "13px" }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
