type Props = { size?: number };

export function HeartIcon({ size = 22 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 21C5.5 16.2 2 12.6 2 8.4 2 5.3 4.4 3 7.3 3c1.9 0 3.7 1 4.7 2.6C13 4 14.8 3 16.7 3 19.6 3 22 5.3 22 8.4c0 4.2-3.5 7.8-10 12.6Z"
      />
    </svg>
  );
}

export function FlameIcon({ size = 22 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.5 1.5c.6 4-5.9 7-5.9 13A5.9 5.9 0 0 0 12 21.5a6.3 6.3 0 0 0 6.4-6.6c0-3-1.5-5.2-2.7-6.7-.2 1.5-.8 2.6-1.9 3.2.6-3.7.2-7.2-1.3-9.9Z"
      />
    </svg>
  );
}

export function SpeakerIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M3 9v6h4l6 5V4L7 9H3Z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        d="M16.5 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13"
      />
    </svg>
  );
}

export function CloseIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        d="m5 5 14 14M19 5 5 19"
      />
    </svg>
  );
}

function Solid({ size = 24, d }: Props & { d: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={d} />
    </svg>
  );
}

export function HomeIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#ffc42e" d="M4.5 10 12 4l7.5 6v9.5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2Z" />
      <path fill="#2350d6" d="M9.3 21.5V16a2.7 2.7 0 0 1 5.4 0v5.5Z" />
      <path
        fill="none"
        stroke="#cf3b24"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.8 11.4 12 3.9l9.2 7.5"
      />
    </svg>
  );
}

export function PracticeIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g transform="rotate(-24 12 12)">
        <rect x="7" y="10.2" width="10" height="3.6" fill="#1b2550" />
        <rect x="0.8" y="7.6" width="4.6" height="8.8" rx="1.6" fill="#7da0f5" />
        <rect x="18.6" y="7.6" width="4.6" height="8.8" rx="1.6" fill="#7da0f5" />
        <rect x="4" y="4.4" width="5" height="15.2" rx="2" fill="#2350d6" />
        <rect x="15" y="4.4" width="5" height="15.2" rx="2" fill="#2350d6" />
      </g>
    </svg>
  );
}

/** A própria capivara, em miniatura. */
export function PersonIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="4.6" cy="9.4" r="2.4" fill="#8f5228" />
      <circle cx="19.4" cy="9.4" r="2.4" fill="#8f5228" />
      <rect x="2.6" y="7" width="18.8" height="15.4" rx="7" fill="#c07f49" />
      <rect x="6" y="14" width="12" height="7.4" rx="3.7" fill="#e0ab78" />
      <circle cx="7.4" cy="12.3" r="1.4" fill="#4b2812" />
      <circle cx="16.6" cy="12.3" r="1.4" fill="#4b2812" />
      <path
        d="M9.6 17.6q2.4 2 4.8 0"
        fill="none"
        stroke="#4b2812"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="12" cy="4.6" r="3.2" fill="#f5871f" />
      <path d="M12.4 1.8q2-1.8 4.2-.6-1.6 2-4.2.6Z" fill="#12845a" />
    </svg>
  );
}

export function ArrowIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 20V4.5M5 11l7-7 7 7"
      />
    </svg>
  );
}

export const StarIcon = (props: Props) => (
  <Solid
    {...props}
    d="M10.7 2.8a1.5 1.5 0 0 1 2.6 0l2.4 4.7 5.2.8a1.5 1.5 0 0 1 .8 2.5L18 14.5l.8 5.2a1.5 1.5 0 0 1-2.1 1.5L12 18.9l-4.7 2.3a1.5 1.5 0 0 1-2.1-1.5l.8-5.2-3.7-3.7a1.5 1.5 0 0 1 .8-2.5l5.2-.8Z"
  />
);

/** Caderno aberto, para o guia. */
export const GuideIcon = (props: Props) => (
  <Solid
    {...props}
    d="M2 5.5A1.5 1.5 0 0 1 3.5 4c3 0 5.6.5 7.5 1.9v13.6C9 18.3 6.5 18 3.5 18A1.5 1.5 0 0 1 2 16.500ZM22 5.500A1.5 1.5 0 0 0 20.5 4c-3 0-5.6.5-7.5 1.900v13.600c2-1.2 4.5-1.5 7.5-1.500a1.5 1.5 0 0 0 1.5-1.500Z"
  />
);

export const BoltIcon = (props: Props) => (
  <Solid
    {...props}
    d="M13.8 1.7 4.5 13.2a.8.8 0 0 0 .6 1.3h5.1l-1.5 7.3a.8.8 0 0 0 1.4.6l9.4-11.6a.8.8 0 0 0-.6-1.3h-5l1.3-7.2a.8.8 0 0 0-1.4-.6Z"
  />
);

export function CheckIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4.5 13 5 5L19.5 7"
      />
    </svg>
  );
}

/** Maleta, para as áreas de trabalho. */
export function AreasIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8.5 7V5.500a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7"
        fill="none"
        stroke="#8f5228"
        strokeWidth="2.4"
      />
      <rect x="1.5" y="6.5" width="21" height="14.5" rx="3" fill="#c07f49" />
      <path d="M1.5 12h21v3h-21Z" fill="#8f5228" />
      <rect x="9.5" y="11" width="5" height="5.5" rx="1.4" fill="#ffc42e" />
    </svg>
  );
}

export function BookIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M1 6.500q5.5-2.5 11 .5 5.5-3 11-.500v13q-5.5-2.5-11 .5-5.5-3-11-.500Z"
        fill="#12845a"
      />
      <path
        d="M3 6q4.5-1.5 9 1v10.500q-4.5-2.5-9-1ZM21 6q-4.5-1.5-9 1v10.500q4.5-2.5 9-1Z"
        fill="#fff"
      />
      <path
        d="M5 9q2.5-.5 5 .500M5 12q2.5-.5 5 .500M14 9.500q2.5-1 5-.500M14 12.500q2.5-1 5-.5"
        fill="none"
        stroke="#6cc79f"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MicIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="1.5" width="8" height="13" rx="4" fill="currentColor" />
      <path
        d="M4.5 11a7.5 7.5 0 0 0 15 0M12 18.500V22M8.5 22h7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeadphonesIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3.5 15v-2.500a8.5 8.5 0 0 1 17 0V15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <rect x="2" y="13" width="6" height="9" rx="2.5" fill="currentColor" />
      <rect x="16" y="13" width="6" height="9" rx="2.5" fill="currentColor" />
    </svg>
  );
}

export const PenIcon = (props: Props) => (
  <Solid
    {...props}
    d="M16.3 2.900a2.5 2.5 0 0 1 3.5 0l1.3 1.300a2.5 2.5 0 0 1 0 3.500L19 9.8 14.2 5ZM12.8 6.400l4.8 4.800L8 20.800l-5.2 1.100a.8.8 0 0 1-.9-.900L3 15.900Z"
  />
);

export const CardsIcon = (props: Props) => (
  <Solid
    {...props}
    d="M5 5.500A2.5 2.5 0 0 1 7.5 3h9A2.5 2.5 0 0 1 19 5.500V7H7.500A2.5 2.5 0 0 0 5 9.500ZM8.5 9h11A2.5 2.5 0 0 1 22 11.500v7a2.5 2.5 0 0 1-2.5 2.500h-11A2.5 2.5 0 0 1 6 18.500v-7A2.5 2.5 0 0 1 8.5 9Z"
  />
);

export function InfinityIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 12c-2-3-3.700-4.500-6-4.500a4.500 4.500 0 0 0 0 9c2.300 0 4-1.500 6-4.500Zm0 0c2 3 3.700 4.500 6 4.500a4.500 4.500 0 0 0 0-9c-2.300 0-4 1.500-6 4.500Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TilesIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 5a2 2 0 0 1 2-2h6v8H3ZM13 3h6a2 2 0 0 1 2 2v6h-8ZM3 13h8v8H5a2 2 0 0 1-2-2ZM13 13h8v6a2 2 0 0 1-2 2h-6Z"
      />
      <path fill="#fff" opacity="0.55" d="m12 6 6 6-6 6-6-6Z" />
    </svg>
  );
}

const DIVISION_COLORS = ["#b5673a", "#d08a3c", "#94a3bd", "#e3a008", "#2350d6", "#2aa7bd"];

/** O escudo da divisão, da cor do material. Sem divisão, usa a cor do texto. */
export function ShieldIcon({ size = 24, division }: Props & { division?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={division === undefined ? "currentColor" : DIVISION_COLORS[division]}
        d="M4 3.500h16a1 1 0 0 1 1 1V12c0 5-3.500 8.500-9 10.500C6.500 20.500 3 17 3 12V4.500a1 1 0 0 1 1-1Z"
      />
      <path fill="#fff" opacity="0.6" d="m12 6.500 5 5.500-5 5.500L7 12Z" />
    </svg>
  );
}

export const PodiumIcon = (props: Props) => (
  <Solid
    {...props}
    d="M9 9.500a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V21H9ZM2 14.500a1 1 0 0 1 1-1h4.500V21H2ZM16.500 16H21a1 1 0 0 1 1 1v4h-5.500ZM12 1l1.100 2.300 2.500.300-1.800 1.700.400 2.500L12 6.600 9.800 7.800l.400-2.500-1.800-1.700 2.500-.300Z"
  />
);

export function ConfettiIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#ffc42e" d="m7.500 8.500 8 8L3.300 21.500a.7.7 0 0 1-.9-.9Z" />
      <path
        d="M13 8q-1-3 1-5M16 11q3 1 5-1"
        fill="none"
        stroke="#cf3b24"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g fill="#2350d6">
        <circle cx="18.500" cy="5.500" r="1.500" />
        <circle cx="9" cy="4" r="1.300" />
        <circle cx="20" cy="15" r="1.300" />
      </g>
    </svg>
  );
}
