import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import type {
  ClientConfig,
  Language,
  PropertyCategory,
  PropertySearchFilter,
} from '../types';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { HeroSection } from './sections/HeroSection';
import { BrandIntroSection } from './sections/BrandIntroSection';
import { PropertyCategoriesSection } from './sections/PropertyCategoriesSection';
import { FeaturedProperties } from './sections/FeaturedProperties';
import { SignatureCollectionSection } from './sections/SignatureCollectionSection';
import { AboutSection } from './sections/AboutSection';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { LifestyleSection } from './sections/LifestyleSection';
import { ProcessSection } from './sections/ProcessSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { ContactSection } from './sections/ContactSection';

interface RealEstateTemplateProps {
  client: ClientConfig;
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
}

const initialFilter: PropertySearchFilter = {
  transactionType: 'all',
  propertyType: 'all',
  city: 'all',
  minPrice: '',
  maxPrice: '',
};

export function RealEstateTemplate({
  client,
  lang,
  onToggleLanguage,
}: RealEstateTemplateProps) {
  const location = useLocation();
  const [filter, setFilter] = useState<PropertySearchFilter>(initialFilter);

  useEffect(() => {
    setFilter(initialFilter);
  }, [client.slug]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${client.name} — ${client.city[lang]}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', client.description[lang]);
    }
  }, [client, lang]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const handleSelectCategory = (category: 'all' | PropertyCategory) => {
    setFilter({
      ...initialFilter,
      propertyType: category,
    });
    const el = document.getElementById('properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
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
      />

      <main className="flex-1">
        <HeroSection client={client} lang={lang} />
        <BrandIntroSection client={client} lang={lang} />
        <FeaturedProperties
          client={client}
          lang={lang}
          filter={filter}
          onChangeFilter={setFilter}
          onResetFilter={() => setFilter(initialFilter)}
        />
        <PropertyCategoriesSection
          client={client}
          lang={lang}
          onSelectCategory={handleSelectCategory}
        />
        <SignatureCollectionSection client={client} lang={lang} />
        <WhyChooseUs client={client} lang={lang} />
        <LifestyleSection client={client} lang={lang} />
        <ProcessSection client={client} lang={lang} />
        <AboutSection client={client} lang={lang} />
        <TestimonialsSection client={client} lang={lang} />
        <ContactSection client={client} lang={lang} />
      </main>

      <Footer
        client={client}
        lang={lang}
        onSelectCategory={handleSelectCategory}
      />
    </div>
  );
}
