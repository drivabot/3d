// DrivaBot - drivabot.com
// Copy of drivabot.com's theme (web: src/theme.ts) by `pnpm sync:theme`: never edited here.

// Copied as is by the 3d viewer (its `pnpm sync:theme`): import nothing but @mantine/core.
import { createTheme, defaultVariantColorsResolver, type CSSVariablesResolver, type MantineTheme, type VariantColorsResolver } from '@mantine/core'

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** A theme color with transparency: every translucent color goes through it, never a raw rgba(). */
export function alpha(hex: string, opacity: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${opacity})`
}

// ─── Base colors ──────────────────────────────────────────────────────────────

export const WHITE  = '#FFFFFF'
export const BLACK  = '#000000'

export const GREEN  = '#00F080'
export const BLUE   = '#53A6FC'
export const YELLOW = '#FFD740'
export const RED    = '#FF5252'
export const CYAN   = '#00C2FF'
export const VIOLET = '#A78BFA'
export const ORANGE = '#FF6B35'
export const GREY   = '#6B7A99'

// ─── Text ─────────────────────────────────────────────────────────────────────

export const TEXT       = '#E2E8F0'
export const TEXT_DIM   = '#C8D4E8'
// Secondary text and icons, brightest first: a message, a hint, a label, a placeholder.
export const TEXT_BODY   = alpha(WHITE, 0.75)
export const TEXT_SUBTLE = alpha(WHITE, 0.55)
export const TEXT_SOFT   = alpha(WHITE, 0.40)
export const TEXT_MUTED  = alpha(WHITE, 0.30)
export const TEXT_FAINT  = alpha(WHITE, 0.20)
/** A value with nothing behind it (a stat while the robot is off). */
export const TEXT_OFF    = '#555555'

// ─── Backgrounds ──────────────────────────────────────────────────────────────

export const BG_PAGE    = '#080E18'
export const BG_SHELL   = '#0A1020'
export const BG_OVERLAY = '#0F1B2E'
export const BG_CARD    = alpha(WHITE, 0.03)
export const BG_CARD_HI = alpha(WHITE, 0.05)
export const BG_INPUT   = alpha(WHITE, 0.05)
/** A gray button, and its hover. */
export const BG_RAISED    = alpha(WHITE, 0.07)
export const BG_RAISED_HI = alpha(WHITE, 0.12)
/** Behind code and a blueprint: darker than the page. */
export const BG_DEEP    = '#05080F'

// ─── Borders ──────────────────────────────────────────────────────────────────

export const BORDER_DIM = alpha(WHITE, 0.08)
export const BORDER_SEP = alpha(WHITE, 0.10)

// ─── Surfaces ─────────────────────────────────────────────────────────────────

/** A block of the page (the landing's cards, the drive's video, controls, chat) and an item in a list. */
export const PANEL_RADIUS = 16
export const CARD_RADIUS  = 12

// ─── Semantic ─────────────────────────────────────────────────────────────────

export const BOTH_40 = alpha(BLUE, 0.40)  // stream + control both selected


// ─── Color functions ──────────────────────────────────────────────────────────

/** A measure's levels, best first: fine, shows, hampers the driving or the robot, act now. */
export const LEVELS = [GREEN, YELLOW, ORANGE, RED] as const

/** Where a measure enters each level past the first: ascending when lower is better, descending when higher is. */
export type Scale = readonly [number, number, number]

export const SCALES = {
  /** One leg (robot <-> server, server <-> viewer): half of an end-to-end budget. */
  legMs:   [50, 100, 150],
  /** Robot to viewer: under 100 ms a remote robot drives as if nearby. */
  totalMs: [100, 200, 300],
  /** A link's LQ (%), as a radio's. */
  lq:      [95, 85, 70],
  wifi:    [70, 50, 30],
  battery: [50, 25, 10],
  cpu:     [60, 80, 95],
  ram:     [60, 80, 90],
  /** A Pi 3A+ / 3B+ slows down a little from 60 °C, a lot from 80 °C. */
  socTemp: [60, 70, 80],
} as const satisfies Record<string, Scale>

/** A value's level on its scale, 0 (fine) to 3 (act now). */
export function level(scale: Scale, v: number): number {
  const higherIsBetter = scale[0] > scale[2]
  const i = scale.findIndex((limit) => (higherIsBetter ? v >= limit : v < limit))
  return i === -1 ? 3 : i
}

export function levelColor(scale: Scale, v: number): string {
  return LEVELS[level(scale, v)]
}

// ─── Mantine theme ────────────────────────────────────────────────────────────

const inputStyles = { background: BG_INPUT, border: `1px solid ${BORDER_SEP}`, color: TEXT }
const labelStyles = { color: TEXT_MUTED }
/** The list a Select or an Autocomplete opens. */
const comboboxStyles = { dropdown: { background: BG_OVERLAY, border: `1px solid ${BORDER_SEP}` }, option: { fontSize: 11 } }

/** The colors styles.css uses, as --vb-* variables: it holds no value of its own. */
export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    '--vb-bg-page':         BG_PAGE,
    '--vb-text':            TEXT,
    '--vb-text-dim':        TEXT_DIM,
    '--vb-scrollbar':       BORDER_SEP,
    '--vb-scrollbar-hover': alpha(CYAN, 0.30),
    '--vb-cta-glow':        alpha(CYAN, 0.35),
    '--vb-card-border-hover': alpha(CYAN, 0.30),
    '--vb-card-bg-hover':     alpha(CYAN, 0.04),
    '--vb-accent':            CYAN,
    '--vb-accent-soft':       alpha(CYAN, 0.35),
    '--vb-border-dim':        BORDER_DIM,
    '--vb-text-subtle':       TEXT_SUBTLE,
    '--vb-text-body':         TEXT_BODY,
  },
  light: {},
  // A disabled button or input: the same raised surface, faded (Mantine's is its dark[6], blue here).
  dark: {
    // Secondary text (c="dimmed"): the site's grey, not Mantine's blue-grey dark[2].
    '--mantine-color-dimmed':          TEXT_SUBTLE,
    '--mantine-color-disabled':        alpha(WHITE, 0.03),
    '--mantine-color-disabled-color':  TEXT_FAINT,
    '--mantine-color-disabled-border': BORDER_DIM,
  },
})

/** The palette's color behind each Mantine color name a button uses; gray has none: a raised surface. */
const BUTTON_COLORS: Record<string, string | null> = {
  cyan: CYAN, blue: BLUE, red: RED, orange: ORANGE, green: GREEN, teal: GREEN, yellow: YELLOW, violet: VIOLET, gray: null,
}

/**
 * Every button and action icon has the same shape whatever its color, each with a 1 px border: filled (the action)
 * is the color itself, light (any other) a tint of it, gray a raised surface. Mantine's own shades are not this
 * palette's (a dark teal for cyan, near black for gray).
 */
const variantColorResolver: VariantColorsResolver = (input) => {
  const name = input.color ?? 'cyan'
  const variant = input.variant === 'default' ? 'light' : input.variant
  if (!(name in BUTTON_COLORS) || (variant !== 'filled' && variant !== 'light')) return defaultVariantColorsResolver(input)
  const base = BUTTON_COLORS[name]
  if (base === null) return { background: BG_RAISED, hover: BG_RAISED_HI, color: TEXT_DIM, border: `1px solid ${BORDER_SEP}` }
  return variant === 'filled'
    ? { background: base, hover: alpha(base, 0.85), color: BG_PAGE, border: `1px solid ${base}` }
    : { background: alpha(base, 0.12), hover: alpha(base, 0.20), color: base, border: `1px solid ${alpha(base, 0.35)}` }
}

export const theme = createTheme({
  variantColorResolver,
  // Mantine's default cursor on buttons and action icons is `default`.
  cursorType: 'pointer',
  colors: {
    cyan: [
      '#E5FBFF', '#B8F4FF', '#85EBFF', '#47DFFF', '#00C2FF',
      '#00A8DB', '#008FB8', '#007495', '#005A73', '#004055',
    ],
    dark: [
      '#C8D4E8', '#A8B8D0', '#8898B8', '#677AA0', '#475C88',
      '#2D4060', '#1A2A45', '#0F1C30', '#09111E', '#04090F',
    ],
  },
  primaryColor: 'cyan',
  defaultRadius: 'md',
  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  components: {
    Modal: {
      defaultProps: { centered: true },
      styles: {
        content: { background: BG_OVERLAY, border: `1px solid ${BORDER_SEP}` },
        header:  { background: BG_OVERLAY },
      },
    },
    // Every input (TextInput, Select, Autocomplete, PinInput…) is an Input in an InputWrapper: styled once here, or one
    // left out keeps Mantine's dark[6], which this palette makes blue.
    Input: {
      styles: { input: inputStyles },
    },
    InputWrapper: {
      styles: { label: labelStyles },
    },
    TextInput: {
      styles: (_theme: MantineTheme, props: { variant?: string }) => ({
        input: props.variant === 'token' ? { fontFamily: 'monospace' } : {},
      }),
    },
    PasswordInput: {
      styles: { innerInput: { color: TEXT } },
    },
    // Commands, codes and keys, inline or as a block: an input's look; a block wraps anywhere (a key has no spaces).
    Code: {
      styles: {
        root: { background: BG_INPUT, color: TEXT, border: `1px solid ${BORDER_SEP}`, fontSize: 12, whiteSpace: 'pre-wrap', wordBreak: 'break-all' },
      },
    },
    // The surfaces of the app, the landing's cards: variant="panel" a block of the page (video, controls, chat),
    // "card" an item in a list (a robot, a visitor); a selection's colored border stays at the call site.
    // variant="choice": a card to click, one of several answers (the guided Add a robot)
    // A placeholder takes the corners of what it stands for: variant="panel" or "card", as the Paper it precedes.
    Skeleton: {
      vars: (_theme: MantineTheme, props: { variant?: string }) => ({
        root: props.variant === 'panel' ? { '--skeleton-radius': `${PANEL_RADIUS}px` }
          : props.variant === 'card'    ? { '--skeleton-radius': `${CARD_RADIUS}px` }
          : {},
      }),
    },
    Paper: {
      styles: (_theme: MantineTheme, props: { variant?: string }) => ({
        root: props.variant === 'panel' ? { background: BG_CARD, border: `1px solid ${BORDER_DIM}`, borderRadius: PANEL_RADIUS }
          : props.variant === 'card'   ? { background: BG_CARD, border: `1px solid ${BORDER_DIM}`, borderRadius: CARD_RADIUS }
          : props.variant === 'choice'
          ? { background: BG_CARD_HI, border: `1px solid ${BORDER_SEP}`, color: TEXT, textAlign: 'left' as const, cursor: 'pointer', width: '100%' }
          : {},
      }),
    },
    // Explanations in a form: a quiet box, not a colored warning.
    Alert: {
      styles: {
        root:    { background: BG_CARD_HI, border: `1px solid ${BORDER_DIM}` },
        message: { color: TEXT_DIM, fontSize: 12 },
      },
    },
    Textarea: {
      styles: (_theme: MantineTheme, props: { variant?: string }) => ({
        root:    props.variant === 'code' ? { display: 'flex', flexDirection: 'column', flex: 1 } : undefined,
        wrapper: props.variant === 'code' ? { flex: 1, display: 'flex', flexDirection: 'column' } : undefined,
        input:   props.variant === 'code'
          ? { flex: 1, fontFamily: 'monospace', fontSize: 12, background: BG_DEEP, color: TEXT, resize: 'none' as const, lineHeight: 1.6 }
          : {},
      }),
    },
    Select:       { styles: comboboxStyles },
    Autocomplete: { styles: comboboxStyles },
    Divider: {
      defaultProps: { color: BORDER_DIM },
    },
    AppShell: {
      styles: {
        root:   { background: BG_PAGE },
        header: { background: BG_SHELL, borderBottom: `1px solid ${BORDER_DIM}` },
        navbar: { background: BG_SHELL, borderRight:  `1px solid ${BORDER_DIM}` },
        aside:  { background: BG_SHELL, borderLeft:   `1px solid ${BORDER_DIM}` },
        main:   { background: BG_PAGE },
      },
    },
    SegmentedControl: {
      styles: {
        root:  { background: BG_INPUT, border: `1px solid ${BORDER_SEP}` },
        // Integer line height: 11 × 1.55 gives fractional heights, and the indicator (a transform) then snaps
        // to a different pixel than the root's border at 100 % zoom: it looks 1 px low.
        label: { fontSize: 11, lineHeight: '17px' },
      },
    },
    // Filled said outright: given neither a color nor a variant, Mantine sets no background of its own on the button,
    // and its CSS falls back on its primary shade (a dark teal), not variantColorResolver's.
    Button: {
      defaultProps: { variant: 'filled' },
    },
    // An action has a background, never a bare icon: light by default.
    ActionIcon: {
      defaultProps: { variant: 'light', color: 'gray' },
    },
    // Links look the same in the app as in drivabot.com's pages (TextLink): cyan, a line under them.
    Anchor: {
      defaultProps: { underline: 'never' },
      classNames: { root: 'vb-link' },
    },
    Tooltip: {
      defaultProps: { withArrow: true, openDelay: 200 },
      // Dark as the menus: Mantine's light one washed out the colored figures (green, yellow) inside.
      vars: () => ({ tooltip: { '--tooltip-bg': BG_OVERLAY, '--tooltip-color': TEXT } }),
      styles: { tooltip: { fontSize: 11, padding: '6px 10px', border: `1px solid ${BORDER_SEP}` } },
    },
    Menu: {
      styles: {
        dropdown: { background: BG_OVERLAY, border: `1px solid ${BORDER_SEP}` },
      },
    },
  },
})
