/** A capivara vive dos dois lados da fronteira: em espanhol, é o carpincho. */
export type Mood = "calm" | "cheer" | "sad";

const FUR = "#c07f49";
const DARK = "#8f5228";
const PALE = "#e0ab78";
const LINE = "#4b2812";

export function Mascot({ mood = "calm", size = 120 }: { mood?: Mood; size?: number }) {
  return (
    <svg
      className="mascot"
      data-mood={mood}
      width={size}
      height={size * 1.05}
      viewBox="0 0 160 168"
      aria-hidden="true"
    >
      <g fill="none" stroke={DARK} strokeWidth="15" strokeLinecap="round">
        {mood === "cheer" ? (
          <path d="M44 122Q22 110 17 86M116 122q22-12 27-36" />
        ) : (
          <path d="M42 120q-9 12-4 24M118 120q9 12 4 24" />
        )}
      </g>
      <ellipse cx="60" cy="159" rx="16" ry="8" fill={DARK} />
      <ellipse cx="100" cy="159" rx="16" ry="8" fill={DARK} />
      <rect x="36" y="92" width="88" height="68" rx="34" fill={FUR} />
      <ellipse cx="80" cy="138" rx="25" ry="20" fill={PALE} />

      <circle cx="40" cy="37" r="11" fill={DARK} />
      <circle cx="120" cy="37" r="11" fill={DARK} />
      <rect x="29" y="28" width="102" height="80" rx="38" fill={FUR} />

      <path d="M46 105q34 14 68 0l3 9q-37 16-74 0Z" fill="#2350d6" />
      <path d="m103 113 15 17-20 3Z" fill="#173a9f" />
      <g fill="#ffc42e">
        <circle cx="60" cy="114" r="2.6" />
        <circle cx="80" cy="116.5" r="2.6" />
        <circle cx="98" cy="114.5" r="2.6" />
      </g>

      <rect x="46" y="62" width="68" height="41" rx="20" fill={PALE} />
      <g fill={LINE}>
        <ellipse cx="70" cy="71" rx="4.5" ry="3.2" />
        <ellipse cx="90" cy="71" rx="4.5" ry="3.2" />
      </g>
      <g fill="#cf3b24" opacity="0.28">
        <ellipse cx="39" cy="73" rx="7" ry="5" />
        <ellipse cx="121" cy="73" rx="7" ry="5" />
      </g>

      {mood === "cheer" && (
        <>
          <path d="M66 82q14 5 28 0-2 15-14 15T66 82Z" fill={LINE} />
          <path d="M74 83.5h12v5.5H74Z" fill="#fff" />
          <path
            d="M43 57q7-10 14 0M103 57q7-10 14 0"
            fill="none"
            stroke={LINE}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </>
      )}
      {mood === "calm" && (
        <>
          <circle cx="50" cy="54" r="7" fill={LINE} />
          <circle cx="110" cy="54" r="7" fill={LINE} />
          <circle cx="52.5" cy="51.5" r="2.4" fill="#fff" />
          <circle cx="112.5" cy="51.5" r="2.4" fill="#fff" />
          <path
            d="M80 76v7M66 84q14 13 28 0"
            fill="none"
            stroke={LINE}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      )}
      {mood === "sad" && (
        <>
          <circle cx="50" cy="56" r="7" fill={LINE} />
          <circle cx="110" cy="56" r="7" fill={LINE} />
          <circle cx="52.5" cy="53" r="2.2" fill="#fff" />
          <circle cx="112.5" cy="53" r="2.2" fill="#fff" />
          <path
            d="M42 45q8-1 13-6M118 45q-8-1-13-6M69 91q11-9 22 0"
            fill="none"
            stroke={LINE}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      )}

      <g className="mascot-orange">
        <circle cx="80" cy="19" r="14" fill="#f5871f" />
        <path
          d="M71 14q3-5 8-5"
          fill="none"
          stroke="#ffc27a"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M81 6q8-8 18-3-6 9-18 3Z" fill="#12845a" />
      </g>
    </svg>
  );
}

/** O mascote dizendo o enunciado, com o rosto reagindo à resposta. */
export function Speech({ mood, children }: { mood?: Mood; children: React.ReactNode }) {
  return (
    <div className="speech">
      <Mascot mood={mood} size={108} />
      <div className="bubble">{children}</div>
    </div>
  );
}
