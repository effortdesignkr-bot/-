import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { Send, Mail, Phone, Instagram, Youtube } from "lucide-react";
import { toast } from "sonner";

const bookingTypes = [
  "콘서트",
  "페스티벌",
  "기업 행사",
  "팬미팅",
  "방송 출연",
  "CF 광고",
  "SNS 콘텐츠",
  "브랜드 앰배서더",
  "화보 촬영",
  "기타",
];

interface FormData {
  name: string;
  organization: string;
  contact: string;
  bookingType: string;
  eventDate: string;
  message: string;
}

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.1 });

  const [form, setForm] = useState<FormData>({
    name: "",
    organization: "",
    contact: "",
    bookingType: "",
    eventDate: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "이름을 입력해주세요";
    if (!form.organization.trim()) newErrors.organization = "소속을 입력해주세요";
    if (!form.contact.trim()) newErrors.contact = "연락처를 입력해주세요";
    if (!form.bookingType) newErrors.bookingType = "섭외 유형을 선택해주세요";
    if (!form.message.trim()) newErrors.message = "문의 내용을 입력해주세요";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast.success("섭외 문의가 접수되었습니다!", {
      description: "영업일 기준 1~2일 이내 답변 드리겠습니다.",
    });
    setForm({ name: "", organization: "", contact: "", bookingType: "", eventDate: "", message: "" });
    setErrors({});
  };

  const inputClass = (field: keyof FormData) =>
    `w-full bg-[#1A1A1F] border rounded-xl px-4 py-3 text-[#F0EEE8] placeholder-[#F0EEE8]/30 outline-none transition-all duration-300 focus:shadow-[0_0_0_2px_rgba(201,169,110,0.4)] ${
      errors[field] ? "border-red-500/60" : "border-[#2E2E35] focus:border-[#C9A96E]/60"
    }`;

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#0E0E10] overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C] via-[#0E0E10] to-[#0E0E10]" />
      <span className="section-ghost-number">12</span>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-16">
        <div
          className={`mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C9A96E] font-semibold uppercase tracking-widest mb-3"
            style={{ fontSize: "13px", letterSpacing: "0.2em" }}
          >
            12 — CONTACT
          </p>
          <h2
            className="text-[#F0EEE8] font-black"
            style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
          >
            아티스트 섭외 문의
          </h2>
          <div className="mt-4 w-16 h-px bg-[#C9A96E]" />
          <p
            className="mt-4 text-[#F0EEE8]/50"
            style={{ fontSize: "16px" }}
          >
            섭외 관련 모든 문의는 아래 양식을 통해 접수해주세요.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12">
          {/* Form */}
          <div
            className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[#F0EEE8]/60 font-medium mb-2" style={{ fontSize: "14px" }}>
                    이름 <span className="text-[#C9A96E]">*</span>
                  </label>
                  <input
                    className={inputClass("name")}
                    placeholder="홍길동"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={{ fontSize: "15px" }}
                  />
                  {errors.name && (
                    <p className="mt-1 text-red-400" style={{ fontSize: "12px" }}>{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-[#F0EEE8]/60 font-medium mb-2" style={{ fontSize: "14px" }}>
                    소속 <span className="text-[#C9A96E]">*</span>
                  </label>
                  <input
                    className={inputClass("organization")}
                    placeholder="주식회사 OO"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    style={{ fontSize: "15px" }}
                  />
                  {errors.organization && (
                    <p className="mt-1 text-red-400" style={{ fontSize: "12px" }}>{errors.organization}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[#F0EEE8]/60 font-medium mb-2" style={{ fontSize: "14px" }}>
                    연락처 <span className="text-[#C9A96E]">*</span>
                  </label>
                  <input
                    className={inputClass("contact")}
                    placeholder="010-0000-0000"
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    style={{ fontSize: "15px" }}
                  />
                  {errors.contact && (
                    <p className="mt-1 text-red-400" style={{ fontSize: "12px" }}>{errors.contact}</p>
                  )}
                </div>
                <div>
                  <label className="block text-[#F0EEE8]/60 font-medium mb-2" style={{ fontSize: "14px" }}>
                    섭외 유형 <span className="text-[#C9A96E]">*</span>
                  </label>
                  <select
                    className={`${inputClass("bookingType")} cursor-pointer`}
                    value={form.bookingType}
                    onChange={(e) => setForm({ ...form, bookingType: e.target.value })}
                    style={{ fontSize: "15px" }}
                  >
                    <option value="" className="bg-[#1A1A1F]">선택해주세요</option>
                    {bookingTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#1A1A1F]">{type}</option>
                    ))}
                  </select>
                  {errors.bookingType && (
                    <p className="mt-1 text-red-400" style={{ fontSize: "12px" }}>{errors.bookingType}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[#F0EEE8]/60 font-medium mb-2" style={{ fontSize: "14px" }}>
                  행사 예정일
                </label>
                <input
                  type="date"
                  className={`${inputClass("eventDate")} [color-scheme:dark]`}
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  style={{ fontSize: "15px" }}
                />
              </div>

              <div>
                <label className="block text-[#F0EEE8]/60 font-medium mb-2" style={{ fontSize: "14px" }}>
                  문의 내용 <span className="text-[#C9A96E]">*</span>
                </label>
                <textarea
                  className={`${inputClass("message")} resize-none min-h-[140px]`}
                  placeholder="행사 일정, 장소, 규모, 요청 사항 등 자세한 내용을 입력해주세요."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{ fontSize: "15px" }}
                />
                {errors.message && (
                  <p className="mt-1 text-red-400" style={{ fontSize: "12px" }}>{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-3 py-4 bg-[#C9A96E] text-[#0E0E10] font-bold rounded-xl transition-all duration-300 hover:bg-[#D4B87A] hover:shadow-[0_0_40px_rgba(201,169,110,0.4)] active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ fontSize: "16px" }}
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 rounded-full border-2 border-[#0E0E10]/30 border-t-[#0E0E10] animate-spin" />
                    접수 중...
                  </>
                ) : (
                  <>
                    문의 접수하기
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div
            className={`transition-all duration-700 delay-400 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="rounded-2xl border border-[#2E2E35] bg-[#1A1A1F] p-8 mb-6">
              <div className="h-px bg-gradient-to-r from-[#C9A96E]/60 via-[#C9A96E]/20 to-transparent mb-8" />
              <h3
                className="text-[#F0EEE8] font-bold mb-6"
                style={{ fontSize: "20px" }}
              >
                직접 연락하기
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: "이메일", value: "booking@wendy-artist.kr" },
                  { icon: Phone, label: "전화", value: "02-000-0000" },
                ].map((contact) => {
                  const Icon = contact.icon;
                  return (
                    <div key={contact.label} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className="text-[#C9A96E]" />
                      </div>
                      <div>
                        <div className="text-[#F0EEE8]/50" style={{ fontSize: "12px" }}>
                          {contact.label}
                        </div>
                        <div className="text-[#F0EEE8] font-medium" style={{ fontSize: "14px" }}>
                          {contact.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-[#2E2E35]">
                <p className="text-[#F0EEE8]/50 mb-4" style={{ fontSize: "13px" }}>
                  SNS 팔로우
                </p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: "@wendy_rbb" },
                    { icon: Youtube, label: "WENDY Channel" },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href="#"
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#2E2E35] hover:border-[#C9A96E]/50 hover:bg-[#C9A96E]/5 transition-all duration-300 group"
                      >
                        <Icon size={16} className="text-[#F0EEE8]/50 group-hover:text-[#C9A96E]" />
                        <span className="text-[#F0EEE8]/50 group-hover:text-[#F0EEE8]" style={{ fontSize: "13px" }}>
                          {social.label}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C9A96E]/20 bg-[#C9A96E]/5 p-6">
              <p
                className="text-[#C9A96E] font-bold mb-2"
                style={{ fontSize: "16px" }}
              >
                문의 안내
              </p>
              <ul className="space-y-2">
                {[
                  "영업일 기준 1~2일 이내 답변",
                  "대형 행사는 3개월 이상 전 문의 권장",
                  "비용은 조건 확인 후 맞춤 견적 제공",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 flex-shrink-0 rounded-full bg-[#C9A96E]/60" />
                    <span className="text-[#F0EEE8]/60" style={{ fontSize: "14px" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer strip */}
      <div className="relative z-10 mt-24 border-t border-[#2E2E35]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span
            className="text-[#C9A96E] font-black tracking-widest"
            style={{ fontSize: "18px" }}
          >
            WENDY
          </span>
          <p className="text-[#F0EEE8]/30" style={{ fontSize: "13px" }}>
            © 2024 Wendy Artist Official. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Instagram", "YouTube", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[#F0EEE8]/30 hover:text-[#C9A96E] transition-colors duration-300"
                style={{ fontSize: "13px" }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
