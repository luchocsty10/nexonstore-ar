import type { CSSProperties } from "react";

// Guirnalda con la cuerda combada y focos que cambian de color.
const sags = [40, 56, 44, 56, 40, 56], per = 6, W = 1200;
const seg = W / sags.length;

const swags = sags.map((sag, s) => {
  const x0 = s * seg, x1 = x0 + seg, cx = (x0 + x1) / 2, cy = 6 + 2 * sag;
  const bulbs = Array.from({ length: per }, (_, j) => {
    const t = (j + 0.5) / per, u = 1 - t;
    return {
      x: u * u * x0 + 2 * u * t * cx + t * t * x1,
      y: u * u * 6 + 2 * u * t * cy + t * t * 6,
      r: (Math.atan2(2 * u * (cy - 6) + 2 * t * (6 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx)) * 90) / Math.PI,
      i: s * per + j,
    };
  });
  return { d: `M${x0} 6 Q${cx} ${cy} ${x1} 6`, bulbs };
});

export default function Garland() {
  return (
    <svg className="garland" viewBox="0 0 1200 84" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {swags.map((s) => <path key={s.d} d={s.d} fill="none" stroke="#1d5a3a" strokeWidth="2.2" />)}
      {swags.flatMap((s) => s.bulbs).map((b) => (
        <g key={b.i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.r.toFixed(1)})`} style={{ "--i": b.i } as CSSProperties}>
          <circle className="bulb glow" cx="0" cy="18" r="15" fill="#ffc84a" />
          <rect x="-3" y="0" width="6" height="8" rx="1" fill="#1b1b1b" />
          <path className="bulb" fill="#ffc84a" d="M-3 8C-9 14-8 26 0 28C8 26 9 14 3 8Z" />
          <ellipse cx="-2.5" cy="15" rx="1.6" ry="4" fill="#fff" opacity=".45" />
        </g>
      ))}
    </svg>
  );
}
