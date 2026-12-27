// Measures of a screenshot, on a small copy of 40 × 80 pixels. The collection
// script (scripts/collect-store-screenshots.mjs, run by Node without a build)
// and the screenshot report in the browser both use this file, so their numbers
// can be compared. Keep it free of imports that Node cannot resolve.
import type { ColorName } from "~/lib/store-gallery";

export const GRID_W = 40;
export const GRID_H = 80;

export type Rgb = readonly [number, number, number];
// RGB bytes of the small copy, row by row.
export type Grid = Uint8Array;

const pixel = (grid: Grid, x: number, y: number): Rgb => {
  const i = (y * GRID_W + x) * 3;
  return [grid[i], grid[i + 1], grid[i + 2]];
};

// Background color: the most common color group along the picture's top, left and
// right edges (the store screenshot's canvas, not the app screen inside it).
export function background(grid: Grid): Rgb {
  const groups = new Map<string, { n: number; sum: [number, number, number] }>();
  for (let y = 0; y < GRID_H; y++) {
    for (let x = 0; x < GRID_W; x++) {
      if (y >= 6 && x >= 3 && x < GRID_W - 3) continue;
      const p = pixel(grid, x, y);
      const key = p.map((v) => v >> 5).join();
      const group = groups.get(key) ?? { n: 0, sum: [0, 0, 0] };
      group.n++;
      p.forEach((v, c) => (group.sum[c] += v));
      groups.set(key, group);
    }
  }
  const top = [...groups.values()].sort((a, b) => b.n - a.n)[0];
  return [Math.round(top.sum[0] / top.n), Math.round(top.sum[1] / top.n), Math.round(top.sum[2] / top.n)];
}

export function colorName([r, g, b]: Rgb): ColorName {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const light = (max + min) / 510;
  const chroma = max - min;
  if (light > 0.9 && chroma < 40) return "white";
  if (light < 0.13) return "black";
  if (chroma < 26) return light > 0.75 ? "white" : light < 0.25 ? "black" : "gray";
  let hue = max === r ? ((g - b) / chroma) % 6 : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4;
  hue = (hue * 60 + 360) % 360;
  if (hue < 15 || hue >= 345) return "red";
  if (hue < 42) return "orange";
  if (hue < 68) return "yellow";
  if (hue < 160) return "green";
  if (hue < 195) return "teal";
  if (hue < 250) return "blue";
  if (hue < 290) return "purple";
  return "pink";
}

export const luminance = ([r, g, b]: Rgb) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
export const hex = (rgb: Rgb) => rgb.map((v) => v.toString(16).padStart(2, "0")).join("");

const column = (grid: Grid, x: number) => Array.from({ length: GRID_H }, (_, y) => pixel(grid, x, y));
const difference = (a: readonly Rgb[], b: readonly Rgb[]) =>
  a.reduce((sum, p, i) => sum + Math.abs(p[0] - b[i][0]) + Math.abs(p[1] - b[i][1]) + Math.abs(p[2] - b[i][2]), 0) /
  (a.length * 3);

// Two neighbours are connected when the picture continues across the gap: the
// right edge of one matches the left edge of the next, but the edges themselves
// differ from each other (a plain or repeated background matches everywhere).
export function connectedPairs(grids: readonly Grid[]): number {
  let pairs = 0;
  for (let i = 0; i + 1 < grids.length; i++) {
    const right = column(grids[i], GRID_W - 1);
    const next = column(grids[i + 1], 0);
    const across = difference(right, next);
    const repeated = Math.min(
      difference(right, column(grids[i + 1], GRID_W - 1)),
      difference(column(grids[i], 0), next),
    );
    if (across < 11 && repeated > 24 && repeated > across * 3) pairs++;
  }
  return pairs;
}

// Pairs of pictures that are almost the same, as 1-based positions.
export function samePictures(grids: readonly Grid[]): [number, number][] {
  const pairs: [number, number][] = [];
  for (let a = 0; a < grids.length; a++) {
    for (let b = a + 1; b < grids.length; b++) {
      let sum = 0;
      for (let i = 0; i < grids[a].length; i++) sum += Math.abs(grids[a][i] - grids[b][i]);
      if (sum / grids[a].length < 4) pairs.push([a + 1, b + 1]);
    }
  }
  return pairs;
}
