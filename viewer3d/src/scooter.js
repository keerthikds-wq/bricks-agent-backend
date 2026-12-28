// A family scooter on its stand. The front wheel points at +z. No maker's badge.
import { block, turned, bar } from "./kit.js";

const BODY = ["#8f2f1d", "#e9e9e5", "#2d4a68", "#3a3f46"];

export function scooter(K, { d, x = 0, z = 0 }) {
  const h = d / 2, R = 0.72, body = BODY[Math.abs(Math.round(x * 5 + z * 11)) % BODY.length], DARK = "#17181a", STEEL = "#aeb3b8";
  for (const zc of [h - R, -h + R + 0.25]) {
    K.add("dark", DARK, turned([[0.42, -0.15], [0.64, -0.15], [R, -0.07], [R, 0.07], [0.64, 0.15], [0.42, 0.15]], 24), 0, R, zc, 0, 0, 90);
    K.add("paint", STEEL, turned([[0.44, -0.08], [0.44, 0.08], [0, 0.1]], 18), 0, R, zc, 0, 0, 90);
    K.add("paint", STEEL, turned([[0.44, -0.08], [0.44, 0.08], [0, 0.1]], 18), 0, R, zc, 0, 0, -90);
  }
  // the front: mudguard, fork, the leg shield leaning back to the handlebar
  K.add("paint", body, block(0.46, 0.3, 1.25, 0.14, 3), 0, 1.5, h - R + 0.02, 6);
  K.add("dark", DARK, bar([0, R, h - R], [0, 2.6, h - 1.25], 0.09, 0.09, 8));
  K.add("paint", body, block(1.25, 1.75, 0.2, 0.1, 3), 0, 1.95, h - 1.2, -14);
  K.add("paint", body, block(0.75, 0.5, 0.55, 0.16, 3), 0, 3.0, h - 1.38, -14);
  K.add("ceramic", "#eef2f4", block(0.42, 0.26, 0.1, 0.05, 2), 0, 3.02, h - 1.08, -14);
  for (const s of [-1, 1]) {
    K.add("dark", DARK, bar([s * 0.25, 3.15, h - 1.45], [s * 1.02, 3.22, h - 1.66], 0.055, 0.075, 8));
    K.add("dark", DARK, bar([s * 0.62, 3.2, h - 1.5], [s * 0.8, 3.72, h - 1.45], 0.025, 0.025, 6));
    K.add("dark", DARK, block(0.34, 0.24, 0.06, 0.03, 2), s * 0.84, 3.78, h - 1.45);
  }
  // the footboard, the body over the back wheel, the seat
  K.add("dark", DARK, block(0.95, 0.16, 1.5, 0.05), 0, 1.02, 0.42);
  K.add("paint", body, block(1.02, 1.05, 2.5, 0.3, 4), 0, 1.72, -h + 1.62, 5);
  K.add("dark", DARK, block(0.86, 0.3, 2.35, 0.14, 4), 0, 2.4, -h + 1.72, 3);
  K.add("paint", STEEL, bar([-0.36, 2.5, -h + 0.42], [0.36, 2.5, -h + 0.42], 0.05, 0.05, 8));
  K.add("paint", "#8d1713", block(0.5, 0.22, 0.1, 0.05, 2), 0, 1.98, -h + 0.36);
  K.add("ceramic", "#f4f4ef", block(0.62, 0.32, 0.04, 0.015), 0, 1.42, -h + 0.3);
  K.add("dark", DARK, bar([0.4, 0.85, -0.2], [0.62, 0.03, -0.35], 0.045, 0.045, 6)); K.add("dark", DARK, bar([-0.4, 0.85, -0.2], [-0.62, 0.03, -0.35], 0.045, 0.045, 6));
  K.add("dark", "#22262a", bar([0.48, 0.8, 0.1], [0.5, 0.95, -h + 0.5], 0.09, 0.13, 10));
}
