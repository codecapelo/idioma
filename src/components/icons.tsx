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

export const HomeIcon = (props: Props) => (
  <Solid
    {...props}
    d="M10.7 2.9a2 2 0 0 1 2.6 0l7.9 6.7a2 2 0 0 1 .8 1.6V19a3 3 0 0 1-3 3h-4v-6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v6H5a3 3 0 0 1-3-3v-7.8a2 2 0 0 1 .8-1.6Z"
  />
);

export function PracticeIcon({ size = 24 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="7" y="10" width="10" height="4" />
      <rect x="4" y="4" width="5" height="16" rx="2" />
      <rect x="15" y="4" width="5" height="16" rx="2" />
      <rect x="0.5" y="8" width="4.5" height="8" rx="1.5" />
      <rect x="19" y="8" width="4.5" height="8" rx="1.5" />
    </svg>
  );
}

export const PersonIcon = (props: Props) => (
  <Solid
    {...props}
    d="M12 2.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM12 14c5 0 9 2.7 9 6a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20c0-3.3 4-6 9-6Z"
  />
);

export const StarIcon = (props: Props) => (
  <Solid
    {...props}
    d="M10.7 2.8a1.5 1.5 0 0 1 2.6 0l2.4 4.7 5.2.8a1.5 1.5 0 0 1 .8 2.5L18 14.5l.8 5.2a1.5 1.5 0 0 1-2.1 1.5L12 18.9l-4.7 2.3a1.5 1.5 0 0 1-2.1-1.5l.8-5.2-3.7-3.7a1.5 1.5 0 0 1 .8-2.5l5.2-.8Z"
  />
);

export const LockIcon = (props: Props) => (
  <Solid
    {...props}
    d="M7 9V7.5a5 5 0 0 1 10 0V9h.5A2.5 2.5 0 0 1 20 11.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-7A2.5 2.5 0 0 1 6.5 9Zm3 0h4V7.5a2 2 0 1 0-4 0Z"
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
