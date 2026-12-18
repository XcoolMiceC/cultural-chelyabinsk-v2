import * as React from "react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ImageCompareProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeFilter?: string;
  defaultPosition?: number;
  aspectClassName?: string;
  className?: string;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * 21st.dev Image Compare (#45490) — draggable & keyboard-accessible "Тогда / Сейчас" time lens.
 */
export function ImageCompare({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = "1903 · Было",
  afterLabel = "2027 · Стало",
  beforeFilter,
  defaultPosition = 50,
  aspectClassName = "aspect-[16/10]",
  className,
}: ImageCompareProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [position, setPosition] = React.useState(clamp(defaultPosition));
  const [dragging, setDragging] = React.useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  return (
    <div
      ref={rootRef}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        setDragging(true);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={cn(
        "relative isolate w-full cursor-ew-resize overflow-hidden rounded-2xl border border-[#D9D4C8] bg-[#EFECE3] select-none touch-pan-y",
        aspectClassName,
        className
      )}
    >
      <img
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          draggable={false}
          decoding="async"
          style={beforeFilter ? { filter: beforeFilter } : undefined}
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-[#4A3F35]/88 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#FFFCF5]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-[#031A29]/88 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#F7F5F0]">
        {afterLabel}
      </span>

      <div
        className="pointer-events-none absolute inset-0"
        style={{ transform: `translateX(${position}%)` }}
      >
        <span className="absolute inset-y-0 left-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)]" />
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Сравнить ${beforeLabel} и ${afterLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPosition((p) => clamp(p - 5));
            if (e.key === "ArrowRight") setPosition((p) => clamp(p + 5));
          }}
          className="pointer-events-auto absolute top-1/2 left-0 grid h-8 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-black/15 bg-white text-[#031A29] shadow-lg"
        >
          <GripVertical className="size-3.5" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
