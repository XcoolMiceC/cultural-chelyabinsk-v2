import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookOpen, CheckCircle2, ChevronDown, Sparkles } from "lucide-react";
import { MONOGRAPH_CHAPTERS } from "@/data/siteContent";
import { TextBlurReveal } from "@/components/effects/TextBlurReveal";
import { cn } from "@/lib/utils";

/**
 * Section 01 — Монография «О пространственном развитии города»
 * Sticky architectural folio plate on the left synchronized with scrolling scholarly theses on the right.
 */
export function MonographSection() {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(MONOGRAPH_CHAPTERS[0].id);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  // Synchronize sticky left visual plate with the chapter currently in the center of the viewport
  useEffect(() => {
    const nodes = chapterRefs.current.filter((n): n is HTMLElement => Boolean(n));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = Number(visible[0].target.getAttribute("data-chapter-idx"));
          if (!Number.isNaN(idx)) setActiveIndex(idx);
        }
      },
      { rootMargin: "-25% 0px -42% 0px", threshold: [0.15, 0.4, 0.7] }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const activeChapter = MONOGRAPH_CHAPTERS[activeIndex] ?? MONOGRAPH_CHAPTERS[0];

  const scrollToChapter = (idx: number) => {
    setActiveIndex(idx);
    chapterRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="monograph"
      className="arch-grid-bg relative border-b border-[#D9D4C8] bg-[#F7F5F0] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#D9D4C8] pb-10 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D9D4C8] bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2F8F6F] uppercase">
              <BookOpen className="size-3.5" aria-hidden="true" />
              <span>01 · Научная монография и тезисы</span>
            </div>
            <TextBlurReveal
              text="Пространственное развитие Челябинска: от крепости к Культурной столице"
              as="h2"
              className="font-display text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[1.03] font-semibold tracking-tight text-[#031A29]"
            />
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#50606C] sm:text-base">
            Ключевые положения совместной научной монографии учёных, урбанистов и
            историков. Структура подготовлена для наполнения авторскими главами,
            цитатами и графическими материалами.
          </p>
        </div>

        {/* Leica Chapter Scrubber Bar */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {MONOGRAPH_CHAPTERS.map((ch, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToChapter(idx)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all",
                  active
                    ? "border-[#031A29] bg-[#031A29] text-[#F7F5F0] shadow-sm"
                    : "border-[#D9D4C8] bg-white text-[#031A29] hover:border-[#031A29]/50"
                )}
              >
                <span className={active ? "text-[#58C49E]" : "text-[#A67C52]"}>
                  {ch.num}
                </span>
                <span>{ch.period}</span>
              </button>
            );
          })}
        </div>

        {/* Sticky Split Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sticky Architectural Folio Plate (Desktop) */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-3xl border border-[#D9D4C8] bg-white p-4 shadow-[0_24px_60px_-24px_rgba(3,26,41,0.22)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFECE3]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeChapter.id}
                    src={activeChapter.image}
                    alt={activeChapter.imageCaption}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.07 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      "absolute inset-0 size-full object-cover",
                      activeChapter.isArchiveVisual && "sepia-[0.28] contrast-[1.04]"
                    )}
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#031A29]/85 via-[#031A29]/30 to-transparent p-4">
                  <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#D7F0E6] uppercase">
                    {activeChapter.tag} · {activeChapter.period}
                  </div>
                </div>
              </div>

              {/* Active Spatial Index Metric */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeChapter.id}-meta`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.32 }}
                  className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#ECE8DD] bg-[#F7F5F0] p-4"
                >
                  <div>
                    <div className="font-display text-4xl leading-none font-bold text-[#031A29]">
                      {activeChapter.metricValue}
                    </div>
                    <div className="mt-1.5 text-xs leading-snug text-[#50606C]">
                      {activeChapter.metricLabel}
                    </div>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#031A29] font-mono text-sm font-bold text-[#F7F5F0]">
                    {activeChapter.num}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Progress Dots */}
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="font-mono text-[10.5px] text-[#50606C]">
                  Глава {activeIndex + 1} из {MONOGRAPH_CHAPTERS.length}
                </span>
                <div className="flex items-center gap-1.5">
                  {MONOGRAPH_CHAPTERS.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      aria-label={`Перейти к главе ${ch.num}`}
                      onClick={() => scrollToChapter(idx)}
                      className={cn(
                        "h-1.5 cursor-pointer rounded-full transition-all",
                        idx === activeIndex
                          ? "w-7 bg-[#2F8F6F]"
                          : "w-2 bg-[#D9D4C8] hover:bg-[#A67C52]"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Scrolling Monograph Thesis Chapters */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {MONOGRAPH_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const isExpanded = expandedId === chapter.id;

              return (
                <motion.article
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-chapter-idx={idx}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
                  whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    "relative overflow-hidden rounded-3xl border bg-white p-5 transition-colors duration-300 sm:p-7",
                    isActive
                      ? "border-[#2F8F6F] shadow-[0_22px_50px_-24px_rgba(3,26,41,0.22)]"
                      : "border-[#D9D4C8] hover:border-[#A67C52]"
                  )}
                >
                  {/* Animated left progress accent bar */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-y-0 left-0 w-1 transition-colors duration-300",
                      isActive ? "bg-[#2F8F6F]" : "bg-[#ECE8DD]"
                    )}
                  />

                  {/* Mobile inline image preview */}
                  <div className="mb-4 overflow-hidden rounded-2xl bg-[#EFECE3] lg:hidden">
                    <img
                      src={chapter.image}
                      alt={chapter.imageCaption}
                      loading="lazy"
                      className={cn(
                        "aspect-[16/9] w-full object-cover",
                        chapter.isArchiveVisual && "sepia-[0.25]"
                      )}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F8F6F] uppercase">
                      {chapter.tag}
                    </span>
                    <span className="rounded-full bg-[#F7F5F0] px-3 py-1 font-mono text-[11px] font-semibold text-[#50606C]">
                      {chapter.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl leading-[1.12] font-semibold text-[#031A29] sm:text-3xl">
                    {chapter.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed font-medium text-[#031A29]/85 sm:text-[15.5px]">
                    {chapter.lead}
                  </p>

                  {/* Key Takeaways */}
                  <ul className="mt-4 flex flex-col gap-2">
                    {chapter.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#50606C] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-[#2F8F6F]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Full Scientific Fragment */}
                  <div className="mt-5 border-t border-[#ECE8DD] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : chapter.id)
                      }
                      aria-expanded={isExpanded}
                      className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#031A29] transition-colors hover:text-[#2F8F6F]"
                    >
                      <Sparkles className="size-3.5 text-[#A67C52]" aria-hidden="true" />
                      <span>
                        {isExpanded
                          ? "Свернуть научный тезис"
                          : "Развернуть текст из монографии"}
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduced ? 0 : 0.28 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 rounded-2xl border border-[#ECE8DD] bg-[#FAF8F3] p-4 text-sm leading-relaxed text-[#031A29]/85">
                            {chapter.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
