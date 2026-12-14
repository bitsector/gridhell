// Small math helpers shared everywhere.
export const rand = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
