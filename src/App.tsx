import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import type { Language } from './types';
import { ElarquePortalPage } from './pages/ElarquePortalPage';
import { ClientPage } from './pages/ClientPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <ElarquePortalPage lang={lang} onToggleLanguage={setLang} />
          }
        />
        <Route
          path="/:clientSlug"
          element={<ClientPage lang={lang} onToggleLanguage={setLang} />}
        />
        <Route
          path="/:clientSlug/properties/:propertySlug"
          element={
            <PropertyDetailPage lang={lang} onToggleLanguage={setLang} />
          }
        />
        <Route path="*" element={<NotFoundPage lang={lang} />} />
      </Routes>
    </BrowserRouter>
  );
}
