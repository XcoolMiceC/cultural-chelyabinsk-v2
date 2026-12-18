import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  ArrowUpRight,
  Clock,
  Footprints,
  MapPin,
  Route as RouteIcon,
  Wallet,
} from "lucide-react";
import { CULTURAL_ROUTES } from "@/data/siteContent";
import { TextBlurReveal } from "@/components/effects/TextBlurReveal";
import { cn } from "@/lib/utils";

interface RoutesSectionProps {
  onOpenStopOnMap: (placeId: string, routeId: string) => void;
}

/**
 * Section 04 — «Культурные маршруты»
 * Inspired by 21st.dev Scroll Animated Timeline (#35029) & Superdesign ScrollJourneyLine:
 * draws a living emerald journey spine down the stops as the user scrolls, linked directly to the Map section!
 */
export function RoutesSection({ onOpenStopOnMap }: RoutesSectionProps) {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(CULTURAL_ROUTES[0].id);
  const timelineRef = useRef<HTMLDivElement>(null);

  const activeRoute =
    CULTURAL_ROUTES.find((r) => r.id === selectedId) ?? CULTURAL_ROUTES[0];

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.78", "end 0.7"],
  });
  const pathProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="routes"
      className="relative border-b border-[#D9D4C8] bg-[#F1ECE1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D9D4C8] bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2F8F6F] uppercase">
              <RouteIcon className="size-3.5" aria-hidden="true" />
              <span>04 · Культурные маршруты</span>
            </div>
            <TextBlurReveal
              text="Пешеходные сценарии: пройдите тезисы монографии по улицам города"
              as="h2"
              className="font-display text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[1.03] font-semibold tracking-tight text-[#031A29]"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#50606C] sm:text-base">
            Выберите маршрут — каждая остановка связана с точкой на карте и
            прокладывает линию прогулки по историческому и современному Челябинску.
          </p>
        </div>

        {/* Route Scenario Tabs */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {CULTURAL_ROUTES.map((route) => {
            const active = route.id === activeRoute.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => setSelectedId(route.id)}
                className={cn(
                  "relative cursor-pointer rounded-full border px-5 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm",
                  active
                    ? "border-[#031A29] text-[#F7F5F0]"
                    : "border-[#D9D4C8] bg-white text-[#031A29] hover:border-[#031A29]/50"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="route-tab-bg"
                    transition={{ type: "spring", stiffness: 340, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#031A29]"
                  />
                )}
                <span className="relative z-10">{route.badge}</span>
              </button>
            );
          })}
        </div>

        {/* Route Summary Banner + Scroll-Drawn Journey Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
          >
            {/* Left Route Dossier */}
            <div className="rounded-3xl border border-[#D9D4C8] bg-[#031A29] p-6 text-[#F7F5F0] shadow-xl sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
              <span className="inline-block rounded-full bg-[#2F8F6F]/28 px-3 py-1 font-mono text-[10.5px] font-semibold text-[#BFE5D6] uppercase">
                {activeRoute.audience}
              </span>

              <h3 className="mt-4 font-display text-3xl leading-[1.08] font-semibold text-[#F7F5F0] sm:text-4xl">
                {activeRoute.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#C2D0D9]">
                {activeRoute.summary}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/15 py-4">
                <div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-[#9DB0BD] uppercase">
                    <Clock className="size-3" />
                    <span>Время</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    {activeRoute.duration}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-[#9DB0BD] uppercase">
                    <Footprints className="size-3" />
                    <span>Путь</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    {activeRoute.distance}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-[#9DB0BD] uppercase">
                    <Wallet className="size-3" />
                    <span>Бюджет</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    {activeRoute.budget}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenStopOnMap(activeRoute.stops[0].placeId, activeRoute.id)
                }
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F5F0] px-6 py-3.5 text-sm font-bold text-[#031A29] transition-colors hover:bg-white"
              >
                <span>Построить линию маршрута на карте</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Right Scroll-Drawn Stops Spine */}
            <div ref={timelineRef} className="relative pl-10 sm:pl-14 lg:col-span-7">
              {/* Vertical Rail & Scroll-Driven Animated Fill Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 left-[17px] w-[2px] bg-[#D9D4C8] sm:left-[23px]"
              >
                <motion.div
                  style={{ scaleY: reduced ? 1 : pathProgress }}
                  className="size-full origin-top bg-gradient-to-b from-[#A67C52] via-[#2F8F6F] to-[#031A29]"
                />
              </div>

              <div className="flex flex-col gap-5">
                {activeRoute.stops.map((stop, idx) => (
                  <motion.article
                    key={`${activeRoute.id}-${stop.num}`}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
                    whileInView={reduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative rounded-3xl border border-[#D9D4C8] bg-white p-5 shadow-xs transition-all hover:border-[#2F8F6F] hover:shadow-md sm:p-6"
                  >
                    {/* Numbered Node on the Spine */}
                    <span className="absolute top-6 -left-[37px] grid size-8 place-items-center rounded-full border-4 border-[#F1ECE1] bg-[#2F8F6F] font-mono text-xs font-bold text-white shadow-sm sm:-left-[47px] sm:size-9">
                      {stop.num}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#A67C52] uppercase">
                        {stop.time}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#50606C]">
                        <MapPin className="size-3 text-[#2F8F6F]" />
                        {stop.subtitle}
                      </span>
                    </div>

                    <h4 className="mt-2 font-display text-2xl font-semibold text-[#031A29]">
                      {stop.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-[#50606C]">
                      {stop.note}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenStopOnMap(stop.placeId, activeRoute.id)}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-bold text-[#2F8F6F] transition-colors hover:text-[#031A29]"
                    >
                      <span>Показать остановку на карте</span>
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </motion.article>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
