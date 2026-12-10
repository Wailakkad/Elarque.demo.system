import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import type { ClientConfig, Language } from '../../types';
import { getCopy } from '../../lib/i18n';
import { AgencyLogo } from './AgencyLogo';

interface NavbarProps {
  client: ClientConfig;
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
  solidInitial?: boolean;
}

export function Navbar({
  client,
  lang,
  onToggleLanguage,
  solidInitial = false,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(solidInitial);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const copy = getCopy(lang);

  useEffect(() => {
    if (solidInitial) {
      setScrolled(true);
      return;
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [solidInitial]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const usesLightHeroTop = !solidInitial && client.heroStyle === 'editorial-split';
  const isDarkPhotoOverlay = !scrolled && !mobileOpen && !usesLightHeroTop;

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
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

  const navItems = [
    { id: 'hero', label: copy.nav.home },
    { id: 'properties', label: copy.nav.properties },
    { id: 'about', label: copy.nav.about },
    { id: 'contact', label: copy.nav.contact },
  ];

  const headerBg = isDarkPhotoOverlay
    ? 'rgba(18, 16, 14, 0.25)'
    : scrolled || mobileOpen
      ? client.colors.surface
      : client.colors.secondary;

  const borderColor = isDarkPhotoOverlay
    ? 'rgba(255,255,255,0.16)'
    : client.colors.border;

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 transition-colors duration-200"
      style={{
        backgroundColor: headerBg,
        backdropFilter: scrolled ? 'none' : 'blur(10px)',
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to={`/${client.slug}`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
          style={{ outlineColor: client.colors.accent }}
        >
          <AgencyLogo
            client={client}
            lang={lang}
            inverted={isDarkPhotoOverlay}
          />
        </Link>

        {/* Zone 2: Concise single-line text nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-8"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSectionLink(item.id)}
              className="group relative py-1 text-xs uppercase tracking-[0.12em] font-medium transition-opacity duration-150 hover:opacity-75 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{
                color: isDarkPhotoOverlay ? '#FFFFFF' : client.colors.text,
                outlineColor: client.colors.accent,
              }}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                style={{
                  backgroundColor: isDarkPhotoOverlay
                    ? client.colors.accent
                    : client.colors.primary,
                }}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Language switcher + Primary Contact CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center text-[11px] font-medium border"
            style={{
              borderColor: isDarkPhotoOverlay
                ? 'rgba(255,255,255,0.3)'
                : client.colors.border,
            }}
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('fr')}
              className="px-2.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor:
                  lang === 'fr'
                    ? isDarkPhotoOverlay
                      ? '#FFFFFF'
                      : client.colors.primary
                    : 'transparent',
                color:
                  lang === 'fr'
                    ? isDarkPhotoOverlay
                      ? '#111111'
                      : client.colors.primaryText
                    : isDarkPhotoOverlay
                      ? '#FFFFFF'
                      : client.colors.textMuted,
              }}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('ar')}
              className="px-2.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor:
                  lang === 'ar'
                    ? isDarkPhotoOverlay
                      ? '#FFFFFF'
                      : client.colors.primary
                    : 'transparent',
                color:
                  lang === 'ar'
                    ? isDarkPhotoOverlay
                      ? '#111111'
                      : client.colors.primaryText
                    : isDarkPhotoOverlay
                      ? '#FFFFFF'
                      : client.colors.textMuted,
              }}
            >
              AR
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className="px-5 py-2.5 text-xs font-medium tracking-wide transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: isDarkPhotoOverlay
                ? client.colors.accent
                : client.colors.primary,
              color: isDarkPhotoOverlay
                ? client.colors.accentText
                : client.colors.primaryText,
              outlineColor: client.colors.accent,
            }}
          >
            {copy.nav.contactCta}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLanguage(lang === 'fr' ? 'ar' : 'fr')}
            className="px-2.5 py-2 text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              borderColor: isDarkPhotoOverlay
                ? 'rgba(255,255,255,0.35)'
                : client.colors.border,
              color: isDarkPhotoOverlay ? '#FFFFFF' : client.colors.text,
            }}
          >
            {lang === 'fr' ? 'AR' : 'FR'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="p-2.5 cursor-pointer"
            style={{
              color: isDarkPhotoOverlay ? '#FFFFFF' : client.colors.text,
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-5 py-6 space-y-4"
          style={{
            backgroundColor: client.colors.surface,
            borderColor: client.colors.border,
          }}
        >
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionLink(item.id)}
                className="text-start py-3.5 text-base font-medium border-b cursor-pointer"
                style={{
                  color: client.colors.text,
                  borderColor: client.colors.border,
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className="w-full py-3.5 text-sm font-medium text-center cursor-pointer"
            style={{
              backgroundColor: client.colors.primary,
              color: client.colors.primaryText,
            }}
          >
            {copy.nav.contactCta}
          </button>
        </div>
      )}
    </header>
  );
}
