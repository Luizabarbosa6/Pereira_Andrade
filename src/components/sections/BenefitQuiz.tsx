"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SECTION_IDS } from "@/config/navigation";
import { benefitQuizContent } from "@/content/benefit-quiz";
import { buildWhatsAppLink } from "@/services/whatsapp";

const TITLE_ID = "benefit-quiz-title";

export function BenefitQuiz() {
  const { eyebrow, title, description, questions, disclaimer } = benefitQuizContent;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<readonly string[]>([]);
  const reduceMotion = useReducedMotion();

  const isDone = step >= questions.length;
  const offset = reduceMotion ? 0 : 24;

  function choose(option: string) {
    setAnswers((previous) => [...previous.slice(0, step), option]);
    setStep((current) => current + 1);
  }

  function goBack() {
    setStep((current) => Math.max(current - 1, 0));
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  function buildMessage() {
    const summary = questions
      .map((question, index) => `${question.shortLabel}: ${answers[index]}`)
      .join(". ");
    return `Olá! Respondi o questionário no site. ${summary}. Gostaria de conversar sobre o meu caso.`;
  }

  return (
    <section
      id={SECTION_IDS.quiz}
      aria-labelledby={TITLE_ID}
      className="relative overflow-hidden py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-gold/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-navy/15 blur-3xl"
      />

      <Container className="relative">
        <SectionTitle
          eyebrow={eyebrow}
          title={title}
          titleId={TITLE_ID}
          description={description}
        />

        <Card variant="glass" className="mx-auto mt-10 max-w-2xl sm:p-8">
          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {isDone ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, x: offset }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -offset }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-2xl font-semibold text-navy">
                    {benefitQuizContent.resultTitle}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{benefitQuizContent.resultText}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <ButtonLink href={buildWhatsAppLink(buildMessage())}>
                      <WhatsAppIcon />
                      {benefitQuizContent.resultCta}
                    </ButtonLink>
                    <button
                      type="button"
                      onClick={restart}
                      className="text-sm font-medium text-blue underline-offset-4 hover:underline"
                    >
                      {benefitQuizContent.restart}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={questions[step].id}
                  initial={{ opacity: 0, x: offset }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -offset }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-blue">
                      Pergunta {step + 1} de {questions.length}
                    </p>
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={goBack}
                        className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-navy"
                      >
                        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                        {benefitQuizContent.back}
                      </button>
                    )}
                  </div>

                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-navy/10">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-300"
                      style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-navy sm:text-2xl">
                    {questions[step].title}
                  </h3>

                  <ul className="mt-6 grid gap-3">
                    {questions[step].options.map((option) => (
                      <li key={option}>
                        <button
                          type="button"
                          onClick={() => choose(option)}
                          className="min-h-12 w-full rounded-2xl border border-gold/40 bg-white/70 px-5 py-3.5 text-left font-heading text-[0.95rem] font-medium text-navy transition hover:border-blue hover:bg-white"
                        >
                          {option}
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-6 border-t border-ink/10 pt-4 text-xs leading-relaxed text-muted">
            {disclaimer}
          </p>
        </Card>
      </Container>
    </section>
  );
}