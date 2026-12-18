import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

const SPRING = { damping: 24, stiffness: 170, mass: 1 };

/**
 * Superdesign TiltedCard — tactile 3D spring perspective card with museum-paper light sweep.
 */
export function TiltedCard({
  children,
  rotateAmplitude = 6,
  className,
}: {
  children: React.ReactNode;
  rotateAmplitude?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const go = useMotionValue(0);

  const rotateX = useSpring(rx, SPRING);
  const rotateY = useSpring(ry, SPRING);
  const glareOpacity = useSpring(go, { damping: 30, stiffness: 200 });
  const sheen = useMotionTemplate`radial-gradient(260px circle at ${gx}% ${gy}%, rgba(255,255,255,0.26), transparent 72%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    if (!r.width || !r.height) return;
    rx.set(((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -rotateAmplitude);
    ry.set(((e.clientX - r.left - r.width / 2) / (r.width / 2)) * rotateAmplitude);
    gx.set(((e.clientX - r.left) / r.width) * 100);
    gy.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => !reduced && go.set(1)}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
        go.set(0);
      }}
      className={cn("relative [perspective:1000px]", className)}
    >
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full overflow-hidden rounded-3xl border border-[#D9D4C8] bg-white shadow-[0_18px_46px_-22px_rgba(3,26,41,0.24)] will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheen, opacity: glareOpacity }}
          className="pointer-events-none absolute inset-0 mix-blend-overlay"
        />
      </motion.div>
    </div>
  );
}
