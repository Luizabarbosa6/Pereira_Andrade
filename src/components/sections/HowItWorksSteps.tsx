"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { howItWorksContent } from "@/content/how-it-works";

type Step = (typeof howItWorksContent.steps)[number];

interface HowItWorksStepsProps {
  readonly steps: readonly Step[];
}

export function HowItWorksSteps({ steps }: HowItWorksStepsProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const scale = reduceMotion ? 1 : progress;

  return (
    <ol ref={listRef} className="relative mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
      {/* linha vertical (celular) */}
      <span aria-hidden="true" className="absolute bottom-7 left-7 top-7 w-px bg-white/10 md:hidden">
        <motion.span style={{ scaleY: scale }} className="block h-full origin-top bg-gold" />
      </span>
      {/* linha horizontal (desktop) */}
      <span
        aria-hidden="true"
        className="absolute left-7 top-7 hidden h-px bg-white/10 md:block md:right-[calc(33.333%-1.5rem)]"
      >
        <motion.span style={{ scaleX: scale }} className="block h-full origin-left bg-gold" />
      </span>

      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <div className="relative z-10 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-navy text-gold">
              <Icon name={step.icon} className="h-5 w-5" />
            </span>
            <span
              aria-hidden="true"
              className="bg-navy pr-2 font-heading text-4xl font-light text-white/25"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-white/75">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}