import type { ArchitecturalPlateType, ClientConfig, Language } from '../../types';

interface ArchitecturalPlateProps {
  plateType: ArchitecturalPlateType;
  client: ClientConfig;
  lang: Language;
  referenceCode?: string;
  orientation?: string;
  compact?: boolean;
}

export function ArchitecturalPlate({
  plateType,
  client,
  lang,
  referenceCode,
  orientation,
  compact = false,
}: ArchitecturalPlateProps) {
  const strokeMain = client.colors.primary;
  const strokeAccent = client.colors.accent;
  const bg = client.colors.surfaceMuted;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-5 select-none overflow-hidden"
      style={{
        backgroundColor: bg,
        color: client.colors.text,
      }}
    >
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${plateType}-${client.slug}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke={strokeMain}
              strokeWidth="0.5"
              strokeOpacity="0.28"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grid-${plateType}-${client.slug})`}
        />
      </svg>

      {/* Top Plate Header */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tabular-nums tracking-wider">
        <span style={{ color: client.colors.textMuted }}>
          {lang === 'ar' ? 'ملف معماري' : 'Plan & élévation'}
        </span>
        {referenceCode && (
          <span style={{ color: strokeMain }}>{referenceCode}</span>
        )}
      </div>

      {/* Central Architectural Line Drawing */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-2">
        {plateType === 'villa-garden' && (
          <svg viewBox="0 0 360 200" className="w-full max-w-[300px] h-auto">
            {/* Garden boundary */}
            <rect
              x="20"
              y="18"
              width="320"
              height="164"
              fill="none"
              stroke={strokeMain}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            {/* Main Villa L-shape */}
            <path
              d="M50 40 H260 V105 H165 V145 H50 Z"
              fill={client.colors.surface}
              stroke={strokeMain}
              strokeWidth="1.6"
            />
            {/* Interior partitions */}
            <line
              x1="135"
              y1="40"
              x2="135"
              y2="145"
              stroke={strokeMain}
              strokeWidth="0.9"
            />
            <line
              x1="50"
              y1="95"
              x2="260"
              y2="95"
              stroke={strokeMain}
              strokeWidth="0.9"
            />
            {/* Pool */}
            <rect
              x="188"
              y="118"
              width="120"
              height="44"
              fill={strokeAccent}
              fillOpacity="0.22"
              stroke={strokeAccent}
              strokeWidth="1.3"
            />
            {/* Pergola lines */}
            <line
              x1="196"
              y1="105"
              x2="196"
              y2="118"
              stroke={strokeMain}
              strokeWidth="0.8"
            />
            <line
              x1="216"
              y1="105"
              x2="216"
              y2="118"
              stroke={strokeMain}
              strokeWidth="0.8"
            />
            <line
              x1="236"
              y1="105"
              x2="236"
              y2="118"
              stroke={strokeMain}
              strokeWidth="0.8"
            />
          </svg>
        )}

        {plateType === 'residence' && (
          <svg viewBox="0 0 360 200" className="w-full max-w-[300px] h-auto">
            {/* Apartment footprint */}
            <rect
              x="44"
              y="32"
              width="272"
              height="122"
              fill={client.colors.surface}
              stroke={strokeMain}
              strokeWidth="1.6"
            />
            {/* Balcony / Terrace */}
            <rect
              x="44"
              y="154"
              width="272"
              height="24"
              fill={strokeAccent}
              fillOpacity="0.18"
              stroke={strokeAccent}
              strokeWidth="1.2"
            />
            {/* Living / Dining split */}
            <line
              x1="176"
              y1="32"
              x2="176"
              y2="154"
              stroke={strokeMain}
              strokeWidth="1.1"
            />
            <line
              x1="176"
              y1="92"
              x2="316"
              y2="92"
              stroke={strokeMain}
              strokeWidth="0.9"
            />
            <line
              x1="44"
              y1="108"
              x2="122"
              y2="108"
              stroke={strokeMain}
              strokeWidth="0.9"
            />
            {/* Glass facade markers */}
            <line
              x1="60"
              y1="154"
              x2="160"
              y2="154"
              stroke={strokeAccent}
              strokeWidth="2.4"
            />
            <line
              x1="196"
              y1="154"
              x2="296"
              y2="154"
              stroke={strokeAccent}
              strokeWidth="2.4"
            />
          </svg>
        )}

        {plateType === 'urban-loft' && (
          <svg viewBox="0 0 360 200" className="w-full max-w-[300px] h-auto">
            {/* Elevation silhouette */}
            <line
              x1="36"
              y1="170"
              x2="324"
              y2="170"
              stroke={strokeMain}
              strokeWidth="1.2"
            />
            <rect
              x="76"
              y="52"
              width="208"
              height="118"
              fill={client.colors.surface}
              stroke={strokeMain}
              strokeWidth="1.6"
            />
            <rect
              x="96"
              y="72"
              width="76"
              height="98"
              fill={strokeAccent}
              fillOpacity="0.16"
              stroke={strokeMain}
              strokeWidth="1"
            />
            <rect
              x="188"
              y="72"
              width="76"
              height="44"
              fill="none"
              stroke={strokeMain}
              strokeWidth="1"
            />
            <line
              x1="76"
              y1="116"
              x2="284"
              y2="116"
              stroke={strokeAccent}
              strokeWidth="1.5"
            />
            {/* Roof terrace railing */}
            <line
              x1="76"
              y1="36"
              x2="284"
              y2="36"
              stroke={strokeAccent}
              strokeWidth="1.2"
            />
            <line
              x1="76"
              y1="36"
              x2="76"
              y2="52"
              stroke={strokeMain}
              strokeWidth="1"
            />
            <line
              x1="284"
              y1="36"
              x2="284"
              y2="52"
              stroke={strokeMain}
              strokeWidth="1"
            />
          </svg>
        )}

        {plateType === 'courtyard-villa' && (
          <svg viewBox="0 0 360 200" className="w-full max-w-[300px] h-auto">
            {/* Outer perimeter */}
            <rect
              x="56"
              y="26"
              width="248"
              height="148"
              fill={client.colors.surface}
              stroke={strokeMain}
              strokeWidth="1.6"
            />
            {/* Central Courtyard Patio */}
            <rect
              x="120"
              y="62"
              width="120"
              height="76"
              fill={bg}
              stroke={strokeAccent}
              strokeWidth="1.4"
            />
            {/* Central Plunge Basin */}
            <rect
              x="152"
              y="82"
              width="56"
              height="36"
              fill={strokeAccent}
              fillOpacity="0.26"
              stroke={strokeAccent}
              strokeWidth="1.1"
            />
            {/* Arcade dividers */}
            <line
              x1="56"
              y1="96"
              x2="120"
              y2="96"
              stroke={strokeMain}
              strokeWidth="0.9"
            />
            <line
              x1="240"
              y1="96"
              x2="304"
              y2="96"
              stroke={strokeMain}
              strokeWidth="0.9"
            />
          </svg>
        )}

        {plateType === 'estate-domain' && (
          <svg viewBox="0 0 360 200" className="w-full max-w-[300px] h-auto">
            {/* Topographical contours */}
            <path
              d="M28 164 Q 110 132, 180 148 T 332 138"
              fill="none"
              stroke={strokeAccent}
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <path
              d="M28 52 Q 140 28, 220 42 T 332 34"
              fill="none"
              stroke={strokeAccent}
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            {/* Parcel boundary */}
            <polygon
              points="46,44 308,32 322,164 38,170"
              fill="none"
              stroke={strokeMain}
              strokeWidth="1.5"
            />
            {/* Main Pavilion Footprint */}
            <rect
              x="104"
              y="68"
              width="128"
              height="52"
              fill={client.colors.surface}
              stroke={strokeMain}
              strokeWidth="1.4"
            />
            {/* Reflecting Axis */}
            <rect
              x="128"
              y="128"
              width="82"
              height="20"
              fill={strokeAccent}
              fillOpacity="0.24"
              stroke={strokeAccent}
              strokeWidth="1.2"
            />
            {/* Guest Pavilion */}
            <rect
              x="250"
              y="74"
              width="44"
              height="38"
              fill={client.colors.surface}
              stroke={strokeMain}
              strokeWidth="1.1"
            />
          </svg>
        )}
      </div>

      {/* Bottom Compass / Orientation */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tabular-nums">
        <span style={{ color: client.colors.textMuted }}>
          {orientation || (lang === 'ar' ? 'توجيه معماري' : 'Orientation solaire')}
        </span>
        {!compact && (
          <span
            className="inline-flex items-center gap-1.5"
            style={{ color: strokeMain }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" stroke={strokeMain} strokeWidth="1" />
              <path d="M8 2.5L9.5 8H6.5L8 2.5Z" fill={strokeAccent} />
            </svg>
            N
          </span>
        )}
      </div>
    </div>
  );
}
