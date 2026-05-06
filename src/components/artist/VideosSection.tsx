import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { Play, X } from "lucide-react";

const videos = [
  {
    id: "dQw4w9WgXcQ",
    title: "Wendy - 'Like Water' MV",
    desc: "2021 솔로 데뷔곡",
    views: "1,200만 뷰",
    thumb: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Red Velvet 'Psycho' Live",
    desc: "2019 정기 콘서트",
    views: "850만 뷰",
    thumb: "https://images.unsplash.com/photo-1501386761578-eaa54b4f9f81?w=600&q=80",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Wendy 'Best Thing I Ever Did'",
    desc: "솔로 퍼포먼스 영상",
    views: "620만 뷰",
    thumb: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  },
  {
    id: "dQw4w9WgXcQ",
    title: "기업 행사 Special Stage",
    desc: "2023 대기업 창립 기념",
    views: "비공개",
    thumb: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80",
  },
];

export default function VideosSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.15 });
  const [modalVideo, setModalVideo] = useState<string | null>(null);

  return (
    <section
      id="videos"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0E0E10] overflow-hidden"
    >
      <span className="section-ghost-number">06</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            06 — PERFORMANCE VIDEOS
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 공연 영상
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {videos.map((video, i) => (
            <button
              key={i}
              onClick={() => setModalVideo(video.id)}
              className="relative group overflow-hidden rounded-2xl border border-[#2E2E35] transition-all duration-500 hover:border-[#C9A96E]/40 text-left"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(24px)",
                transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.1}s`,
              }}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.thumb}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0E0E10]/40 group-hover:bg-[#0E0E10]/20 transition-all duration-300" />

                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#C9A96E]/20 backdrop-blur-sm border border-[#C9A96E]/50 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C9A96E]/30 group-hover:shadow-[0_0_30px_rgba(201,169,110,0.4)]">
                    <Play size={24} className="text-[#F0EEE8] ml-1" fill="#F0EEE8" />
                  </div>
                </div>

                {/* Views badge */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-[#0E0E10]/70 backdrop-blur-sm">
                  <span className="text-[#F0EEE8]/70" style={{ fontSize: "12px" }}>
                    {video.views}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 bg-[#1A1A1F]">
                <div
                  className="text-[#F0EEE8] font-bold mb-1"
                  style={{ fontSize: "16px" }}
                >
                  {video.title}
                </div>
                <div className="text-[#F0EEE8]/50" style={{ fontSize: "13px" }}>
                  {video.desc}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0E10]/90 backdrop-blur-md p-4"
          onClick={() => setModalVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-[#2E2E35] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${modalVideo}?autoplay=1`}
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <button
              onClick={() => setModalVideo(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0E0E10]/80 border border-[#2E2E35] flex items-center justify-center text-[#F0EEE8] hover:border-[#C9A96E] transition-all duration-300"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
