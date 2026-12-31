/** A capivara vive dos dois lados da fronteira: em espanhol, é o carpincho. */
export type Mood = "calm" | "cheer" | "sad";

const FUR = "#c07f49";
const DARK = "#8f5228";
const PALE = "#e0ab78";
const LINE = "#4b2812";

/** Uma cena por unidade da trilha, e as das áreas e da gramática. */
export type Scene = "wave" | "coffee" | "family" | "map" | "doctor" | "market" | "book";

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
      <Capybara
        mood={mood}
        arms={
          mood === "cheer"
            ? "M44 122Q22 110 17 86M116 122q22-12 27-36"
            : "M42 120q-9 12-4 24M118 120q9 12 4 24"
        }
      />
    </svg>
  );
}

export function MascotScene({ scene, size = 128 }: { scene: Scene; size?: number }) {
  return (
    <svg
      className="mascot"
      width={size}
      height={size * 1.05}
      viewBox="0 0 170 178"
      aria-hidden="true"
    >
      <ellipse cx="85" cy="165" rx="78" ry="12" fill="#dde5f3" />
      {scene === "wave" && (
        <g transform="translate(1 2)">
          <Capybara mood="cheer" arms="M42 120q-9 12-4 24M116 122q24-14 30-44" />
          <path
            d="M137 56q8-1 12 6M136 44q15-2 22 11"
            fill="none"
            stroke="#a9bfee"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}
      {scene === "coffee" && (
        <g transform="translate(-3 2)">
          <Capybara mood="calm" arms="M42 120q-9 12-4 24M114 128q18 4 26-12" />
          <path d="M156 96h4a7 7 0 0 1 0 14h-4" fill="none" stroke="#9c2614" strokeWidth="5" />
          <path d="M127 88h31v20a11 11 0 0 1-11 11h-9a11 11 0 0 1-11-11Z" fill="#cf3b24" />
          <path d="M127 95h31v7h-31Z" fill="#ffc42e" />
          <path
            d="M137 80q-5-6 0-11t0-11M149 80q-5-6 0-11t0-11"
            fill="none"
            stroke="#a9bfee"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}
      {scene === "family" && (
        <>
          <g transform="translate(-14 2)">
            <Capybara mood="calm" arms="M42 120q-9 12-4 24M116 120q14 6 18 16" />
          </g>
          <g transform="translate(94 82) scale(0.5)">
            <Capybara mood="cheer" arms="M44 122Q22 110 17 86M118 120q9 12 4 24" />
          </g>
        </>
      )}
      {scene === "doctor" && (
        <g transform="translate(5 2)">
          <Capybara mood="calm" arms="M42 120q-9 12-4 24M118 120q9 12 4 24" />
          <path d="M44 113q-10 22-6 40 4 8 18 8h12l6-44Z" fill="#fff" />
          <path d="M116 113q10 22 6 40-4 8-18 8H92l-6-44Z" fill="#fff" />
          <path d="m52 113 18 26 4-23ZM108 113l-18 26-4-23Z" fill="#dde5f3" />
          <path
            d="M62 112q-2 25 15 27M98 112q3 18-6 26"
            fill="none"
            stroke="#1b2550"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="82" cy="140" r="6.5" fill="#cf3b24" />
          <circle cx="82" cy="140" r="2.5" fill="#fff" />
          <path
            d="M103 141h10M108 136v10"
            stroke="#12845a"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}
      {scene === "market" && (
        <g transform="translate(-4 2)">
          <Capybara mood="cheer" arms="M42 120q-9 12-4 24M114 128q18 4 24-6" />
          <path d="m74 116 6-3 6 3-3 8 5 22-8 8-8-8 5-22Z" fill="#cf3b24" />
          <rect x="122" y="66" width="48" height="50" rx="7" fill="#fff" />
          <rect
            x="122"
            y="66"
            width="48"
            height="50"
            rx="7"
            fill="none"
            stroke="#1b2550"
            strokeWidth="3.5"
          />
          <path
            d="m130 105 10-11 8 6 13-20"
            fill="none"
            stroke="#12845a"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="m152 78 11-2-1 11Z" fill="#12845a" stroke="#12845a" strokeLinejoin="round" />
        </g>
      )}
      {scene === "book" && (
        <g transform="translate(5 2)">
          <Capybara mood="calm" />
          <path d="M36 121q22-9 44 1 22-10 44-1v38q-22-9-44 1-22-10-44-1Z" fill="#2350d6" />
          <path d="M41 122q20-7 39 2v31q-19-8-39-2ZM119 122q-20-7-39 2v31q19-8 39-2Z" fill="#fff" />
          <path
            d="M48 130q12-3 24 1M48 138q12-3 24 1M88 131q12-4 24-1M88 139q12-4 24-1"
            fill="none"
            stroke="#a9bfee"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M36 126q-4 14 4 18M124 126q4 14-4 18"
            fill="none"
            stroke={DARK}
            strokeWidth="13"
            strokeLinecap="round"
          />
        </g>
      )}
      {scene === "map" && (
        <g transform="translate(5 2)">
          <Capybara mood="calm" />
          <path d="m40 122 27-7 27 7 27-7v36l-27 7-27-7-27 7Z" fill="#ffe9ad" />
          <path d="m67 115 27 7v36l-27-7Z" fill="#ffd66e" />
          <path
            d="M50 146q8-14 18-8t16-2 16-4"
            fill="none"
            stroke="#12845a"
            strokeWidth="3.5"
            strokeDasharray="1 6.5"
            strokeLinecap="round"
          />
          <path d="M107 138q-9-9-9-14a9 9 0 0 1 18 0q0 5-9 14Z" fill="#cf3b24" />
          <circle cx="107" cy="124" r="3.2" fill="#fff" />
          <path
            d="M36 124q-3 14 5 17M124 124q3 12-4 15"
            fill="none"
            stroke={DARK}
            strokeWidth="13"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}

function Capybara({ mood, arms }: { mood: Mood; arms?: string }) {
  return (
    <>
      {arms && <path d={arms} fill="none" stroke={DARK} strokeWidth="15" strokeLinecap="round" />}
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
    </>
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
