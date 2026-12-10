import { Check } from 'lucide-react';
import type { ClientConfig, Language } from '../../types';
import { getCopy } from '../../lib/i18n';

interface AboutSectionProps {
  client: ClientConfig;
  lang: Language;
}

export function AboutSection({ client, lang }: AboutSectionProps) {
  const copy = getCopy(lang);

  return (
    <section
      id="about"
      className="py-20 md:py-28 border-t"
      style={{
        backgroundColor: client.colors.secondary,
        borderColor: client.colors.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Agency Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {copy.about.sectionLabel} · {client.city[lang]}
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
              {client.about.title[lang]}
            </h2>

            <p
              className="text-lg leading-relaxed"
              style={{ color: client.colors.text }}
            >
              {client.about.lead[lang]}
            </p>

            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: client.colors.textMuted }}
            >
              {client.about.body[lang]}
            </p>

            <div className="pt-4 space-y-3">
              <h3
                className="text-[11px] uppercase tracking-[0.14em] font-medium"
                style={{ color: client.colors.textMuted }}
              >
                {copy.about.valuesTitle}
              </h3>
              <ul className="space-y-3">
                {client.about.values[lang].map((val, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: client.colors.accent }}
                      aria-hidden="true"
                    />
                    <span style={{ color: client.colors.text }}>{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Demo Statistics Column */}
          <div className="lg:col-span-5">
            <div
              className="border p-8 md:p-10 space-y-7"
              style={{
                backgroundColor: client.colors.surface,
                borderColor: client.colors.border,
              }}
            >
              <div className="space-y-6">
                {client.about.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className={
                      idx < client.about.stats.length - 1
                        ? 'pb-6 border-b'
                        : ''
                    }
                    style={{ borderColor: client.colors.border }}
                  >
                    <div
                      className="text-4xl md:text-5xl font-normal tabular-nums"
                      style={{
                        color: client.colors.primary,
                        fontFamily:
                          lang === 'ar'
                            ? client.typography.arabicFont
                            : client.typography.displayFont,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-sm mt-1.5"
                      style={{ color: client.colors.textMuted }}
                    >
                      {stat.label[lang]}
                    </div>
                  </div>
                ))}
              </div>

              <p
                className="text-xs pt-4 border-t leading-relaxed"
                style={{
                  color: client.colors.textMuted,
                  borderColor: client.colors.border,
                }}
              >
                {client.about.demoDisclaimer[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
