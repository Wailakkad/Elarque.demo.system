import { useParams } from 'react-router-dom';
import { getClientBySlug } from '../data/clients';
import type { Language } from '../types';
import { PropertyDetailView } from '../components/properties/PropertyDetailView';
import { NotFoundPage } from './NotFoundPage';

interface PropertyDetailPageProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
}

export function PropertyDetailPage({
  lang,
  onToggleLanguage,
}: PropertyDetailPageProps) {
  const { clientSlug, propertySlug } = useParams<{
    clientSlug: string;
    propertySlug: string;
  }>();

  const clientConfig = getClientBySlug(clientSlug);
  if (!clientConfig) {
    return <NotFoundPage lang={lang} />;
  }

  const property = clientConfig.properties.find((p) => p.slug === propertySlug);
  if (!property) {
    return <NotFoundPage lang={lang} clientSlug={clientConfig.slug} />;
  }

  return (
    <PropertyDetailView
      client={clientConfig}
      property={property}
      lang={lang}
      onToggleLanguage={onToggleLanguage}
    />
  );
}
