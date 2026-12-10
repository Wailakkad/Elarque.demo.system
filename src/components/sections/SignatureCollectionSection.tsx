import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ClientConfig, Language } from '../../types';
import { formatMAD } from '../../lib/utils';
import { getCopy } from '../../lib/i18n';

interface SignatureCollectionSectionProps {
  client: ClientConfig;
  lang: Language;
}

export function SignatureCollectionSection({
  client,
  lang,
}: SignatureCollectionSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const copy = getCopy(lang);

  const signatureProperties = client.signatureSlugs
    .map((slug) => client.properties.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (signatureProperties.length === 0) return null;

  const current = signatureProperties[activeIdx] ?? signatureProperties[0];
  const detailPath = `/${client.slug}/properties/${current.slug}`;

  const goPrev = () => {
    setActiveIdx((prev) =>
      prev === 0 ? signatureProperties.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % signatureProperties.length);
  };

  return (
    <section
      className="py-20 md:py-28"
      style={{
        backgroundColor: client.colors.primary,
        color: client.colors.primaryText,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-12">
        {/* Section Header + Pagination Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div className="space-y-3 max-w-2xl">
            <p
              className="text-[11px] uppercase tracking-[0.2em] font-medium"
              style={{ color: client.colors.accent }}
            >
              {copy.signature.sectionLabel}
            </p>
            <h2
              className="text-3xl md:text-5xl font-normal text-balance"
              style={{
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {client.signatureTitle[lang]}
            </h2>
            <p className="text-sm opacity-75">
              {client.signatureSubtitle[lang]}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs font-mono tabular-nums opacity-75">
              {String(activeIdx + 1).padStart(2, '0')} /{' '}
              {String(signatureProperties.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={copy.signature.prev}
                className="w-11 h-11 flex items-center justify-center border border-white/25 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={copy.signature.next}
                className="w-11 h-11 flex items-center justify-center border border-white/25 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Monograph Showcase Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Large Architectural Photograph */}
            <Link
              to={detailPath}
              className="lg:col-span-7 aspect-[16/10] overflow-hidden block border border-white/15 group"
            >
              {current.primaryMedia.src && (
                <img
                  src={current.primaryMedia.src}
                  alt={current.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              )}
            </Link>

            {/* Editorial Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center justify-between text-xs opacity-75">
                <span className="uppercase tracking-[0.14em]">
                  {current.location[lang]}
                </span>
                <span className="font-mono tabular-nums">
                  {current.reference}
                </span>
              </div>

              <h3
                className="text-3xl md:text-4xl font-normal leading-tight text-balance"
                style={{
                  fontFamily:
                    lang === 'ar'
                      ? client.typography.arabicFont
                      : client.typography.displayFont,
                }}
              >
                {current.title[lang]}
              </h3>

              <p className="text-sm leading-relaxed opacity-85">
                {current.description[lang]}
              </p>

              <div className="grid grid-cols-3 gap-4 py-5 border-y border-white/15 tabular-nums">
                <div>
                  <div className="text-[11px] uppercase tracking-wider opacity-60">
                    {lang === 'ar' ? 'المساحة' : 'Surface'}
                  </div>
                  <div className="text-lg font-medium mt-1">
                    {current.areaSqm} {copy.properties.sqm}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider opacity-60">
                    {lang === 'ar' ? 'الغرف' : 'Chambres'}
                  </div>
                  <div className="text-lg font-medium mt-1">
                    {current.bedrooms > 0 ? current.bedrooms : '—'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider opacity-60">
                    {lang === 'ar' ? 'السعر' : 'Prix'}
                  </div>
                  <div
                    className="text-lg font-medium mt-1"
                    style={{ color: client.colors.accent }}
                  >
                    {formatMAD(current.priceMAD, lang)}
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to={detailPath}
                  className="group inline-flex items-center gap-3 px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: client.colors.accent,
                    color: client.colors.accentText,
                  }}
                >
                  <span>{copy.signature.discoverCta}</span>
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
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Direct Quick Selector Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          {signatureProperties.map((prop, idx) => (
            <button
              key={prop.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="text-start p-4 border transition-colors cursor-pointer"
              style={{
                borderColor:
                  idx === activeIdx
                    ? client.colors.accent
                    : 'rgba(255,255,255,0.14)',
                backgroundColor:
                  idx === activeIdx ? 'rgba(255,255,255,0.06)' : 'transparent',
              }}
            >
              <div className="text-[11px] font-mono tabular-nums opacity-65">
                {String(idx + 1).padStart(2, '0')} · {prop.district[lang]}
              </div>
              <div className="text-sm font-medium mt-1 truncate">
                {prop.title[lang]}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
