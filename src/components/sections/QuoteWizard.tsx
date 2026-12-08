"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import {
  buildQuoteMessage,
  QUOTE_PRESELECT_EVENT,
  type QuoteAnswers,
  type QuotePreselectDetail,
} from "@/lib/quote";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

const { quote } = site;
/** Etapas de escolha + a etapa de detalhes. Depois delas vem o resumo. */
const DETAILS_STEP = quote.steps.length;
const SUMMARY_STEP = DETAILS_STEP + 1;
const TOTAL = DETAILS_STEP + 1;

function firstUnanswered(answers: QuoteAnswers): number {
  const i = quote.steps.findIndex((s) => !answers[s.id]);
  return i === -1 ? DETAILS_STEP : i;
}

export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<QuoteAnswers>({});
  const reduce = useReducedMotion();
  const interacted = useRef(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answersRef = useRef(answers);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const goTo = (next: number) => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    interacted.current = true;
    setDirection(next >= step ? 1 : -1);
    setStep(next);
  };

  // Leva o foco para a pergunta nova (teclado/leitor de tela), só depois de uma interação.
  // Callback ref: com AnimatePresence mode="wait" a etapa nova só monta depois que a antiga
  // sai, então focar num efeito de [step] acertaria o título que está saindo.
  const focusOnMount = useCallback((el: HTMLHeadingElement | null) => {
    if (el && interacted.current) el.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onPreselect = (event: Event) => {
      const { need } = (event as CustomEvent<QuotePreselectDetail>).detail;
      const next = { ...answersRef.current, need };
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
      interacted.current = true;
      setAnswers(next);
      setDirection(1);
      setStep(firstUnanswered(next));
    };
    window.addEventListener(QUOTE_PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(QUOTE_PRESELECT_EVENT, onPreselect);
  }, []);

  useEffect(
    () => () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    },
    [],
  );

  const message = useMemo(
    () =>
      buildQuoteMessage(
        quote.intro,
        quote.steps,
        answers,
        quote.details.summaryLabel,
      ),
    [answers],
  );
  const whatsappUrl = buildWhatsappUrl(site.contact.whatsapp, message);

  function choose(stepIndex: number, optionId: string) {
    const id = quote.steps[stepIndex]!.id;
    const next = { ...answers, [id]: optionId };
    setAnswers(next);
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => {
      interacted.current = true;
      setDirection(1);
      setStep(stepIndex + 1);
    }, 260);
  }

  const offset = reduce ? 0 : 40;
  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * offset }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir * -offset }),
  };

  const headingClass =
    "text-[1.625rem] font-extrabold leading-tight tracking-[-0.03em] outline-none md:text-3xl";

  return (
    <div className="rounded-3xl border border-border-soft bg-surface p-6 shadow-[0_40px_120px_-40px_rgb(0_227_155/0.25)] md:p-10">
      {step < SUMMARY_STEP ? (
        <div className="mb-8 flex items-center gap-4">
          <div className="flex flex-1 gap-1.5" aria-hidden="true">
            {Array.from({ length: TOTAL }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors duration-300",
                  i <= step ? "bg-accent" : "bg-border",
                )}
              />
            ))}
          </div>
          <span className="font-mono text-xs text-muted" aria-live="polite">
            {quote.progressLabel
              .replace("{n}", String(step + 1))
              .replace("{total}", String(TOTAL))}
          </span>
        </div>
      ) : null}

      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div
          key={step}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {step < DETAILS_STEP ? (
            <fieldset>
              <legend className="contents">
                <h3 ref={focusOnMount} tabIndex={-1} className={headingClass}>
                  {quote.steps[step]!.question}
                </h3>
              </legend>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {quote.steps[step]!.options.map((option) => {
                  const selected = answers[quote.steps[step]!.id] === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => choose(step, option.id)}
                      className={cn(
                        "min-h-12 rounded-full border px-5 text-[15px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]",
                        selected
                          ? "border-accent bg-accent text-bg"
                          : "border-border-soft text-text hover:border-accent/60 hover:bg-accent-soft",
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {step === DETAILS_STEP ? (
            <div>
              <h3 ref={focusOnMount} tabIndex={-1} className={headingClass}>
                <label htmlFor="orcamento-detalhes">
                  {quote.details.question}
                </label>
              </h3>
              <textarea
                id="orcamento-detalhes"
                rows={3}
                value={answers.details ?? ""}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, details: e.target.value }))
                }
                placeholder={quote.details.placeholder}
                className="mt-6 w-full resize-none rounded-2xl border border-border-soft bg-surface-2 px-4 py-3 text-[16px] text-text placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => goTo(SUMMARY_STEP)}
                  className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-[15px] font-semibold text-bg"
                >
                  {quote.nextLabel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, details: "" }));
                    goTo(SUMMARY_STEP);
                  }}
                  className="inline-flex min-h-12 items-center rounded-full px-5 text-[15px] font-medium text-muted hover:text-text"
                >
                  {quote.skipLabel}
                </button>
              </div>
            </div>
          ) : null}

          {step === SUMMARY_STEP ? (
            <div>
              <h3 ref={focusOnMount} tabIndex={-1} className={headingClass}>
                {quote.summaryTitle}
              </h3>
              <p className="mt-5 max-w-lg whitespace-pre-line rounded-2xl rounded-tl-sm bg-[#103a2c] px-5 py-4 text-[15px] leading-relaxed text-[#e9fff6]">
                {message}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-base font-bold text-bg transition-colors hover:bg-[#3dffbe] sm:w-auto"
              >
                <Icon name="message" className="size-5" />
                {quote.submitLabel}
              </a>
            </div>
          ) : null}
        </motion.div>
      </AnimatePresence>

      {step > 0 ? (
        <div className="mt-6 flex gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex min-h-11 items-center px-1 text-sm font-medium text-muted hover:text-text"
          >
            {quote.backLabel}
          </button>
          {step === SUMMARY_STEP ? (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                goTo(0);
              }}
              className="ml-auto inline-flex min-h-11 items-center px-1 text-sm font-medium text-muted hover:text-text"
            >
              {quote.restartLabel}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
