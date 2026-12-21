import type { ReactNode } from "react";

// Drawn in the palette of the Writing covers in public/blog.
const LINE = "#b8c4aa";
const TEXT = "#e8e1d3";
const DIM = "#889487";
const BACKGROUND = "#343c35";

function Art({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 170" fill="none" strokeWidth="1.5" fontSize="10.5" aria-hidden="true">
      {children}
    </svg>
  );
}

/** A fact is withdrawn, so the decision that depended on it is blocked. */
function VelarixArt() {
  return (
    <Art>
      <rect x="8" y="34" width="102" height="32" rx="6" stroke={DIM} strokeDasharray="4 4" />
      <text x="59" y="54" fill={LINE} textAnchor="middle" textDecoration="line-through">Vendor verified</text>
      <rect x="8" y="104" width="102" height="32" rx="6" stroke={LINE} />
      <text x="59" y="124" fill={TEXT} textAnchor="middle">Invoice approved</text>
      <path d="M110 50h2q8 0 8 8v14q0 8 8 8h2" stroke={DIM} strokeDasharray="4 4" />
      <path d="M110 120h2q8 0 8-8V98q0-8 8-8h2" stroke={LINE} />
      <rect x="130" y="69" width="102" height="32" rx="6" stroke={DIM} strokeDasharray="4 4" />
      <text x="181" y="89" fill={LINE} textAnchor="middle">Release payment</text>
      <text x="181" y="119" fill={TEXT} textAnchor="middle">Blocked</text>
    </Art>
  );
}

/** Share of operations rebuilt correctly by each approach. */
function LongContextArt() {
  const bars = [
    { label: "Read everything", value: 68, color: TEXT },
    { label: "Best search", value: 38, color: LINE },
    { label: "Keyword search", value: 20, color: DIM }
  ];
  return (
    <Art>
      {bars.map(({ label, value, color }, index) => (
        <g key={label} transform={`translate(20 ${38 + index * 42})`}>
          <text x="0" y="0" fill={TEXT}>{label}</text>
          <text x="200" y="0" fill={TEXT} textAnchor="end">{value}%</text>
          <rect y="8" width="200" height="10" rx="2" fill={DIM} fillOpacity="0.25" />
          <rect y="8" width={value * 2} height="10" rx="2" fill={color} />
        </g>
      ))}
    </Art>
  );
}

/** Memory for the same context before and after, drawn to scale. */
function TurboQuantArt() {
  return (
    <Art>
      <text x="20" y="42" fill={TEXT}>Original</text>
      <rect x="20" y="50" width="200" height="24" rx="2" fill={LINE} />
      <text x="20" y="104" fill={TEXT}>Compressed</text>
      <rect x="20" y="112" width={200 / 4.7} height="24" rx="2" fill={TEXT} />
      <text x="74" y="128" fill={TEXT}>4.7× smaller</text>
    </Art>
  );
}

/** One line of text and the diagram it draws. */
function FluxxDrawArt() {
  return (
    <Art>
      <text x="120" y="42" fill={TEXT} textAnchor="middle" fontSize="13">api → db: queries</text>
      <path d="M120 56v24m-4-20 4-4 4 4m-8 16 4 4 4-4" stroke={DIM} />
      <rect x="28" y="98" width="62" height="36" rx="6" stroke={LINE} />
      <text x="59" y="120" fill={TEXT} textAnchor="middle">api</text>
      <path d="M90 116h58m-6-4 6 4-6 4" stroke={LINE} />
      <text x="119" y="108" fill={LINE} textAnchor="middle">queries</text>
      <path d="M150 104v24c0 4 14 7 31 7s31-3 31-7v-24" stroke={LINE} />
      <ellipse cx="181" cy="104" rx="31" ry="7" stroke={LINE} />
      <text x="181" y="126" fill={TEXT} textAnchor="middle">db</text>
    </Art>
  );
}

/** A burst arrives, waits in a fixed ring of slots, and leaves at a steady rate. */
function MemQueueArt() {
  const slots = 12;
  const filled = 8;
  return (
    <Art>
      <g fill={TEXT}>
        {[[18, 60], [28, 74], [20, 88], [34, 96], [40, 66], [46, 82], [30, 110], [52, 102], [54, 64]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
        ))}
      </g>
      {Array.from({ length: slots }, (_, index) => (
        <rect
          key={index} x="112" y="34" width="16" height="20" rx="3"
          transform={`rotate(${index * (360 / slots)} 120 85)`}
          stroke={LINE} fill={index < filled ? LINE : "none"}
        />
      ))}
      <g fill={TEXT}>
        {[186, 204, 222].map((x) => <circle key={x} cx={x} cy="85" r="3" />)}
      </g>
      <text x="37" y="150" fill={TEXT} textAnchor="middle">Burst</text>
      <text x="204" y="150" fill={TEXT} textAnchor="middle">Steady</text>
    </Art>
  );
}

const art = {
  velarix: VelarixArt,
  "long-context": LongContextArt,
  turboquant: TurboQuantArt,
  fluxxdraw: FluxxDrawArt,
  "mem-queue": MemQueueArt
};

export type ProjectArtId = keyof typeof art;

export function ProjectArt({ id }: { id: ProjectArtId }) {
  const Drawing = art[id];
  return <span className="project-art" style={{ background: BACKGROUND }}><Drawing /></span>;
}
