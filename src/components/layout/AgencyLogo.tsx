import type { ClientConfig, Language } from '../../types';

interface AgencyLogoProps {
  client: ClientConfig;
  lang: Language;
  inverted?: boolean;
}

export function AgencyLogo({ client, lang, inverted = false }: AgencyLogoProps) {
  const strokeColor = inverted ? '#FFFFFF' : client.colors.primary;
  const accentColor = client.colors.accent;
  const textColor = inverted ? '#FFFFFF' : client.colors.text;
  const label = lang === 'ar' ? client.arabicName : client.name;

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {client.logoStyle === 'atlas' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2"
            y="2"
            width="24"
            height="24"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <path
            d="M8 21L14 7L20 21"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M10.5 16H17.5"
            stroke={accentColor}
            strokeWidth="1.5"
          />
        </svg>
      ) : client.logoStyle === 'zannane' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2"
            y="2"
            width="24"
            height="24"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <path
            d="M8.5 8.5H19.5L8.5 19.5H19.5"
            stroke={strokeColor}
            strokeWidth="1.7"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M8.5 21.5H19.5"
            stroke={accentColor}
            strokeWidth="1.7"
            strokeLinecap="square"
          />
        </svg>
      ) : (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M14 2L25 14L14 26L3 14L14 2Z"
            stroke={strokeColor}
            strokeWidth="1.4"
          />
          <path
            d="M14 7L20 14L14 21L8 14L14 7Z"
            stroke={accentColor}
            strokeWidth="1.4"
          />
        </svg>
      )}
      <span
        className="text-lg md:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0"
        style={{
          color: textColor,
          fontFamily:
            lang === 'ar'
              ? client.typography.arabicFont
              : client.typography.displayFont,
        }}
      >
        {label}
      </span>
    </span>
  );
}
