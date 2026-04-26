function hexToRgb(h: string) {
  return {
    r: parseInt(h.slice(1, 3), 16),
    g: parseInt(h.slice(3, 5), 16),
    b: parseInt(h.slice(5, 7), 16)
  };
}

function lch(c: number, p: number) {
  return Math.min(255, Math.round(c + (255 - c) * p / 100));
}

export function generateColorVariants(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  return {
    light: `rgb(${lch(r, 20)},${lch(g, 20)},${lch(b, 20)})`,
    pale: `rgb(${lch(r, 75)},${lch(g, 75)},${lch(b, 75)})`
  };
}

export function applyThemeColor(hex: string) {
  if (typeof window === 'undefined') return;
  const { light, pale } = generateColorVariants(hex);
  const root = document.documentElement;
  root.style.setProperty('--gold', hex);
  root.style.setProperty('--gold-light', light);
  root.style.setProperty('--gold-pale', pale);
}

export function formatCFA(amount: number) {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
}
