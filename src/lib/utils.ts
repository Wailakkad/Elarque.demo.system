import type { Language, Property, PropertySearchFilter } from '../types';

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function formatMAD(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat('fr-MA', {
    maximumFractionDigits: 0,
  }).format(amount);
  return lang === 'ar' ? `${formatted} د.م.` : `${formatted} MAD`;
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  agencyName: string,
  propertyTitle: string | null,
  lang: Language
): string {
  const digits = whatsappNumber.replace(/[^0-9]/g, '');
  let message: string;

  if (propertyTitle) {
    message =
      lang === 'ar'
        ? `مرحباً ${agencyName}، أنا مهتم بالعقار "${propertyTitle}". هل يمكنكم تزويدي بمزيد من المعلومات؟ (طلب تجريبي)`
        : `Bonjour ${agencyName}, je suis intéressé par la propriété "${propertyTitle}". Pouvez-vous me donner plus d'informations ? (Message de démonstration)`;
  } else {
    message =
      lang === 'ar'
        ? `مرحباً ${agencyName}، أود الحصول على مزيد من المعلومات حول عقاراتكم. (رسالة تجريبية)`
        : `Bonjour ${agencyName}, je souhaite obtenir plus d'informations concernant vos biens immobiliers. (Message de démonstration)`;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function filterProperties(
  properties: Property[],
  filter: PropertySearchFilter
): Property[] {
  const min = filter.minPrice ? Number(filter.minPrice) : null;
  const max = filter.maxPrice ? Number(filter.maxPrice) : null;

  return properties.filter((property) => {
    if (
      filter.transactionType !== 'all' &&
      property.transactionType !== filter.transactionType
    ) {
      return false;
    }

    if (
      filter.propertyType !== 'all' &&
      property.propertyType !== filter.propertyType
    ) {
      return false;
    }

    if (filter.city !== 'all') {
      const normalizedDistrict = property.district.fr.toLowerCase();
      const normalizedCity = property.city.fr.toLowerCase();
      const target = filter.city.toLowerCase();
      if (normalizedDistrict !== target && normalizedCity !== target) {
        return false;
      }
    }

    if (min !== null && !Number.isNaN(min) && property.priceMAD < min) {
      return false;
    }

    if (max !== null && !Number.isNaN(max) && property.priceMAD > max) {
      return false;
    }

    return true;
  });
}
