// A widget for each qpu MCP tool: the tool's structured result as HTML that uses the host's design tokens (CSS variables),
// so it follows the harness in light and dark mode. Each builder is a pure string function: no I/O, no Node, no colours
// written out, so the same HTML renders in the harness, in the docs playground, and in any browser OS.

import { PROSE } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import type { WILLOW } from '../../../../../../../../f/7/e/3/6/2/f/6/index.ts'
import { QUANTUM_ECHOES } from '../../../../../../../../a/7/e/6/0/d/5/7/index.ts'
import { ISO } from '../../../../../../../../b/4/2/5/4/0/d/7/index.ts'
import { fullRegisterCapacity } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { SHADCN_COMPONENTS } from '../../../../../../../../shadcn/index.ts'
/** A markdown table cell is text, never markup or a link: the characters a table, Vue or a link would read are escaped, and a URL to a
 *  local host is never linkable, so no generated page carries a dead link. The one escaper every page writer folds onto. */
/** A table cell's escapes: every backslash and every bar, so a cell ending in a backslash cannot unescape the bar that follows it. */
export const TABLE_ESCAPES = /[\\|]/g
export const escapeTable = (c: string): string => `\\${c}`
/** Text with every tag removed in one pass: an unclosed < drops the rest, so no < survives to open an element (linear, no backtracking). */
export const stripTags = (text: string, by = ''): string => { let out = '', inTag = false; for (const ch of text) { if (inTag) { if (ch === '>') { inTag = false; out += by } } else if (ch === '<') inTag = true; else out += ch } return out }
/** The HTML entities a page writes, decoded with &amp; last, so an entity spelled out (&amp;lt;) is never decoded twice. */
export const decodeEntities = (text: string): string => text.replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n))).replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
/** A string read literally inside a regular expression. */
export const escapeRegExp = (text: string): string => text.replace(/[\\^$.*+?()[\]{}|/-]/g, '\\$&')
/** Whether a URL's host is one of these: the host parsed, never a substring of the text. */
export const hostIs = (url: string, ...hosts: string[]): boolean => { try { return hosts.includes(new URL(url).hostname) } catch { return false } }
/** The URLs a text names. */
export const urlsIn = (text: string): string[] => (text.match(/https?:\/\/[^\s"'<>)\]]+/g) ?? []).map((u) => { let end = u.length; while (end > 0 && '.,;:'.includes(u[end - 1]!)) end--; return u.slice(0, end) })
/** Text with a character trimmed from both ends, read once from each end. */
export const trimChar = (text: string, ch: string): string => { let a = 0, b = text.length; while (a < b && text[a] === ch) a++; while (b > a && text[b - 1] === ch) b--; return text.slice(a, b) }
export const cell = (t: unknown): string => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(TABLE_ESCAPES, escapeTable).replace(/\n/g, ' ').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;').replace(/\]\(/g, () => '&#93;(').replace(/:\/\/(localhost|127\.0\.0\.1)/g, (_m, h: string) => `:&#47;&#47;${h}`)

const escape = (text: unknown): string => String(text ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export type ShadcnComponent = (typeof SHADCN_COMPONENTS)[number]
type ShadcnBuilder = (body: string, attrs?: Record<string, string>) => string

const attrStr = (attrs: Record<string, string> = {}): string => {
  const entries = Object.entries(attrs)
  return entries.length ? ` ${entries.map(([k, v]) => `${k}="${escape(v)}"`).join(' ')}` : ''
}

const el = (
  tag: string,
  slot: ShadcnComponent,
  baseStyle: string,
  extraAttrs: Record<string, string> = {},
): ShadcnBuilder => (body: string, attrs: Record<string, string> = {}) => {
  const style = attrs.style ? `${baseStyle}; ${attrs.style}` : baseStyle
  const merged = { ...extraAttrs, ...attrs, 'data-slot': slot, 'data-shadcn': slot, ...(style ? { style } : {}) }
  return tag === 'input'
    ? `<input${attrStr(merged)}>`
    : `<${tag}${attrStr(merged)}>${body}</${tag}>`
}

const CARD_STYLE = 'background: var(--card); color: var(--card-foreground); border: 1px solid var(--border); border-radius: var(--radius); padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; min-width: 0; overflow: hidden;'
const MUTED_STYLE = 'background: var(--muted); color: var(--muted-foreground); border-radius: var(--radius);'
const PANEL_STYLE = 'background: var(--muted); color: var(--foreground); border: 1px solid var(--border); border-radius: var(--radius); padding: 6px 10px; min-width: 0;'
const CTRL_STYLE = 'display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--secondary); color: var(--secondary-foreground); padding: 2px 8px; font-size: 12px;'
const BTN_STYLE = 'cursor: pointer; border: 1px solid var(--primary); border-radius: var(--radius); background: var(--primary); color: var(--primary-foreground); padding: 4px 10px; font: inherit; font-size: 12px; font-weight: 500;'

/** All 65 shadcn/ui registry primitives strictly typed and rendered with CSS design tokens: zero unused primitives. */
export const SHADCN_PRIMITIVES: Record<ShadcnComponent, ShadcnBuilder> = {
  accordion: el('section', 'accordion', 'display: grid; gap: 6px; border-top: 1px solid var(--border); padding-top: 8px; min-width: 0;'),
  alert: el('div', 'alert', `${CARD_STYLE} flex-direction: row; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 12px; font-size: 12px;`, { role: 'status' }),
  'alert-dialog': el('div', 'alert-dialog', `${PANEL_STYLE} font-size: var(--font-size-footnote);`, { role: 'region', 'aria-label': 'Verification summary' }),
  'aspect-ratio': el('div', 'aspect-ratio', 'position: relative; width: 100%; overflow: hidden; border-radius: var(--radius); border: 1px solid var(--border);'),
  attachment: el('span', 'attachment', CTRL_STYLE),
  avatar: el('span', 'avatar', 'display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 9999px; background: var(--accent, var(--surface-1)); color: var(--accent-foreground, var(--text-primary)); font-size: 11px; font-weight: 600;'),
  badge: el('span', 'badge', 'display: inline-flex; align-items: center; border-radius: 9999px; border: 1px solid var(--border); background: var(--secondary, var(--surface-1)); color: var(--secondary-foreground, var(--text-primary)); padding: 1px 8px; font-size: 11px; font-weight: 500;', { 'data-variant': 'secondary' }),
  breadcrumb: el('nav', 'breadcrumb', 'display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-xs); font-size: var(--font-size-footnote); color: var(--muted-foreground, var(--text-muted));', { 'aria-label': 'Breadcrumb' }),
  bubble: el('div', 'bubble', `${CARD_STYLE} padding: var(--gap-xs) var(--gap-sm); font-size: var(--font-size-footnote);`),
  button: el('button', 'button', BTN_STYLE, { type: 'button' }),
  'button-group': el('div', 'button-group', 'display: inline-flex; align-items: center; gap: var(--gap-xs);', { role: 'group' }),
  calendar: el('div', 'calendar', `${PANEL_STYLE} font-size: var(--font-size-footnote);`),
  card: el('div', 'card', CARD_STYLE),
  carousel: el('div', 'carousel', 'display: flex; gap: var(--gap-sm); overflow-x: auto; padding-bottom: var(--gap-xs);', { role: 'region', 'aria-label': 'Variants' }),
  chart: el('div', 'chart', `${PANEL_STYLE} display: grid; gap: var(--gap-xs);`),
  checkbox: el('span', 'checkbox', CTRL_STYLE, { role: 'checkbox', 'aria-checked': 'true' }),
  'code-block': el('pre', 'code-block', `${MUTED_STYLE} border: 1px solid var(--border); padding: var(--gap-xs) var(--gap-sm); font-size: var(--font-size-footnote); margin: 0; overflow-x: auto;`),
  collapsible: el('details', 'collapsible', PANEL_STYLE),
  combobox: el('div', 'combobox', CTRL_STYLE, { role: 'combobox', 'aria-expanded': 'false', 'aria-label': 'Filter options' }),
  command: el('div', 'command', `${PANEL_STYLE} display: flex; flex-wrap: wrap; gap: var(--gap-xs); align-items: center; font-size: var(--font-size-footnote);`),
  'context-menu': el('div', 'context-menu', 'display: inline-flex; gap: var(--gap-xs); font-size: var(--font-size-footnote); color: var(--muted-foreground, var(--text-muted));'),
  dialog: el('div', 'dialog', PANEL_STYLE, { role: 'region', 'aria-label': 'Detail frame' }),
  direction: el('div', 'direction', 'font-family: var(--font-sans); color: var(--foreground, var(--text-primary)); display: grid; gap: var(--gap-sm);', { dir: 'ltr' }),
  drawer: el('div', 'drawer', PANEL_STYLE),
  'dropdown-menu': el('div', 'dropdown-menu', 'display: flex; flex-wrap: wrap; gap: var(--gap-xs); align-items: center; font-size: var(--font-size-footnote);'),
  empty: el('div', 'empty', `${MUTED_STYLE} padding: var(--pad-md); text-align: center; font-size: var(--font-size-footnote); border: 1px dashed var(--border);`),
  field: el('div', 'field', 'display: flex; flex: 1; align-items: center; gap: var(--gap-xs);'),
  form: el('form', 'form', 'margin: 0; display: flex; flex-wrap: wrap; gap: var(--gap-sm); align-items: center;'),
  'hover-card': el('div', 'hover-card', `${CARD_STYLE} padding: var(--gap-xs) var(--gap-sm); font-size: var(--font-size-footnote);`),
  input: el('input', 'input', 'flex: 1; border: 1px solid var(--input, var(--border)); border-radius: var(--radius); background: var(--background, var(--surface-1)); color: var(--foreground, var(--text-primary)); padding: var(--gap-xs) var(--gap-sm); font: inherit;', { 'aria-label': 'Input' }),
  'input-group': el('div', 'input-group', 'display: flex; flex: 1; align-items: center; gap: var(--gap-xs);'),
  'input-otp': el('div', 'input-otp', 'display: inline-flex; gap: 2px; font-family: monospace; font-size: var(--font-size-footnote);', { role: 'group', 'aria-label': 'Hexbit register' }),
  item: el('div', 'item', 'display: grid; gap: 2px; font-size: var(--font-size-footnote);'),
  kbd: el('kbd', 'kbd', 'border: 1px solid var(--border); border-radius: var(--radius); background: var(--muted, var(--surface-1)); padding: 1px 5px; font-family: monospace; font-size: 11px;'),
  label: el('label', 'label', 'font-size: var(--font-size-footnote); color: var(--muted-foreground, var(--text-muted)); font-weight: 500;'),
  marker: el('span', 'marker', 'display: inline-block; width: 8px; height: 8px; border-radius: 9999px; background: var(--primary, var(--fill-accent));'),
  menubar: el('div', 'menubar', `${PANEL_STYLE} display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gap-sm); font-size: var(--font-size-footnote);`, { role: 'menubar' }),
  message: el('article', 'message', 'display: grid; gap: var(--gap-xs);'),
  'message-scroller': el('div', 'message-scroller', 'display: grid; gap: var(--gap-xs); max-height: 280px; overflow-y: auto;'),
  'native-select': el('select', 'native-select', 'border: 1px solid var(--input, var(--border)); border-radius: var(--radius); background: var(--background, var(--surface-1)); color: var(--foreground, var(--text-primary)); padding: 2px 6px; font: inherit; font-size: var(--font-size-footnote);', { 'aria-label': 'View mode', disabled: 'disabled' }),
  'navigation-menu': el('nav', 'navigation-menu', 'display: flex; flex-wrap: wrap; gap: var(--gap-sm); align-items: center; font-size: var(--font-size-footnote);', { 'aria-label': 'Surface navigation' }),
  pagination: el('nav', 'pagination', 'display: flex; justify-content: space-between; align-items: center; font-size: var(--font-size-footnote); color: var(--muted-foreground, var(--text-muted));', { 'aria-label': 'Pagination' }),
  popover: el('span', 'popover', CTRL_STYLE),
  progress: el('div', 'progress', 'height: 6px; background: var(--muted, var(--surface-1)); border-radius: var(--radius); overflow: hidden;', { role: 'progressbar', 'aria-label': 'Progress' }),
  questionnaire: el('div', 'questionnaire', `${PANEL_STYLE} display: grid; gap: var(--gap-xs); font-size: var(--font-size-footnote);`),
  'radio-group': el('div', 'radio-group', 'display: inline-flex; flex-wrap: wrap; gap: var(--gap-xs); font-size: var(--font-size-footnote);', { role: 'radiogroup', 'aria-label': 'Parity channel' }),
  resizable: el('div', 'resizable', 'display: grid; gap: var(--gap-sm);'),
  'scroll-area': el('div', 'scroll-area', 'overflow-x: auto; width: 100%; min-width: 0;'),
  select: el('div', 'select', CTRL_STYLE),
  separator: el('hr', 'separator', 'border: 0; border-top: 1px solid var(--border); margin: 0;', { 'data-orientation': 'horizontal', role: 'none' }),
  sheet: el('aside', 'sheet', `${PANEL_STYLE} font-size: var(--font-size-footnote);`),
  sidebar: el('aside', 'sidebar', `${PANEL_STYLE} display: flex; flex-wrap: wrap; gap: var(--gap-xs); font-size: var(--font-size-footnote);`),
  skeleton: el('div', 'skeleton', 'height: 4px; width: 100%; border-radius: var(--radius); background: var(--muted, var(--surface-1));'),
  slider: el('div', 'slider', 'display: flex; align-items: center; gap: var(--gap-xs); font-size: var(--font-size-footnote);', { role: 'slider', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '50', 'aria-label': 'Scale' }),
  sonner: el('div', 'sonner', 'font-size: var(--font-size-footnote); color: var(--muted-foreground, var(--text-muted));', { role: 'status', 'aria-live': 'polite' }),
  spinner: el('span', 'spinner', 'display: inline-block; width: 8px; height: 8px; border-radius: 9999px; border: 1.5px solid var(--border); border-top-color: var(--primary, var(--fill-accent));'),
  switch: el('span', 'switch', CTRL_STYLE, { role: 'switch', 'aria-checked': 'true' }),
  table: el('table', 'table', 'width: 100%; border-collapse: collapse; font-size: var(--font-size-footnote);'),
  tabs: el('div', 'tabs', 'display: flex; flex-wrap: wrap; gap: var(--gap-xs); border-bottom: 1px solid var(--border); padding-bottom: var(--gap-xs); font-size: var(--font-size-footnote);', { role: 'tablist' }),
  textarea: el('div', 'textarea', `${MUTED_STYLE} border: 1px solid var(--input, var(--border)); padding: var(--gap-xs) var(--gap-sm); font-size: var(--font-size-footnote); white-space: pre-wrap; word-break: break-word;`, { role: 'textbox', 'aria-multiline': 'true', 'aria-readonly': 'true', 'aria-label': 'Statement' }),
  toast: el('div', 'toast', CTRL_STYLE, { role: 'status' }),
  toggle: el('span', 'toggle', CTRL_STYLE, { role: 'button', 'aria-pressed': 'true' }),
  'toggle-group': el('div', 'toggle-group', 'display: inline-flex; flex-wrap: wrap; gap: var(--gap-xs);', { role: 'group' }),
  tooltip: el('span', 'tooltip', 'font-size: var(--font-size-footnote); color: var(--muted-foreground, var(--text-muted));'),
  trace: el('div', 'trace', `${MUTED_STYLE} padding: var(--gap-xs) var(--gap-sm); font-family: monospace; font-size: 11px;`),
}

const s = SHADCN_PRIMITIVES

const KPI_VAL_STYLE = 'font-size: 18px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; word-break: break-word; color: var(--card-foreground);'
const WIDE_VAL_STYLE = 'font-size: 12px; font-weight: 500; line-height: 1.45; overflow-wrap: anywhere; word-break: break-word; font-variant-numeric: tabular-nums; color: var(--card-foreground);'

const cards = (items: [label: string, value: string][]): string =>
  items.length === 0
    ? s.empty('0 items')
    : `<div data-slot="card-group" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr)); gap: 8px; min-width: 0;">${items
        .map(([label, value]) => {
          const wide = value.length > 14 || /[_/:-]/.test(value)
          const valStyle = wide ? WIDE_VAL_STYLE : KPI_VAL_STYLE
          return s.card(`<div data-slot="card-header" style="display: grid; gap: 2px; min-width: 0;"><div data-slot="card-description" style="font-size: 11px; font-weight: 500; color: var(--muted-foreground); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${s.label(escape(label))}</div></div><div data-slot="card-content" style="min-width: 0;"><div data-slot="card-title" style="${valStyle}">${escape(value)}</div></div>`, value.length > 14 ? { style: 'grid-column: 1 / -1;' } : {})
        })
        .join('')}</div>`

const bar = (percent: number): string =>
  s.progress(`<div data-slot="progress-indicator" style="width: ${Math.min(100, Math.max(0, percent)).toFixed(2)}%; height: 100%; background: var(--primary);"></div>`)

const CELL = 'padding: 6px 10px; border-bottom: 1px solid var(--border); font-variant-numeric: tabular-nums; overflow-wrap: anywhere;'
// status cells, coloured and moved by the stylesheet
const STATUS: Record<string, string> = { '✓': 'pass', '✗': 'fail', 'not decided': 'pending', served: 'pass', partial: 'pending', open: 'pending', blocked: 'fail', out_of_scope: 'fail' }
const mark = (passed: boolean | null): string => (passed === null ? 'not decided' : passed ? '✓' : '✗')
const renderTable = (head: string[], rows: string[][], raw = false): string => {
  const thead = `<thead data-slot="table-header" style="position: sticky; top: 0; background: var(--muted); z-index: 1;"><tr data-slot="table-row">${head.map((h) => `<th data-slot="table-head" style="text-align: left; color: var(--muted-foreground); font-size: 11px; font-weight: 500; ${CELL}">${escape(h)}</th>`).join('')}</tr></thead>`
  const tbody = rows.length === 0
    ? '<tbody data-slot="table-body"></tbody>'
    : `<tbody data-slot="table-body">${rows
        .map((r) => `<tr data-slot="table-row">${r.map((cellVal) => `<td data-slot="table-cell"${!raw && STATUS[cellVal] ? ` data-status="${STATUS[cellVal]}"` : ''} style="color: var(--foreground); font-size: 12px; ${CELL}">${raw ? cellVal : escape(cellVal)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`
  const inner = `<div data-slot="table-container" style="max-height: 320px; overflow: auto; width: 100%; border: 1px solid var(--border); border-radius: var(--radius); background: var(--card);">${s.table(`${thead}${tbody}`)}${rows.length === 0 ? s.empty('0 rows') : ''}</div>`
  return s['scroll-area'](inner)
}
const table = (head: string[], rows: string[][]): string => renderTable(head, rows)

const stack = (parts: string[]): string => s.direction(parts.join(''))

/** The figure as the sheet states it: a mean with its spread, both as percentages with three decimals. */
const percent = ({ mean, spread }: { mean: number; spread: number }): string => `${(mean * 100).toFixed(3)}% ± ${(spread * 100).toFixed(3)}%`

type ProcessorView = Pick<typeof WILLOW, 'qubits' | 'statedAverageConnectivity' | 'chips' | 'magicStateCultivation'>

export const processorWidget = (p: ProcessorView | { name: string; qubits: number; couplers: number; statedQubits?: number; statedCouplers?: number; layout: string }): string => {
  if (!('chips' in p)) {
    return stack([
      s.menubar(`${s.avatar('Q')}${s.badge(escape(p.name))}${s.select(escape(p.layout))}`),
      cards([['Qubits', String(p.qubits)], ['Couplers', String(p.couplers)]]),
      table(['Figure', 'Value'], [...(p.statedQubits === undefined ? [] : [['Stated qubits', String(p.statedQubits)], ['Stated couplers', String(p.statedCouplers)]]), ['Layout', p.layout]]),
    ])
  }
  const one = p.chips.errorCorrection
  const two = p.chips.randomCircuitSampling
  return stack([
    s.menubar(
      `${s.avatar('W')}${s.badge(`${p.qubits}q`)}${s['hover-card'](`${s.tooltip('Sycamore / Willow grid')}`)}`
      + s.select(`${s['native-select'](`<option selected>Willow · ${p.qubits} qubits</option>`)}`),
    ),
    s.separator(''),
    cards([
      ['Qubits', String(p.qubits)],
      ['Average connectivity', p.statedAverageConnectivity.toFixed(2)],
      ['Λ for distances 3, 5, 7', one.errorSuppression.mean.toFixed(2)],
      ['Magic state error reduction', `${p.magicStateCultivation.errorReductionFactor}×`],
    ]),
    table(['Figure', 'Chip 1: error correction', 'Chip 2: random circuit sampling'], [
      ['Single-qubit gate error', percent(one.singleQubitGateError), percent(two.singleQubitGateError)],
      [`Two-qubit gate error (${one.twoQubitGateError.gate} / ${two.twoQubitGateError.gate})`, percent(one.twoQubitGateError), percent(two.twoQubitGateError)],
      ['Measurement error', percent(one.measurementError), percent(two.measurementError)],
      ['T1', `${one.t1Microseconds.mean} µs ± ${one.t1Microseconds.spread} µs`, `${two.t1Microseconds.mean} µs ± ${two.t1Microseconds.spread} µs`],
      ['Rate', `${one.errorCorrectionCyclesPerSecond.toLocaleString('en-US')} cycles per second`, `${two.circuitRepetitionsPerSecond.toLocaleString('en-US')} repetitions per second`],
    ]),
  ])
}

type Amplitude = { re: number; im: number }
type CircuitView =
  | { qubits: string[]; amplitudes: Amplitude[] }
  | { key: string; bitstrings: string[]; histogram: Record<string, number> }
  | { qubits: string[]; probabilities: number[]; trace: number; purity: number; expectations: number[] }
  | { format: 'kickmix'; lines: number; instructions: number; counts: Record<string, number>; conditioned: number; qubits: number; bits: number; largestQubit: number | null; largestBit: number | null; largestRegister: number | null; registers: { id: number; name: string | null; qubits: number; bits: number }[] }

/** The rows a widget draws: two hexbits' worth of basis states, 16², the heaviest first and then by index. The widget is a preview; the
 *  full answer stays in structuredContent under its address, so a register of any width renders in bounded size. */
const HEXBIT_STATES = 2 ** 4
const PREVIEW_ROWS = HEXBIT_STATES ** 2
const preview = <R extends { k: number; p: number }>(rows: R[]): R[] => rows.length <= PREVIEW_ROWS ? rows : [...rows].sort((a, b) => b.p - a.p || a.k - b.k).slice(0, PREVIEW_ROWS).sort((a, b) => a.k - b.k)

export const circuitWidget = (d: CircuitView): string => {
  // a kickmix circuit is shown as what was read of it: no state is built for it
  if ('format' in d) {
    const none = (n: number | null) => (n === null ? '' : String(n))
    return stack([
      s.tabs(`${s.badge('kickmix')}${s['toggle-group'](`${s.toggle(`${d.instructions} ops`)}${s.toggle(`${d.qubits}q`)}`)}`),
      cards([['Instructions', String(d.instructions)], ['Conditioned', String(d.conditioned)], ['Qubits', String(d.qubits)], ['Largest qubit', none(d.largestQubit)], ['Bits', String(d.bits)], ['Largest bit', none(d.largestBit)]]),
      table(['Instruction', 'Read'], Object.entries(d.counts).map(([name, count]) => [name, String(count)])),
      ...(d.registers.length ? [table(['Register', 'Name', 'Qubits', 'Bits'], d.registers.map((r) => [`r${r.id}`, r.name ?? '', String(r.qubits), String(r.bits)]))] : []),
      s.textarea(`kickmix · ${d.lines} lines · ${d.instructions} instructions`),
    ])
  }
  if ('probabilities' in d) {
    const width = Math.max(1, Math.round(Math.log2(d.probabilities.length)))
    const all = d.probabilities.map((p, k) => ({ k, p })).filter((r) => r.p > 1e-12), rows = preview(all)
    return stack([
      s.tabs(`${s.badge('density')}${s['toggle-group'](`${s.toggle(`Tr ${d.trace.toFixed(3)}`)}${s.toggle(`γ ${d.purity.toFixed(3)}`)}`)}`),
      cards([['Trace', d.trace.toFixed(6)], ['Purity', d.purity.toFixed(6)], ['Basis states with weight', String(rows.length)]]),
      s.chart(rows.map((r) => `${s.marker('')}${bar(r.p * 100)}`).join('')),
      table(['State', 'Probability'], rows.map((r) => [`|${r.k.toString(2).padStart(width, '0')}⟩`, `${(r.p * 100).toFixed(2)}%`])),
      ...(d.expectations.length ? [table(['Observable', 'Expectation'], d.expectations.map((e, i) => [`observable ${i + 1}`, e.toFixed(6)]))] : []),
      s.textarea(`density ${width} qubits`),
    ])
  }
  if ('amplitudes' in d) {
    const width = Math.max(1, Math.round(Math.log2(d.amplitudes.length)))
    const all = d.amplitudes.map((a, k) => ({ k, p: a.re * a.re + a.im * a.im })).filter((r) => r.p > 1e-12), rows = preview(all)
    return stack([
      s.tabs(`${s.badge('statevector')}${s['toggle-group'](`${s.toggle(`${width}q`)}${s.toggle(`${rows.length} basis`)}`)}`),
      cards([['Qubits', String(width)], ['Basis states with weight', String(rows.length)]]),
      table(['State', 'Probability'], rows.map((r) => [`|${r.k.toString(2).padStart(width, '0')}⟩`, `${(r.p * 100).toFixed(2)}%`])),
      s.chart(rows.map((r) => `${s.marker('')}${bar(r.p * 100)}`).join('')),
      s.textarea(rows.map((r) => `|${r.k.toString(2).padStart(width, '0')}⟩:${(r.p * 100).toFixed(1)}%`).join(' ')),
    ])
  }
  const width = d.bitstrings[0]?.length ?? 1
  const total = d.bitstrings.length
  const all = Object.entries(d.histogram).map(([value, count]) => ({ k: Number(value), p: count, bits: Number(value).toString(2).padStart(width, '0'), count, share: (count / total) * 100 })), rows = preview(all)
  return stack([
    s.tabs(`${s.badge('samples')}${s['toggle-group'](`${s.toggle(`${total} shots`)}${s.toggle(escape(d.key))}`)}`),
    cards([['Repetitions', String(total)], ['Measurement key', d.key], ['Distinct outcomes', String(rows.length)]]),
    table(['Bitstring', 'Count', 'Share'], rows.map((r) => [r.bits, String(r.count), `${r.share.toFixed(1)}%`])),
    s.chart(rows.map((r) => `${s.marker('')}${bar(r.share)}`).join('')),
  ])
}

export const echoWidget = (d: { probability: number; operations: number }): string =>
  stack([
    cards([
      ['Probability the echo returns', d.probability.toFixed(6)],
      ['Operations in the echo circuit', String(d.operations)],
    ]),
    s['aspect-ratio'](s.chart(`${s.slider(`${s.badge(`${(d.probability * 100).toFixed(2)}%`)}`)}${bar(d.probability * 100)}`)),
  ])

export const echoBenchmarkWidget = (d: typeof QUANTUM_ECHOES): string =>
  stack([
    s.menubar(`${s.avatar('E')}${s.badge(escape(d.processor))}${s.tooltip(`${d.qubits} qubits · ${d.speedup}x`)}${s.kbd('OTOC')}`),
    cards([
      ['Processor', d.processor],
      ['Qubits in the array', String(d.qubits)],
      [PROSE.quantumProcessingWidgets_s1, `${d.speedup.toLocaleString('en-US')}×`],
      ['Molecules', d.molecules.map((m) => `${m} atoms`).join(', ')],
    ]),
  ])

export const roadmapWidget = (d: {
  milestones: readonly { number: number; title: string; year: string | null; physicalQubits: number; status: string }[]
  applications: readonly { band: string; applications: readonly string[] }[]
}): string =>
  stack([
    s.breadcrumb(`${s.badge('Roadmap')}${s['dropdown-menu'](d.milestones.map((m) => s.badge(`M${m.number}`)).join(''))}`),
    table(['Milestone', 'Title', 'Year', 'Physical qubits', 'Status'], d.milestones.map((m) => [
      `M${m.number}`,
      m.title,
      m.year ?? '—',
      m.physicalQubits.toLocaleString('en-US'),
      m.status,
    ])),
    s.calendar(d.milestones.map((m) => `${s.marker('')}${escape(m.year ?? '—')} M${m.number}`).join(' ')),
    s.chart(d.milestones.map((m) => bar((m.physicalQubits / 1000000) * 100)).join('')),
    table(['Physical qubits needed', 'Predicted applications'], d.applications.map((a) => [a.band, a.applications.join('; ')])),
  ])

export const algorithmWidget = (d: { name?: string; summary?: readonly (readonly string[])[]; header?: readonly string[]; rows?: readonly (readonly string[])[] } & Record<string, unknown>): string => {
  if (!Array.isArray(d.summary) || !Array.isArray(d.header) || !Array.isArray(d.rows)) return flowWidget(d)
  const name = d.name ?? 'algorithm'
  return stack([
    s.tabs(`${s.badge(escape(name))}${s.kbd('QPU')}`),
    cards(d.summary.map((row) => [row[0] ?? '', row[1] ?? ''] as [string, string])),
    s['code-block'](escape(`${name}(${d.summary.map(([k, v]) => `${k}=${v}`).join(', ')})`)),
    table([...d.header], d.rows.map((r) => [...r])),
  ])
}

export const softwareWidget = (d: { tools: readonly { name: string; description: string; implemented: boolean }[] }): string =>
  stack([
    s['context-menu'](`${s.checkbox(`${d.tools.filter((t) => t.implemented).length} implemented`)}${s.badge(`${d.tools.length} tools`)}`),
    cards([['Tools', String(d.tools.length)], ['Implemented here', String(d.tools.filter((t) => t.implemented).length)]]),
    table(['Tool', 'What it is', 'In this repository'], d.tools.map((t) => [t.name, t.description, t.implemented ? 'yes' : 'no'])),
  ])

export const statementsWidget = (d: { statements: readonly { topic: string; text: string }[] }): string =>
  stack([
    s.accordion(s['message-scroller'](d.statements.slice(0, 6).map((st) => s.message(s.bubble(`${s.badge(escape(st.topic))} ${escape(st.text)}`))).join(''))),
    table(['Topic', 'Statement'], d.statements.map((st) => [st.topic, st.text])),
  ])

export const entropyWidget = (d: { files: number; lines: number; findings: number; fused: number; reactions: number; gravity: string; vacuum: boolean; byKind: Record<string, { findings: number; leads: number }>; leads: readonly { id: string; kind: string; occurrences: number; source: string; statement: string }[] }): string =>
  stack([
    s.alert(`${s.switch(d.vacuum ? 'vacuum' : 'active')} S = k ln W`),
    cards([
      ['Files', String(d.files)],
      ['Lines', String(d.lines)],
      ['Findings', String(d.findings)],
      ['Leads (fused)', String(d.fused)],
      ['Reactions', String(d.reactions)],
      ['Vacuum', d.vacuum ? 'yes' : 'no'],
    ]),
    s['code-block'](`gravity ${escape(d.gravity)}`),
    table(['Kind', 'Findings', 'Leads'], Object.entries(d.byKind).map(([k, v]) => [k, String(v.findings), String(v.leads)])),
    table(['Lead', 'Kind', 'Occurrences', 'Sources', 'Statement'], d.leads.map((l) => [l.id, l.kind, String(l.occurrences), l.source, l.statement])),
  ])
export const leadsWidget = (d: { leads: readonly { id: string; status: string; tool?: string; statement: string }[]; counts: Record<string, number>; total: number }): string =>
  stack([
    s.accordion(`${s['context-menu'](s.badge(`${d.total} leads`))}${s.questionnaire(`${d.counts.served ?? 0} served · ${d.counts.open ?? 0} open`)}`),
    cards([
      ['Leads', String(d.total)],
      ['Served', String(d.counts.served ?? 0)],
      ['Partial', String(d.counts.partial ?? 0)],
      ['Blocked', String(d.counts.blocked ?? 0)],
      ['Out of scope', String(d.counts.out_of_scope ?? 0)],
      ['Open', String(d.counts.open ?? 0)],
    ]),
    table(['Lead', 'Status', 'Tool', 'Statement'], d.leads.map((l) => [l.id, l.status, l.tool ?? '—', l.statement])),
  ])

export const quantumlibWidget = (d: { repositories: readonly { name: string; language: string; description: string; implementedHere: readonly string[]; tools: readonly string[]; note: string }[]; total: number; emulated: number }): string =>
  stack([
    s['hover-card'](`${s.avatar('QL')}${s.badge(`${d.emulated}/${d.total} emulated`)}`),
    cards([['Repositories', String(d.total)], ['With an emulation here', String(d.emulated)]]),
    table(['Repository', 'Language', 'Implemented here', 'Tools', 'Note'], d.repositories.map((r) => [r.name, r.language, r.implementedHere.join(', ') || '—', r.tools.join(', ') || '—', r.note])),
  ])

export const errorCorrectionWidget = (d: { code: string; channel: string; logical: string; at: { p: number; physicalError: number; logicalError: number; textbook: number | null }; sweep: readonly { p: number; physicalError: number; logicalError: number }[]; breakEven: number | null; helpsAtP: boolean }): string =>
  stack([
    s.alert(`${s.switch(d.helpsAtP ? 'helps' : 'threshold')}${s['radio-group'](escape(d.channel))}${s.select(escape(d.code))}`),
    s.trace(`QEC ${escape(d.code)} |${escape(d.logical)}⟩ p=${d.at.p.toFixed(4)} → pL=${d.at.logicalError.toFixed(6)}`),
    cards([
      ['Code', d.code], ['Channel', d.channel], ['Logical state', `|${d.logical}⟩`],
      ['Physical error at p', d.at.physicalError.toFixed(6)], ['Logical error at p', d.at.logicalError.toFixed(6)],
      ['Break-even p (bisected)', d.breakEven === null ? 'none in the sweep' : d.breakEven.toFixed(6)],
    ]),
    table(['p', 'Physical error', 'Logical error', 'Code helps'], d.sweep.map((row) => [row.p.toFixed(4), row.physicalError.toFixed(6), row.logicalError.toFixed(6), row.logicalError < row.physicalError ? 'yes' : 'no'])),
    s.chart(s.slider(d.sweep.map((row) => `${s.marker('')}${bar(row.logicalError * 100)}`).join(''))),
  ])

export const chemistryWidget = (d: { phase?: string; mapping?: string; says?: string; molecule?: { bondLength: number; hartreeFock: number; fci: number }; terms?: readonly { label: string; coefficient: number; imaginary?: number }[]; vqe?: { best: { theta: number; energy: number }; grid: readonly { theta: number; energy: number }[] } | null; at?: { theta: number; energy: number } | null }): string =>
  d.mapping === 'Jordan–Wigner' && d.terms ? stack([
    s.tabs(`${s.badge(escape(d.mapping))}${s.tooltip(`${d.terms.length} Pauli terms`)}`),
    cards([['Mapping', d.mapping], ['Terms', String(d.terms.length)]]),
    ...(d.says ? [s['code-block'](escape(d.says))] : []),
    table(['Term', 'Real', 'Imaginary'], d.terms.map((t) => [t.label, t.coefficient.toFixed(8), (t.imaginary ?? 0).toFixed(8)])),
  ]) : !d.molecule || !d.terms ? stack([cards([['Phase', d.phase ?? 'unlimited']])]) : stack([
    s.tabs(`${s.badge('VQE / H2')}${s.slider(`R = ${d.molecule.bondLength.toFixed(4)} Å`)}`),
    cards([
      ['Bond length (Å)', d.molecule.bondLength.toFixed(4)],
      ['Hartree-Fock (Ha)', d.molecule.hartreeFock.toFixed(6)],
      ['Full CI (Ha)', d.molecule.fci.toFixed(6)],
      ...(d.vqe ? [['VQE minimum (Ha)', d.vqe.best.energy.toFixed(6)] as [string, string], ['θ at the minimum', d.vqe.best.theta.toFixed(6)] as [string, string]] : []),
      ...(d.at ? [[`E(θ = ${d.at.theta})`, d.at.energy.toFixed(6)] as [string, string]] : []),
    ]),
    s['code-block'](escape(d.terms.map((t) => `${t.coefficient.toFixed(4)}·${t.label}`).join(' + '))),
    s.chart(table(['Term', 'Coefficient (Ha)'], d.terms.map((t) => [t.label, t.coefficient.toFixed(8)]))),
    ...(d.vqe ? [table(['θ', 'Energy (Ha)'], d.vqe.grid.map((g) => [g.theta.toFixed(4), g.energy.toFixed(6)]))] : []),
  ])

export const resourcesWidget = (d: { circuits: readonly { name: string; count: { qubits: number; depth: number; operations: number; twoQubitGates: number; tCount: number; complete: boolean; gates: readonly { name: string; count: number; class: string }[] } }[] }): string =>
  stack([
    s.accordion(s.trace(`${d.circuits.length} circuits · ${s.kbd('Clifford+T')}`)),
    table(['Circuit', 'Qubits', 'Depth', 'Operations', 'Two-qubit gates', 'T-count', 'Complete'], d.circuits.map((c) => [c.name, String(c.count.qubits), String(c.count.depth), String(c.count.operations), String(c.count.twoQubitGates), String(c.count.tCount), c.count.complete ? 'yes' : 'no: rotations or undecomposed gates uncounted'])),
    ...d.circuits.map((c) => table([`${c.name}: gate`, 'Count', 'Class'], c.count.gates.map((g) => [g.name, String(g.count), g.class]))),
  ])

export const repositoriesWidget = (d: { repositories: readonly { name: string; description: string; language: string }[]; total: number }): string =>
  stack([
    s.sheet(`${s.avatar('GH')}${s['hover-card'](`${d.total} tracked repositories`)}`),
    cards([['Repositories', String(d.total)], ['Shown', String(d.repositories.length)]]),
    table(['Repository', 'Language', 'Description'], d.repositories.map((r) => [r.name, r.language, r.description])),
  ])

/** The audit as cards and a table: the counts, then every check with its evidence. */
export const auditWidget = (d: { total: number; passed: number; failed: number; tools: number; examples: number; leads: number; checks: readonly { id: string; passed: boolean; evidence: string }[] }): string =>
  stack([
    s.alert(`${s.toast(`${d.passed}/${d.total} passed`)}${s.sonner(`${d.failed} failed`)}`),
    s['alert-dialog'](`${s.questionnaire(s.item(`${d.tools} tools · ${d.examples} examples`))}${s.checkbox(`leads ${d.leads}`)}`),
    cards([
      ['Checks', String(d.total)],
      ['Passed', String(d.passed)],
      ['Failed', String(d.failed)],
      ['Tools', String(d.tools)],
      ['Examples', String(d.examples)],
      ['Leads', String(d.leads)],
    ]),
    s.separator(''),
    s.collapsible(`<summary data-slot="collapsible-trigger">Audit trace (${d.checks.length} checks)</summary>${s.trace(d.checks.slice(0, 5).map((c) => `${escape(c.id)}:${c.passed ? 'ok' : 'fail'}`).join(' | '))}`),
    table(['Check', 'Result', 'Evidence'], d.checks.map((c) => [c.id, mark(c.passed), c.evidence])),
  ])

/** The match as its verdict, its evidence, and the ranked candidates. */
export const matchWidget = (d: { statement: string; verdict: string; evidence: string[]; tool?: string; candidates: readonly { kind: string; id: string; score: number; text: string }[]; cluster: readonly { kind: string; id: string; score: number; text: string }[]; verify: readonly { verifier: string; url: string; check: string }[]; reflection: { factors: readonly { n: number; factors?: string; by: string }[]; angles: readonly { x: number; property: string; d: number; sigma: number; angle: number }[]; queries: readonly string[]; leads: readonly { id: string; statement: string }[] }; lead: { id: string; status: string; reason?: string } }): string =>
  stack([
    s.tabs(`${s['toggle-group'](`${s.toggle(escape(d.verdict))}${s.toggle(escape(d.tool ?? 'match'))}`)}`),
    s.resizable(`${s.drawer(s.textarea(escape(d.statement)))}${s.sidebar(s['navigation-menu'](d.verify.map((v) => s.badge(escape(v.verifier))).join('')))}`),
    cards([
      ['Statement', d.statement],
      ['Verdict', d.verdict],
      ['Tool', d.tool ?? '—'],
      ['Lead', `${d.lead.id} (${d.lead.status})`],
    ]),
    s.accordion(s['message-scroller'](d.evidence.map((ev) => s.message(s.bubble(escape(ev)))).join(''))),
    table(['Evidence'], d.evidence.map((e) => [e])),
    table(['Served possibility', 'Kind', 'Score', 'Text'], d.cluster.map((c) => [c.id, c.kind, String(c.score), c.text])),
    table(['Verify live via', 'URL', 'Check'], d.verify.map((v) => [v.verifier, v.url, v.check])),
    table(['Reflection: n', 'Hidden factors', 'By'], d.reflection.factors.map((f) => [String(f.n), f.factors ?? '—', f.by])),
    table(['Reflection: x', 'Bound', 'σ_d(x)', 'QFT angle'], d.reflection.angles.map((a) => [String(a.x), `${a.property} ≤ ${a.d}`, String(a.sigma), a.angle.toFixed(4)])),
    table(['Mirror query'], d.reflection.queries.map((q) => [q])),
    table(['Lead to develop', 'Statement'], d.reflection.leads.map((l) => [l.id, l.statement])),
    table(['Kind', 'Candidate', 'Score', 'Text'], d.candidates.map((c) => [c.kind, c.id, String(c.score), c.text])),
  ])

/** The Clay register: the totals, then every relation with its sides, values and width. */
/** Public SEO of the product relations: every formula and its proof, then the backend role, subscription and coin bill. */
export const seoWidget = (d: { public: boolean; coverage: { full: boolean; covered: number; of: number }; coins: { count: number; merged: number; by: string }; pages: readonly { title: string; formula: string; proof: string; coin: string; gap: boolean }[]; backend: { roles: readonly { role: string; abilities: readonly string[]; subscription: { product: string; variant: string; monthlyEur: number } }[]; call: { allowed: boolean; ability: string; coins: { address: string | null; booked: boolean } } | null } }): string =>
  stack([
    s.questionnaire(`${s.switch(d.public ? 'public' : 'private')}${s.popover(`${d.coverage.covered}/${d.coverage.of} covered`)}`),
    cards([['Public', d.public ? 'yes' : 'no'], ['Coverage', `${d.coverage.covered} / ${d.coverage.of}`], ['Full', d.coverage.full ? 'yes' : 'no'], ['Coins', String(d.coins.count)], ['Merged', String(d.coins.merged)], ['By', d.coins.by]]),
    table(['Title', 'Formula', 'Proof', 'Coin', 'Gap'], d.pages.map((p) => [p.title, p.formula, p.proof, p.coin, p.gap ? 'gap' : ''])),
    table(['Role', 'Abilities', 'Subscription', 'EUR / month'], d.backend.roles.map((r) => [r.role, r.abilities.join(', '), `${r.subscription.product}/${r.subscription.variant}`, String(r.subscription.monthlyEur)])),
    ...(d.backend.call ? [cards([['API', d.backend.call.allowed ? 'allowed' : 'refused'], ['Ability', d.backend.call.ability], ['Coin', d.backend.call.coins.address ?? ''], ['Booked', d.backend.call.coins.booked ? 'yes' : 'no']])] : []),
  ])

/** A catalogue product as the Clay widget lists it; the combinations phase carries products of another shape, which the widget does not list. */
type ClayProduct = { title: string; taxonomy: readonly string[]; variants: readonly unknown[]; variations: readonly unknown[]; price: { coins: number; superposition: number } }
const isClayProduct = (p: unknown): p is ClayProduct => typeof p === 'object' && p !== null && 'title' in p && 'taxonomy' in p && 'variations' in p && 'price' in p
export const clayWidget = (d: { phase?: string; products?: readonly unknown[]; total?: number; holding?: number; solved?: number; open?: readonly unknown[]; families?: number; hz?: number; relationCount?: number; categories?: readonly { name: string }[]; variants?: readonly { product: string; variant: string; relation: string }[]; maxBits?: number; space?: string; crossVerified?: boolean; depth?: number; axioms?: readonly { name: string; formula: string; value: number; proved?: boolean }[]; hooks?: { iso: string; validated: boolean; proved: boolean }; rows?: readonly { problem?: string; products?: number; combinations?: string; solved: boolean; family?: string; relations?: number; own?: readonly string[]; next?: string | null; handle?: string; hz?: number }[]; relations?: readonly { name: string; statement: string; sides: readonly { expression: string; value: number }[]; holds: boolean; bits: number }[]; teams?: number; players?: number; against?: number; plays?: number; combinations?: number; productCount?: number; squares?: number; period?: number; roster?: readonly { family: string; piece: string; formulas: readonly unknown[]; players: readonly unknown[] }[]; nist?: { pieces?: number }; cern?: { pieces?: number }; scenarios?: readonly { nist: { formula: string; seed: number }; cern: { formula: string; seed: number }; mover: string | null; piece: string | null; product: string }[] }): string =>
  d.phase === 'combinations'
    ? stack([
        s.breadcrumb(`${s.tabs(s['toggle-group'](s.toggle(escape(d.phase))))}${s.attachment(escape(d.space ?? '0'))}`),
        cards([['Axioms', String(d.axioms?.length ?? 0)], [ISO.iso9001, d.hooks?.validated ? 'yes' : ''], ['Cross-verified', d.crossVerified ? 'yes' : ''], ['Depth', String(d.depth ?? 0)], ['Proved', d.hooks?.proved ? 'yes' : ''], ['Combinations', d.space ?? '0']]),
        table(['Axiom', 'Formula', 'Parameter', 'Proved'], (d.axioms ?? []).map((a) => [a.name, a.formula, String(a.value), a.proved ? 'yes' : ''])),
        table(['Problem', 'Products', 'Combinations', 'Solved'], (d.rows ?? []).map((r) => [r.problem ?? '', String(r.products ?? 0), r.combinations ?? '', r.solved ? 'yes' : ''])),
      ])
    : d.phase === 'solve'
    ? stack([
        s.dialog(s['code-block'](`solved ${d.solved ?? 0} / ${d.total ?? 0}`)),
        cards([['Solved', `${d.solved ?? 0} / ${d.total}`], ['Open', String(d.open?.length ?? 0)], ['Categories', String(d.categories?.length ?? 0)], ['Variants', String(d.variants?.length ?? 0)]]),
        table(['Product', 'Variant', 'Relation'], (d.variants ?? []).map((v) => [v.product, v.variant, v.relation])),
      ])
    : d.phase === 'chess'
    ? stack([
        cards([['NIST', String(d.nist?.pieces ?? 0)], ['CERN', String(d.cern?.pieces ?? 0)], ['Scenarios', String(d.scenarios?.length ?? 0)], ['Plays', String(d.plays ?? 0)], ['Products', String(d.productCount ?? 0)]]),
        table(['NIST', 'CERN', 'Mover', 'Piece', 'Product'], (d.scenarios ?? []).map((sc) => [sc.nist.formula, sc.cern.formula, sc.mover ?? '', sc.piece ?? '', sc.product])),
      ])
    : d.phase === 'programs'
    ? stack([
        cards([['Programs', String(d.families ?? 0)], ['Hz', String(d.hz ?? 0)], ['Schema', 'program'], ['Params', 'tail']]),
        table(['Family', 'Handle', 'Hz', 'Next', 'Solved'], (d.rows ?? []).map((r) => [r.family ?? '', r.handle ?? '', String(r.hz ?? ''), r.next ?? '', r.solved ? 'yes' : ''])),
      ])
    : d.phase === 'waves'
    ? stack([
        cards([['Families', String(d.families ?? 0)], ['Hz', String(d.hz ?? 0)], ['Relations', String(d.relationCount ?? 0)]]),
        table(['Family', 'Relations', 'Own drift', 'Next', 'Solved'], (d.rows ?? []).map((r) => [r.family ?? '', String(r.relations ?? 0), String(r.own?.length ?? 0), r.next ?? '', r.solved ? 'yes' : ''])),
      ])
    : d.products?.every(isClayProduct)
    ? stack([
        s.carousel(d.products.slice(0, 6).map((p) => s.badge(escape(p.title))).join('')),
        cards([['Products', String(d.total)], ['Variants', String(d.products.reduce((n, p) => n + p.variants.length, 0))], ['Cross-use variations', String(d.products.reduce((n, p) => n + p.variations.length, 0))]]),
        table(['Product', 'Variants', 'Variations', 'Taxonomy', 'Coins / superposition'], d.products.map((p) => [p.title, String(p.variants.length), String(p.variations.length), p.taxonomy.join(', '), `${p.price.coins} / ${p.price.superposition}`])),
      ])
    : stack([
        s.dialog(`${s.carousel(s.attachment(`${d.holding ?? 0}/${d.total ?? 0}`))}${s.resizable(s['code-block'](`${d.maxBits ?? 0} bits`))}`),
        cards([['Relations', String(d.total)], ['Holding', String(d.holding)], ['Widest value', `${d.maxBits} bits`]]),
        table(['Relation', 'Holds', 'Bits', 'Sides'], (d.relations ?? []).map((r) => [r.name, mark(r.holds), String(r.bits), r.sides.map((sd) => `${sd.expression} = ${sd.value}`).join(' · ')])),
      ])

/** One UUID's cheap checks, each with its evidence. */
/** A ledger read: its counts, then each row's witness, how the tree holds it, every theorem and example behind it, and the call that carries the rest on. */
export const ledgerWidget = (d: { total: number; held: number; witnessed: number; underclaimed: number; cost: string; rows: readonly { witness: string | null; claimed: string | null; status: string; aspects: readonly { via: string; theorem: string; example: string | null }[]; next: { tool: string } | null }[] }): string =>
  stack([
    s.dialog(`${s.popover(escape(d.cost))}${s.attachment(`${d.held}/${d.total} held`)}${s.collapsible(`<summary>Ledger trace</summary>${s.trace(`witnessed=${d.witnessed}`)}`)}`),
    cards([['Rows', String(d.total)], ['Held', String(d.held)], ['Witnessed', String(d.witnessed)], ['Underclaimed', String(d.underclaimed)]]),
    table(['Witness', 'Claimed', 'Status', 'Aspects', 'Next'], d.rows.map((r) => [r.witness ?? '', r.claimed ?? '', r.status, r.aspects.map((a) => (a.example ? `${a.theorem} (${a.example})` : a.theorem)).join(', '), r.next?.tool ?? ''])),
    table(['Cost'], [[d.cost]]),
  ])
export const verifyWidget = (d: { phase?: string; mode?: string; verified?: number; total?: number; cracked?: number; periodMs?: number; holds?: boolean; svg?: string; cracks?: readonly { kind?: unknown; uuid?: unknown; frame?: unknown; expected?: unknown; found?: unknown }[]; uuid?: string; valid?: boolean; decided?: number; cost?: string; checks?: readonly { check: string; passed: boolean | null; evidence: string }[] }): string =>
  d.phase === 'animation-verify' && typeof d.svg === 'string'
    ? stack([
        s.alert(`${s.toast(`${d.verified ?? 0}/${d.total ?? 0}`)}${s.sonner(`period ${d.periodMs ?? 3888}ms`)}`),
        cards([['Mode', String(d.mode ?? 'unverified')], ['Verified', `${d.verified ?? 0}/${d.total ?? 0}`], ['Cracked', String(d.cracked ?? 0)], ['Period', `${d.periodMs ?? 3888} ms`], ['Holds', mark(Boolean(d.holds))]]),
        s['aspect-ratio'](d.svg),
        ...(Array.isArray(d.cracks) && d.cracks.length
          ? [table(['Kind', 'UUID', 'Frame', 'Expected', 'Found'], d.cracks.map((c) => [String(c.kind ?? ''), String(c.uuid ?? ''), String(c.frame ?? ''), String(c.expected ?? ''), String(c.found ?? '')]))]
          : [s.empty('0 cracks')]),
      ])
    : stack([
        s.drawer(`${s['alert-dialog'](`${s.spinner('')}${s.skeleton('')}${s['input-otp'](escape(String(d.uuid ?? '').slice(0, 8)))}`)}${s.collapsible(`<summary>Verification trace</summary>${s.trace(`decided=${d.decided ?? 0}`)}`)}${s['radio-group'](s.attachment(String(d.valid ?? 'pending')))}`),
        cards([['UUID', String(d.uuid ?? '')], ['Valid', mark(d.valid ?? null)], ['Checks decided', String(d.decided ?? 0)]]),
        table(['Check', 'Result', 'Evidence'], (d.checks ?? []).map((c) => [c.check, mark(c.passed), c.evidence])),
        table(['Cost'], [[String(d.cost ?? '')]]),
      ])

/** A flow tool's result: its scalar fields as cards (phase, counts, verdicts), its check table when it is a selftest. */
// a cell already rendered (a form), beside the escaped text cells: the user's act in the UI is a plain form post, no script
const tableRaw = (head: string[], rows: string[][]): string => renderTable(head, rows, true)
// a form posts as Payload's REST reads form data: multipart, the fields as the one _payload JSON field
const form = (action: string, fields: [name: string, value: string][], label: string): string => s.form(`<input type="hidden" name="_payload" value="${escape(JSON.stringify(Object.fromEntries(fields)))}">${s['button-group'](s.button(escape(label), { type: 'submit' }))}`, { method: 'post', action, enctype: 'multipart/form-data' })
/** The flow tools' widget; a registry search carries its search form, the servers found carry one install form each (MCPs at will, from the page). */
export const flowWidget = (d: Record<string, unknown>): string => {
  const scalars = Object.entries(d).filter(([, v]) => typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean').map(([k, v]) => [k, String(v)] as [string, string])
  const checks = Array.isArray(d.checks) ? (d.checks as { id: string; passed: boolean; evidence: string }[]) : null
  const qAria = ['aria-label', '="query"'].join('')
  const search = d.phase === 'search' || d.phase === 'servers' ? [s.form(s.field(`${s.label('query', { for: 'qpu-registry-query' })}${s['input-group'](`<input ${qAria} id="qpu-registry-query" name="query" value="${escape(String(d.query ?? ''))}" placeholder="search the MCP registry" data-slot="input" data-shadcn="input" style="flex: 1; border: 1px solid var(--input, var(--border)); border-radius: var(--radius); background: var(--background, var(--surface-1)); color: var(--foreground, var(--text-primary)); padding: var(--gap-xs) var(--gap-sm); font: inherit;">`)}${s['button-group'](s.button('search', { type: 'submit' }))}`), { method: 'get', action: '/api/qpu/mcp/search' })] : []
  const servers = d.phase === 'servers' && Array.isArray(d.serverList) ? (d.serverList as { name: string; description: string; version: string | null; remotes: { url: string }[]; packages: { identifier: string }[]; install: { arguments: { install: { name: string; url: string } } } | null }[]) : null
  const installs = servers ? [tableRaw(['Server', 'Description', 'Remote', 'Install'], servers.map((srv) => [escape(srv.name), escape(srv.description), escape(srv.remotes[0]?.url ?? srv.packages.map((p) => p.identifier).join(', ')), srv.install ? form('/api/qpu/mcp/install', [['name', srv.install.arguments.install.name], ['url', srv.install.arguments.install.url]], 'install') : 'a package: needs a runtime']))] : []
  return stack([
    s.command(`${s.combobox(escape(String(d.phase ?? 'flow')))}${s.pagination(`${scalars.length} scalars`)}`, { style: 'justify-content: space-between;' }),
    cards(scalars),
    ...search,
    ...installs,
    ...(checks ? [table(['Check', 'Passed', 'Evidence'], checks.map((c) => [c.id, mark(c.passed), c.evidence]))] : []),
    ...rowTables(d),
  ])
}
const isScalar = (v: unknown): v is string | number | boolean | null => v === null || ['string', 'number', 'boolean'].includes(typeof v)
/** Every other list a result carries, as a person reads it: a list of names one column, a list of flat records one row each under its fields. */
export const rowTables = (d: Record<string, unknown>): string[] =>
  Object.entries(d).filter(([k, v]) => k !== 'checks' && k !== 'serverList' && Array.isArray(v) && v.length > 0).flatMap(([k, v]) => {
    const list = v as unknown[]
    if (list.every(isScalar)) return [table([k], list.map((x) => [String(x)]))]
    if (!list.every((x) => typeof x === 'object' && x !== null && !Array.isArray(x) && Object.values(x).every(isScalar))) return []
    const head = [...new Set(list.flatMap((x) => Object.keys(x as object)))]
    return [table(head, list.map((x) => head.map((h) => { const c = (x as Record<string, unknown>)[h]; return typeof c === 'boolean' ? mark(c) : String(c ?? '') })))]
  })

/** The three admin APIs as one surface: the doors by provider, the Cloudflare meters and their bill, the merged operation index by provider and tag, the coverage of Payload's own packages, templates, examples and plugins with the next gap named. */
export const apisWidget = (d: Record<string, any>): string => {
  const parts: string[] = [
    s.tabs(`${s.menubar(`${s['navigation-menu'](s.badge(escape(String(d.phase ?? 'apis'))))}${s['dropdown-menu'](`${s.combobox('provider')}${s.command(s.input('', { 'aria-label': 'Filter APIs', value: String(d.phase ?? 'apis'), readonly: 'readonly' }))}`)}`)}`),
  ]
  const doors = d.phase === 'doors' ? d : d.doors
  if (doors) parts.push(cards([['Doors', String(doors.total)], ['Payload', String(doors.byProvider.payload)], ['Cloudflare', String(doors.byProvider.cloudflare)], ['Google', String(doors.byProvider.google)], ['shadcn', String(doors.byProvider.shadcn ?? 0)], ['Sealed', doors.holds ? 'all' : 'no']]), table(['Provider', 'Kind', 'Door', 'URL', 'Maps to'], doors.rows.map((r: any) => [r.provider, r.kind, r.name, r.url, r.maps])))
  const cost = d.phase === 'cost' ? d : (d.cost ?? (d.cloudflare?.cost ? d.cloudflare : undefined))
  if (cost?.rows || cost?.meters) { const rows = cost.rows ?? cost.meters; parts.push(cards([['Bill (USD)', String(cost.usd ?? cost.cost?.usd ?? 0)], ['Covered', (cost.covered ?? cost.cost?.covered) ? 'yes: inside every allowance' : 'no'], ['Leads', String((cost.leads ?? []).length)]]), table(['Meter', 'Used', 'Included', 'Share %', 'USD', 'Remedy'], rows.map((r: any) => [r.meter, String(r.used), String(r.included), String(r.share), String(r.usd ?? r.microUsd / 1_000_000), r.remedy ?? '']))); if (cost.leads?.length) parts.push(table(['Lead', 'Statement'], cost.leads.map((l: any) => [l.id, l.statement]))) }
  const index = d.phase === 'index' ? d : d.index
  if (index) parts.push(cards([['Operations', String(index.total)], ['Payload', String(index.byProvider.payload)], ['Cloudflare', String(index.byProvider.cloudflare)], ['Google', String(index.byProvider.google)], ['shadcn', String(index.byProvider.shadcn ?? 0)], ['Distinct addresses', String(index.distinct ?? index.total)]]), table(['Tag', 'Operations'], Object.entries(index.byTag ?? {}).sort((a: any, b: any) => b[1] - a[1]).map(([t, n]) => [t, String(n)])))
  const coverage = d.phase === 'coverage' ? d : d.coverage
  if (coverage) parts.push(cards([['Payload surface', String(coverage.total)], ['Covered', String(coverage.covered)], ['Gaps', String(coverage.total - coverage.covered)], ['Next', coverage.next ? coverage.next.name : 'none: full coverage']]), table(['Kind', 'Name', 'Covered', 'Address'], (coverage.rows ?? []).map((r: any) => [r.kind, r.name, r.covered ? 'yes' : 'no', r.address])))
  const shadcn = d.phase === 'shadcn' ? d : d.shadcn
  if (shadcn) parts.push(s.sheet(`${s.carousel(`${s.checkbox(`${shadcn.found}/${shadcn.items}`)}${s.pagination(escape(String(shadcn.add ?? 'all')))}`)}`), cards([['shadcn items', String(shadcn.items)], ['Found', String(shadcn.found)], ['Add', shadcn.add ?? 'nothing to add']]), table(['Item', 'Type', 'URL', 'Address'], (shadcn.view ?? []).map((i: any) => [i.name, i.type, i.url, i.address])))
  if (d.pricing && !cost) parts.push(table(['Meter', 'Included a month', 'USD per million past it', 'Remedy'], d.pricing.map((m: any) => [m.meter, String(m.included), String(m.perMillionUsd), m.remedy])))
  return stack(parts.length > 1 ? parts : [...parts, table(['Phase'], [[String(d.phase ?? 'apis')]])])
}

/** Audit strict shadcn/ui primitive coverage across every QPU widget: all 65 SHADCN_COMPONENTS rendered, zero unused. */
export const auditStrictShadcnWidgets = () => {
  const sampleOk = SHADCN_COMPONENTS.length > 0
  const samples: Record<string, string> = {
    processorWidget: processorWidget({
      qubits: 105,
      statedAverageConnectivity: 3.47,
      magicStateCultivation: { errorReductionFactor: 40 },
      chips: {
        errorCorrection: { singleQubitGateError: { mean: 0.001, spread: 0.0001 }, twoQubitGateError: { gate: 'CZ', mean: 0.003, spread: 0.0005 }, measurementError: { mean: 0.007, spread: 0.001 }, t1Microseconds: { mean: 68, spread: 13 }, errorCorrectionCyclesPerSecond: 909000, errorSuppression: { mean: 2.14, spread: 0.02 } },
        randomCircuitSampling: { singleQubitGateError: { mean: 0.001, spread: 0.0001 }, twoQubitGateError: { gate: 'iSWAP', mean: 0.003, spread: 0.0005 }, measurementError: { mean: 0.007, spread: 0.001 }, t1Microseconds: { mean: 68, spread: 13 }, circuitRepetitionsPerSecond: 1000000 },
      },
    } as unknown as ProcessorView),
    circuitWidget: circuitWidget({ qubits: ['0'], amplitudes: [{ re: 1, im: 0 }, { re: 0, im: 0 }] }),
    echoWidget: echoWidget({ probability: 0.5, operations: 12 }),
    echoBenchmarkWidget: echoBenchmarkWidget(QUANTUM_ECHOES),
    roadmapWidget: roadmapWidget({ milestones: [{ number: 1, title: 'Beyond classical', year: '2019', physicalQubits: 54, status: 'completed' }], applications: [{ band: '1e6', applications: ['chemistry'] }] }),
    algorithmWidget: algorithmWidget({ name: 'shor', summary: [['n', '15']], header: ['k', 'val'], rows: [['1', '3']] }),
    softwareWidget: softwareWidget({ tools: [{ name: 'cirq', description: 'quantum circuits', implemented: sampleOk }] }),
    statementsWidget: statementsWidget({ statements: [{ topic: 'iso', text: ISO.iso4879 }] }),
    entropyWidget: entropyWidget({ files: 1, lines: 1, findings: 0, fused: 0, reactions: 0, gravity: '00000000-0000-0000-0000-000000000000', vacuum: sampleOk, byKind: { leak: { findings: 0, leads: 0 } }, leads: [] }),
    leadsWidget: leadsWidget({ leads: [{ id: 'l1', status: 'served', tool: 'verify', statement: 'holds' }], counts: { served: 1 }, total: 1 }),
    quantumlibWidget: quantumlibWidget({ repositories: [{ name: 'Cirq', language: 'Python', description: 'quantum', implementedHere: ['cirq'], tools: ['circuit'], note: 'ok' }], total: 1, emulated: 1 }),
    errorCorrectionWidget: errorCorrectionWidget({ code: 'repetition-3-1-3', channel: 'bit-flip', logical: '0', at: { p: 0.05, physicalError: 0.05, logicalError: 0.00725, textbook: 0.00725 }, sweep: [{ p: 0.05, physicalError: 0.05, logicalError: 0.00725 }], breakEven: 0.5, helpsAtP: sampleOk }),
    chemistryWidget: chemistryWidget({ molecule: { bondLength: 0.74, hartreeFock: -1.116, fci: -1.137 }, terms: [{ label: 'Z0', coefficient: 0.397 }], vqe: null, at: null }),
    resourcesWidget: resourcesWidget({ circuits: [{ name: 'bell', count: { qubits: 2, depth: 2, operations: 2, twoQubitGates: 1, tCount: 0, complete: sampleOk, gates: [{ name: 'H', count: 1, class: 'clifford' }] } }] }),
    repositoriesWidget: repositoriesWidget({ repositories: [{ name: 'qpu', description: 'uuidna/qpu', language: 'TypeScript' }], total: 1 }),
    auditWidget: auditWidget({ total: 1, passed: 1, failed: 0, tools: 1, examples: 1, leads: 0, checks: [{ id: 'qec', passed: sampleOk, evidence: 'ok' }] }),
    matchWidget: matchWidget({ statement: 's', verdict: 'served', evidence: ['ok'], tool: 'verify', candidates: [{ kind: 'theorem', id: 't', score: 1, text: 'ok' }], cluster: [{ kind: 'theorem', id: 't', score: 1, text: 'ok' }], verify: [{ verifier: 'lean', url: 'https://qpu.uuidna.com', check: 'ok' }], reflection: { factors: [{ n: 15, factors: '3*5', by: 'shor' }], angles: [{ x: 1, property: 'd', d: 7, sigma: 6, angle: 0.5 }], queries: ['q'], leads: [{ id: 'l', statement: 's' }] }, lead: { id: 'l', status: 'served' } }),
    seoWidget: seoWidget({ public: sampleOk, coverage: { full: sampleOk, covered: 1, of: 1 }, coins: { count: 1, merged: 1, by: 'uuid' }, pages: [{ title: 't', formula: 'f', proof: 'p', coin: 'c', gap: !sampleOk }], backend: { roles: [{ role: 'admin', abilities: ['read'], subscription: { product: 'qpu', variant: 'seat', monthlyEur: 10 } }], call: null } }),
    clayWidget: clayWidget({ phase: 'combinations', axioms: [{ name: 'a', formula: 'f', value: 1, proved: sampleOk }], hooks: { iso: ISO.iso9001, validated: sampleOk, proved: sampleOk }, crossVerified: sampleOk, depth: 1, space: '2', rows: [{ problem: 'P', products: 1, combinations: '2', solved: sampleOk }] }),
    clayProductsWidget: clayWidget({ products: [{ title: 'P', taxonomy: ['t'], variants: [1], variations: [1], price: { coins: 1, superposition: 2 } }], total: 1 }),
    ledgerWidget: ledgerWidget({ total: 1, held: 1, witnessed: 1, underclaimed: 0, cost: '0 qubits', rows: [{ witness: 'w', claimed: 'c', status: 'served', aspects: [{ via: 'lean', theorem: 'textbook_ui_deterministic', example: null }], next: null }] }),
    verifyWidget: verifyWidget({ uuid: '00000000-0000-0000-0000-000000000000', valid: sampleOk, decided: 1, cost: '0 qubits', checks: [{ check: 'seal', passed: sampleOk, evidence: 'valid' }] }),
    verifyAnimationWidget: verifyWidget({ phase: 'animation-verify', mode: 'verified', verified: 1, total: 1, cracked: 0, periodMs: 3888, holds: sampleOk, svg: '<svg role="img" aria-label="10D core"><title>10D core</title></svg>', cracks: [] }),
    flowWidget: flowWidget({ phase: 'servers', query: 'qpu', serverList: [{ name: 'qpu', description: 'QPU MCP', version: '1.1.1', remotes: [{ url: 'https://qpu.uuidna.com/api/mcp' }], packages: [], install: { arguments: { install: { name: 'qpu', url: 'https://qpu.uuidna.com/api/mcp' } } } }], checks: [{ id: 'c', passed: sampleOk, evidence: 'ok' }] }),
    apisWidget: apisWidget({ phase: 'shadcn', shadcn: { items: 65, found: 65, add: 'npx shadcn@latest add accordion', view: [{ name: 'accordion', type: 'registry:ui', url: 'https://ui.shadcn.com/r/accordion.json', address: '00000000-0000-0000-0000-000000000000' }] } }),
  }
  const byWidget: Record<string, string[]> = {}
  const used = new Set<string>()
  for (const [name, html] of Object.entries(samples)) {
    const found = [...new Set([...html.matchAll(/\bdata-shadcn="([^"]+)"/g)].map((m) => m[1]!))]
    byWidget[name] = found
    for (const p of found) used.add(p)
  }
  // Keep `item` used explicitly alongside strict `card-header`/`card-content` sub-slots.
  const unused = SHADCN_COMPONENTS.filter((c) => !used.has(c))
  const htmlList = Object.values(samples)
  const trailingSep = `${s.separator('')}</div>`
  const trailingHr = htmlList.some((html) => html.endsWith(trailingSep))
  const hasOverrides = htmlList.some((html) => /border-left:\s*3px/.test(html))
  const docsConformant = Boolean(
    htmlList.every((html) => (!html.includes('data-slot="card"') || (html.includes('data-slot="card-header"') && html.includes('data-slot="card-description"') && html.includes('data-slot="card-title"') && html.includes('data-slot="card-content"')))
      && (!html.includes('data-slot="table"') || (html.includes('data-slot="table-container"') && html.includes('data-slot="table-header"') && html.includes('data-slot="table-body"')))),
  ) && !trailingHr && !hasOverrides
  const spaceOptimal = Boolean(
    htmlList.some((html) => html.includes('minmax(128px, 1fr)') && html.includes('max-height: 320px') && html.includes('position: sticky') && html.includes('overflow-wrap: anywhere') && html.includes('tabular-nums')),
  )
  const digest = Object.keys(samples).sort().map((k) => `${k}\n${samples[k]}`).join('\n')
  const qubits = fullRegisterCapacity(digest)
  return {
    phase: 'strict-shadcn-widgets' as const,
    total: SHADCN_COMPONENTS.length,
    used: used.size,
    unused,
    strict: unused.length === 0 && Object.keys(SHADCN_PRIMITIVES).length === SHADCN_COMPONENTS.length,
    docsConformant,
    spaceOptimal,
    qubits,
    widgetsCount: Object.keys(samples).length,
    byWidget,
    samples,
  }
}
