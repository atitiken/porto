export const THEME_STORAGE_KEY = "aeriel-term-theme";

export const THEMES = {
  carbon: {
    id: "carbon",
    label: "Carbon Amber",
    badge: "carbon",
    vars: {
      "--term-bg": "9 9 11",
      "--term-surface": "12 12 14",
      "--term-elevated": "20 20 23",
      "--term-border": "38 38 38",
      "--term-border-control": "99 99 110",
      "--term-active": "229 192 123",
      "--term-secondary": "135 175 135",
      "--term-warn": "215 135 95",
      "--term-text": "212 212 216",
      "--term-muted": "144 144 156",
    },
    ansiPalette: ["#18181b", "#d7875f", "#87af87", "#e5c07b", "#63636e", "#90909c", "#d4d4d8", "#fafafa"],
  },
  mono: {
    id: "mono",
    label: "Monochrome Void",
    badge: "mono",
    vars: {
      "--term-bg": "5 5 5",
      "--term-surface": "10 10 10",
      "--term-elevated": "20 20 20",
      "--term-border": "36 36 36",
      "--term-border-control": "96 96 96",
      "--term-active": "250 250 250",
      "--term-secondary": "161 161 170",
      "--term-warn": "212 212 216",
      "--term-text": "228 228 231",
      "--term-muted": "144 144 156",
    },
    ansiPalette: ["#141414", "#52525b", "#71717a", "#90909c", "#a1a1aa", "#d4d4d8", "#e4e4e7", "#fafafa"],
  },
  tty: {
    id: "tty",
    label: "TTY Phosphor",
    badge: "tty",
    vars: {
      "--term-bg": "4 7 4",
      "--term-surface": "7 11 7",
      "--term-elevated": "12 20 12",
      "--term-border": "27 46 27",
      "--term-border-control": "65 111 77",
      "--term-active": "74 222 128",
      "--term-secondary": "134 239 172",
      "--term-warn": "234 179 8",
      "--term-text": "209 250 229",
      "--term-muted": "102 158 118",
    },
    ansiPalette: ["#0c140c", "#1b2e1b", "#416f4d", "#669e76", "#4ade80", "#86efac", "#d1fae5", "#eab308"],
  },
};

export const THEME_ORDER = ["carbon", "mono", "tty"];

export function getInitialThemeId() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES[saved]) return saved;
  } catch {
    // ignore storage access restrictions
  }
  return "carbon";
}
