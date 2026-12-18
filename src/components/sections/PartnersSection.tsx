import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  Building2,
  CheckCircle2,
  Handshake,
  Mail,
  Send,
  X,
} from "lucide-react";
import { NAV_CHAPTERS, PARTNERS } from "@/data/siteContent";
import { TextBlurReveal } from "@/components/effects/TextBlurReveal";
import { assetUrl } from "@/lib/utils";

/**
 * Section 05 — «О партнёрах» + Seamless Infinite Dual-Row Marquee + Editorial Footer
 */
export function PartnersSection() {
  const reduced = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [orgName, setOrgName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const marqueeItems = [...PARTNERS, ...PARTNERS];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => {
      setSent(false);
      setOrgName("");
      setContact("");
      setMessage("");
      setModalOpen(false);
    }, 1800);
  };

  return (
    <>
      <section id="partners" className="relative bg-[#F7F5F0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D9D4C8] bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#A67C52] uppercase">
                <Handshake className="size-3.5" aria-hidden="true" />
                <span>05 · О партнёрах</span>
              </div>
              <TextBlurReveal
                text="Научные, музейные и культурные партнёры проекта"
                as="h2"
                className="font-display text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[1.03] font-semibold tracking-tight text-[#031A29]"
              />
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#031A29] px-6 py-3.5 text-sm font-bold text-[#F7F5F0] shadow-md transition-colors hover:bg-[#102D40]"
            >
              <Mail className="size-4 text-[#58C49E]" aria-hidden="true" />
              <span>Стать партнёром проекта</span>
            </button>
          </div>
        </div>

        {/* Seamless GPU-composited Dual-Row Partner Marquee (pauses on hover) */}
        <div
          className="marquee-shell relative mb-14 overflow-hidden border-y border-[#D9D4C8] bg-[#FFFFFF]/80 py-6"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="marquee-track-left gap-4">
            {marqueeItems.map((p, idx) => (
              <div
                key={`row1-${p.id}-${idx}`}
                className="inline-flex shrink-0 items-center gap-3 rounded-full border border-[#D9D4C8] bg-[#FAF8F3] px-5 py-2.5"
              >
                <span className="size-2 rounded-full bg-[#2F8F6F]" />
                <span className="font-display text-xl font-semibold whitespace-nowrap text-[#031A29]">
                  {p.short}
                </span>
                <span className="font-mono text-[10px] text-[#50606C] uppercase">
                  {p.category}
                </span>
              </div>
            ))}
          </div>

          <div className="marquee-track-right mt-3.5 gap-4">
            {[...marqueeItems].reverse().map((p, idx) => (
              <div
                key={`row2-${p.id}-${idx}`}
                className="inline-flex shrink-0 items-center gap-3 rounded-full border border-[#ECE8DD] bg-white px-5 py-2"
              >
                <Building2 className="size-3.5 text-[#A67C52]" aria-hidden="true" />
                <span className="text-xs font-semibold whitespace-nowrap text-[#031A29]">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Structured Partner Cards Grid */}
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map((partner, idx) => (
              <motion.article
                key={partner.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-3xl border border-[#D9D4C8] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2F8F6F] hover:shadow-[0_18px_40px_-22px_rgba(3,26,41,0.24)]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#F7F5F0] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#2F8F6F]">
                    {partner.category}
                  </span>
                  <h3 className="mt-3.5 font-display text-2xl leading-snug font-semibold text-[#031A29]">
                    {partner.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#50606C]">
                    {partner.contribution}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#ECE8DD] pt-3 font-mono text-[10.5px] text-[#A67C52]">
                  <span>Участник консорциума</span>
                  <span>2027</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Grand Editorial Footer */}
      <footer className="bg-[#031A29] text-[#F7F5F0]">
        <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-10 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#FFFCF5] p-2 shadow-md">
                <img
                  src={assetUrl("images/logo.webp")}
                  alt="Культурный Челябинск"
                  className="size-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-3xl leading-none font-bold text-[#F7F5F0]">
                  Культурный Челябинск — 2027
                </div>
                <p className="mt-1.5 font-mono text-[11px] tracking-[0.1em] text-[#9DB0BD] uppercase">
                  Монография пространственного развития · Живая карта времени
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-2">
              {NAV_CHAPTERS.map((ch) => (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#E2EAEF] transition-colors hover:border-white/45 hover:text-white"
                >
                  {ch.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2F8F6F] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#216C52]"
              >
                <ArrowUp className="size-3.5" aria-hidden="true" />
                <span>К 1903 → 2027</span>
              </button>
            </nav>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-3 text-xs text-[#8FA4B2] sm:flex-row sm:items-center">
            <span>
              © 2027 Научно-культурный проект «Культурный Челябинск». Челябинск, Южный Урал.
            </span>
            <span className="font-mono text-[11px]">
              1903 · 1930 · 1960 · 1990 · 2027
            </span>
          </div>
        </div>
      </footer>

      {/* Partnership Inquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Стать партнёром проекта"
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#031A29]/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-[#D9D4C8] bg-[#F7F5F0] p-6 text-[#031A29] shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Закрыть окно"
                className="absolute top-4 right-4 grid size-9 cursor-pointer place-items-center rounded-full border border-[#D9D4C8] bg-white text-[#031A29]"
              >
                <X className="size-4" />
              </button>

              {sent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto size-12 text-[#2F8F6F]" />
                  <h3 className="mt-3 font-display text-3xl font-semibold">
                    Заявка принята
                  </h3>
                  <p className="mt-2 text-sm text-[#50606C]">
                    Координатор проекта свяжется с вами для обсуждения сотрудничества.
                  </p>
                </div>
              ) : (
                <>
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#2F8F6F] uppercase">
                    Сотрудничество
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-semibold">
                    Стать партнёром
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#50606C]">
                    Приглашаем научные институты, музеи, архивы, театры и городские
                    проекты присоединиться к инициативе.
                  </p>

                  <form className="mt-5 flex flex-col gap-3" onSubmit={handleSubmit}>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="Организация или ФИО"
                      className="w-full rounded-xl border border-[#D9D4C8] bg-white px-3.5 py-2.5 text-sm text-[#031A29] focus:border-[#2F8F6F] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Контактный email"
                      className="w-full rounded-xl border border-[#D9D4C8] bg-white px-3.5 py-2.5 text-sm text-[#031A29] focus:border-[#2F8F6F] focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Формат участия (материалы, архивы, маршруты, поддержка)..."
                      className="w-full rounded-xl border border-[#D9D4C8] bg-white p-3.5 text-sm text-[#031A29] focus:border-[#2F8F6F] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#031A29] py-3 text-sm font-bold text-[#F7F5F0] transition-colors hover:bg-[#102D40]"
                    >
                      <Send className="size-4" aria-hidden="true" />
                      <span>Отправить предложение</span>
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
