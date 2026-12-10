import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { clientConfigs } from '../data/clients';
import type { Language } from '../types';

interface ElarquePortalPageProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
}

export function ElarquePortalPage({
  lang,
  onToggleLanguage,
}: ElarquePortalPageProps) {
  const clients = Object.values(clientConfigs);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = 'ELARQUE — Real Estate Demo System';
  }, [lang]);

  return (
    <div
      className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#181816]"
      style={{
        fontFamily:
          lang === 'ar'
            ? '"Cairo", sans-serif'
            : '"Plus Jakarta Sans", system-ui, sans-serif',
      }}
    >
      {/* Top Bar Contract: 3 zones */}
      <header className="border-b border-[#E2DED4] bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="text-lg font-semibold tracking-wider text-[#181816] whitespace-nowrap shrink-0"
            style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          >
            ELARQUE
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52504A]">
            {clients.map((client) => (
              <Link
                key={client.slug}
                to={`/${client.slug}`}
                className="hover:text-[#181816] underline-offset-8 hover:underline whitespace-nowrap shrink-0"
              >
                {client.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="inline-flex border border-[#D8D3C8] text-xs font-medium">
              <button
                type="button"
                onClick={() => onToggleLanguage('fr')}
                className={`px-2.5 py-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'fr'
                    ? 'bg-[#181816] text-white'
                    : 'text-[#52504A] hover:text-[#181816]'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('ar')}
                className={`px-2.5 py-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'ar'
                    ? 'bg-[#181816] text-white'
                    : 'text-[#52504A] hover:text-[#181816]'
                }`}
              >
                AR
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 md:px-10 py-14 md:py-20 space-y-14">
        {/* Intro */}
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-medium tracking-wider text-[#5F5B53]">
            {lang === 'ar'
              ? 'نظام العرض التجريبي للعقار — ELARQUE المغرب'
              : 'Système de démonstration immobilière · ELARQUE Maroc'}
          </p>
          <h1
            className="text-4xl md:text-5xl font-medium leading-[1.12] text-balance"
            style={{
              fontFamily:
                lang === 'ar'
                  ? '"Cairo", sans-serif'
                  : '"Cormorant Garamond", Georgia, serif',
            }}
          >
            {lang === 'ar'
              ? 'بنية واحدة، هويات متعددة لوكالات العقار الفاخرة.'
              : 'Une architecture unique. Des expériences sur mesure pour chaque agence.'}
          </h1>
          <p className="text-base text-[#52504A] leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'معاينة حية لنموذجين مستقلين يستخدمان نفس المكونات البرمجية مع هوية بصرية ومحتوى ومناطق جغرافية منفصلة بالكامل.'
              : 'Sélectionnez une démonstration client ci-dessous pour explorer des identités de marque, palettes et catalogues distincts propulsés par un même système de composants réutilisables.'}
          </p>
        </div>

        {/* Client Demo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {clients.map((client) => (
            <article
              key={client.slug}
              className="border border-[#DFDBD0] bg-white flex flex-col overflow-hidden"
            >
              <Link
                to={`/${client.slug}`}
                className="relative aspect-[16/9] block overflow-hidden border-b border-[#DFDBD0]"
              >
                <img
                  src={client.heroImage}
                  alt={client.heroImageAlt[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                <div className="absolute bottom-4 start-5 end-5 flex items-end justify-between text-white">
                  <div>
                    <div className="text-xs opacity-85">
                      /{client.slug} · {client.city[lang]}
                    </div>
                    <h2
                      className="text-2xl font-medium mt-0.5"
                      style={{
                        fontFamily:
                          lang === 'ar'
                            ? client.typography.arabicFont
                            : client.typography.displayFont,
                      }}
                    >
                      {lang === 'ar' ? client.arabicName : client.name}
                    </h2>
                  </div>

                  {/* Color swatch bar */}
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      className="w-4 h-4 border border-white/40"
                      style={{ backgroundColor: client.colors.primary }}
                    />
                    <span
                      className="w-4 h-4 border border-white/40"
                      style={{ backgroundColor: client.colors.secondary }}
                    />
                    <span
                      className="w-4 h-4 border border-white/40"
                      style={{ backgroundColor: client.colors.accent }}
                    />
                  </div>
                </div>
              </Link>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-sm text-[#52504A] leading-relaxed">
                    {client.description[lang]}
                  </p>
                  <div className="text-xs text-[#6B675E] tabular-nums">
                    {client.properties.length}{' '}
                    {lang === 'ar' ? 'عقارات تجريبية' : 'biens de démonstration'} ·{' '}
                    {client.city[lang]}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#ECE9E0]">
                  <span className="text-xs font-mono text-[#6B675E]" dir="ltr">
                    /{client.slug}
                  </span>

                  <Link
                    to={`/${client.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: client.colors.primary,
                      color: client.colors.primaryText,
                    }}
                  >
                    <span>
                      {lang === 'ar' ? 'فتح العرض التجريبي' : 'Ouvrir la démo'}
                    </span>
                    {lang === 'ar' ? (
                      <ArrowLeft size={14} aria-hidden="true" />
                    ) : (
                      <ArrowRight size={14} aria-hidden="true" />
                    )}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="border-t border-[#E2DED4] bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#6B675E]">
          <span>ELARQUE · Morocco Creative Marketing Studio</span>
          <span>
            {lang === 'ar'
              ? 'جميع الوكالات والعقارات المعروضة افتراضية لأغراض العرض.'
              : 'Agences et propriétés fictives présentées à des fins de démonstration.'}
          </span>
        </div>
      </footer>
    </div>
  );
}
