"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useDisclosure } from "@/hooks/useDisclosure";
import type { NavItem } from "@/types/global";

interface MobileMenuProps {
  readonly items: readonly NavItem[];
  readonly ctaHref: string;
  readonly ctaLabel: string;
}

const MENU_ID = "mobile-menu";

export function MobileMenu({ items, ctaHref, ctaLabel }: MobileMenuProps) {
  const { isOpen, close, toggle } = useDisclosure();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/15 bg-surface/60 text-navy"
      >
        {isOpen ? (
          <X aria-hidden="true" className="h-5 w-5" />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5" />
        )}
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            id={MENU_ID}
            aria-label="Menu principal"
            className="absolute inset-x-0 top-full border-b border-gold/20 bg-background shadow-card"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <Container className="py-4">
              <ul>
                {items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={close}
                      className="block py-3.5 font-heading text-base font-medium text-navy"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ButtonLink href={ctaHref} onClick={close} fullWidth className="mt-3">
                <WhatsAppIcon />
                {ctaLabel}
              </ButtonLink>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
