import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "섭외 문의는 어떻게 진행되나요?",
    a: "하단의 섭외 문의 폼을 통해 신청하시거나 담당 매니저에게 직접 연락 주시면 됩니다. 접수 후 영업일 기준 1~2일 이내에 답변 드립니다.",
  },
  {
    q: "공연 섭외 비용은 얼마인가요?",
    a: "행사 규모, 공연 시간, 이동 거리, 요청 사항 등에 따라 비용이 상이합니다. 정확한 견적은 문의 주시면 내용 확인 후 안내 드립니다.",
  },
  {
    q: "어떤 종류의 행사에 출연 가능한가요?",
    a: "기업 행사, 콘서트, 페스티벌, 팬미팅, 방송 프로그램, 시상식, 브랜드 론칭 이벤트, 대학 축제 등 다양한 형태의 행사 출연이 가능합니다.",
  },
  {
    q: "광고 및 브랜드 협업은 어떻게 진행되나요?",
    a: "CF, SNS 콘텐츠, 브랜드 앰배서더 계약, 화보 촬영 등 다양한 형태로 협업 가능합니다. 브랜드 방향성과 아티스트 이미지의 적합성을 먼저 검토한 후 진행됩니다.",
  },
  {
    q: "섭외 가능 기간은 어떻게 확인하나요?",
    a: "현재 스케줄은 담당 매니저를 통해 확인 가능합니다. 최소 1개월 전 사전 문의를 권장하며, 대형 행사의 경우 3개월 이상 전 문의를 추천드립니다.",
  },
  {
    q: "해외 행사도 가능한가요?",
    a: "네, 일본, 중국, 동남아, 북미, 유럽 등 해외 행사도 가능합니다. 해외 출연의 경우 항공, 숙박 등 제반 비용 및 조건에 대해 별도 협의가 필요합니다.",
  },
  {
    q: "공연 전 리허설은 어떻게 진행되나요?",
    a: "행사 당일 또는 전날 충분한 사운드 체크 및 리허설 시간이 필요합니다. 구체적인 일정은 계약 시 사전에 협의하여 조율합니다.",
  },
];

export default function FaqSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0E0E10] overflow-hidden"
    >
      <span className="section-ghost-number">10</span>

      <div className="max-w-[900px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            10 — FAQ
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 섭외 Q&A
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        <div className="space-y-0">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="border-b border-[#2E2E35]"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(16px)",
                  transition: `all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.06}s`,
                }}
              >
                <button
                  className="w-full flex items-center justify-between py-5 text-left group"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span
                    className={`font-bold transition-colors duration-200 pr-8 ${isOpen ? "text-[#C9A96E]" : "text-[#F0EEE8] group-hover:text-[#C9A96E]"}`}
                    style={{ fontSize: "16px" }}
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-[#C9A96E] flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{
                    maxHeight: isOpen ? "500px" : "0",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p
                    className="pb-5 text-[#F0EEE8]/60 leading-relaxed"
                    style={{ fontSize: "15px", lineHeight: "1.9" }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
