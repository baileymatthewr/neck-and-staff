import { DOUBLE_INLAYS, SINGLE_INLAYS } from "@/lib/music";
import { NECK_FRETS, fractionAtFret, nodes } from "@/lib/harmonics";
import { NECK, NECK_BODY, FRET_LINE } from "@/lib/palette";

const W = 820;
const NUT_X = 54;
const BRIDGE_X = 790;
const LEN = BRIDGE_X - NUT_X;
const CY = 92;
const AMP = 34;
const NECK_TOP = 58;
const NECK_BOTTOM = 126;
const H = 176;

/** Rounded so the server and the browser draw exactly the same numbers. */
const r2 = (v: number) => Math.round(v * 100) / 100;
const xAt = (frac: number) => r2(NUT_X + frac * LEN);
const midFret = (f: number) => r2((xAt(fractionAtFret(f - 1)) + xAt(fractionAtFret(f))) / 2);

/** Points of the string shape for n loops, with the swing at `swing` (−1…1). */
function wavePath(n: number, swing: number, amp = AMP): string {
  const pts: string[] = [];
  const steps = 240;
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    const y = CY - amp * Math.sin(n * Math.PI * x) * swing;
    pts.push(`${i === 0 ? "M" : "L"}${(NUT_X + x * LEN).toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join("");
}

/**
 * One string drawn to scale from nut to bridge, with the frets where they really fall, swinging
 * in n loops. Nodes are marked; the ones you can touch to sound this harmonic are in colour.
 */
export default function StringWave({ n, swing, onPickNode }: { n: number; swing: number; onPickNode?: (gives: number) => void }) {
  const ns = nodes(n);
  const fretXs = Array.from({ length: NECK_FRETS }, (_, i) => xAt(fractionAtFret(i + 1)));
  const neckEnd = fretXs[NECK_FRETS - 1];
  const labelled: number[] = [];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="hs-wave" role="img" aria-label={`A string vibrating in ${n} loop${n > 1 ? "s" : ""}, with ${n - 1} still point${n === 2 ? "" : "s"} between the nut and the bridge`}>
      {/* Neck and body */}
      <rect x={NUT_X} y={NECK_TOP} width={neckEnd - NUT_X} height={NECK_BOTTOM - NECK_TOP} fill={NECK} />
      <rect x={neckEnd} y={NECK_TOP} width={BRIDGE_X - neckEnd} height={NECK_BOTTOM - NECK_TOP} fill={NECK_BODY} />
      <text x={r2((neckEnd + BRIDGE_X) / 2)} y={NECK_BOTTOM - 6} textAnchor="middle" className="hs-small hs-dim">
        over the body
      </text>
      {Array.from({ length: NECK_FRETS }, (_, i) => i + 1).map((f) => {
        const mid = midFret(f);
        const ys = DOUBLE_INLAYS.has(f) ? [NECK_TOP + 14, NECK_BOTTOM - 14] : SINGLE_INLAYS.has(f) ? [(NECK_TOP + NECK_BOTTOM) / 2 + 18] : [];
        return ys.map((y) => <circle key={`${f}-${y}`} cx={mid} cy={y} r={3} fill="#1a1a1a" fillOpacity={0.14} />);
      })}
      {fretXs.map((x, i) => (
        <line key={i} x1={x} y1={NECK_TOP} x2={x} y2={NECK_BOTTOM} stroke={FRET_LINE} strokeWidth={1.2} />
      ))}
      {[3, 5, 7, 9, 12, 15, 17, 19, 21, 24].map((f) => (
        <text key={f} x={midFret(f)} y={NECK_BOTTOM + 14} textAnchor="middle" className="hs-small hs-dim">
          {f}
        </text>
      ))}
      {/* Nut and bridge: the two hands that hold the rope */}
      <rect x={NUT_X - 5} y={NECK_TOP - 4} width={6} height={NECK_BOTTOM - NECK_TOP + 8} fill="#1a1a1a" />
      <rect x={BRIDGE_X - 1} y={NECK_TOP - 4} width={7} height={NECK_BOTTOM - NECK_TOP + 8} fill="#1a1a1a" />
      <text x={NUT_X - 2} y={NECK_BOTTOM + 30} textAnchor="middle" className="hs-small">
        nut
      </text>
      <text x={BRIDGE_X + 2} y={NECK_BOTTOM + 30} textAnchor="middle" className="hs-small">
        bridge
      </text>

      {/* The swing's outline, then the string itself */}
      {n > 0 && (
        <>
          <path d={wavePath(n, 1)} fill="none" stroke="var(--accent)" strokeOpacity={0.18} strokeWidth={1.2} />
          <path d={wavePath(n, -1)} fill="none" stroke="var(--accent)" strokeOpacity={0.18} strokeWidth={1.2} />
        </>
      )}
      <path d={wavePath(n, swing)} fill="none" stroke="var(--accent)" strokeWidth={2.4} strokeLinecap="round" />

      {/* Nodes */}
      {ns.map((nd) => {
        const x = xAt(nd.x);
        let label: string | null = null;
        if (nd.playable && !nd.overBody && labelled.every((lx) => Math.abs(lx - x) > 26)) {
          labelled.push(x);
          label = Math.abs(nd.fret - Math.round(nd.fret)) < 0.08 ? String(Math.round(nd.fret)) : nd.fret.toFixed(1);
        }
        return (
          <g key={nd.k} className={onPickNode ? "hs-node" : undefined} onClick={onPickNode ? () => onPickNode(nd.gives) : undefined}>
            <title>
              {nd.playable
                ? `${nd.k}/${n} of the way along: touch here to sound harmonic ${n}`
                : `${nd.k}/${n} = ${nd.k / (n / nd.gives)}/${nd.gives}: touching here sounds harmonic ${nd.gives}`}
            </title>
            <circle cx={x} cy={CY} r={9} fill="transparent" />
            <circle cx={x} cy={CY} r={nd.playable ? 5 : 3.5} fill={nd.playable ? "#1a1a1a" : "#ffffff"} stroke="#1a1a1a" strokeWidth={1.4} />
            {label && (
              <text x={x} y={NECK_TOP - 9} textAnchor="middle" className="hs-small hs-strong">
                {label}
              </text>
            )}
          </g>
        );
      })}
      <circle cx={NUT_X} cy={CY} r={5} fill="#1a1a1a" />
      <circle cx={BRIDGE_X} cy={CY} r={5} fill="#1a1a1a" />
    </svg>
  );
}

/** A small, still jump rope for the analogy: hands at the ends, a friend's hand at each node. */
export function RopeFigure({ n, caption }: { n: number; caption: string }) {
  const w = 220;
  const h = 96;
  const left = 22;
  const right = w - 22;
  const cy = 44;
  const amp = 26;
  const path = (swing: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const x = i / 120;
      pts.push(`${i === 0 ? "M" : "L"}${(left + x * (right - left)).toFixed(1)} ${(cy - amp * Math.sin(n * Math.PI * x) * swing).toFixed(1)}`);
    }
    return pts.join("");
  };
  const friends = Array.from({ length: n - 1 }, (_, i) => left + ((i + 1) / n) * (right - left));
  return (
    <figure className="hs-rope">
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={caption}>
        <path d={path(1)} fill="none" stroke="var(--accent)" strokeWidth={2} />
        <path d={path(-1)} fill="none" stroke="var(--accent)" strokeOpacity={0.3} strokeWidth={1.4} strokeDasharray="3 3" />
        {[left, right].map((x) => (
          <circle key={x} cx={x} cy={cy} r={7} fill="#1a1a1a" />
        ))}
        {friends.map((x) => (
          <circle key={x} cx={x} cy={cy} r={5.5} fill="#ffffff" stroke="#1a1a1a" strokeWidth={2} />
        ))}
        <text x={w / 2} y={h - 6} textAnchor="middle" className="hs-small hs-dim">
          {n} loop{n > 1 ? "s" : ""} · {n}× as fast
        </text>
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
