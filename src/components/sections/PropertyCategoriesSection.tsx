import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ClientConfig, Language, PropertyCategory } from '../../types';
import { getCopy } from '../../lib/i18n';

interface PropertyCategoriesSectionProps {
  client: ClientConfig;
  lang: Language;
  onSelectCategory: (category: 'all' | PropertyCategory) => void;
}

export function PropertyCategoriesSection({
  client,
  lang,
  onSelectCategory,
}: PropertyCategoriesSectionProps) {
  const copy = getCopy(lang);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="py-20 md:py-28 border-t"
      style={{
        backgroundColor: client.colors.secondary,
        borderColor: client.colors.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {copy.categories.sectionLabel}
            </p>
            <h2
              className="text-3xl md:text-5xl font-normal text-balance"
              style={{
                color: client.colors.text,
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {client.categoriesTitle[lang]}
            </h2>
          </div>
          <p
            className="lg:col-span-5 text-sm leading-relaxed lg:text-end"
            style={{ color: client.colors.textMuted }}
          >
            {client.categoriesSubtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {client.categories.map((cat, idx) => (
            <motion.button
              key={cat.id}
              type="button"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              onClick={() => onSelectCategory(cat.filterType)}
              className="group relative aspect-[3/4] text-start overflow-hidden border cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: client.colors.border,
                outlineColor: client.colors.accent,
              }}
            >
              <img
                src={cat.image}
                alt={cat.title[lang]}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 transition-opacity duration-300 group-hover:opacity-95"
              />

              <div className="relative z-10 h-full p-6 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-white/75">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span>{cat.countLabel[lang]}</span>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-white/80">
                    {cat.subtitle[lang]}
                  </p>
                  <h3
                    className="text-2xl font-normal leading-tight"
                    style={{
                      fontFamily:
                        lang === 'ar'
                          ? client.typography.arabicFont
                          : client.typography.displayFont,
                    }}
                  >
                    {cat.title[lang]}
                  </h3>

                  <div className="pt-2 inline-flex items-center gap-2 text-xs font-medium text-white/90">
                    <span className="underline-offset-4 group-hover:underline">
                      {copy.categories.exploreAction}
                    </span>
                    {lang === 'ar' ? (
                      <ArrowLeft
                        size={13}
                        className="transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
