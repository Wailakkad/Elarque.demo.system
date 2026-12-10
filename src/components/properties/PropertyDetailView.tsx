import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import type { ClientConfig, Language, Property } from '../../types';
import { buildWhatsAppUrl, formatMAD } from '../../lib/utils';
import { getCopy } from '../../lib/i18n';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { ArchitecturalPlate } from './ArchitecturalPlate';
import { PropertyCard } from './PropertyCard';

interface PropertyDetailViewProps {
  client: ClientConfig;
  property: Property;
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
}

export function PropertyDetailView({
  client,
  property,
  lang,
  onToggleLanguage,
}: PropertyDetailViewProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgErrorIndices, setImgErrorIndices] = useState<Record<number, boolean>>({});
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);

  const copy = getCopy(lang);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveSlide(0);
    setLightboxOpen(false);
    setInquirySent(false);
    setInquiryError(null);
  }, [property.slug]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${property.title[lang]} — ${client.name}`;
  }, [client.name, lang, property.title]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  const slides = property.gallery;
  const currentSlide = slides[activeSlide] ?? slides[0];
  const whatsappUrl = buildWhatsAppUrl(
    client.whatsapp,
    client.name,
    property.title[lang],
    lang
  );

  const similarProperties = client.properties
    .filter((p) => p.id !== property.id)
    .slice(0, 2);

  const transactionLabel =
    property.transactionType === 'buy'
      ? copy.properties.forSale
      : copy.properties.forRent;

  const handleQuickInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (inquiryName.trim().length < 2) {
      setInquiryError(copy.contact.errors.nameRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiryEmail.trim())) {
      setInquiryError(copy.contact.errors.emailInvalid);
      return;
    }
    setInquiryError(null);
    setInquirySent(true);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: client.colors.secondary,
        color: client.colors.text,
        fontFamily:
          lang === 'ar'
            ? client.typography.arabicFont
            : client.typography.bodyFont,
      }}
    >
      <Navbar
        client={client}
        lang={lang}
        onToggleLanguage={onToggleLanguage}
        solidInitial
      />

      <main className="flex-1 pt-24 md:pt-28 pb-24">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-12">
          {/* Top Breadcrumb & Reference */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to={`/${client.slug}#properties`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-medium hover:opacity-75 transition-opacity"
              style={{ color: client.colors.primary }}
            >
              {lang === 'ar' ? (
                <ArrowRight size={14} aria-hidden="true" />
              ) : (
                <ArrowLeft size={14} aria-hidden="true" />
              )}
              <span>{copy.properties.backToList}</span>
            </Link>

            <span
              className="text-xs font-mono tabular-nums"
              style={{ color: client.colors.textMuted }}
            >
              {copy.properties.reference} · {property.reference}
            </span>
          </div>

          {/* Editorial Title & Price Block */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b"
            style={{ borderColor: client.colors.border }}
          >
            <div className="lg:col-span-8 space-y-4">
              <div
                className="flex flex-wrap items-center gap-x-2 text-[11px] uppercase tracking-[0.16em] font-medium"
                style={{ color: client.colors.textMuted }}
              >
                <span style={{ color: client.colors.primary }}>
                  {property.editorialTag
                    ? property.editorialTag[lang]
                    : transactionLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{property.typeLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{property.location[lang]}</span>
              </div>

              <h1
                className="text-3xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.08] text-balance"
                style={{
                  color: client.colors.text,
                  fontFamily:
                    lang === 'ar'
                      ? client.typography.arabicFont
                      : client.typography.displayFont,
                }}
              >
                {property.title[lang]}
              </h1>

              <p
                className="text-base md:text-lg max-w-2xl"
                style={{ color: client.colors.textMuted }}
              >
                {property.subtitle[lang]}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-end space-y-2">
              <div
                className="text-xs uppercase tracking-[0.14em] font-medium"
                style={{ color: client.colors.textMuted }}
              >
                {transactionLabel}
              </div>
              <div
                className="text-3xl md:text-4xl font-normal tabular-nums"
                style={{
                  color: client.colors.primary,
                  fontFamily:
                    lang === 'ar'
                      ? client.typography.arabicFont
                      : client.typography.displayFont,
                }}
              >
                {formatMAD(property.priceMAD, lang)}
                {property.priceSuffix && (
                  <span
                    className="text-base font-normal ms-1.5"
                    style={{ color: client.colors.textMuted }}
                  >
                    {property.priceSuffix[lang]}
                  </span>
                )}
              </div>
              <p className="text-xs" style={{ color: client.colors.textMuted }}>
                {copy.properties.demoPropertyNotice}
              </p>
            </div>
          </div>

          {/* Cinematic Gallery Stage */}
          <div className="space-y-4">
            <div
              className="relative aspect-[16/9] max-h-[620px] w-full border overflow-hidden"
              style={{
                borderColor: client.colors.border,
                backgroundColor: client.colors.surfaceMuted,
              }}
            >
              {currentSlide.kind === 'photo' &&
              currentSlide.src &&
              !imgErrorIndices[activeSlide] ? (
                <img
                  src={currentSlide.src}
                  alt={currentSlide.caption[lang]}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrorIndices((prev) => ({
                      ...prev,
                      [activeSlide]: true,
                    }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <ArchitecturalPlate
                  plateType={currentSlide.plateType ?? 'residence'}
                  client={client}
                  lang={lang}
                  referenceCode={currentSlide.referenceCode ?? property.reference}
                  orientation={currentSlide.orientation}
                />
              )}

              {/* Gallery Controls */}
              <div className="absolute bottom-4 end-4 flex items-center gap-2 z-20">
                <button
                  type="button"
                  aria-label={copy.properties.expandGallery}
                  onClick={() => setLightboxOpen(true)}
                  className="h-10 px-3.5 inline-flex items-center gap-2 text-xs font-medium border cursor-pointer transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: client.colors.surface,
                    borderColor: client.colors.border,
                    color: client.colors.text,
                  }}
                >
                  <Maximize2 size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {copy.properties.expandGallery}
                  </span>
                </button>

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={copy.signature.prev}
                      onClick={() =>
                        setActiveSlide((prev) =>
                          prev === 0 ? slides.length - 1 : prev - 1
                        )
                      }
                      className="w-10 h-10 flex items-center justify-center border cursor-pointer transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: client.colors.surface,
                        borderColor: client.colors.border,
                        color: client.colors.text,
                      }}
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label={copy.signature.next}
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % slides.length)
                      }
                      className="w-10 h-10 flex items-center justify-center border cursor-pointer transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: client.colors.surface,
                        borderColor: client.colors.border,
                        color: client.colors.text,
                      }}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs" style={{ color: client.colors.textMuted }}>
                {currentSlide.caption[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {slides.map((slide, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className="px-3.5 py-2 text-xs font-medium border cursor-pointer transition-colors"
                    style={{
                      backgroundColor:
                        activeSlide === idx
                          ? client.colors.primary
                          : client.colors.surface,
                      color:
                        activeSlide === idx
                          ? client.colors.primaryText
                          : client.colors.text,
                      borderColor: client.colors.border,
                    }}
                  >
                    {slide.kind === 'photo'
                      ? `${lang === 'ar' ? 'صورة' : 'Vue'} ${idx + 1}`
                      : copy.properties.galleryPlateLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Editorial Narrative, Neighborhood, Amenities + Inquiry Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
            <div className="lg:col-span-8 space-y-12">
              {/* Architectural Specs Bar */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 border"
                style={{
                  backgroundColor: client.colors.surface,
                  borderColor: client.colors.border,
                }}
              >
                <div
                  className="p-6 border-e border-b sm:border-b-0"
                  style={{ borderColor: client.colors.border }}
                >
                  <div
                    className="text-[11px] uppercase tracking-[0.12em]"
                    style={{ color: client.colors.textMuted }}
                  >
                    {lang === 'ar' ? 'المساحة المبنية' : 'Surface'}
                  </div>
                  <div className="text-2xl font-normal tabular-nums mt-1.5">
                    {property.areaSqm.toLocaleString('fr-MA')}{' '}
                    {copy.properties.sqm}
                  </div>
                </div>

                {property.landSqm ? (
                  <div
                    className="p-6 sm:border-e border-b sm:border-b-0"
                    style={{ borderColor: client.colors.border }}
                  >
                    <div
                      className="text-[11px] uppercase tracking-[0.12em]"
                      style={{ color: client.colors.textMuted }}
                    >
                      {lang === 'ar' ? 'مساحة الأرض' : 'Terrain'}
                    </div>
                    <div className="text-2xl font-normal tabular-nums mt-1.5">
                      {property.landSqm.toLocaleString('fr-MA')}{' '}
                      {copy.properties.sqm}
                    </div>
                  </div>
                ) : (
                  <div
                    className="p-6 sm:border-e border-b sm:border-b-0"
                    style={{ borderColor: client.colors.border }}
                  >
                    <div
                      className="text-[11px] uppercase tracking-[0.12em]"
                      style={{ color: client.colors.textMuted }}
                    >
                      {lang === 'ar' ? 'النوع' : 'Typologie'}
                    </div>
                    <div className="text-2xl font-normal mt-1.5">
                      {property.typeLabel[lang]}
                    </div>
                  </div>
                )}

                <div
                  className="p-6 border-e"
                  style={{ borderColor: client.colors.border }}
                >
                  <div
                    className="text-[11px] uppercase tracking-[0.12em]"
                    style={{ color: client.colors.textMuted }}
                  >
                    {lang === 'ar' ? 'غرف النوم' : 'Chambres'}
                  </div>
                  <div className="text-2xl font-normal tabular-nums mt-1.5">
                    {property.bedrooms > 0 ? property.bedrooms : '—'}
                  </div>
                </div>

                <div className="p-6">
                  <div
                    className="text-[11px] uppercase tracking-[0.12em]"
                    style={{ color: client.colors.textMuted }}
                  >
                    {lang === 'ar' ? 'الحمامات' : 'Salles de bain'}
                  </div>
                  <div className="text-2xl font-normal tabular-nums mt-1.5">
                    {property.bathrooms > 0 ? property.bathrooms : '—'}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h2
                  className="text-2xl md:text-3xl font-normal"
                  style={{
                    fontFamily:
                      lang === 'ar'
                        ? client.typography.arabicFont
                        : client.typography.displayFont,
                  }}
                >
                  {copy.properties.descriptionTitle}
                </h2>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: client.colors.textMuted }}
                >
                  {property.description[lang]}
                </p>
              </div>

              {/* Neighborhood & Location */}
              <div
                className="p-7 md:p-8 border space-y-3"
                style={{
                  backgroundColor: client.colors.surface,
                  borderColor: client.colors.border,
                }}
              >
                <p
                  className="text-[11px] uppercase tracking-[0.16em] font-medium"
                  style={{ color: client.colors.primary }}
                >
                  {property.location[lang]}
                </p>
                <h2
                  className="text-2xl font-normal"
                  style={{
                    fontFamily:
                      lang === 'ar'
                        ? client.typography.arabicFont
                        : client.typography.displayFont,
                  }}
                >
                  {copy.properties.neighborhoodTitle}
                </h2>
                <p
                  className="text-sm md:text-base leading-relaxed"
                  style={{ color: client.colors.textMuted }}
                >
                  {property.neighborhoodNote[lang]}
                </p>
              </div>

              {/* Architectural Features */}
              <div className="space-y-4">
                <h2
                  className="text-2xl md:text-3xl font-normal"
                  style={{
                    fontFamily:
                      lang === 'ar'
                        ? client.typography.arabicFont
                        : client.typography.displayFont,
                  }}
                >
                  {copy.properties.featuresTitle}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.features[lang].map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-4 border text-sm"
                      style={{
                        backgroundColor: client.colors.surface,
                        borderColor: client.colors.border,
                      }}
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: client.colors.accent }}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Agency Consultation & Direct Form Sidebar */}
            <aside className="lg:col-span-4">
              <div
                className="border p-7 space-y-6 lg:sticky lg:top-28"
                style={{
                  backgroundColor: client.colors.surface,
                  borderColor: client.colors.border,
                }}
              >
                <div
                  className="space-y-2 pb-5 border-b"
                  style={{ borderColor: client.colors.border }}
                >
                  <p
                    className="text-[11px] uppercase tracking-[0.14em] font-medium"
                    style={{ color: client.colors.primary }}
                  >
                    {lang === 'ar' ? client.arabicName : client.name}
                  </p>
                  <h3
                    className="text-2xl font-normal"
                    style={{
                      fontFamily:
                        lang === 'ar'
                          ? client.typography.arabicFont
                          : client.typography.displayFont,
                    }}
                  >
                    {lang === 'ar'
                      ? 'طلب معاينة أو ملف تفصيلي'
                      : 'Organiser une visite privée'}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: client.colors.textMuted }}
                  >
                    {copy.properties.demoPropertyNotice}
                  </p>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 flex items-center justify-center gap-2.5 text-xs uppercase tracking-[0.12em] font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: client.colors.primary,
                    color: client.colors.primaryText,
                  }}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{copy.properties.whatsappInquiry}</span>
                </a>

                {/* Inline Quick Demo Inquiry Form */}
                <div
                  className="pt-5 border-t space-y-4"
                  style={{ borderColor: client.colors.border }}
                >
                  {inquirySent ? (
                    <div className="space-y-2 py-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <CheckCircle2
                          size={18}
                          style={{ color: client.colors.primary }}
                        />
                        <span>{copy.contact.successTitle}</span>
                      </div>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: client.colors.textMuted }}
                      >
                        {copy.contact.successBody}
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleQuickInquiry}
                      noValidate
                      className="space-y-3"
                    >
                      <p
                        className="text-[11px] uppercase tracking-[0.12em] font-medium"
                        style={{ color: client.colors.textMuted }}
                      >
                        {copy.properties.contactAgency}
                      </p>
                      <input
                        type="text"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder={copy.contact.namePlaceholder}
                        aria-label={copy.contact.nameLabel}
                        className="w-full h-10 px-3 text-sm border bg-transparent"
                        style={{ borderColor: client.colors.border }}
                      />
                      <input
                        type="email"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder={copy.contact.emailPlaceholder}
                        aria-label={copy.contact.emailInputLabel}
                        className="w-full h-10 px-3 text-sm border bg-transparent"
                        style={{ borderColor: client.colors.border }}
                      />
                      {inquiryError && (
                        <p className="text-xs text-red-700" role="alert">
                          {inquiryError}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="w-full py-3 px-4 text-xs uppercase tracking-[0.12em] font-medium border cursor-pointer transition-opacity hover:opacity-80"
                        style={{
                          borderColor: client.colors.primary,
                          color: client.colors.primary,
                        }}
                      >
                        {copy.contact.submit}
                      </button>
                    </form>
                  )}
                </div>

                <div
                  className="pt-4 border-t text-xs space-y-1.5"
                  style={{
                    borderColor: client.colors.border,
                    color: client.colors.textMuted,
                  }}
                >
                  <div
                    dir="ltr"
                    className="tabular-nums text-start font-medium"
                    style={{ color: client.colors.text }}
                  >
                    {client.phone}
                  </div>
                  <div>{client.email}</div>
                  <div>{client.workingHours[lang]}</div>
                </div>
              </div>
            </aside>
          </div>

          {/* Similar Properties */}
          {similarProperties.length > 0 && (
            <section
              className="pt-14 border-t space-y-8"
              style={{ borderColor: client.colors.border }}
            >
              <div className="flex items-end justify-between gap-4">
                <h2
                  className="text-2xl md:text-4xl font-normal"
                  style={{
                    fontFamily:
                      lang === 'ar'
                        ? client.typography.arabicFont
                        : client.typography.displayFont,
                  }}
                >
                  {copy.properties.similarTitle}
                </h2>
                <Link
                  to={`/${client.slug}#properties`}
                  className="text-xs uppercase tracking-[0.12em] underline underline-offset-4 hover:opacity-75"
                  style={{ color: client.colors.primary }}
                >
                  {copy.properties.backToList}
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {similarProperties.map((sim, idx) => (
                  <PropertyCard
                    key={sim.id}
                    property={sim}
                    client={client}
                    lang={lang}
                    index={idx}
                    variant="landscape"
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-5 md:p-10 text-white"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-mono tabular-nums opacity-75">
              {String(activeSlide + 1).padStart(2, '0')} /{' '}
              {String(slides.length).padStart(2, '0')} · {property.reference}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider border border-white/25 hover:bg-white/10 cursor-pointer"
            >
              <span>{copy.properties.closeGallery}</span>
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center py-6 max-h-[80vh]">
            {currentSlide.kind === 'photo' && currentSlide.src ? (
              <img
                src={currentSlide.src}
                alt={currentSlide.caption[lang]}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <div className="w-full max-w-4xl aspect-[16/10] border border-white/20">
                <ArchitecturalPlate
                  plateType={currentSlide.plateType ?? 'residence'}
                  client={client}
                  lang={lang}
                  referenceCode={currentSlide.referenceCode ?? property.reference}
                  orientation={currentSlide.orientation}
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 text-xs opacity-80">
            <span>{currentSlide.caption[lang]}</span>
            {slides.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) =>
                      prev === 0 ? slides.length - 1 : prev - 1
                    )
                  }
                  className="p-2.5 border border-white/25 hover:bg-white/10 cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % slides.length)
                  }
                  className="p-2.5 border border-white/25 hover:bg-white/10 cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer client={client} lang={lang} />
    </div>
  );
}
