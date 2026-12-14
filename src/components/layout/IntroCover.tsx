"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { PanInfo } from "motion/react";
import { ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "intro-cover-seen";
const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 500;

export function IntroCover() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // Decide no cliente se mostra a capa (só celular e só na 1ª visita da sessão)
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(STORAGE_KEY) === "1";
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      if (!seen && isMobile) setOpen(true);
    } catch {
      /* sessionStorage indisponível: não mostra a capa */
    }
  }, []);

  const close = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignora */
    }
    setOpen(false);
  }, []);

  // Trava a rolagem do site enquanto a capa está aberta
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Esc fecha a capa
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.y < -DISMISS_DISTANCE || info.velocity.y < -DISMISS_VELOCITY) {
      close();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label={`Bem-vindo ao site ${siteConfig.name}`}
          className="fixed inset-0 z-[60] touch-none overflow-hidden bg-background md:hidden"
          drag={reduceMotion ? false : "y"}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0.6, bottom: 0 }}
          onDragEnd={handleDragEnd}
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <Image
            src="/images/ap-advocacia.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-background/80" />

          <div className="relative flex h-full flex-col items-center justify-between px-8 pb-10 pt-24">
            <div />

            <Image
              src="/images/logo-symbol.png"
              alt={siteConfig.name}
              width={520}
              height={300}
              priority
              className="h-auto w-72 max-w-full"
            />

            <div className="flex flex-col items-center gap-4">
              <motion.div
                aria-hidden="true"
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center text-navy"
              >
                <ChevronUp className="h-6 w-6" />
                <span className="text-xs font-medium uppercase tracking-eyebrow">
                  Deslize para entrar
                </span>
              </motion.div>

              <button
                type="button"
                onClick={close}
                className="rounded-full border border-navy/30 bg-white/60 px-6 py-3 font-heading text-sm font-semibold text-navy backdrop-blur-md"
              >
                Entrar no site
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}