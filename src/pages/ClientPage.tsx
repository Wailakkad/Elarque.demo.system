import { useParams } from 'react-router-dom';
import { getClientBySlug } from '../data/clients';
import type { Language } from '../types';
import { RealEstateTemplate } from '../components/RealEstateTemplate';
import { NotFoundPage } from './NotFoundPage';

interface ClientPageProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
}

export function ClientPage({ lang, onToggleLanguage }: ClientPageProps) {
  const { clientSlug } = useParams<{ clientSlug: string }>();
  const clientConfig = getClientBySlug(clientSlug);

  if (!clientConfig) {
    return <NotFoundPage lang={lang} />;
  }

  return (
    <RealEstateTemplate
      client={clientConfig}
      lang={lang}
      onToggleLanguage={onToggleLanguage}
    />
  );
}
