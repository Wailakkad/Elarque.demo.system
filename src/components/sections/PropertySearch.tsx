import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { ClientConfig, Language, PropertySearchFilter } from '../../types';
import { getCopy } from '../../lib/i18n';

interface PropertySearchProps {
  client: ClientConfig;
  lang: Language;
  filter: PropertySearchFilter;
  onChange: (next: PropertySearchFilter) => void;
  onReset: () => void;
  resultCount: number;
}

export function PropertySearch({
  client,
  lang,
  filter,
  onChange,
  onReset,
  resultCount,
}: PropertySearchProps) {
  const copy = getCopy(lang);

  const uniqueDistricts = Array.from(
    new Map(
      client.properties.map((p) => [p.district.fr, p.district])
    ).values()
  );

  const hasActiveFilter =
    filter.transactionType !== 'all' ||
    filter.propertyType !== 'all' ||
    filter.city !== 'all' ||
    filter.minPrice !== '' ||
    filter.maxPrice !== '';

  return (
    <div
      className="border p-6 md:p-8"
      style={{
        backgroundColor: client.colors.surface,
        borderColor: client.colors.border,
      }}
    >
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b"
        style={{ borderColor: client.colors.border }}
      >
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal
            size={15}
            style={{ color: client.colors.primary }}
            aria-hidden="true"
          />
          <h3
            className="text-xs uppercase tracking-[0.14em] font-medium"
            style={{ color: client.colors.text }}
          >
            {copy.search.title}
          </h3>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <span
            className="tabular-nums font-medium"
            style={{ color: client.colors.textMuted }}
          >
            {copy.search.resultsCount(resultCount)}
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
              style={{ color: client.colors.primary }}
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>{copy.search.reset}</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="filter-transaction"
            className="block text-[11px] uppercase tracking-[0.12em] font-medium"
            style={{ color: client.colors.textMuted }}
          >
            {copy.search.transactionLabel}
          </label>
          <select
            id="filter-transaction"
            value={filter.transactionType}
            onChange={(e) =>
              onChange({
                ...filter,
                transactionType: e.target.value as PropertySearchFilter['transactionType'],
              })
            }
            className="w-full h-11 px-3 text-sm border bg-transparent focus:outline-none focus-visible:ring-2"
            style={{
              borderColor: client.colors.border,
              color: client.colors.text,
            }}
          >
            <option value="all">{copy.search.allTransactions}</option>
            <option value="buy">{copy.search.buy}</option>
            <option value="rent">{copy.search.rent}</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="filter-type"
            className="block text-[11px] uppercase tracking-[0.12em] font-medium"
            style={{ color: client.colors.textMuted }}
          >
            {copy.search.typeLabel}
          </label>
          <select
            id="filter-type"
            value={filter.propertyType}
            onChange={(e) =>
              onChange({
                ...filter,
                propertyType: e.target.value as PropertySearchFilter['propertyType'],
              })
            }
            className="w-full h-11 px-3 text-sm border bg-transparent focus:outline-none focus-visible:ring-2"
            style={{
              borderColor: client.colors.border,
              color: client.colors.text,
            }}
          >
            <option value="all">{copy.search.allTypes}</option>
            <option value="apartment">{copy.search.apartment}</option>
            <option value="villa">{copy.search.villa}</option>
            <option value="house">{copy.search.house}</option>
            <option value="land">{copy.search.land}</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="filter-city"
            className="block text-[11px] uppercase tracking-[0.12em] font-medium"
            style={{ color: client.colors.textMuted }}
          >
            {copy.search.cityLabel}
          </label>
          <select
            id="filter-city"
            value={filter.city}
            onChange={(e) =>
              onChange({
                ...filter,
                city: e.target.value,
              })
            }
            className="w-full h-11 px-3 text-sm border bg-transparent focus:outline-none focus-visible:ring-2"
            style={{
              borderColor: client.colors.border,
              color: client.colors.text,
            }}
          >
            <option value="all">
              {copy.search.allCities} ({client.city[lang]})
            </option>
            {uniqueDistricts.map((district) => (
              <option key={district.fr} value={district.fr}>
                {district[lang]}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="filter-min-price"
            className="block text-[11px] uppercase tracking-[0.12em] font-medium"
            style={{ color: client.colors.textMuted }}
          >
            {copy.search.minPriceLabel}
          </label>
          <input
            id="filter-min-price"
            type="number"
            min="0"
            step="1000"
            inputMode="numeric"
            value={filter.minPrice}
            onChange={(e) =>
              onChange({
                ...filter,
                minPrice: e.target.value,
              })
            }
            placeholder={copy.search.minPlaceholder}
            className="w-full h-11 px-3 text-sm border bg-transparent tabular-nums focus:outline-none focus-visible:ring-2"
            style={{
              borderColor: client.colors.border,
              color: client.colors.text,
            }}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="filter-max-price"
            className="block text-[11px] uppercase tracking-[0.12em] font-medium"
            style={{ color: client.colors.textMuted }}
          >
            {copy.search.maxPriceLabel}
          </label>
          <input
            id="filter-max-price"
            type="number"
            min="0"
            step="1000"
            inputMode="numeric"
            value={filter.maxPrice}
            onChange={(e) =>
              onChange({
                ...filter,
                maxPrice: e.target.value,
              })
            }
            placeholder={copy.search.maxPlaceholder}
            className="w-full h-11 px-3 text-sm border bg-transparent tabular-nums focus:outline-none focus-visible:ring-2"
            style={{
              borderColor: client.colors.border,
              color: client.colors.text,
            }}
          />
        </div>
      </div>
    </div>
  );
}
