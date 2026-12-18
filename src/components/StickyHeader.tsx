import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_CHAPTERS } from "@/data/siteContent";
import { assetUrl, cn } from "@/lib/utils";

/**
 * Adaptive Editorial Sticky Header:
 * - Translucent over the dark/archival hero, crisp ivory paper once scrolled into the monograph & chapters.
 * - Live scroll-progress hairline at the very top edge.
 * - Active section scroll spy with gliding `layoutId` pill on desktop + clean drawer on mobile (< lg).
 */
export function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("monograph");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy for the 5 main chapters
  useEffect(() => {
    const ids = NAV_CHAPTERS.map((c) => c.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        {/* Hairline Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#A67C52] via-[#2F8F6F] to-[#031A29]"
        />

        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-3 pt-3 sm:px-6 sm:pt-3.5">
          {/* Brand Logo Pill */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={cn(
              "pointer-events-auto inline-flex min-w-0 items-center gap-2.5 rounded-full border py-1.5 pr-3.5 pl-1.5 transition-colors duration-300",
              scrolled
                ? "border-[#D9D4C8] bg-[#F7F5F0]/94 text-[#031A29] shadow-[0_12px_30px_-14px_rgba(3,26,41,0.22)] backdrop-blur-md"
                : "border-white/22 bg-[#031A29]/45 text-[#F7F5F0] backdrop-blur-md"
            )}
          >
            <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full border border-black/10 bg-[#FFFCF5] p-1 sm:size-9">
              <img
                src={assetUrl("images/logo.webp")}
                alt="Логотип проекта"
                className="size-full object-contain"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate font-display text-[16px] font-bold tracking-tight sm:text-[18px]">
                Культурный Челябинск
              </span>
              <span
                className={cn(
                  "truncate font-mono text-[9.5px] font-semibold tracking-[0.12em] uppercase",
                  scrolled ? "text-[#50606C]" : "text-white/70"
                )}
              >
                Монография · 2027
              </span>
            </span>
          </a>

          {/* Desktop Chapter Navigation Pill (lg+) */}
          <nav
            aria-label="Разделы сайта"
            className={cn(
              "pointer-events-auto hidden items-center gap-1 rounded-full border p-1 transition-colors duration-300 lg:flex",
              scrolled
                ? "border-[#D9D4C8] bg-[#FFFFFF]/94 shadow-[0_12px_30px_-14px_rgba(3,26,41,0.18)] backdrop-blur-md"
                : "border-white/20 bg-[#031A29]/45 backdrop-blur-md"
            )}
          >
            {NAV_CHAPTERS.map((ch) => {
              const active = scrolled && activeId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpTo(ch.id)}
                  className={cn(
                    "relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "text-white"
                      : scrolled
                        ? "text-[#031A29]/80 hover:text-[#031A29]"
                        : "text-white/85 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="active-chapter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#031A29]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                    <span className="font-mono text-[10px] opacity-60">{ch.num}</span>
                    <span>{ch.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Direct CTA + Mobile Drawer Trigger */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => jumpTo("map")}
              className={cn(
                "hidden cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-colors lg:inline-flex",
                scrolled
                  ? "bg-[#2F8F6F] text-white shadow-sm hover:bg-[#216C52]"
                  : "bg-[#F7F5F0] text-[#031A29] hover:bg-white"
              )}
            >
              <span>Карта времени</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#031A29] text-[#F7F5F0] shadow-lg lg:hidden"
            >
              {mobileOpen ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex justify-end bg-[#031A29]/55 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full max-w-[340px] flex-col justify-between border-l border-[#D9D4C8] bg-[#F7F5F0] px-6 pt-6 pb-8 text-[#031A29] shadow-2xl"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#50606C] uppercase">
                    Разделы проекта
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Закрыть меню"
                    className="grid size-9 cursor-pointer place-items-center rounded-full border border-[#D9D4C8] bg-white text-[#031A29]"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                <nav className="flex flex-col gap-1.5">
                  {NAV_CHAPTERS.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpTo(ch.id)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors",
                        activeId === ch.id
                          ? "bg-[#031A29] text-[#F7F5F0]"
                          : "hover:bg-[#EFECE3]"
                      )}
                    >
                      <span className="font-mono text-xs text-[#2F8F6F]">{ch.num}</span>
                      <span className="font-display text-2xl font-semibold">
                        {ch.label}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl border border-[#D9D4C8] bg-white p-4">
                <div className="flex items-center gap-3">
                  <img
                    src={assetUrl("images/logo.webp")}
                    alt=""
                    className="h-10 w-auto object-contain"
                  />
                  <div>
                    <div className="font-display text-lg font-bold leading-tight">
                      Культурный Челябинск
                    </div>
                    <div className="font-mono text-[10px] text-[#50606C]">
                      Монография и карта · 2027
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
