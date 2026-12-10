import type { ClientConfig, Language } from '../../types';

interface LifestyleSectionProps {
  client: ClientConfig;
  lang: Language;
}

export function LifestyleSection({ client, lang }: LifestyleSectionProps) {
  return (
    <section
      className="py-20 md:py-28 border-t"
      style={{
        backgroundColor: client.colors.secondary,
        borderColor: client.colors.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-14">
        {/* Top Editorial Essay + Diptych Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {client.lifestyle.eyebrow[lang]}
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
              {client.lifestyle.headline[lang]}
            </h2>
            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: client.colors.textMuted }}
            >
              {client.lifestyle.lead[lang]}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            <div
              className="sm:col-span-7 aspect-[4/3] overflow-hidden border"
              style={{
                borderColor: client.colors.border,
                backgroundColor: client.colors.surfaceMuted,
              }}
            >
              <img
                src={client.lifestyle.mainImage}
                alt={client.lifestyle.eyebrow[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div
              className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden border"
              style={{
                borderColor: client.colors.border,
                backgroundColor: client.colors.surfaceMuted,
              }}
            >
              <img
                src={client.lifestyle.secondaryImage}
                alt={client.city[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* 3 Neighborhood Atmospheric Columns */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t"
          style={{ borderColor: client.colors.border }}
        >
          {client.lifestyle.highlights.map((item, idx) => (
            <div key={idx} className="space-y-3">
              <div
                className="text-[11px] font-mono tabular-nums"
                style={{ color: client.colors.accent }}
              >
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h3
                className="text-xl font-normal"
                style={{
                  color: client.colors.text,
                  fontFamily:
                    lang === 'ar'
                      ? client.typography.arabicFont
                      : client.typography.displayFont,
                }}
              >
                {item.title[lang]}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: client.colors.textMuted }}
              >
                {item.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
