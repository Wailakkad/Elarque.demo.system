import type { ClientConfig, Language } from '../../types';

interface ProcessSectionProps {
  client: ClientConfig;
  lang: Language;
}

export function ProcessSection({ client, lang }: ProcessSectionProps) {
  return (
    <section
      className="py-20 md:py-28 border-t"
      style={{
        backgroundColor: client.colors.surface,
        borderColor: client.colors.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {client.process.eyebrow[lang]}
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
              {client.process.headline[lang]}
            </h2>
          </div>
          <p
            className="lg:col-span-5 text-sm leading-relaxed lg:text-end"
            style={{ color: client.colors.textMuted }}
          >
            {client.process.lead[lang]}
          </p>
        </div>

        {/* Horizontal Editorial Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {client.process.steps.map((step) => (
            <div
              key={step.number}
              className="pt-6 border-t space-y-4"
              style={{ borderColor: client.colors.border }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-3xl font-normal tabular-nums"
                  style={{
                    color: client.colors.accent,
                    fontFamily:
                      lang === 'ar'
                        ? client.typography.arabicFont
                        : client.typography.displayFont,
                  }}
                >
                  {step.number}
                </span>
                <span
                  className="w-8 h-[1px]"
                  style={{ backgroundColor: client.colors.border }}
                  aria-hidden="true"
                />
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
                {step.title[lang]}
              </h3>

              <p
                className="text-sm leading-relaxed"
                style={{ color: client.colors.textMuted }}
              >
                {step.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
