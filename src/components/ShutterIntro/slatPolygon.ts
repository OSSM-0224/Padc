/**
 * Pure geometry helper that generates a CSS `polygon(...)` string for a slanted shutter slat.
 *
 * Base slat shape in percentage coordinates:
 *   polygon(0 0, 30% 0, 29% 100%, 0 100%)
 *
 * Because CSS `border-radius` does not round vertices clipped by `clip-path`,
 * we compute true circular fillet arcs (12 points per corner) for the two bottom
 * corners: bottom-right (0.29 * boxWidth, height) and bottom-left (0, height).
 */

interface Point {
  x: number;
  y: number;
}

function sub(a: Point, b: Point): Point {
  return { x: a.x - b.x, y: a.y - b.y };
}

function add(a: Point, b: Point): Point {
  return { x: a.x + b.x, y: a.y + b.y };
}

function scale(v: Point, s: number): Point {
  return { x: v.x * s, y: v.y * s };
}

function len(v: Point): number {
  return Math.hypot(v.x, v.y);
}

function unit(v: Point): Point {
  const l = len(v);
  return l > 1e-6 ? { x: v.x / l, y: v.y / l } : { x: 0, y: 0 };
}

function dot(a: Point, b: Point): number {
  return a.x * b.x + a.y * b.y;
}

/**
 * Computes `steps` points along a circular fillet at vertex `P` between neighbors `A` (incoming) and `C` (outgoing).
 */
function computeFilletArc(
  A: Point,
  P: Point,
  C: Point,
  radius: number,
  steps = 12
): Point[] {
  if (radius <= 0.5) {
    return [P];
  }

  const vecA = sub(A, P);
  const vecC = sub(C, P);
  const lenA = len(vecA);
  const lenC = len(vecC);

  if (lenA < 1 || lenC < 1) {
    return [P];
  }

  const u = unit(vecA);
  const v = unit(vecC);

  const cosTheta = Math.max(-1, Math.min(1, dot(u, v)));
  const theta = Math.acos(cosTheta);

  if (theta <= 1e-3 || Math.abs(Math.PI - theta) <= 1e-3) {
    return [P];
  }

  const halfTheta = theta / 2;
  const tanHalf = Math.tan(halfTheta);
  const sinHalf = Math.sin(halfTheta);

  // Clamp radius so tangent distance never exceeds 45% of either adjacent segment
  const maxTangentDist = Math.min(lenA, lenC) * 0.45;
  const unclampedD = radius / tanHalf;
  const d = Math.min(unclampedD, maxTangentDist);
  const effectiveR = d * tanHalf;

  // Tangent points on the A side and C side
  const tangentA = add(P, scale(u, d));
  const tangentC = add(P, scale(v, d));

  // Bisector unit vector and arc center
  const bisector = unit(add(u, v));
  const centerDist = effectiveR / sinHalf;
  const center = add(P, scale(bisector, centerDist));

  const startAngle = Math.atan2(tangentA.y - center.y, tangentA.x - center.x);
  const endAngle = Math.atan2(tangentC.y - center.y, tangentC.x - center.x);

  // Shortest signed angular sweep from startAngle to endAngle
  let deltaAngle = endAngle - startAngle;
  while (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
  while (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;

  const arcPoints: Point[] = [];
  for (let i = 0; i < steps; i++) {
    const t = steps === 1 ? 0.5 : i / (steps - 1);
    const angle = startAngle + deltaAngle * t;
    arcPoints.push({
      x: center.x + Math.cos(angle) * effectiveR,
      y: center.y + Math.sin(angle) * effectiveR,
    });
  }

  return arcPoints;
}

export function slatPolygon(
  boxWidth: number,
  height: number,
  radius = 22
): string {
  const B = Math.max(10, boxWidth);
  const H = Math.max(10, height);
  const r = Math.max(0, radius);

  const topLeft: Point = { x: 0, y: 0 };
  const topRight: Point = { x: 0.3 * B, y: 0 };
  const bottomRight: Point = { x: 0.29 * B, y: H };
  const bottomLeft: Point = { x: 0, y: H };

  // 12-point fillet arc for bottom-right corner (between topRight and bottomLeft)
  const brArc = computeFilletArc(topRight, bottomRight, bottomLeft, r, 12);

  // 12-point fillet arc for bottom-left corner (between bottomRight and topLeft)
  const blArc = computeFilletArc(bottomRight, bottomLeft, topLeft, r, 12);

  const allPoints: Point[] = [topLeft, topRight, ...brArc, ...blArc];

  const coordPairs = allPoints.map(
    (pt) => `${pt.x.toFixed(2)}px ${pt.y.toFixed(2)}px`
  );

  return `polygon(${coordPairs.join(', ')})`;
}
