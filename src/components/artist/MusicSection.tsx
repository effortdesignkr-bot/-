import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { ExternalLink } from "lucide-react";

const tracks = [
  {
    id: 1,
    title: "Like Water",
    album: "Like Water",
    year: "2021",
    duration: "3:47",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&q=80",
    streaming: {
      melon: "#",
      spotify: "#",
      youtube: "#",
    },
    playing: false,
  },
  {
    id: 2,
    title: "Best Thing I Ever Did",
    album: "솔로 싱글",
    year: "2022",
    duration: "3:22",
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&q=80",
    streaming: {
      melon: "#",
      spotify: "#",
      youtube: "#",
    },
    playing: false,
  },
  {
    id: 3,
    title: "Psycho",
    album: "The ReVe Festival 'Finale'",
    year: "2019",
    duration: "3:34",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&q=80",
    streaming: {
      melon: "#",
      spotify: "#",
      youtube: "#",
    },
    playing: false,
  },
  {
    id: 4,
    title: "Wildside",
    album: "솔로 EP",
    year: "2023",
    duration: "3:12",
    cover: "https://images.unsplash.com/photo-1501386761578-eaa54b4f9f81?w=200&q=80",
    streaming: {
      melon: "#",
      spotify: "#",
      youtube: "#",
    },
    playing: false,
  },
  {
    id: 5,
    title: "Bad Boy",
    album: "Perfect Velvet",
    year: "2017",
    duration: "3:28",
    cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&q=80",
    streaming: {
      melon: "#",
      spotify: "#",
      youtube: "#",
    },
    playing: false,
  },
];

function WaveformIcon({ active }: { active: boolean }) {
  return (
    <div className="flex items-center gap-0.5 h-5">
      {[1, 2, 3, 4, 5].map((_, i) => (
        <div
          key={i}
          className="w-0.5 rounded-full bg-[#C9A96E]"
          style={{
            height: active ? undefined : "4px",
            animation: active ? `waveform ${0.8 + i * 0.15}s ease-in-out ${i * 0.1}s infinite` : undefined,
          }}
        />
      ))}
    </div>
  );
}

export default function MusicSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.15 });
  const [activeTrack, setActiveTrack] = useState<number | null>(null);

  return (
    <section
      id="music"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0E0E10] overflow-hidden"
    >
      <span className="section-ghost-number">08</span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            08 — DISCOGRAPHY
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 대표곡
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
        </div>

        {/* Track list */}
        <div className="space-y-2">
          {/* Header */}
          <div className="hidden md:grid grid-cols-[40px_1fr_1fr_120px_160px] gap-4 px-5 pb-3 border-b border-[#2E2E35]">
            <span className="text-[#F0EEE8]/30" style={{ fontSize: "12px" }}>#</span>
            <span className="text-[#F0EEE8]/30" style={{ fontSize: "12px" }}>제목</span>
            <span className="text-[#F0EEE8]/30" style={{ fontSize: "12px" }}>앨범</span>
            <span className="text-[#F0EEE8]/30 text-right" style={{ fontSize: "12px" }}>연도</span>
            <span className="text-[#F0EEE8]/30 text-right" style={{ fontSize: "12px" }}>스트리밍</span>
          </div>

          {tracks.map((track, i) => {
            const isActive = activeTrack === track.id;
            return (
              <div
                key={track.id}
                className={`group rounded-xl md:grid md:grid-cols-[40px_1fr_1fr_120px_160px] gap-4 items-center px-5 py-4 transition-all duration-300 cursor-pointer hover:bg-[#1A1A1F] ${isActive ? "bg-[#1A1A1F] border border-[#C9A96E]/30" : "border border-transparent"}`}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-20px)",
                  transition: `all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.08}s`,
                }}
                onClick={() => setActiveTrack(isActive ? null : track.id)}
              >
                {/* Number / Waveform */}
                <div className="flex items-center justify-center w-8 h-8 shrink-0">
                  {isActive ? (
                    <WaveformIcon active={true} />
                  ) : (
                    <span
                      className="text-[#F0EEE8]/40 group-hover:text-[#C9A96E] font-medium"
                      style={{ fontSize: "14px" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                </div>

                {/* Title + cover */}
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={track.cover}
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`font-bold truncate ${isActive ? "text-[#C9A96E]" : "text-[#F0EEE8]"}`}
                      style={{ fontSize: "16px" }}
                    >
                      {track.title}
                    </div>
                    <div className="text-[#F0EEE8]/40 truncate md:hidden" style={{ fontSize: "13px" }}>
                      {track.album} · {track.year}
                    </div>
                  </div>
                </div>

                {/* Album */}
                <div className="hidden md:block text-[#F0EEE8]/50 truncate" style={{ fontSize: "14px" }}>
                  {track.album}
                </div>

                {/* Year */}
                <div className="hidden md:block text-[#F0EEE8]/50 text-right" style={{ fontSize: "14px" }}>
                  {track.year}
                </div>

                {/* Streaming */}
                <div className="hidden md:flex items-center justify-end gap-2">
                  {[
                    { label: "M", color: "#00CD3C" },
                    { label: "S", color: "#1DB954" },
                    { label: "YT", color: "#FF0000" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 px-2 py-1 rounded-full border border-[#2E2E35] hover:border-[#C9A96E]/50 transition-all duration-300 group/link"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="text-[#F0EEE8]/50 group-hover/link:text-[#F0EEE8]" style={{ fontSize: "11px" }}>
                        {s.label}
                      </span>
                      <ExternalLink size={10} className="text-[#F0EEE8]/30" />
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
