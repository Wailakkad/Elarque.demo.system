import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Building2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ClientConfig, Language, Property } from '../../types';
import { formatMAD } from '../../lib/utils';
import { getCopy } from '../../lib/i18n';
import { ArchitecturalPlate } from './ArchitecturalPlate';

interface PropertyCardProps {
  property: Property;
  client: ClientConfig;
  lang: Language;
  index: number;
  variant?: 'featured' | 'landscape' | 'standard';
}

export function PropertyCard({
  property,
  client,
  lang,
  index,
  variant = 'standard',
}: PropertyCardProps) {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const copy = getCopy(lang);
  const detailPath = `/${client.slug}/properties/${property.slug}`;

  const transactionLabel =
    property.transactionType === 'buy'
      ? copy.properties.forSale
      : copy.properties.forRent;

  const bedroomText =
    property.bedrooms > 0
      ? `${property.bedrooms} ${
          property.bedrooms === 1
            ? copy.properties.bedroom
            : copy.properties.bedrooms
        }`
      : null;

  if (variant === 'featured') {
    return (
      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="group grid grid-cols-1 lg:grid-cols-12 border transition-colors duration-200"
        style={{
          backgroundColor: client.colors.surface,
          borderColor: client.colors.border,
        }}
      >
        <Link
          to={detailPath}
          className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden block border-b lg:border-b-0 lg:border-e"
          style={{
            borderColor: client.colors.border,
            backgroundColor: client.colors.surfaceMuted,
          }}
        >
          {property.primaryMedia.kind === 'photo' &&
          property.primaryMedia.src &&
          !imgError ? (
            <img
              src={property.primaryMedia.src}
              alt={property.title[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <ArchitecturalPlate
              plateType={property.primaryMedia.plateType ?? 'villa-garden'}
              client={client}
              lang={lang}
              referenceCode={property.reference}
              compact
            />
          )}
        </Link>

        <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.14em] font-medium">
              <span style={{ color: client.colors.primary }}>
                {property.editorialTag
                  ? property.editorialTag[lang]
                  : transactionLabel}
              </span>
              <span
                className="font-mono tabular-nums"
                style={{ color: client.colors.textMuted }}
              >
                {property.reference}
              </span>
            </div>

            <Link to={detailPath} className="block space-y-3">
              <h3
                className="text-2xl md:text-3xl leading-snug font-normal transition-opacity duration-150 group-hover:opacity-75"
                style={{
                  color: client.colors.text,
                  fontFamily:
                    lang === 'ar'
                      ? client.typography.arabicFont
                      : client.typography.displayFont,
                }}
              >
                {property.title[lang]}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: client.colors.textMuted }}
              >
                {property.subtitle[lang]}
              </p>
            </Link>
          </div>

          <div
            className="pt-6 border-t space-y-5"
            style={{ borderColor: client.colors.border }}
          >
            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums"
              style={{ color: client.colors.textMuted }}
            >
              <span className="font-medium" style={{ color: client.colors.text }}>
                {property.location[lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{transactionLabel}</span>
              <span aria-hidden="true">·</span>
              {bedroomText && (
                <>
                  <span>{bedroomText}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>
                {property.areaSqm.toLocaleString('fr-MA')} {copy.properties.sqm}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div
                className="text-2xl font-medium tabular-nums"
                style={{ color: client.colors.primary }}
              >
                {formatMAD(property.priceMAD, lang)}
                {property.priceSuffix && (
                  <span
                    className="text-xs font-normal ms-1"
                    style={{ color: client.colors.textMuted }}
                  >
                    {property.priceSuffix[lang]}
                  </span>
                )}
              </div>

              <Link
                to={detailPath}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-medium whitespace-nowrap shrink-0 transition-opacity duration-150 group-hover:opacity-80"
                style={{ color: client.colors.text }}
              >
                <span>{copy.properties.viewDetails}</span>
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
        </div>
      </motion.article>
    );
  }

  const aspectClass =
    variant === 'landscape' ? 'aspect-[16/10]' : 'aspect-[4/3]';

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex flex-col border transition-colors duration-200"
      style={{
        backgroundColor: client.colors.surface,
        borderColor: client.colors.border,
      }}
    >
      <Link
        to={detailPath}
        className={`relative ${aspectClass} w-full overflow-hidden block border-b`}
        style={{
          borderColor: client.colors.border,
          backgroundColor: client.colors.surfaceMuted,
        }}
      >
        {property.primaryMedia.kind === 'photo' &&
        property.primaryMedia.src &&
        !imgError ? (
          <img
            src={property.primaryMedia.src}
            alt={property.title[lang]}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3"
            style={{ backgroundColor: client.colors.surfaceMuted }}
          >
            <Building2 size={28} style={{ color: client.colors.primary }} />
            <span
              className="text-xs font-medium"
              style={{ color: client.colors.textMuted }}
            >
              {property.title[lang]}
            </span>
          </div>
        )}
      </Link>

      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div
            className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] font-medium"
            style={{ color: client.colors.textMuted }}
          >
            <span style={{ color: client.colors.primary }}>
              {property.editorialTag
                ? property.editorialTag[lang]
                : transactionLabel}
            </span>
            <span>{property.location[lang]}</span>
          </div>

          <Link to={detailPath} className="block space-y-1.5">
            <h3
              className="text-xl md:text-2xl leading-snug font-normal transition-opacity duration-150 group-hover:opacity-75"
              style={{
                color: client.colors.text,
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {property.title[lang]}
            </h3>
          </Link>
        </div>

        <div
          className="pt-4 border-t space-y-4"
          style={{ borderColor: client.colors.border }}
        >
          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums"
            style={{ color: client.colors.textMuted }}
          >
            <span>{transactionLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{property.typeLabel[lang]}</span>
            {bedroomText && (
              <>
                <span aria-hidden="true">·</span>
                <span>{bedroomText}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>
              {property.areaSqm.toLocaleString('fr-MA')} {copy.properties.sqm}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div
              className="text-lg font-medium tabular-nums"
              style={{ color: client.colors.primary }}
            >
              {formatMAD(property.priceMAD, lang)}
              {property.priceSuffix && (
                <span
                  className="text-xs font-normal ms-1"
                  style={{ color: client.colors.textMuted }}
                >
                  {property.priceSuffix[lang]}
                </span>
              )}
            </div>

            <Link
              to={detailPath}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] font-medium whitespace-nowrap shrink-0 transition-opacity duration-150 group-hover:opacity-75"
              style={{ color: client.colors.text }}
            >
              <span>{copy.properties.viewDetails}</span>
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
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
