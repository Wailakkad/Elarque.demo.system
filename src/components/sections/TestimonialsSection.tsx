import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ClientConfig, Language } from '../../types';

interface TestimonialsSectionProps {
  client: ClientConfig;
  lang: Language;
}

export function TestimonialsSection({
  client,
  lang,
}: TestimonialsSectionProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const items = client.testimonials.items;
  const current = items[index] ?? items[0];

  if (!current) return null;

  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section
      className="py-20 md:py-28 border-t"
      style={{
        backgroundColor: client.colors.surfaceMuted,
        borderColor: client.colors.border,
      }}
    >
      <div className="max-w-5xl mx-auto px-5 md:px-10 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {client.testimonials.eyebrow[lang]}
            </p>
            <h2
              className="text-2xl md:text-3xl font-normal"
              style={{
                color: client.colors.text,
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {client.testimonials.headline[lang]}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className="text-xs font-mono tabular-nums"
              style={{ color: client.colors.textMuted }}
            >
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Témoignage précédent"
              className="w-10 h-10 flex items-center justify-center border cursor-pointer transition-colors hover:opacity-75"
              style={{
                borderColor: client.colors.border,
                backgroundColor: client.colors.surface,
                color: client.colors.text,
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Témoignage suivant"
              className="w-10 h-10 flex items-center justify-center border cursor-pointer transition-colors hover:opacity-75"
              style={{
                borderColor: client.colors.border,
                backgroundColor: client.colors.surface,
                color: client.colors.text,
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="border-y py-10 md:py-14 space-y-8"
            style={{ borderColor: client.colors.border }}
          >
            <p
              className="text-2xl md:text-4xl font-normal leading-snug italic text-balance"
              style={{
                color: client.colors.text,
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              “{current.quote[lang]}”
            </p>

            <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span
                  className="font-semibold text-sm block"
                  style={{ color: client.colors.text }}
                >
                  {current.author[lang]}
                </span>
                <span style={{ color: client.colors.textMuted }}>
                  {current.context[lang]}
                </span>
              </div>

              <span style={{ color: client.colors.textMuted }}>
                {client.testimonials.demoNote[lang]}
              </span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
    </section>
  );
}
