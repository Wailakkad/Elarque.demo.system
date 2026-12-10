import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { ClientConfig, Language } from '../../types';
import { buildWhatsAppUrl } from '../../lib/utils';
import { getCopy } from '../../lib/i18n';

interface ContactSectionProps {
  client: ClientConfig;
  lang: Language;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({ client, lang }: ContactSectionProps) {
  const copy = getCopy(lang);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    interest: 'buy',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    client.whatsapp,
    client.name,
    null,
    lang
  );

  const scrollToForm = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = copy.contact.errors.nameRequired;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = copy.contact.errors.emailInvalid;
    }
    const digits = form.phone.replace(/[^0-9]/g, '');
    if (digits.length < 8) {
      next.phone = copy.contact.errors.phoneInvalid;
    }
    if (form.message.trim().length < 10) {
      next.message = copy.contact.errors.messageRequired;
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      interest: 'buy',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="border-t"
      style={{
        backgroundColor: client.colors.surface,
        borderColor: client.colors.border,
      }}
    >
      {/* Visual Final CTA Architectural Banner */}
      <div className="relative min-h-[380px] flex items-center overflow-hidden">
        <img
          src={client.closingCta.image}
          alt={client.closingCta.headline[lang]}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl space-y-5 text-white">
            <p
              className="text-[11px] uppercase tracking-[0.2em] font-medium"
              style={{ color: client.colors.accent }}
            >
              {client.closingCta.eyebrow[lang]}
            </p>
            <h2
              className="text-3xl md:text-5xl font-normal leading-[1.1] text-balance"
              style={{
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {client.closingCta.headline[lang]}
            </h2>
            <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-xl">
              {client.closingCta.description[lang]}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: client.colors.accent,
                  color: client.colors.accentText,
                }}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{copy.contact.whatsappCta}</span>
              </a>
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium text-white border border-white/40 bg-black/25 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <span>{copy.nav.contactCta}</span>
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Agency Coordinates + Validated Demo Inquiry Form */}
      <div id="contact-form" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p
                className="text-[11px] uppercase tracking-[0.18em] font-medium"
                style={{ color: client.colors.primary }}
              >
                {copy.contact.sectionLabel}
              </p>
              <h3
                className="text-3xl md:text-4xl font-normal text-balance"
                style={{
                  color: client.colors.text,
                  fontFamily:
                    lang === 'ar'
                      ? client.typography.arabicFont
                      : client.typography.displayFont,
                }}
              >
                {copy.contact.sectionTitle}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: client.colors.textMuted }}
              >
                {copy.contact.sectionSubtitle}
              </p>
            </div>

            <div
              className="border divide-y"
              style={{
                borderColor: client.colors.border,
                backgroundColor: client.colors.secondary,
              }}
            >
              <div className="p-5 flex items-start gap-4" style={{ borderColor: client.colors.border }}>
                <Phone size={18} className="mt-0.5 shrink-0" style={{ color: client.colors.primary }} aria-hidden="true" />
                <div>
                  <div className="text-xs" style={{ color: client.colors.textMuted }}>
                    {copy.contact.phoneLabel}
                  </div>
                  <div dir="ltr" className="text-sm font-medium tabular-nums mt-0.5 text-start" style={{ color: client.colors.text }}>
                    {client.phone}
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4" style={{ borderColor: client.colors.border }}>
                <MessageCircle size={18} className="mt-0.5 shrink-0" style={{ color: client.colors.primary }} aria-hidden="true" />
                <div className="space-y-1.5">
                  <div>
                    <div className="text-xs" style={{ color: client.colors.textMuted }}>
                      {copy.contact.whatsappLabel}
                    </div>
                    <div dir="ltr" className="text-sm font-medium tabular-nums mt-0.5 text-start" style={{ color: client.colors.text }}>
                      {client.whatsapp}
                    </div>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium underline underline-offset-4 hover:opacity-75"
                    style={{ color: client.colors.primary }}
                  >
                    {copy.contact.whatsappCta}
                  </a>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4" style={{ borderColor: client.colors.border }}>
                <Mail size={18} className="mt-0.5 shrink-0" style={{ color: client.colors.primary }} aria-hidden="true" />
                <div>
                  <div className="text-xs" style={{ color: client.colors.textMuted }}>
                    {copy.contact.emailLabel}
                  </div>
                  <div className="text-sm font-medium mt-0.5" style={{ color: client.colors.text }}>
                    {client.email}
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4" style={{ borderColor: client.colors.border }}>
                <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: client.colors.primary }} aria-hidden="true" />
                <div>
                  <div className="text-xs" style={{ color: client.colors.textMuted }}>
                    {copy.contact.addressLabel}
                  </div>
                  <div className="text-sm mt-0.5" style={{ color: client.colors.text }}>
                    {client.address[lang]}
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4" style={{ borderColor: client.colors.border }}>
                <Clock size={18} className="mt-0.5 shrink-0" style={{ color: client.colors.primary }} aria-hidden="true" />
                <div>
                  <div className="text-xs" style={{ color: client.colors.textMuted }}>
                    {copy.contact.hoursLabel}
                  </div>
                  <div className="text-sm mt-0.5 tabular-nums" style={{ color: client.colors.text }}>
                    {client.workingHours[lang]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="border p-6 md:p-10"
              style={{
                borderColor: client.colors.border,
                backgroundColor: client.colors.secondary,
              }}
            >
              <div
                className="pb-4 mb-6 border-b text-xs font-medium"
                style={{
                  borderColor: client.colors.border,
                  color: client.colors.textMuted,
                }}
              >
                {copy.contact.demoBadge}
              </div>

              {submitted ? (
                <div className="py-10 space-y-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={24}
                      style={{ color: client.colors.primary }}
                      aria-hidden="true"
                    />
                    <h4
                      className="text-2xl font-normal"
                      style={{
                        color: client.colors.text,
                        fontFamily:
                          lang === 'ar'
                            ? client.typography.arabicFont
                            : client.typography.displayFont,
                      }}
                    >
                      {copy.contact.successTitle}
                    </h4>
                  </div>
                  <p
                    className="text-sm leading-relaxed max-w-lg"
                    style={{ color: client.colors.textMuted }}
                  >
                    {copy.contact.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 text-xs uppercase tracking-[0.12em] font-medium cursor-pointer transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: client.colors.primary,
                      color: client.colors.primaryText,
                    }}
                  >
                    {copy.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] uppercase tracking-[0.12em] font-medium"
                        style={{ color: client.colors.textMuted }}
                      >
                        {copy.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder={copy.contact.namePlaceholder}
                        className="w-full h-11 px-3.5 text-sm border focus:outline-none focus-visible:ring-2"
                        style={{
                          backgroundColor: client.colors.surface,
                          borderColor: errors.name
                            ? '#B91C1C'
                            : client.colors.border,
                          color: client.colors.text,
                        }}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] uppercase tracking-[0.12em] font-medium"
                        style={{ color: client.colors.textMuted }}
                      >
                        {copy.contact.emailInputLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder={copy.contact.emailPlaceholder}
                        className="w-full h-11 px-3.5 text-sm border focus:outline-none focus-visible:ring-2"
                        style={{
                          backgroundColor: client.colors.surface,
                          borderColor: errors.email
                            ? '#B91C1C'
                            : client.colors.border,
                          color: client.colors.text,
                        }}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] uppercase tracking-[0.12em] font-medium"
                        style={{ color: client.colors.textMuted }}
                      >
                        {copy.contact.phoneInputLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder={copy.contact.phonePlaceholder}
                        className="w-full h-11 px-3.5 text-sm border tabular-nums focus:outline-none focus-visible:ring-2"
                        style={{
                          backgroundColor: client.colors.surface,
                          borderColor: errors.phone
                            ? '#B91C1C'
                            : client.colors.border,
                          color: client.colors.text,
                        }}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-interest"
                        className="block text-[11px] uppercase tracking-[0.12em] font-medium"
                        style={{ color: client.colors.textMuted }}
                      >
                        {copy.contact.interestLabel}
                      </label>
                      <select
                        id="contact-interest"
                        value={form.interest}
                        onChange={(e) =>
                          setForm({ ...form, interest: e.target.value })
                        }
                        className="w-full h-11 px-3.5 text-sm border focus:outline-none focus-visible:ring-2"
                        style={{
                          backgroundColor: client.colors.surface,
                          borderColor: client.colors.border,
                          color: client.colors.text,
                        }}
                      >
                        <option value="buy">{copy.contact.interestBuy}</option>
                        <option value="rent">{copy.contact.interestRent}</option>
                        <option value="sell">{copy.contact.interestSell}</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] uppercase tracking-[0.12em] font-medium"
                      style={{ color: client.colors.textMuted }}
                    >
                      {copy.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder={copy.contact.messagePlaceholder}
                      className="w-full p-3.5 text-sm border focus:outline-none focus-visible:ring-2"
                      style={{
                        backgroundColor: client.colors.surface,
                        borderColor: errors.message
                          ? '#B91C1C'
                          : client.colors.border,
                        color: client.colors.text,
                      }}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      className="px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-medium cursor-pointer transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: client.colors.primary,
                        color: client.colors.primaryText,
                      }}
                    >
                      {copy.contact.submit}
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-medium border transition-opacity hover:opacity-80"
                      style={{
                        borderColor: client.colors.primary,
                        color: client.colors.primary,
                      }}
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>{copy.contact.whatsappCta}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
