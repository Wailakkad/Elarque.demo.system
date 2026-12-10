import type { ClientConfig, Language } from '../../types';
import { getCopy } from '../../lib/i18n';

interface WhyChooseUsProps {
  client: ClientConfig;
  lang: Language;
}

export function WhyChooseUs({ client, lang }: WhyChooseUsProps) {
  const copy = getCopy(lang);

  return (
    <section
      className="py-20 md:py-28 border-t"
      style={{
        backgroundColor: client.colors.surface,
        borderColor: client.colors.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Anchor */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {copy.advantages.sectionLabel}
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
              {client.advantagesTitle[lang]}
            </h2>
            <div
              className="w-12 h-[1px]"
              style={{ backgroundColor: client.colors.accent }}
            />
            <p
              className="text-sm md:text-base leading-relaxed max-w-md"
              style={{ color: client.colors.textMuted }}
            >
              {client.advantagesSubtitle[lang]}
            </p>
          </div>

          {/* Right Numbered Editorial List (No Generic Icon Cards) */}
          <div
            className="lg:col-span-7 border-t"
            style={{ borderColor: client.colors.border }}
          >
            {client.advantages.map((item, idx) => (
              <div
                key={item.id}
                className="group py-8 border-b grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline transition-colors"
                style={{ borderColor: client.colors.border }}
              >
                <div className="sm:col-span-2">
                  <span
                    className="text-xs font-mono tabular-nums"
                    style={{ color: client.colors.accent }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="sm:col-span-4">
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
                </div>

                <div className="sm:col-span-6">
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: client.colors.textMuted }}
                  >
                    {item.description[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
