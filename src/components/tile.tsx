/**
 * Um azulejo é um quarto de medalhão. O desenho base é o quadrante superior
 * esquerdo, com o centro do medalhão no canto (100, 100); os outros três são o
 * mesmo quarto girado.
 */
type Layer =
  | { shape: "disc"; r: number; fill: string }
  | { shape: "ring"; r: number; width: number; fill: string }
  | { shape: "petal"; angles: number[]; from: number; to: number; width: number; fill: string }
  | { shape: "ray"; angles: number[]; from: number; to: number; width: number; fill: string }
  | { shape: "dot"; angles: number[]; at: number; r: number; fill: string }
  | { shape: "star"; r: number; inner: number; fill: string }
  | { shape: "corner"; r: number; fill: string };

type Motif = { field: string; layers: Layer[] };

const COBALT = "#2350d6";
const SKY = "#a8c4ff";
const YOLK = "#ffc42e";
const COPPER = "#12845a";
const TOMATO = "#cf3b24";
const WHITE = "#ffffff";

const motifs: Motif[] = [
  {
    field: WHITE,
    layers: [
      { shape: "ring", r: 84, width: 7, fill: YOLK },
      { shape: "petal", angles: [22.5, 67.5], from: 30, to: 77, width: 11, fill: COPPER },
      { shape: "petal", angles: [0, 45, 90], from: 14, to: 72, width: 22, fill: COBALT },
      { shape: "petal", angles: [0, 45, 90], from: 26, to: 60, width: 9, fill: SKY },
      { shape: "disc", r: 17, fill: YOLK },
      { shape: "disc", r: 7, fill: COBALT },
      { shape: "corner", r: 34, fill: COBALT },
      { shape: "corner", r: 21, fill: YOLK },
    ],
  },
  {
    field: YOLK,
    layers: [
      { shape: "disc", r: 92, fill: WHITE },
      {
        shape: "ray",
        angles: [0, 15, 30, 45, 60, 75, 90],
        from: 40,
        to: 88,
        width: 13,
        fill: COBALT,
      },
      { shape: "disc", r: 44, fill: COBALT },
      { shape: "disc", r: 37, fill: YOLK },
      { shape: "petal", angles: [0, 30, 60, 90], from: 6, to: 33, width: 10, fill: TOMATO },
      { shape: "disc", r: 8, fill: WHITE },
      { shape: "corner", r: 30, fill: COBALT },
      { shape: "corner", r: 19, fill: WHITE },
    ],
  },
  {
    field: WHITE,
    layers: [
      { shape: "star", r: 96, inner: 0.76, fill: COPPER },
      { shape: "star", r: 82, inner: 0.76, fill: WHITE },
      { shape: "star", r: 74, inner: 0.62, fill: COBALT },
      { shape: "petal", angles: [0, 45, 90], from: 20, to: 56, width: 12, fill: YOLK },
      { shape: "disc", r: 21, fill: WHITE },
      { shape: "disc", r: 14, fill: COPPER },
      { shape: "corner", r: 28, fill: COBALT },
      { shape: "corner", r: 16, fill: YOLK },
    ],
  },
  {
    field: COBALT,
    layers: [
      { shape: "dot", angles: [0, 18, 36, 54, 72, 90], at: 82, r: 9, fill: YOLK },
      { shape: "dot", angles: [0, 18, 36, 54, 72, 90], at: 82, r: 4, fill: TOMATO },
      {
        shape: "petal",
        angles: [11.25, 33.75, 56.25, 78.75],
        from: 24,
        to: 74,
        width: 15,
        fill: SKY,
      },
      { shape: "petal", angles: [0, 22.5, 45, 67.5, 90], from: 16, to: 64, width: 13, fill: WHITE },
      { shape: "disc", r: 21, fill: TOMATO },
      { shape: "disc", r: 11, fill: YOLK },
      { shape: "corner", r: 32, fill: WHITE },
      { shape: "corner", r: 20, fill: TOMATO },
    ],
  },
];

const round = (n: number) => Math.round(n * 100) / 100;

function starPoints(r: number, inner: number): string {
  return Array.from({ length: 16 }, (_, i) => {
    const angle = (i * Math.PI) / 8;
    const radius = i % 2 === 0 ? r : r * inner;
    return `${round(100 + radius * Math.sin(angle))},${round(100 - radius * Math.cos(angle))}`;
  }).join(" ");
}

function petalPath(from: number, to: number, width: number): string {
  const [a, b] = [100 - from, 100 - to];
  const [c, d] = [a - (to - from) * 0.35, a - (to - from) * 0.8];
  return `M100 ${a}C${100 + width} ${c} ${100 + width * 0.7} ${d} 100 ${b}C${100 - width * 0.7} ${d} ${100 - width} ${c} 100 ${a}Z`;
}

function Quarter({ motif, sketch }: { motif: Motif; sketch?: boolean }) {
  const paint = (fill: string) =>
    sketch ? { fill: "none", stroke: "currentColor", strokeWidth: 1.2 } : { fill };
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {!sketch && <rect width="100" height="100" fill={motif.field} />}
      {motif.layers.map((layer, i) => {
        switch (layer.shape) {
          case "disc":
            return <circle key={i} cx="100" cy="100" r={layer.r} {...paint(layer.fill)} />;
          case "corner":
            return <circle key={i} cx="0" cy="0" r={layer.r} {...paint(layer.fill)} />;
          case "ring":
            return (
              <circle
                key={i}
                cx="100"
                cy="100"
                r={layer.r}
                fill="none"
                stroke={sketch ? "currentColor" : layer.fill}
                strokeWidth={sketch ? 1.2 : layer.width}
              />
            );
          case "star":
            return (
              <polygon key={i} points={starPoints(layer.r, layer.inner)} {...paint(layer.fill)} />
            );
          case "petal":
          case "ray":
            return layer.angles.map((angle) => (
              <path
                key={`${i}-${angle}`}
                d={
                  layer.shape === "petal"
                    ? petalPath(layer.from, layer.to, layer.width)
                    : `M${100 - layer.width / 2} ${100 - layer.from}L100 ${100 - layer.to}L${100 + layer.width / 2} ${100 - layer.from}Z`
                }
                transform={`rotate(${-angle} 100 100)`}
                {...paint(layer.fill)}
              />
            ));
          case "dot":
            return layer.angles.map((angle) => (
              <circle
                key={`${i}-${angle}`}
                cx="100"
                cy={100 - layer.at}
                r={layer.r}
                transform={`rotate(${-angle} 100 100)`}
                {...paint(layer.fill)}
              />
            ));
        }
      })}
    </svg>
  );
}

export type TileState = "painted" | "painting" | "current" | "locked";

const TURN = [0, 90, 270, 180];

export function Tile({
  motif,
  position,
  state,
}: {
  motif: number;
  position: number;
  state: TileState;
}) {
  const design = motifs[motif % motifs.length];
  return (
    <span className="tile" data-state={state}>
      <span className="tile-face" style={{ transform: `rotate(${TURN[position]}deg)` }}>
        {state !== "painted" && <Quarter motif={design} sketch />}
        {(state === "painted" || state === "painting") && (
          <span className="tile-paint">
            <Quarter motif={design} />
          </span>
        )}
      </span>
    </span>
  );
}
