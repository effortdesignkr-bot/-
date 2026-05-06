import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "프로필", href: "#profile" },
  { label: "소개", href: "#bio" },
  { label: "성과", href: "#achievements" },
  { label: "공연섭외", href: "#performance" },
  { label: "광고섭외", href: "#advertising" },
  { label: "영상", href: "#videos" },
  { label: "협업브랜드", href: "#brands" },
  { label: "대표곡", href: "#music" },
  { label: "커리어", href: "#career" },
  { label: "Q&A", href: "#faq" },
  { label: "추천", href: "#testimonials" },
  { label: "섭외문의", href: "#contact" },
];

interface NavBarProps {
  activeSection: string;
}

export default function NavBar({ activeSection }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0E0E10]/95 backdrop-blur-md border-b border-[#2E2E35]"
            : "bg-transparent"
        }`}
        style={{ height: "72px" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#profile")}
            className="flex items-center gap-2 group"
          >
            <span
              className="text-[#C9A96E] font-black tracking-widest uppercase"
              style={{ fontSize: "18px", letterSpacing: "0.2em" }}
            >
              WENDY
            </span>
            <span
              className="text-[#F0EEE8]/30 font-light tracking-widest"
              style={{ fontSize: "12px" }}
            >
              ARTIST
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 10).map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3 py-2 transition-all duration-300 relative group ${
                    isActive ? "text-[#C9A96E]" : "text-[#F0EEE8]/60 hover:text-[#F0EEE8]"
                  }`}
                  style={{ fontSize: "13px", fontWeight: isActive ? 700 : 500 }}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-px bg-[#C9A96E] transition-all duration-300 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavClick("#contact")}
              className="px-6 py-2 border border-[#C9A96E] text-[#C9A96E] font-bold rounded-full transition-all duration-300 hover:bg-[#C9A96E] hover:text-[#0E0E10] gold-glow"
              style={{ fontSize: "13px", letterSpacing: "0.05em" }}
            >
              섭외 문의
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-[#F0EEE8] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#0E0E10]/98 backdrop-blur-xl transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ top: "72px" }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 px-6">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-[#F0EEE8]/80 hover:text-[#C9A96E] transition-all duration-300 font-bold"
              style={{
                fontSize: "28px",
                animationDelay: `${i * 0.05}s`,
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-4 px-10 py-3 border border-[#C9A96E] text-[#C9A96E] font-bold rounded-full gold-glow"
            style={{ fontSize: "16px" }}
          >
            섭외 문의
          </button>
        </div>
      </div>
    </>
  );
}
