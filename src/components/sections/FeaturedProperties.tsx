import { useMemo } from 'react';
import type { ClientConfig, Language, PropertySearchFilter } from '../../types';
import { filterProperties } from '../../lib/utils';
import { getCopy } from '../../lib/i18n';
import { PropertySearch } from './PropertySearch';
import { PropertyCard } from '../properties/PropertyCard';

interface FeaturedPropertiesProps {
  client: ClientConfig;
  lang: Language;
  filter: PropertySearchFilter;
  onChangeFilter: (next: PropertySearchFilter) => void;
  onResetFilter: () => void;
}

export function FeaturedProperties({
  client,
  lang,
  filter,
  onChangeFilter,
  onResetFilter,
}: FeaturedPropertiesProps) {
  const copy = getCopy(lang);

  const filtered = useMemo(
    () => filterProperties(client.properties, filter),
    [client.properties, filter]
  );

  const useAsymmetricSpread = filtered.length >= 4;
  const leadProperty = useAsymmetricSpread ? filtered[0] : null;
  const secondaryPair = useAsymmetricSpread ? filtered.slice(1, 3) : [];
  const remainingGrid = useAsymmetricSpread ? filtered.slice(3) : filtered;

  return (
    <section
      id="properties"
      className="py-16 md:py-24"
      style={{ backgroundColor: client.colors.secondary }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-12">
        {/* Editorial Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-2">
          <div className="lg:col-span-7 space-y-3">
            <p
              className="text-[11px] uppercase tracking-[0.18em] font-medium"
              style={{ color: client.colors.primary }}
            >
              {copy.properties.sectionLabel}
            </p>
            <h2
              className="text-3xl md:text-5xl font-normal text-balance"
              style={{
                color: client.colors.text,
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {copy.properties.sectionTitle}
            </h2>
          </div>

          <p
            className="lg:col-span-5 text-sm leading-relaxed lg:text-end"
            style={{ color: client.colors.textMuted }}
          >
            {copy.properties.sectionSubtitle}
          </p>
        </div>

        {/* Interactive Search Filter Bar */}
        <PropertySearch
          client={client}
          lang={lang}
          filter={filter}
          onChange={onChangeFilter}
          onReset={onResetFilter}
          resultCount={filtered.length}
        />

        {/* Editorial Asymmetric Property Showcase */}
        {filtered.length > 0 ? (
          <div className="space-y-8">
            {leadProperty && (
              <PropertyCard
                property={leadProperty}
                client={client}
                lang={lang}
                index={0}
                variant="featured"
              />
            )}

            {secondaryPair.length === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 flex">
                  <div className="w-full flex flex-col [&>article]:flex-1">
                    <PropertyCard
                      property={secondaryPair[0]}
                      client={client}
                      lang={lang}
                      index={1}
                      variant="landscape"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5 flex">
                  <div className="w-full flex flex-col [&>article]:flex-1">
                    <PropertyCard
                      property={secondaryPair[1]}
                      client={client}
                      lang={lang}
                      index={2}
                      variant="standard"
                    />
                  </div>
                </div>
              </div>
            )}

            {remainingGrid.length > 0 && (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  remainingGrid.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
                } gap-8`}
              >
                {remainingGrid.map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    client={client}
                    lang={lang}
                    index={useAsymmetricSpread ? index + 3 : index}
                    variant="standard"
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div
            className="border p-12 text-center space-y-4"
            style={{
              backgroundColor: client.colors.surface,
              borderColor: client.colors.border,
            }}
          >
            <h3
              className="text-2xl font-normal"
              style={{
                color: client.colors.text,
                fontFamily:
                  lang === 'ar'
                    ? client.typography.arabicFont
                    : client.typography.displayFont,
              }}
            >
              {copy.properties.emptyTitle}
            </h3>
            <p
              className="text-sm max-w-md mx-auto"
              style={{ color: client.colors.textMuted }}
            >
              {copy.properties.emptyDescription}
            </p>
            <button
              type="button"
              onClick={onResetFilter}
              className="px-6 py-3 text-xs uppercase tracking-[0.12em] font-medium cursor-pointer transition-opacity hover:opacity-90"
              style={{
                backgroundColor: client.colors.primary,
                color: client.colors.primaryText,
              }}
            >
              {copy.properties.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
