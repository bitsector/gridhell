// Shared constants, options, and live game state. Everything imports from here.

export const TEST = new URLSearchParams(location.search).has("test");
export const CELL = 3, WALL_H = 4, EYE = 1.62, PLAYER_R = 0.38, PLAYER_H = 1.8;
export const WALL_CHARS = { "#": "brick", "%": "tech", "@": "stone", "&": "hell" };

// Map (set by level.js). MW/MH are read-only here; level.js keeps its own copy.
export let MAP = null;
export let MW = 0, MH = 0;
export function setMap(rows, w, h) { MAP = rows; MW = w; MH = h; }

export const DIFFS = [
  { dmg: 0.55, react: 1.3, name: "Easy" },
  { dmg: 1, react: 1, name: "Normal" },
  { dmg: 1.45, react: 0.8, name: "Hard" },
];
export const opts = { diff: 1, sens: 1, invert: false, tsens: 1, fov: 95, res: 0.5, vol: 0.6, full: true, music: 0.5, levelMode: "classic", size: 1 };
try { Object.assign(opts, JSON.parse(localStorage.getItem("gridhell-opts") || "{}")); } catch (e) { /* storage unavailable */ }

// Coarse-pointer touch devices get twin-thumb touch controls and never use pointer lock.
export const IS_MOBILE = ((window.matchMedia && matchMedia("(pointer: coarse)").matches) && "ontouchstart" in window) || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
if (IS_MOBILE && !localStorage.getItem("gridhell-opts")) opts.full = false;
