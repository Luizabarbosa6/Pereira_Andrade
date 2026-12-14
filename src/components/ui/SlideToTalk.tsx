"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const HANDLE_SIZE = 48;
const PADDING = 4;
const TRIGGER_RATIO = 0.85;

interface SlideToTalkProps {
  readonly href: string;
  readonly label?: string;
  readonly className?: string;
}

export function SlideToTalk({
  href,
  label = "Arraste para falar no WhatsApp",
  className,
}: SlideToTalkProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);
  const x = useMotionValue(0);
  const textOpacity = useTransform(x, (value) =>
    maxX > 0 ? 1 - Math.min(value / (maxX * 0.6), 1) : 1,
  );
  const fillWidth = useTransform(x, (value) => value + HANDLE_SIZE + PADDING * 2);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => setMaxX(Math.max(track.offsetWidth - HANDLE_SIZE - PADDING * 2, 0));
    update();

    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  function handleDragEnd() {
    if (maxX > 0 && x.get() >= maxX * TRIGGER_RATIO) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
    animate(x, 0, { type: "spring", stiffness: 300, damping: 30 });
  }

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className={cn(
        "relative flex h-14 w-full max-w-xs select-none items-center overflow-hidden rounded-full border border-gold/50 bg-white/60 p-1 shadow-card backdrop-blur-md",
        className,
      )}
    >
      <motion.span
        style={{ width: fillWidth }}
        className="absolute inset-y-0 left-0 rounded-full bg-gold/25"
      />
      <motion.span
        style={{ opacity: textOpacity }}
        className="absolute inset-0 flex items-center justify-center pl-12 font-heading text-sm font-medium text-navy"
      >
        {label}
      </motion.span>
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: maxX }}
        dragElastic={0}
        dragMomentum={false}
        style={{ x }}
        onDragEnd={handleDragEnd}
        className="relative z-10 flex h-12 w-12 shrink-0 cursor-grab touch-pan-y items-center justify-center rounded-full bg-navy text-gold active:cursor-grabbing"
      >
        <ArrowRight className="h-5 w-5" />
      </motion.div>
    </div>
  );
}