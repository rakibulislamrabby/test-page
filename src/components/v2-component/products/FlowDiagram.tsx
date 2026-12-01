import type { CSSProperties } from "react";
import { LucideIcon } from "@/components/LucideIcon";
import type { FlowLayout, FlowSpec } from "@/content/product-landing/flows";

/* Coordinates are in the 584×422 space of the Figma "Flow" frames. */
const W = 584;
const H = 422;
const TILE = 44;

type Point = readonly [number, number];
type Edge = readonly [number, number] | { points: readonly Point[] };

interface Template {
  nodes: readonly Point[];
  edges: readonly Edge[];
  primary: readonly number[];
  lanes?: readonly number[];
}

const templates: Record<FlowLayout, Template> = {
  fork: {
    nodes: [
      [100, 150],
      [292, 150],
      [484, 150],
      [177, 318],
      [407, 318],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ],
    primary: [1],
  },
  branch: {
    nodes: [
      [96, 176],
      [226, 176],
      [356, 176],
      [486, 176],
      [226, 320],
      [420, 320],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
      [4, 5],
    ],
    primary: [1],
  },
  loop: {
    nodes: [
      [100, 150],
      [292, 150],
      [484, 150],
      [407, 316],
      [177, 316],
    ],
    edges: [
      [0, 1],
      [1, 2],
      {
        points: [
          [508, 150],
          [544, 150],
          [544, 316],
          [431, 316],
        ],
      },
      [3, 4],
    ],
    primary: [1],
  },
  lanes: {
    nodes: [
      [100, 150],
      [292, 150],
      [484, 150],
      [100, 306],
      [292, 306],
      [484, 306],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 4],
      [4, 5],
    ],
    primary: [1, 4],
    lanes: [98, 254],
  },
};

const loopReturn: readonly Point[] = [
  [177, 292],
  [177, 246],
  [236, 246],
  [236, 150],
  [268, 150],
];

function straight(from: Point, to: Point): readonly Point[] {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const diagonal = x1 !== x2 && y1 !== y2;
  const start = 24;
  const end = diagonal ? 30 : 25;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  return [
    [x1 + ux * start, y1 + uy * start],
    [x2 - ux * end, y2 - uy * end],
  ];
}

function diamond(cx: number, cy: number, w: number, h: number) {
  return `${cx - w / 2},${cy} ${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2}`;
}

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

export function FlowDiagram({ spec, tag }: { spec: FlowSpec; tag: string }) {
  const template = templates[spec.layout];
  const nodes = spec.nodes.slice(0, template.nodes.length);
  const paths = template.edges.map((edge) =>
    "points" in edge ? edge.points : straight(template.nodes[edge[0]], template.nodes[edge[1]]),
  );
  if (spec.layout === "loop" && spec.closed) paths.push(loopReturn);

  return (
    <figure className="v2-pflow" aria-label={`${tag}: ${nodes.map((n) => n.label).join(", ")}`}>
      <div className="v2-pflow__top">
        <span className="v2-pflow__tag">{tag}</span>
        <span className="v2-pflow__chip">
          <LucideIcon name="route" size={12} />
          Context → Axiler Resolve
        </span>
      </div>

      <svg className="v2-pflow__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <radialGradient id="v2-pflow-glow">
            <stop offset="0" stopColor="#4fa8d8" stopOpacity="0.22" />
            <stop offset="1" stopColor="#4fa8d8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="v2-pflow-plate" x1="0" x2="1">
            <stop offset="0" stopColor="#dcebf8" stopOpacity="0.25" />
            <stop offset="0.5" stopColor="#cfe5f6" stopOpacity="0.7" />
            <stop offset="1" stopColor="#dcebf8" stopOpacity="0.25" />
          </linearGradient>
          <marker
            id="v2-pflow-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="8"
            markerHeight="8"
            markerUnits="userSpaceOnUse"
            orient="auto"
          >
            <path d="M0 0 8 4 0 8z" fill="#4fa8d8" />
          </marker>
        </defs>

        <polygon points={diamond(292, 240, 528, 240)} fill="#e3ecf7" fillOpacity="0.6" stroke="#d3e0f0" />
        <polygon points={diamond(292, 230, 528, 240)} fill="url(#v2-pflow-plate)" stroke="#d3e0f0" />
        <polygon
          points={diamond(292, 230, 432, 188)}
          fill="none"
          stroke="#bfd3ea"
          strokeOpacity="0.7"
          strokeDasharray="3 4"
        />
        <ellipse cx="292" cy="211" rx="180" ry="110" fill="url(#v2-pflow-glow)" />

        {template.nodes.slice(0, nodes.length).map(([x, y], index) => (
          <g key={index} stroke="#c9d7ea">
            <polygon points={diamond(x, y + 24, 64, 22)} fill="#e6eef8" />
            <polygon points={diamond(x, y + 19, 64, 22)} fill="#f1f6fc" />
            <polygon points={diamond(x, y + 14, 64, 22)} fill="#fff" />
          </g>
        ))}

        {paths.map((points, index) => (
          <polyline
            key={index}
            points={points.map((p) => p.join(",")).join(" ")}
            fill="none"
            stroke="#4fa8d8"
            strokeWidth="1.6"
            strokeLinejoin="round"
            markerEnd="url(#v2-pflow-arrow)"
          />
        ))}
      </svg>

      {template.lanes?.map((y, index) =>
        spec.lanes?.[index] ? (
          <span
            key={y}
            className="v2-pflow__lane"
            style={{ left: pct(56, W), top: pct(y, H) } as CSSProperties}
          >
            {spec.lanes[index]}
          </span>
        ) : null,
      )}

      {nodes.map((node, index) => {
        const [x, y] = template.nodes[index];
        return (
          <div
            key={node.label}
            className={`v2-pflow__node${template.primary.includes(index) ? " is-primary" : ""}`}
            style={{ left: pct(x, W), top: pct(y - TILE / 2, H) } as CSSProperties}
          >
            <span className="v2-pflow__tile">
              <LucideIcon name={node.icon} size={18} />
            </span>
            <span className="v2-pflow__label">{node.label}</span>
          </div>
        );
      })}
    </figure>
  );
}
