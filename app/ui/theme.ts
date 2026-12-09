import { css } from 'remix/component'

/*
 * Single source of truth for the site's colors.
 * - Edit `palette` to change the raw brand colors.
 * - Edit `light` / `dark` to change which palette color each semantic token uses.
 * - Components should only use `color.*`, never literal colors.
 */
export const palette = {
  gray: '#111827',
  green: '#2C4431',
  teal: '#234258',
  purple: '#2E1537',
  cream: '#F8E8C9',
  periwinkle: '#86A1EA',
  sage: '#D2E2BB',
  // Functional colors; none of the brand colors reads as a warning.
  red: '#b42318',
  redLight: '#f97066',
  amber: '#b54708',
  white: '#ffffff',
}

const mix = (a: string, pct: number, b: string) => `color-mix(in srgb, ${a} ${pct}%, ${b})`

const light = {
  bg: palette.gray,
  surface: mix(palette.cream, 45, palette.white),
  surfaceMuted: palette.cream,
  border: mix(palette.green, 22, 'transparent'),
  borderStrong: mix(palette.green, 45, 'transparent'),
  text: palette.purple,
  textMuted: mix(palette.teal, 85, palette.cream),
  textOnPrimary: palette.purple,
  primary: palette.cream,
  primaryHover: palette.periwinkle,
  primaryBorder: palette.teal,
  link: palette.teal,
  accent: palette.periwinkle,
  focusRing: palette.teal,
  danger: palette.red,
  textOnDanger: palette.white,
  dangerHover: mix(palette.red, 85, '#000'),
  success: palette.green,
  warning: palette.amber,
  sidebarBg: mix(palette.gray, 80, 'transparent'),
  sidebarText: palette.sage,
  sidebarTextActive: palette.cream,
  sidebarHover: mix(palette.cream, 10, 'transparent'),
  overlay: mix(palette.purple, 80, 'transparent'),
}

const dark: typeof light = {
  ...light,
  bg:  palette.gray,
  surface: mix(palette.teal, 60, palette.purple),
  surfaceMuted: mix(palette.teal, 85, '#000'),
  border: mix(palette.cream, 15, 'transparent'),
  borderStrong: mix(palette.cream, 30, 'transparent'),
  text: palette.cream,
  textMuted: palette.sage,
  textOnPrimary: palette.purple,
  primary: palette.cream,
  primaryHover: palette.periwinkle,
  primaryBorder: palette.cream,
  link: palette.periwinkle,
  accent: palette.periwinkle,
  focusRing: palette.periwinkle,
  danger: palette.redLight,
  textOnDanger: palette.purple,
  dangerHover: palette.red,
  success: palette.sage,
  warning: '#fdb022',
  sidebarBg: palette.gray,
}

type Token = keyof typeof light

const varName = (token: string) => `--color-${token.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}`

function toVars(tokens: typeof light) {
  return Object.fromEntries(Object.entries(tokens).map(([k, v]) => [varName(k), v]))
}

export const color = Object.fromEntries(
  Object.keys(light).map((k) => [k, `var(${varName(k)})`]),
) as Record<Token, string>

export const themeVars = css({
  ...toVars(light),
  '@media (prefers-color-scheme: dark)': toVars(dark),
})
