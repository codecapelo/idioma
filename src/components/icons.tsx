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
    d="M2 5.5A1.5 1.5 0 0 1 3.5 4c3 0 5.6.5 7.5 1.9v13.6C9 18.300 6.500 18 3.500 18A1.500 1.500 0 0 1 2 16.500ZM22 5.500A1.500 1.500 0 0 0 20.500 4c-3 0-5.600.5-7.500 1.900v13.600c2-1.200 4.500-1.500 7.500-1.500a1.500 1.500 0 0 0 1.500-1.500Z"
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
