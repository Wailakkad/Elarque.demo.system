import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { clientConfigs } from '../data/clients';
import { getCopy } from '../lib/i18n';
import type { Language } from '../types';

interface NotFoundPageProps {
  lang: Language;
  clientSlug?: string;
}

export function NotFoundPage({ lang, clientSlug }: NotFoundPageProps) {
  const copy = getCopy(lang);
  const otherDemos = Object.values(clientConfigs).filter(
    (client) => client.slug !== clientSlug,
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `404 — ${copy.notFound.title}`;
  }, [copy.notFound.title, lang]);

  return (
    <div
      className="min-h-screen bg-[#F6F4EF] text-[#181816] flex flex-col items-center justify-center px-6 py-16 text-center"
      style={{
        fontFamily:
          lang === 'ar'
            ? '"Cairo", sans-serif'
            : '"Plus Jakarta Sans", system-ui, sans-serif',
      }}
    >
      <div className="max-w-lg space-y-6 border border-[#DFDBD0] bg-white p-10 md:p-12">
        <p className="text-xs font-mono tabular-nums tracking-widest text-[#6B675E]">
          404
        </p>
        <h1
          className="text-3xl md:text-4xl font-medium"
          style={{
            fontFamily:
              lang === 'ar'
                ? '"Cairo", sans-serif'
                : '"Cormorant Garamond", Georgia, serif',
          }}
        >
          {copy.notFound.title}
        </h1>
        <p className="text-sm text-[#52504A] leading-relaxed">
          {copy.notFound.description}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          {clientSlug ? (
            <Link
              to={`/${clientSlug}`}
              className="px-6 py-3 text-xs font-medium bg-[#181816] text-white hover:opacity-90 transition-opacity"
            >
              {copy.properties.backToList}
            </Link>
          ) : (
            <Link
              to="/"
              className="px-6 py-3 text-xs font-medium bg-[#181816] text-white hover:opacity-90 transition-opacity"
            >
              {copy.notFound.goPortal}
            </Link>
          )}
          {otherDemos.map((client) => (
            <Link
              key={client.slug}
              to={`/${client.slug}`}
              className="px-5 py-3 text-xs font-medium border border-[#D8D3C8] hover:border-[#181816] transition-colors"
            >
              {client.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
