import { useEffect, useRef, useState, type RefObject } from "react";
import {
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowRight, Map as MapIcon } from "lucide-react";
import { TextPressure } from "@/components/effects/TextPressure";
import { assetUrl, cn } from "@/lib/utils";

const OPEN_BY = 0.64;
const REVEAL_STOPS = [0, 0.52, 0.78, 1];
const OPEN_EASE = cubicBezier(0.76, 0, 0.24, 1);
const CLOSED_RADIUS_PX = 24;
const RING_SIZES = [
  "size-28 sm:size-40",
  "size-56 sm:size-72",
  "size-88 sm:size-[28rem]",
  "size-[34rem] sm:size-[44rem]",
];

interface Inset {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/**
 * Adapted from 21st.dev Aperture Scroll Hero (#48978):
 * Clips the "New Chelyabinsk 2027" panorama to a glowing portal window inside the split headline
 * over "Old Chelyabinsk 1903", then expands smoothly to 100% fullscreen as the user scrolls!
 */
function useAperture(
  stageRef: RefObject<HTMLElement | null>,
  slotRef: RefObject<HTMLElement | null>,
  openness: MotionValue<number>
): MotionValue<string> {
  const slot = useMotionValue<Inset | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const box = stage.getBoundingClientRect();
      const hole = slotRef.current?.getBoundingClientRect();
      if (!hole || box.width === 0 || box.height === 0) return;
      slot.set({
        top: Math.max(0, hole.top - box.top),
        right: Math.max(0, box.right - hole.right),
        bottom: Math.max(0, box.bottom - hole.bottom),
        left: Math.max(0, hole.left - box.left),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [stageRef, slotRef, slot]);

  return useTransform(() => {
    const inset = slot.get();
    if (!inset) return "inset(44% 38% 44% 38% round 24px)";
    const closed = 1 - openness.get();
    const radius = CLOSED_RADIUS_PX * closed;
    return `inset(${(inset.top * closed).toFixed(1)}px ${(inset.right * closed).toFixed(1)}px ${(inset.bottom * closed).toFixed(1)}px ${(inset.left * closed).toFixed(1)}px round ${radius.toFixed(1)}px)`;
  });
}

export function HeroEraAperture() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const fullyOpen = useMotionValue(1);
  const progress = reduced ? fullyOpen : scrollYProgress;

  const openness = useTransform(progress, [0, OPEN_BY], [0, 1], { ease: OPEN_EASE });
  const clipPath = useAperture(stageRef, slotRef, openness);

  // Split headline halves sweep outward dramatically as the portal opens
  const startX = useTransform(openness, [0, 1], ["0vw", "-34vw"]);
  const endX = useTransform(openness, [0, 1], ["0vw", "34vw"]);
  const oldTitleOpacity = useTransform(openness, [0, 0.65], [1, 0]);
  const oldBgScale = useTransform(openness, [0, 1], [1, 1.12]);
  const newBgScale = useTransform(openness, [0, 1], [1.16, 1.02]);
  const barScaleX = useTransform(progress, [0, OPEN_BY], [0.06, 1]);

  // Modern Chelyabinsk 2027 editorial reveal inside the expanded portal
  const contentOpacity = useTransform(progress, REVEAL_STOPS, [0, 0, 1, 1]);
  const contentY = useTransform(progress, REVEAL_STOPS, [28, 28, 0, 0]);

  const [isRevealed, setIsRevealed] = useState(Boolean(reduced));
  useMotionValueEvent(contentOpacity, "change", (v) => setIsRevealed(v > 0.45));
  const interactiveNew = Boolean(reduced) || isRevealed;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      style={{ height: reduced ? "100svh" : "250svh" }}
      className="relative bg-[#261E18]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 sm:px-8"
      >
        {/* LAYER 1 (Base): Old Historic Chelyabinsk 1903 Panorama */}
        <motion.div
          style={reduced ? undefined : { scale: oldBgScale }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={assetUrl("images/portal-history.webp")}
            alt="Старый Челябинск, панорама начала XX века"
            className="size-full object-cover object-center opacity-75 sepia-[0.42] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#211913]/80 via-[#2E241C]/48 to-[#1F1711]/88" />
        </motion.div>

        {/* Opening Era Split Headline over Old Chelyabinsk */}
        <motion.div
          style={{ opacity: oldTitleOpacity }}
          className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#E8D5BC]/30 bg-[#251C15]/55 px-4 py-1.5 backdrop-blur-sm">
            <img
              src={assetUrl("images/logo.webp")}
              alt=""
              className="h-5 w-auto object-contain"
            />
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#F5E6D3] uppercase">
              Хроника пространственного развития · 1903 → 2027
            </span>
          </div>

          <h1 className="flex flex-col items-center justify-center gap-3 font-display text-[clamp(2.8rem,7.8vw,6.4rem)] leading-[0.94] font-semibold tracking-tight text-[#FFFCF5] sm:flex-row sm:gap-5">
            <motion.span
              style={reduced ? undefined : { x: startX }}
              className="drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
            >
              Старый
            </motion.span>

            {/* The Aperture Slot — New Chelyabinsk peeks through here and grows to 100vw x 100vh! */}
            <span
              ref={slotRef}
              aria-hidden="true"
              className="relative h-20 w-44 shrink-0 rounded-3xl border border-white/45 shadow-[0_0_40px_rgba(47,143,111,0.45)] sm:h-24 sm:w-52 lg:h-28 lg:w-64"
            />

            <motion.span
              style={reduced ? undefined : { x: endX }}
              className="drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
            >
              Новый
            </motion.span>
          </h1>

          <p className="mt-4 max-w-xl font-sans text-sm text-[#EFE6D6]/90 sm:text-base">
            Прокрутите вниз — окно времени раскроет панораму современного Челябинска
            и откроет научную монографию, людей проекта, живую карту и маршруты.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("monograph")}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[11px] font-semibold text-[#FFFCF5] backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <span>Перейти сразу к разделам</span>
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </button>
        </motion.div>

        {/* LAYER 2 (Expanding Aperture): Modern Twilight Chelyabinsk 2027 */}
        <motion.div
          style={{ clipPath, WebkitClipPath: clipPath }}
          className="absolute inset-0 z-20 will-change-[clip-path]"
        >
          <motion.div
            style={reduced ? undefined : { scale: newBgScale }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={assetUrl("images/portal-today.webp")}
              alt="Современный вечерний Челябинск и Свято-Троицкий храм"
              className="size-full object-cover object-[60%_56%] contrast-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#031A29]/65 via-[#031A29]/36 to-[#031A29]/86" />
          </motion.div>

          {/* Subtle Concentric Compass Rings inside the Aperture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {RING_SIZES.map((size) => (
              <span
                key={size}
                className={cn("absolute rounded-full border border-white/12", size)}
              />
            ))}
          </div>

          {/* Revealed New-City 2027 Architectural Centerpiece */}
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center sm:px-8">
            <motion.div
              style={{
                opacity: contentOpacity,
                y: contentY,
                pointerEvents: interactiveNew ? "auto" : "none",
              }}
              className="flex w-full max-w-4xl flex-col items-center rounded-3xl border border-white/20 bg-[#031A29]/55 px-5 py-7 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md sm:px-10 sm:py-10"
            >
              <img
                src={assetUrl("images/logo.webp")}
                alt="Логотип проекта «Культурный Челябинск — 2027»"
                className="mb-3 h-14 w-auto object-contain drop-shadow-[0_8px_22px_rgba(0,0,0,0.45)] sm:h-16"
              />

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#58C49E]/40 bg-[#2F8F6F]/25 px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#D7F0E6] uppercase">
                <span>Культурная столица · 2027</span>
              </div>

              <TextPressure
                text="ЧЕЛЯБИНСК"
                as="h2"
                className="text-center text-[clamp(2.35rem,9vw,5.8rem)] font-bold text-[#F7F5F0] drop-shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
              />

              <p className="mt-4 max-w-2xl font-display text-xl leading-snug font-medium text-[#EFECE3] sm:text-2xl">
                Научная монография о пространственном развитии города, люди проекта,
                живая карта эпох и культурные маршруты.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("monograph")}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F7F5F0] px-6 py-3 text-sm font-bold text-[#031A29] shadow-lg transition-colors hover:bg-white active:scale-[0.98]"
                >
                  <span>Читать тезисы монографии</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("map")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-[#F7F5F0] backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <MapIcon className="size-4 text-[#58C49E]" />
                  <span>К живой карте</span>
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Era Progress Bar (1903 ━━━●━━━ 2027) */}
        <div className="pointer-events-none absolute right-4 bottom-5 left-4 z-30 mx-auto flex max-w-md items-center gap-3 rounded-full border border-white/20 bg-[#031A29]/55 px-4 py-2 backdrop-blur-md">
          <span className="font-mono text-[10.5px] font-semibold text-[#E8D5BC]">
            1903 · Было
          </span>
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/20">
            <motion.div
              style={{ scaleX: barScaleX }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#D9A773] to-[#58C49E]"
            />
          </div>
          <span className="font-mono text-[10.5px] font-semibold text-[#BFE5D6]">
            2027 · Стало
          </span>
        </div>
      </div>
    </section>
  );
}
