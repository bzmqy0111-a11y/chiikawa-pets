import { FULL_ROWS, type FullKeyDef } from "./keymaps";

type Point = [number, number];
type Quad = [Point, Point, Point, Point];

export interface KeyGeom extends FullKeyDef {
  cx: number;
  cy: number;
  dTop: string;
  dLip: string;
  dDown: string;
}

export interface KeyboardGeometry {
  dCase: string;
  dCaseSide: string;
  keys: KeyGeom[];
  byId: Record<string, KeyGeom>;
}

function bilerp(quad: Quad, u: number, v: number): Point {
  const [tl, tr, br, bl] = quad;
  const tx = tl[0] + (tr[0] - tl[0]) * u;
  const ty = tl[1] + (tr[1] - tl[1]) * u;
  const bx = bl[0] + (br[0] - bl[0]) * u;
  const by = bl[1] + (br[1] - bl[1]) * u;
  return [tx + (bx - tx) * v, ty + (by - ty) * v];
}

function roundedPolyPath(pts: Point[], r: number): string {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const l1 = Math.hypot(v1x, v1y) || 1;
    const l2 = Math.hypot(v2x, v2y) || 1;
    const rad = Math.min(r, l1 * 0.35, l2 * 0.35);
    const p1x = curr[0] + (v1x / l1) * rad;
    const p1y = curr[1] + (v1y / l1) * rad;
    const p2x = curr[0] + (v2x / l2) * rad;
    const p2y = curr[1] + (v2y / l2) * rad;
    d +=
      (i === 0 ? `M${p1x.toFixed(1)},${p1y.toFixed(1)}` : `L${p1x.toFixed(1)},${p1y.toFixed(1)}`) +
      `Q${curr[0].toFixed(1)},${curr[1].toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`;
  }
  return `${d}Z`;
}

export function buildKeyboardGeometry(quad: Quad): KeyboardGeometry {
  const padU = 0.028;
  const padV = 0.075;
  const casePts: Point[] = [
    bilerp(quad, -padU, -padV),
    bilerp(quad, 1 + padU, -padV),
    bilerp(quad, 1 + padU, 1 + padV),
    bilerp(quad, -padU, 1 + padV),
  ];
  const caseSidePts: Point[] = casePts.map(([x, y]) => [x, y + 5.5]);

  const keys: KeyGeom[] = [];
  const byId: Record<string, KeyGeom> = {};
  const nrows = FULL_ROWS.length;

  for (let r = 0; r < nrows; r++) {
    const row = FULL_ROWS[r];
    const totalW = row.reduce((acc, k) => acc + k.w, 0);
    let uCur = 0;
    const v0 = (r + 0.09) / nrows;
    const v1 = (r + 0.91) / nrows;
    for (const k of row) {
      const u0 = (uCur + 0.08) / totalW;
      const u1 = (uCur + k.w - 0.08) / totalW;
      uCur += k.w;
      const pts: Point[] = [
        bilerp(quad, u0, v0),
        bilerp(quad, u1, v0),
        bilerp(quad, u1, v1),
        bilerp(quad, u0, v1),
      ];
      const lipPts: Point[] = pts.map(([x, y]) => [x, y + 2.4]);
      const downPts: Point[] = pts.map(([x, y]) => [x, y + 2.0]);
      const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4;
      const cy = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4;
      const item: KeyGeom = {
        ...k,
        cx,
        cy,
        dTop: roundedPolyPath(pts, 2.4),
        dLip: roundedPolyPath(lipPts, 2.4),
        dDown: roundedPolyPath(downPts, 2.4),
      };
      keys.push(item);
      byId[k.id] = item;
    }
  }

  return {
    dCase: roundedPolyPath(casePts, 9),
    dCaseSide: roundedPolyPath(caseSidePts, 9),
    keys,
    byId,
  };
}

export function buildPawSvgPath(
  shoulder: [number, number, number],
  target: Point,
): { openStroke: string; closedFill: string } {
  const [sx, sy, hw] = shoulder;
  const [tx, ty] = target;
  const dx = tx - sx;
  const dy = ty - sy;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const tipR = 11.5;

  const pL: Point = [sx - hw, sy];
  const pR: Point = [sx + hw, sy];
  const sideA: Point = [tx + nx * tipR, ty + ny * tipR];
  const sideB: Point = [tx - nx * tipR, ty - ny * tipR];
  const dLA = Math.hypot(sideA[0] - pL[0], sideA[1] - pL[1]) + Math.hypot(sideB[0] - pR[0], sideB[1] - pR[1]);
  const dLB = Math.hypot(sideB[0] - pL[0], sideB[1] - pL[1]) + Math.hypot(sideA[0] - pR[0], sideA[1] - pR[1]);
  const tL = dLA <= dLB ? sideA : sideB;
  const tR = dLA <= dLB ? sideB : sideA;
  const tipApex: Point = [tx + ux * (tipR * 1.12), ty + uy * (tipR * 1.12)];
  const cL: Point = [(pL[0] + tL[0]) * 0.5 + dx * 0.04, (pL[1] + tL[1]) * 0.5 + 8];
  const cR: Point = [(pR[0] + tR[0]) * 0.5 + dx * 0.04, (pR[1] + tR[1]) * 0.5 + 8];

  const openStroke =
    `M${pL[0].toFixed(1)},${pL[1].toFixed(1)} ` +
    `Q${cL[0].toFixed(1)},${cL[1].toFixed(1)} ${tL[0].toFixed(1)},${tL[1].toFixed(1)} ` +
    `Q${tipApex[0].toFixed(1)},${tipApex[1].toFixed(1)} ${tR[0].toFixed(1)},${tR[1].toFixed(1)} ` +
    `Q${cR[0].toFixed(1)},${cR[1].toFixed(1)} ${pR[0].toFixed(1)},${pR[1].toFixed(1)}`;
  return { openStroke, closedFill: `${openStroke} Z` };
}
