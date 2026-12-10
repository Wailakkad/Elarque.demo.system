import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ClientConfig, Language } from '../../types';

interface BrandIntroSectionProps {
  client: ClientConfig;
  lang: Language;
}

export function BrandIntroSection({ client, lang }: BrandIntroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="py-20 md:py-28 border-t"
      style={{
        backgroundColor: client.colors.surface,
        borderColor: client.colors.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {client.brandIntro.eyebrow[lang]}
            </p>

            <h2
              className="text-3xl md:text-5xl font-normal leading-[1.1] text-balance"
              style={{
                color: client.colors.text,
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {client.brandIntro.headline[lang]}
            </h2>

            <div
              className="w-12 h-[1px]"
              style={{ backgroundColor: client.colors.accent }}
            />

            <p
              className="text-base md:text-lg leading-relaxed"
              style={{ color: client.colors.text }}
            >
              {client.brandIntro.lead[lang]}
            </p>

            <p
              className="text-sm leading-relaxed"
              style={{ color: client.colors.textMuted }}
            >
              {client.brandIntro.body[lang]}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToAbout}
                className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] font-medium pb-1 border-b transition-opacity hover:opacity-75 cursor-pointer"
                style={{
                  color: client.colors.primary,
                  borderColor: client.colors.primary,
                }}
              >
                <span>{client.brandIntro.ctaLabel[lang]}</span>
                {lang === 'ar' ? (
                  <ArrowLeft
                    size={14}
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Layered Dual-Photography Composition */}
          <div className="lg:col-span-7 relative">
            <div className="flex flex-col">
              <div
                className="w-full sm:w-[82%] aspect-[4/3] overflow-hidden border"
                style={{
                  borderColor: client.colors.border,
                  backgroundColor: client.colors.surfaceMuted,
                }}
              >
                <img
                  src={client.brandIntro.mainImage}
                  alt={client.brandIntro.headline[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div
                className="hidden sm:block w-[48%] ms-auto -mt-24 md:-mt-32 relative z-10 aspect-[4/3] overflow-hidden border p-1.5"
                style={{
                  backgroundColor: client.colors.surface,
                  borderColor: client.colors.border,
                }}
              >
                <img
                  src={client.brandIntro.secondaryImage}
                  alt={client.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
