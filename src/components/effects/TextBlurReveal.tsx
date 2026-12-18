import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Superdesign TextBlurReveal — viewport-triggered word-by-word optical focus reveal.
 */
export function TextBlurReveal({
  text,
  as = "h2",
  className,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[as];

  if (reduced) {
    const StaticTag = as;
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  return (
    <MotionTag
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className={cn("flex flex-wrap gap-x-[0.26em] gap-y-1", className)}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${idx}-${word}`}
          aria-hidden="true"
          variants={{
            hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 0.56,
                delay: idx * 0.045,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
          className="inline-block will-change-transform"
        >
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
}
