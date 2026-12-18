import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Quote, Users, X } from "lucide-react";
import {
  PROJECT_METRICS,
  TEAM_MEMBERS,
  type TeamMember,
} from "@/data/siteContent";
import { TextBlurReveal } from "@/components/effects/TextBlurReveal";
import { TiltedCard } from "@/components/effects/TiltedCard";
import { CountUp } from "@/components/effects/CountUp";
import { cn } from "@/lib/utils";

/**
 * Section 02 — «Проект в лицах» (О нас)
 * Deep petrol animated counter band + magazine-style staggered 3D portrait showcase with spotlight hover.
 */
export function TeamSection() {
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selected, setSelected] = useState<TeamMember | null>(null);

  return (
    <section
      id="faces"
      className="relative border-b border-[#D9D4C8] bg-[#F1ECE1]"
    >
      {/* Contrasting Deep Petrol Numbers Band */}
      <div className="bg-[#031A29] py-14 text-[#F7F5F0] sm:py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
          {PROJECT_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="border-l border-white/15 pl-4 sm:pl-5"
            >
              <div className="font-display text-4xl leading-none font-bold text-[#F7F5F0] sm:text-5xl">
                <CountUp to={item.value} suffix={item.suffix} />
              </div>
              <p className="mt-2 text-xs leading-snug text-[#B8C7D1] sm:text-sm">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Editorial Team Showcase */}
      <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D9D4C8] bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#B54A35] uppercase">
              <Users className="size-3.5" aria-hidden="true" />
              <span>02 · Проект в лицах</span>
            </div>
            <TextBlurReveal
              text="Учёные, архитекторы, историки и кураторы, создающие проект"
              as="h2"
              className="font-display text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[1.03] font-semibold tracking-tight text-[#031A29]"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#50606C] sm:text-base">
            Междисциплинарная команда, объединяющая академическую школу
            пространственных исследований, музейные архивы и цифровую картографию.
          </p>
        </div>

        {/* Staggered 4-Column Portrait Showcase */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => {
            const dimmed = hoveredId !== null && hoveredId !== member.id;
            return (
              <motion.div
                key={member.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 36 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredId(member.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={cn(
                  "transition-opacity duration-300",
                  idx % 2 === 1 && "lg:mt-8",
                  dimmed && "lg:opacity-65"
                )}
              >
                <TiltedCard className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelected(member)}
                    className="group flex h-full w-full cursor-pointer flex-col text-left"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE8DD]">
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#031A29]/84 px-3 py-1 font-mono text-[10px] font-semibold text-[#F7F5F0] backdrop-blur-xs">
                        {member.tag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-display text-2xl leading-tight font-semibold text-[#031A29]">
                          {member.name}
                        </h3>
                        <div className="mt-1 text-xs font-bold text-[#2F8F6F]">
                          {member.role}
                        </div>
                        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#50606C]">
                          «{member.quote}»
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#ECE8DD] pt-3 font-mono text-[10.5px] font-semibold text-[#031A29]">
                        <span className="truncate">{member.specialty}</span>
                        <span className="ml-2 shrink-0 text-[#2F8F6F] transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                    </div>
                  </button>
                </TiltedCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Scholar Biography Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#031A29]/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl border border-[#D9D4C8] bg-[#F7F5F0] shadow-2xl sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] bg-[#ECE8DD] sm:col-span-5 sm:aspect-auto">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="size-full object-cover object-top"
                />
              </div>

              <div className="relative flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Закрыть карточку участника"
                  className="absolute top-4 right-4 grid size-9 cursor-pointer place-items-center rounded-full border border-[#D9D4C8] bg-white text-[#031A29] hover:border-[#031A29]"
                >
                  <X className="size-4" />
                </button>

                <div>
                  <span className="inline-block rounded-full bg-[#2F8F6F]/12 px-3 py-1 font-mono text-[10.5px] font-semibold text-[#216C52]">
                    {selected.tag}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#031A29]">
                    {selected.name}
                  </h3>
                  <div className="mt-1 text-sm font-bold text-[#2F8F6F]">
                    {selected.role}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#50606C]">
                    {selected.institution}
                  </div>

                  <blockquote className="mt-4 flex gap-2.5 rounded-2xl border border-[#D9D4C8] bg-white p-4">
                    <Quote className="size-4 shrink-0 text-[#A67C52]" aria-hidden="true" />
                    <p className="font-display text-lg leading-snug italic text-[#031A29]">
                      {selected.quote}
                    </p>
                  </blockquote>

                  <p className="mt-4 text-sm leading-relaxed text-[#50606C]">
                    {selected.bio}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#D9D4C8] pt-3 font-mono text-[11px] text-[#50606C]">
                  Направление: <strong className="text-[#031A29]">{selected.specialty}</strong>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
