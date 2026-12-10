import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ClientConfig, Language } from '../../types';
import { getCopy } from '../../lib/i18n';

interface HeroSectionProps {
  client: ClientConfig;
  lang: Language;
}

export function HeroSection({ client, lang }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const copy = getCopy(lang);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (client.heroStyle === 'editorial-split') {
    return (
      <section
        id="hero"
        className="pt-20 md:pt-24 border-b"
        style={{
          backgroundColor: client.colors.secondary,
          borderColor: client.colors.border,
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Typography Column */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6 space-y-10"
            >
              <div className="space-y-6">
                <p
                  className="text-[11px] uppercase tracking-[0.18em] font-medium"
                  style={{ color: client.colors.primary }}
                >
                  {client.heroCollectionLabel[lang]}
                </p>

                <h1
                  className="font-normal leading-[1.06] text-balance"
                  style={{
                    fontSize: 'clamp(2.5rem, 4.2vw, 4rem)',
                    color: client.colors.text,
                    fontFamily:
                      lang === 'ar'
                        ? client.typography.arabicFont
                        : client.typography.displayFont,
                  }}
                >
                  <span className="block">{client.heroHeadline[lang]}</span>
                  <span
                    className="block italic mt-1"
                    style={{ color: client.colors.primary }}
                  >
                    {client.heroHeadlineAccent[lang]}
                  </span>
                </h1>

                <div
                  className="w-16 h-[1px]"
                  style={{ backgroundColor: client.colors.accent }}
                />

                <p
                  className="text-sm md:text-base leading-relaxed max-w-md"
                  style={{ color: client.colors.textMuted }}
                >
                  {client.heroDescription[lang]}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollTo('properties')}
                    className="group inline-flex items-center gap-3 px-6 py-3.5 text-xs uppercase tracking-[0.12em] font-medium transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: client.colors.primary,
                      color: client.colors.primaryText,
                    }}
                  >
                    <span>{client.heroPrimaryCta[lang]}</span>
                    <ArrowDown
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollTo('contact')}
                    className="group inline-flex items-center gap-2 px-5 py-3.5 text-xs uppercase tracking-[0.12em] font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                    style={{
                      borderColor: client.colors.border,
                      color: client.colors.text,
                    }}
                  >
                    <span>{client.heroSecondaryCta[lang]}</span>
                    {lang === 'ar' ? (
                      <ArrowLeft
                        size={14}
                        className="transition-transform duration-200 group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* Architectural Footer Strip inside Hero Split */}
              <div
                className="pt-6 border-t flex items-center justify-between text-xs"
                style={{
                  borderColor: client.colors.border,
                  color: client.colors.textMuted,
                }}
              >
                <span>
                  {client.city[lang]} · {client.country[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => scrollTo('properties')}
                  className="inline-flex items-center gap-1.5 font-medium hover:opacity-75 cursor-pointer"
                  style={{ color: client.colors.primary }}
                >
                  <span>{copy.hero.scrollLabel}</span>
                  <ArrowDown size={13} aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Right Architectural Visual Column */}
            <div className="lg:col-span-7 flex flex-col">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex-1 min-h-[340px] md:min-h-[480px] lg:min-h-[580px] overflow-hidden border"
                style={{
                  borderColor: client.colors.border,
                  backgroundColor: client.colors.surfaceMuted,
                }}
              >
                {!heroImgError ? (
                  <img
                    src={client.heroImage}
                    alt={client.heroImageAlt[lang]}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{ backgroundColor: client.colors.primary }}
                  />
                )}
              </motion.div>

              <div
                className="pt-3 flex items-center justify-between text-[11px] font-mono tabular-nums"
                style={{ color: client.colors.textMuted }}
              >
                <span>{client.heroImageAlt[lang]}</span>
                <span>01 / 06</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Cinematic Full-Bleed Hero (Prestige Properties — Marrakech)
  return (
    <section
      id="hero"
      className="relative min-h-[680px] h-[94svh] max-h-[920px] flex items-end overflow-hidden"
      style={{ backgroundColor: client.colors.primary }}
    >
      {!heroImgError ? (
        <motion.img
          initial={shouldReduceMotion ? false : { scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          src={client.heroImage}
          alt={client.heroImageAlt[lang]}
          referrerPolicy="no-referrer"
          onError={() => setHeroImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: `linear-gradient(135deg, ${client.colors.primary} 0%, #12100e 100%)`,
          }}
        />
      )}

      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 pb-14 md:pb-20 pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-5"
          >
            <p
              className="text-[11px] uppercase tracking-[0.2em] font-medium"
              style={{ color: client.colors.accent }}
            >
              {client.heroCollectionLabel[lang]}
            </p>

            <h1
              className="text-white font-normal leading-[1.06] text-balance"
              style={{
                fontSize: 'clamp(2.5rem, 4.8vw, 4.35rem)',
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              <span className="block">{client.heroHeadline[lang]}</span>
              <span className="block italic text-white/90 mt-1">
                {client.heroHeadlineAccent[lang]}
              </span>
            </h1>

            <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-xl">
              {client.heroDescription[lang]}
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col lg:items-end gap-4"
          >
            <div className="flex flex-wrap lg:flex-col items-stretch gap-3 w-full sm:w-auto lg:w-64">
              <button
                type="button"
                onClick={() => scrollTo('properties')}
                className="group inline-flex items-center justify-between gap-3 px-6 py-4 text-xs uppercase tracking-[0.14em] font-medium transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: client.colors.accent,
                  color: client.colors.accentText,
                }}
              >
                <span>{client.heroPrimaryCta[lang]}</span>
                <ArrowDown
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center justify-between gap-3 px-6 py-4 text-xs uppercase tracking-[0.14em] font-medium text-white border border-white/35 bg-black/25 backdrop-blur-xs transition-colors duration-150 hover:bg-white/15 cursor-pointer whitespace-nowrap"
              >
                <span>{client.heroSecondaryCta[lang]}</span>
                {lang === 'ar' ? (
                  <ArrowLeft
                    size={15}
                    className="transition-transform duration-200 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
