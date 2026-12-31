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
