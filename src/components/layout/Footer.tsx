import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ClientConfig, Language, PropertyCategory } from '../../types';
import { getCopy } from '../../lib/i18n';
import { AgencyLogo } from './AgencyLogo';

interface FooterProps {
  client: ClientConfig;
  lang: Language;
  onSelectCategory?: (category: 'all' | PropertyCategory) => void;
}

export function Footer({ client, lang, onSelectCategory }: FooterProps) {
  const copy = getCopy(lang);
  const location = useLocation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const handleSectionLink = (sectionId: string) => {
    const clientBase = `/${client.slug}`;
    if (location.pathname !== clientBase) {
      navigate(`${clientBase}#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (category: 'all' | PropertyCategory) => {
    if (onSelectCategory) {
      onSelectCategory(category);
      return;
    }
    navigate(`/${client.slug}#properties`);
  };

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: client.colors.primary,
        color: client.colors.primaryText,
        borderColor: 'rgba(255,255,255,0.12)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-5">
            <AgencyLogo client={client} lang={lang} inverted />
            <p className="text-sm leading-relaxed opacity-85 max-w-sm">
              {client.description[lang]}
            </p>
            <p
              className="text-xs tracking-wider uppercase opacity-75"
              style={{ color: client.colors.accent }}
            >
              {client.city[lang]} · {client.country[lang]}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase font-medium tracking-[0.16em] opacity-60">
              {copy.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('hero')}
                  className="hover:opacity-75 transition-opacity cursor-pointer"
                >
                  {copy.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('properties')}
                  className="hover:opacity-75 transition-opacity cursor-pointer"
                >
                  {copy.nav.properties}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('about')}
                  className="hover:opacity-75 transition-opacity cursor-pointer"
                >
                  {copy.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('contact')}
                  className="hover:opacity-75 transition-opacity cursor-pointer"
                >
                  {copy.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase font-medium tracking-[0.16em] opacity-60">
              {copy.footer.categoriesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {client.categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat.filterType)}
                    className="hover:opacity-75 transition-opacity text-start cursor-pointer"
                  >
                    {cat.title[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Contact Details */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase font-medium tracking-[0.16em] opacity-60">
              {copy.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm opacity-85">
              <li dir="ltr" className="tabular-nums text-start">
                {client.phone}
              </li>
              <li className="break-all">{client.email}</li>
              <li className="text-xs leading-relaxed opacity-80">
                {client.address[lang]}
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase font-medium tracking-[0.16em] opacity-60">
              {copy.footer.socialTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={client.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:opacity-75 transition-opacity"
                >
                  Instagram <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={client.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:opacity-75 transition-opacity"
                >
                  LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={client.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:opacity-75 transition-opacity"
                >
                  Facebook <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Discreet ELARQUE Demo Label */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs opacity-75">
          <p>{copy.footer.copyright(year, client.name)}</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>{copy.footer.demoLabel}</span>
            <span aria-hidden="true">·</span>
            <Link
              to="/"
              className="underline underline-offset-4 hover:opacity-100 transition-opacity"
            >
              {copy.footer.switchDemo}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
