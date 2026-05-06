import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const milestones = [
  {
    year: "2012",
    title: "SM 엔터테인먼트 연습생 입사",
    desc: "오디션을 통해 SM 엔터테인먼트에 입사, 본격적인 아티스트 트레이닝 시작",
    tags: ["연습생", "보컬 트레이닝"],
  },
  {
    year: "2014",
    title: "Red Velvet 멤버로 데뷔",
    desc: "싱글 'Happiness'로 그룹 Red Velvet의 멤버로 공식 데뷔, 메인 보컬 포지션",
    tags: ["데뷔", "Red Velvet"],
  },
  {
    year: "2017",
    title: "첫 정규 앨범 참여",
    desc: "'Perfect Velvet' 앨범으로 그룹의 음악적 성장을 이끌며 보컬 역량 인정받음",
    tags: ["정규앨범", "빌보드 차트"],
  },
  {
    year: "2019",
    title: "아시아 투어 & Psycho 발매",
    desc: "아시아 9개 도시 투어 완료. 'Psycho' 발매 후 각종 음악 차트 1위 기록",
    tags: ["투어", "차트 1위", "한류"],
  },
  {
    year: "2021",
    title: "솔로 데뷔 'Like Water'",
    desc: "첫 솔로 EP 'Like Water' 발매, 멜론 실시간 차트 1위 및 해외 차트 진입",
    tags: ["솔로 데뷔", "차트 1위"],
  },
  {
    year: "2022",
    title: "브랜드 앰배서더 & 글로벌 확장",
    desc: "국내외 20여개 브랜드 광고 진행, 일본·미국 시장 진출 활발",
    tags: ["앰배서더", "글로벌"],
  },
  {
    year: "2023",
    title: "솔로 콘서트 & 신보 발매",
    desc: "첫 단독 콘서트 성황리 개최, 새 솔로 앨범으로 음악적 성장 지속",
    tags: ["콘서트", "솔로"],
  },
  {
    year: "2024",
    title: "현재 진행 중",
    desc: "다양한 콘텐츠 및 브랜드 활동 확장 중. 섭외 가능 상태",
    tags: ["활동 중", "섭외 가능"],
    current: true,
  },
];

export default function CareerSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.1 });

  return (
    <section
      id="career"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0A0A0C] overflow-hidden"
    >
      <span className="section-ghost-number">09</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            09 — CAREER TIMELINE
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 커리어
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Glowing left border line */}
          <div
            className="absolute left-[11px] md:left-[15px] top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(to bottom, #C9A96E, rgba(201,169,110,0.3), transparent)",
              boxShadow: "0 0 12px rgba(201,169,110,0.3)",
            }}
          />

          <div className="space-y-8">
            {milestones.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex gap-6 md:gap-10 transition-all duration-700`}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-20px)",
                  transitionDelay: `${i * 0.08}s`,
                }}
              >
                {/* Dot */}
                <div className="relative flex-shrink-0 mt-1">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      item.current
                        ? "border-[#C9A96E] bg-[#C9A96E] shadow-[0_0_16px_rgba(201,169,110,0.6)]"
                        : "border-[#C9A96E]/60 bg-[#0A0A0C]"
                    }`}
                  >
                    {item.current && (
                      <div className="w-2 h-2 rounded-full bg-[#0E0E10]" />
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex flex-wrap items-baseline gap-3 mb-2">
                    <span
                      className="text-[#C9A96E] font-black"
                      style={{ fontSize: "24px" }}
                    >
                      {item.year}
                    </span>
                    <h3
                      className="text-[#F0EEE8] font-bold"
                      style={{ fontSize: "18px" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p
                    className="text-[#F0EEE8]/60 leading-relaxed mb-3"
                    style={{ fontSize: "15px", lineHeight: "1.8" }}
                  >
                    {item.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#1A1A1F] border border-[#2E2E35] text-[#C9A96E] font-medium"
                        style={{ fontSize: "12px" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
