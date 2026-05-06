import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    company: "삼성전자",
    logo: "Samsung",
    quote: "웬디 씨는 단순한 아티스트 그 이상이었습니다. 행사 당일 무대 에너지가 압도적이었고, 참석자들의 반응이 폭발적이었습니다. 다음 기회에도 꼭 함께하고 싶습니다.",
    rep: "마케팅팀 이○○ 팀장",
    rating: 5,
  },
  {
    company: "현대자동차",
    logo: "Hyundai",
    quote: "창립 기념 행사에 웬디 씨를 섭외했는데, 임직원들로부터 역대 최고의 공연이라는 피드백을 받았습니다. 전문적인 매니지먼트와 완벽한 퍼포먼스에 감사드립니다.",
    rep: "홍보팀 박○○ 과장",
    rating: 5,
  },
  {
    company: "나이키 코리아",
    logo: "Nike",
    quote: "브랜드 앰배서더로 함께하면서 SNS 팔로워가 40% 증가했습니다. 웬디 씨의 영향력과 진정성 있는 콘텐츠가 소비자들에게 큰 호응을 얻었습니다.",
    rep: "디지털마케팅 김○○ 매니저",
    rating: 5,
  },
  {
    company: "라네즈",
    logo: "Laneige",
    quote: "CF 촬영 현장에서 프로페셔널한 태도와 뛰어난 표현력으로 스태프 모두가 감탄했습니다. 브랜드 이미지와 완벽하게 어우러진 최고의 결과물이 나왔습니다.",
    rep: "브랜드마케팅 최○○ 대리",
    rating: 5,
  },
  {
    company: "멜론 뮤직어워드",
    logo: "Melon",
    quote: "시상식 무대에서의 웬디 씨는 정말 독보적이었습니다. 관객과의 교감, 무대 장악력, 모든 면에서 최고였고 방송 시청률에도 크게 기여했습니다.",
    rep: "행사기획 정○○ PD",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.15 });
  const [current, setCurrent] = useState(0);
  const [dragStart, setDragStart] = useState<number | null>(null);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const handleDragStart = (x: number) => setDragStart(x);
  const handleDragEnd = (x: number) => {
    if (dragStart === null) return;
    const diff = dragStart - x;
    if (diff > 50) next();
    else if (diff < -50) prev();
    setDragStart(null);
  };

  const getVisibleCards = () => {
    const cards = [];
    for (let i = -1; i <= 1; i++) {
      const idx = (current + i + testimonials.length) % testimonials.length;
      cards.push({ ...testimonials[idx], offset: i });
    }
    return cards;
  };

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0A0A0C] overflow-hidden"
    >
      <span className="section-ghost-number">11</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            11 — TESTIMONIALS
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 섭외 추천
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        {/* Carousel */}
        <div
          className={`relative transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Cards */}
          <div
            className="relative flex items-center justify-center gap-4 overflow-hidden"
            style={{ minHeight: "320px" }}
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseUp={(e) => handleDragEnd(e.clientX)}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX)}
          >
            {getVisibleCards().map(({ offset, ...item }, i) => (
              <div
                key={`${item.company}-${i}`}
                className={`transition-all duration-500 rounded-2xl border p-8 flex-shrink-0 ${
                  offset === 0
                    ? "border-[#C9A96E]/40 bg-[#1A1A1F] shadow-[0_0_40px_rgba(201,169,110,0.08)] z-10"
                    : "border-[#2E2E35] bg-[#131316] opacity-40 scale-90"
                }`}
                style={{
                  width: "min(480px, 85vw)",
                  transform: `translateX(${offset * 108}%) scale(${offset === 0 ? 1 : 0.9})`,
                  position: offset !== 0 ? "absolute" : "relative",
                }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-[#C9A96E] fill-[#C9A96E]" />
                  ))}
                </div>

                {/* Quote */}
                <p
                  className="text-[#F0EEE8]/80 leading-relaxed mb-6 italic"
                  style={{ fontSize: "15px", lineHeight: "1.9" }}
                >
                  "{item.quote}"
                </p>

                {/* Company info */}
                <div className="flex items-center gap-4 pt-4 border-t border-[#2E2E35]">
                  <div className="w-10 h-10 rounded-xl bg-[#0E0E10] border border-[#2E2E35] flex items-center justify-center">
                    <span className="text-[#C9A96E] font-bold" style={{ fontSize: "11px" }}>
                      {item.logo.slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <div
                      className="text-[#F0EEE8] font-bold"
                      style={{ fontSize: "16px" }}
                    >
                      {item.company}
                    </div>
                    <div className="text-[#F0EEE8]/50" style={{ fontSize: "13px" }}>
                      {item.rep}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-[#2E2E35] flex items-center justify-center text-[#F0EEE8]/60 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-[#C9A96E]" : "w-1.5 bg-[#2E2E35]"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-[#2E2E35] flex items-center justify-center text-[#F0EEE8]/60 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
