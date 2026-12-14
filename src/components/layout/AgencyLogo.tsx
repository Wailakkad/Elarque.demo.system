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
      ) : client.logoStyle === 'alamani' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle
            cx="14"
            cy="14"
            r="12"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <path
            d="M9 19.5L14 7.5L19 19.5"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M11 15H17"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </svg>
      ) : client.logoStyle === 'sun' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle
            cx="14"
            cy="14"
            r="5.5"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <path
            d="M14 2.5V6M14 22V25.5M2.5 14H6M22 14H25.5M5.9 5.9L8.4 8.4M19.6 19.6L22.1 22.1M22.1 5.9L19.6 8.4M8.4 19.6L5.9 22.1"
            stroke={accentColor}
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      ) : client.logoStyle === 'capital' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M4.5 10.5L14 4L23.5 10.5"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M7.5 12V20M14 12V20M20.5 12V20"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M4.5 22.5H23.5"
            stroke={accentColor}
            strokeWidth="1.7"
            strokeLinecap="square"
          />
        </svg>
      ) : client.logoStyle === 'city' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="3.5"
            y="6.5"
            width="21"
            height="15"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <path
            d="M3.5 11.5H24.5M3.5 16.5H24.5M10.5 6.5V11.5M17.5 6.5V11.5M7 11.5V16.5M14 11.5V16.5M21 11.5V16.5M10.5 16.5V21.5M17.5 16.5V21.5"
            stroke={strokeColor}
            strokeWidth="1.1"
          />
          <rect
            x="14"
            y="11.5"
            width="7"
            height="5"
            fill={accentColor}
            stroke="none"
          />
        </svg>
      ) : client.logoStyle === 'akaria' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M5.5 24V13.5C5.5 8.53 9.53 4.5 14.5 4.5C19.47 4.5 23.5 8.53 23.5 13.5V24"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M10.5 24V14.5C10.5 11.74 12.74 9.5 15.5 9.5C18.26 9.5 20.5 11.74 20.5 14.5V24"
            stroke={strokeColor}
            strokeWidth="1.3"
            strokeLinecap="square"
          />
          <path
            d="M3 24H25"
            stroke={accentColor}
            strokeWidth="1.7"
            strokeLinecap="square"
          />
        </svg>
      ) : client.logoStyle === 'vip' ? (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M4.5 9.5L9 13.5L14 6L19 13.5L23.5 9.5L21.5 21H6.5L4.5 9.5Z"
            stroke={strokeColor}
            strokeWidth="1.5"
            strokeLinejoin="miter"
          />
          <path
            d="M8 24.5H20"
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
