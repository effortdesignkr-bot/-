import { useRef, useState, useEffect } from "react";
import { useInView } from "@/hooks/useInView";
import { Music2, Users, Star, PlayCircle, Trophy, Globe } from "lucide-react";

const achievements = [
  {
    icon: Music2,
    number: 1,
    suffix: "억+",
    label: "누적 스트리밍",
    description: "국내외 주요 음원 플랫폼 합산",
    span: "col-span-2 md:col-span-1",
    size: "large",
  },
  {
    icon: Users,
    number: 500,
    suffix: "만+",
    label: "SNS 팔로워",
    description: "인스타그램 · 트위터 · 틱톡",
    span: "col-span-2 md:col-span-1",
    size: "medium",
  },
  {
    icon: Star,
    number: 3,
    suffix: "회",
    label: "음방 1위",
    description: "솔로 활동 기준",
    span: "col-span-1",
    size: "small",
  },
  {
    icon: Trophy,
    number: 15,
    suffix: "+",
    label: "수상 이력",
    description: "각종 음악 시상식",
    span: "col-span-1",
    size: "small",
  },
  {
    icon: Globe,
    number: 20,
    suffix: "+",
    label: "해외 진출국",
    description: "아시아·북미·유럽",
    span: "col-span-2 md:col-span-1",
    size: "medium",
  },
  {
    icon: PlayCircle,
    number: 50,
    suffix: "+",
    label: "광고 캠페인",
    description: "국내외 주요 브랜드",
    span: "col-span-2 md:col-span-1",
    size: "medium",
  },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;

    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function AchievementsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.15 });

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0A0A0C] overflow-hidden"
    >
      <span className="section-ghost-number">03</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        {/* Section label */}
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            03 — ACHIEVEMENTS
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 주요 성과
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            const isLarge = item.size === "large";
            return (
              <div
                key={item.label}
                className={`${item.span} ${isLarge ? "md:col-span-2 row-span-2" : ""} shimmer group relative rounded-2xl border border-[#2E2E35] bg-[#1A1A1F] p-6 md:p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A96E]/40 hover:shadow-[0_8px_40px_rgba(201,169,110,0.08)] cursor-default`}
                style={{
                  animationDelay: `${i * 0.1}s`,
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(24px)",
                  transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.1}s`,
                }}
              >
                {/* Icon */}
                <div className="mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center group-hover:bg-[#C9A96E]/20 transition-colors duration-300">
                    <Icon size={20} className="text-[#C9A96E]" />
                  </div>
                </div>

                {/* Number */}
                <div
                  className="text-[#F0EEE8] font-black leading-none mb-2 gold-glow-text"
                  style={{ fontSize: isLarge ? "clamp(48px, 6vw, 80px)" : "clamp(36px, 4vw, 56px)" }}
                >
                  <CountUp target={item.number} suffix={item.suffix} active={inView} />
                </div>

                {/* Label */}
                <div
                  className="text-[#C9A96E] font-bold mb-1"
                  style={{ fontSize: isLarge ? "20px" : "16px" }}
                >
                  {item.label}
                </div>
                <div
                  className="text-[#F0EEE8]/40"
                  style={{ fontSize: "13px" }}
                >
                  {item.description}
                </div>

                {/* Accent corner */}
                <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#C9A96E]/40" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
