import { Fragment, type ReactNode } from "react";

/*
 * Exploded isometric illustration for the hero: a browser window above a
 * grid of software modules above a processor, joined by animated signal
 * traces. Everything is drawn in a 600×533 viewBox.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const round = (n: number) => Math.round(n * 100) / 100;

/** Projects a flat 236×236 layer centered on the origin into isometric space at height y. */
function Layer({ y, children }: { y: number; children: ReactNode }) {
  return <g transform={`matrix(.92 .454 -.92 .454 300 ${y})`}>{children}</g>;
}

/** A layer with two offset shadow plates beneath it to give it thickness. */
function Pane({
  y,
  gradient,
  edge,
  children,
}: {
  y: number;
  gradient: string;
  edge: string;
  children: ReactNode;
}) {
  const plate = { x: -118, y: -118, width: 236, height: 236, rx: 12 };
  return (
    <>
      <Layer y={y + 13}>
        <rect {...plate} fill="#081626" stroke={edge} strokeWidth={1.2} opacity={0.8} />
      </Layer>
      <Layer y={y + 7}>
        <rect {...plate} stroke={edge} fill="#103247" opacity={0.65} />
      </Layer>
      <Layer y={y}>
        <rect {...plate} fill={`url(#circuit-${gradient})`} stroke={edge} strokeWidth={1.9} />
        <rect
          x={-112}
          y={-112}
          width={224}
          height={224}
          rx={8}
          fill="none"
          stroke={edge}
          strokeOpacity={0.42}
        />
        {children}
      </Layer>
    </>
  );
}

/** Faint traces that fan out from the edges of the base layer. */
const guide = range(4).map((side) => (
  <g key={side} transform={`rotate(${side * 90})`}>
    {range(8).map((j) => (
      <path
        key={j}
        d={`M${-50 + j * 14} -118 v-${12 + (j % 3) * 21} l${j < 4 ? "-" : ""}20 -20 v-22`}
        fill="none"
        stroke="#539dbe"
        strokeWidth={0.9}
        opacity={0.55}
      />
    ))}
  </g>
));

/** Chip package: pins and traces on all four sides around a die. */
const processor = (
  <>
    {range(4).map((side) => (
      <g key={side} transform={`rotate(${side * 90})`}>
        {range(12).map((j) => {
          const x = round(-43 + j * 7.8);
          const y = -65 - (j % 3) * 5;
          const d = round((j - 5.5) * 8.7);
          return (
            <Fragment key={j}>
              <path
                d={`M${x} -43 V${y} l${d} ${round(-Math.abs(d) * 0.42)} V-103`}
                fill="none"
                stroke="#4f9eb8"
                strokeWidth={1.2}
              />
              <circle
                cx={round(x + d)}
                cy={-103}
                r={2.7}
                fill="#142b48"
                stroke="#77d0f0"
                strokeWidth={1.3}
              />
              <rect x={round(x - 2)} y={-57} width={4} height={11} fill="#aff5ee" />
            </Fragment>
          );
        })}
      </g>
    ))}
    <rect x={-49} y={-49} width={98} height={98} rx={4} stroke="#abffea" strokeWidth={2} fill="#0c2735" />
    <rect x={-39} y={-39} width={78} height={78} fill="#235976" stroke="#79dfed" />
    {range(8).map((i) => (
      <path key={i} d={`M-31 ${-32 + i * 9}h62`} stroke="#61a2c0" opacity={0.65} />
    ))}
  </>
);

/** A 3×3 grid of connected software modules. */
const modules = range(3).map((row) =>
  range(3).map((col) => (
    <g key={`${row}-${col}`} transform={`translate(${-68 + 68 * col} ${-68 + 68 * row})`}>
      <rect x={-24} y={-24} width={48} height={48} rx={6} fill="#163b4f" stroke="#70bce7" strokeWidth={1.4} />
      <rect
        x={-17}
        y={-17}
        width={34}
        height={34}
        rx={3}
        fill="none"
        stroke="#a3cfee"
        strokeOpacity={0.6}
      />
      <path d="M-11 -8h22m-22 8h16m-16 8h19" stroke="#7ee4da" strokeWidth={2} />
      {col !== 2 && <path d="M24 0H44" stroke="#7ce9dc" strokeWidth={2} />}
      {row !== 2 && <path d="M0 24V44" stroke="#7ce9dc" strokeWidth={2} />}
    </g>
  )),
);

const sidebarLines = [21, 27, 18, 24, 27, 15];
const bars = [12, 23, 17, 29];

/** A browser window showing a small dashboard. */
const browser = (
  <g
    stroke="#91f7df"
    strokeWidth={1.8}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x={-96} y={-94} width={192} height={188} rx={7} fill="#082537" fillOpacity={0.75} />
    <path d="M-96-68 H96M-40-68V94" />
    <circle cx={-83} cy={-81} r={3.5} fill="#83efcb" />
    <circle cx={-70} cy={-81} r={3.5} />
    <circle cx={-57} cy={-81} r={3.5} />
    <path d="M-30-81H82" opacity={0.54} strokeWidth={5} />
    <rect x={-85} y={-55} width={34} height={14} rx={3} fill="#72e9bf" opacity={0.8} />
    {sidebarLines.map((w, i) => (
      <path key={i} d={`M-82 ${-26 + i * 17}h${w}`} opacity={0.7} strokeWidth={3} />
    ))}
    <rect x={-25} y={-54} width={106} height={71} rx={4} strokeOpacity={0.65} />
    <path d="M-16-1 0-17 15-7 35-30 51-17 73-41" strokeWidth={3.6} filter="url(#circuit-haze)" />
    <path d="M-16-1 0-17 15-7 35-30 51-17 73-41" strokeWidth={2.7} />
    <rect x={-25} y={31} width={47} height={48} rx={4} strokeOpacity={0.65} />
    <rect x={33} y={31} width={48} height={48} rx={4} strokeOpacity={0.65} />
    {bars.map((h, i) => (
      <rect key={i} x={-18 + i * 9} y={68 - h} width={5} height={h} fill="#8cfcdc" stroke="none" />
    ))}
    <circle cx={57} cy={55} r={13} stroke="#306568" strokeWidth={7} />
    <circle cx={57} cy={55} r={13} stroke="#80eac9" strokeDasharray="50 32" strokeWidth={7} />
  </g>
);

const SIDE_TRACES = "M94 157 51 135V89M95 271 49 248V211L15 194M95 380 50 402v61";

export default function Circuit() {
  return (
    <figure className="circuit">
      <svg
        viewBox="0 0 600 533"
        role="img"
        aria-label="A browser window above connected software modules and a processor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="circuit-ocean" x2=".7" y2="1">
            <stop stopColor="#34619c" />
            <stop offset="1" stopColor="#0a1b2e" />
          </linearGradient>
          <linearGradient id="circuit-mid" x2="1" y2="1">
            <stop stopColor="#2776a8" stopOpacity=".72" />
            <stop offset=".7" stopColor="#173858" stopOpacity=".94" />
            <stop offset="1" stopColor="#102b42" />
          </linearGradient>
          <linearGradient id="circuit-sea" x2=".85" y2="1">
            <stop stopColor="#508798" stopOpacity=".84" />
            <stop offset=".52" stopColor="#256760" stopOpacity=".89" />
            <stop offset="1" stopColor="#10404a" stopOpacity=".95" />
          </linearGradient>
          <filter id="circuit-haze" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4.8" />
          </filter>
        </defs>

        <Layer y={319}>{guide}</Layer>

        <g stroke="#438798" fill="none" strokeWidth={1.15} opacity={0.9}>
          {range(6).map((i) => (
            <path
              key={i}
              d={`M${27 + i * 28} ${143 - i * 14}l${27 + i * 4} -14v-34l62 -30M${573 - i * 28} ${365 + i * 14}l-27 14v34l-62 30`}
              opacity={0.58}
            />
          ))}
        </g>

        <Pane y={373} gradient="ocean" edge="#75aee6">
          {processor}
        </Pane>

        {range(2).map((i) => (
          <g key={i} transform={`translate(0,${i * 111})`} stroke="#78d8e1" fill="none">
            <path
              d="M102 144v112 M498 144v112M300 235v112M190 190v112M410 190v112"
              opacity={0.66}
              strokeDasharray="4 6"
            />
            <path
              d="M102 144v112M498 144v112M300 235v112"
              className="pulse"
              stroke="#9cffdf"
              strokeWidth={3}
            />
          </g>
        ))}

        <Pane y={262} gradient="mid" edge="#77c7ea">
          {modules}
        </Pane>
        <Pane y={151} gradient="sea" edge="#8ffbe2">
          {browser}
        </Pane>

        {[false, true].map((mirrored) => (
          <g
            key={String(mirrored)}
            transform={mirrored ? "translate(600,0) scale(-1,1)" : undefined}
          >
            <g stroke="#66d7b9" fill="none" strokeWidth={1.6}>
              <path d="M94 157 51 135V89" />
              <circle cx={51} cy={85} r={3} />
              <path d="M95 271 49 248V211L15 194" />
              <circle cx={12} cy={193} r={3} />
              <path d="M95 380 50 402v61" />
              <circle cx={50} cy={467} r={3} />
            </g>
            <g stroke="#aaffec" strokeWidth={2.8} fill="none" className="pulse">
              <path d={SIDE_TRACES} />
            </g>
          </g>
        ))}
      </svg>
    </figure>
  );
}
