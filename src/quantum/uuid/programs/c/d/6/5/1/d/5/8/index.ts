// The MCP Apps surface: the extension, the ui:// view, the build address.
import { PROSE } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { KEY, SCAN, hue } from '../../../../../../../../7/2/1/a/a/e/7/d/index.ts'
import { VERSION } from '../../../../../../../0/7/0/9/8/4/3/index.ts'
import { uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'

export const MCP_APPS = TABLES.MCP_APPS

export const UI_TOKENS = TABLES.UI_TOKENS as unknown as readonly [string, string, string][]

const PROTOCOL_VERSION = /\/(\d{4}-\d{2}-\d{2})\//.exec(MCP_APPS.specification)?.[1] ?? '2026-01-26'

export const ui = (tool: string, key: number = KEY): { uri: string; name: string; mimeType: string; html: string; csp: { connectDomains: string[]; resourceDomains: string[] }; prefersBorder: boolean } => {
  const accent = `hsl(${hue(key)} 62% 44%)`
  const html = `<!doctype html>
<html lang="en" data-create="https://ui.shadcn.com/create"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>qpu · ${tool}</title>
<style>
@layer ui-sdk;
:root { color-scheme: light dark; --a432-key: ${key}; --a432-accent: ${accent}; --qpu-coin: ${accent}; --qpu-coil: hsl(${hue(key) + key / 9} 62% 44%); --chart-1: hsl(12 76% 61%); --chart-2: hsl(173 58% 39%); --chart-3: hsl(197 37% 24%); --chart-4: hsl(43 74% 66%); --chart-5: hsl(27 87% 67%); ${UI_TOKENS.map(([t, h, d]) => `${t}: var(${h}, ${d});`).join(' ')} --color-background-primary: #ffffff; --color-background-secondary: #f4f4f5; --color-background-tertiary: #f4f4f5; --color-border-primary: #e4e4e7; --color-text-primary: #09090b; --color-text-secondary: #52525b; --color-text-tertiary: #52525b; --background: var(--color-background-primary); --foreground: var(--color-text-primary); --card: var(--color-background-primary); --card-foreground: var(--color-text-primary); --popover: var(--color-background-primary); --popover-foreground: var(--color-text-primary); --primary: var(--color-text-primary); --primary-foreground: var(--color-background-primary); --secondary: var(--color-background-secondary); --secondary-foreground: var(--color-text-primary); --muted: var(--color-background-tertiary); --muted-foreground: var(--color-text-secondary); --accent: var(--color-background-secondary); --accent-foreground: var(--color-text-primary); --destructive: #b91c1c; --destructive-foreground: #fafafa; --border: var(--color-border-primary); --input: var(--color-border-primary); --ring: var(--color-text-secondary); --radius: 0.5rem; --ui-background: var(--background); --ui-foreground: var(--foreground); --ui-muted: var(--muted); --ui-muted-foreground: var(--muted-foreground); --ui-border: var(--border); --ui-input: var(--input); --ui-primary: var(--primary); --ui-primary-foreground: var(--primary-foreground); --ui-destructive: var(--destructive); --ui-ring: var(--ring); --ui-ring-border: var(--ring); --ui-radius: var(--radius); --ui-spacing: 0.25rem; --ui-font-sans: var(--font-sans, ui-sans-serif, system-ui, sans-serif); --ui-font-mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not([data-color-scheme="light"]) { --color-background-primary: #09090b; --color-background-secondary: #18181b; --color-background-tertiary: #27272a; --color-border-primary: #27272a; --color-text-primary: #fafafa; --color-text-secondary: #d4d4d8; --color-text-tertiary: #a1a1aa; --destructive: #7f1d1d; --destructive-foreground: #fafafa; --chart-1: hsl(220 70% 50%); --chart-2: hsl(160 60% 45%); --chart-3: hsl(30 80% 55%); --chart-4: hsl(280 65% 60%); --chart-5: hsl(340 75% 55%); }
}
[data-color-scheme="dark"] { color-scheme: dark; }
[data-color-scheme="light"] { color-scheme: light; }
:root[data-theme="dark"], :root[data-color-scheme="dark"] { --color-background-primary: #09090b; --color-background-secondary: #18181b; --color-background-tertiary: #27272a; --color-border-primary: #27272a; --color-text-primary: #fafafa; --color-text-secondary: #d4d4d8; --color-text-tertiary: #a1a1aa; --destructive: #7f1d1d; --destructive-foreground: #fafafa; --chart-1: hsl(220 70% 50%); --chart-2: hsl(160 60% 45%); --chart-3: hsl(30 80% 55%); --chart-4: hsl(280 65% 60%); --chart-5: hsl(340 75% 55%); }
:root[data-theme="light"], :root[data-color-scheme="light"] { --color-background-primary: #ffffff; --color-background-secondary: #f4f4f5; --color-background-tertiary: #f4f4f5; --color-border-primary: #e4e4e7; --color-text-primary: #09090b; --color-text-secondary: #52525b; --color-text-tertiary: #52525b; }
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; font-family: var(--ui-font-sans); color: var(--ui-foreground); background: var(--ui-background); -webkit-font-smoothing: antialiased; }
body { padding: 2px; font-size: 12px; line-height: 1.35; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.qpu-probe { color: var(--qpu-probe); }
a, a:link, a:visited { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; }
.qpu-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 4px; padding: 2px 6px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--card); font-size: 11px; color: var(--muted-foreground); }
.qpu-title { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; color: var(--foreground); }
.qpu-pill { padding: 0 6px; border-radius: 9999px; border: 1px solid var(--border); background: var(--secondary); color: var(--secondary-foreground); font-size: 10px; line-height: 1.4; font-weight: 500; }
#goalBtn { cursor: pointer; }
.qpu-pill[data-state="ok"] { border-color: var(--border); color: var(--foreground); }
.qpu-pill[data-state="error"] { border-color: var(--destructive); color: var(--destructive-foreground); background: var(--destructive); }
details.qpu-auth, details.qpu-raw { font-size: 11px; color: var(--muted-foreground); }
details.qpu-auth > summary, details.qpu-raw > summary { cursor: pointer; user-select: none; list-style: none; padding: 1px 6px; border-radius: var(--radius); border: 1px solid var(--border); background: var(--secondary); color: var(--secondary-foreground); display: inline-flex; align-items: center; font-weight: 500; line-height: 1.3; }
details.qpu-auth[open] { width: 100%; margin-top: 4px; }
.qpu-view { min-width: 0; }
.qpu-view a, .qpu-view a:link, .qpu-view a:visited { color: inherit; text-decoration: none; }
.qpu-view .qpu-block { background: var(--card); color: var(--card-foreground); border: 1px solid var(--border); border-radius: var(--radius); padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; min-width: 0; overflow: hidden; }
.qpu-view .qpu-block > .qpu-hero:empty { display: none; }
.qpu-view .qpu-block h1, .qpu-view .qpu-block h2, .qpu-view .qpu-block h3 { color: var(--card-foreground); margin: 0; font-size: 13px; line-height: 1.25; font-weight: 600; }
.qpu-view .qpu-block p { color: var(--muted-foreground); margin: 0; font-size: 11px; line-height: 1.35; }
.qpu-block > [role="heading"]:not([data-slot]) { color: var(--muted-foreground); font-size: 11px; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
.qpu-block details[data-slot="collapsible"] { margin: 0; }
.qpu-block summary[data-slot="collapsible-trigger"] { cursor: pointer; list-style: none; display: inline-flex; align-items: center; gap: 4px; font-size: 10px; font-weight: 500; color: var(--muted-foreground); }
.qpu-view nav.qpu-type { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; margin: 0; }
.qpu-view a.qpu-type, .qpu-view .qpu-block a.qpu-type, .qpu-view nav.qpu-type a { display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 9999px; border: 1px solid var(--border); background: var(--secondary); color: var(--secondary-foreground); font-size: 10px; line-height: 1.4; text-decoration: none; white-space: nowrap; }
.qpu-view .qpu-block nav a { display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 9999px; border: 1px solid var(--border); background: var(--secondary); color: var(--secondary-foreground); font-size: 10px; line-height: 1.4; text-decoration: none; white-space: nowrap; }
.qpu-view .qpu-block [role="heading"], .qpu-view .qpu-block [data-slot="card-title"], .qpu-view .qpu-block [data-slot="card-description"] { min-width: 0; overflow-wrap: anywhere; word-break: break-word; }
.qpu-view .qpu-block [role="heading"] { color: var(--card-foreground); }
[data-slot="card-title"], .qpu-kv span { white-space: normal; text-overflow: clip; overflow-wrap: anywhere; word-break: break-word; }
[data-slot="card"], [data-slot="card-title"], [data-slot="card-description"], [data-slot="card-content"] { min-width: 0; white-space: normal; overflow-wrap: anywhere; word-break: break-word; }
[data-shadcn] { box-sizing: border-box; }
[data-slot="table-row"]:hover { background: var(--muted); }
[data-slot="message-scroller-provider"], [data-slot="message-scroller"], [data-slot="message-scroller-content"], [data-slot="message-content"] { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
[data-slot="message-scroller-viewport"] { max-height: 260px; overflow-y: auto; min-width: 0; }
[data-slot="bubble"] { background: var(--card); color: var(--card-foreground); border: 1px solid var(--border); border-radius: var(--radius); padding: 4px 8px; }
[data-slot="trace"] { font-family: var(--ui-font-mono); font-size: 10px; color: var(--muted-foreground); }
.qpu-args { color: var(--muted-foreground); font-size: 11px; margin-bottom: 4px; white-space: pre-wrap; word-break: break-word; }
.qpu-args:empty { display: none; }
.qpu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); gap: 4px; margin-bottom: 4px; }
.qpu-kv { padding: 4px 6px; border-radius: var(--radius); border: 1px solid var(--border); background: var(--card); color: var(--card-foreground); font-size: 11px; min-width: 0; overflow: hidden; }
.qpu-kv b { display: block; font-size: 10px; color: var(--muted-foreground); font-weight: 500; }
.qpu-kv span { display: block; white-space: normal; overflow-wrap: anywhere; word-break: break-word; font-variant-numeric: tabular-nums; }
.qpu-verify { display: flex; flex-direction: column; gap: 4px; margin-top: 4px; }
.qpu-verify div { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.qpu-ask, #view label { display: flex; gap: 6px; align-items: center; margin-top: 4px; }
.qpu-ask input { flex: 1; min-width: 0; min-height: 24px; font: inherit; padding: 2px 6px; border: 1px solid var(--input); border-radius: var(--radius); background: var(--background); color: var(--foreground); }
.qpu-verify button, .qpu-ask button, [data-slot="radio-group-item"] { min-height: 24px; font: inherit; font-size: 11px; font-weight: 500; padding: 2px 8px; border-radius: var(--radius); border: 1px solid var(--border); background: var(--secondary); color: var(--secondary-foreground); cursor: pointer; }
.qpu-verify button:first-child, .qpu-ask button { background: var(--primary); color: var(--primary-foreground); border-color: var(--primary); }
.qpu-verify span { font-size: 11px; color: var(--muted-foreground); }
:focus-visible { outline: 2px solid var(--ring, currentColor); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none; transition: none; } }
pre { background: var(--muted); color: var(--foreground); border: 1px solid var(--border); border-radius: var(--radius); padding: 6px 8px; overflow: auto; max-height: 160px; margin: 4px 0 0; font-size: 11px; white-space: pre-wrap; word-break: break-word; }
</style></head>
<body>
<div data-slot="menubar" data-shadcn="menubar" class="qpu-bar"><span class="qpu-title"><span>qpu · ${tool}</span><span id="status" data-slot="badge" data-shadcn="badge" data-variant="secondary" class="qpu-pill" data-state="init">init</span><button id="goalBtn" data-slot="badge" data-shadcn="badge" data-variant="outline" data-goal="/goal" class="qpu-pill" type="button">/goal</button></span><details class="qpu-auth" data-slot="collapsible" data-shadcn="collapsible"><summary data-slot="collapsible-trigger">Auth</summary><div data-slot="field-group" data-shadcn="field"><div data-slot="field" data-shadcn="field" class="qpu-ask"><label data-slot="field-label" data-shadcn="label" for="k" class="sr-only">Token</label><span data-slot="input-group" data-shadcn="input-group"><input data-slot="input-group-input" data-shadcn="input" data-agent-secret id="k" type="password" autocomplete="off" spellcheck="false" aria-label="token"></span><button data-slot="button" data-shadcn="button" id="ok" type="button">Accept</button><span id="tok"></span></div></div></details></div>
${tool === 'chat' ? '<div data-slot="field-group" data-shadcn="field"><div data-slot="field" data-shadcn="field" class="qpu-ask"><label data-slot="field-label" data-shadcn="label" for="s" class="sr-only">Problem</label><span data-slot="input-group" data-shadcn="input-group"><input data-slot="input-group-input" data-shadcn="input" id="s" aria-label="problem"></span><button data-slot="button" data-shadcn="button" id="go" type="button">Ask</button></div></div>' : ''}
<div id="args" data-slot="sonner" data-shadcn="sonner" class="qpu-args" role="status" aria-live="polite"></div>
${tool === 'chat' ? '<div data-slot="message-scroller-provider"><div id="view" data-slot="message-scroller" data-shadcn="message-scroller" class="qpu-view" data-tool="chat"><div data-slot="message-scroller-viewport"><div data-slot="message-scroller-content"><div data-slot="message-scroller-item"><article data-slot="message" data-shadcn="message"><div data-slot="message-content"><div data-slot="bubble" data-shadcn="bubble"><div data-slot="bubble-content"></div></div><div data-slot="trace" data-shadcn="trace"><div data-slot="trace-line">ready</div></div><pre data-slot="code-block" data-shadcn="code-block"></pre></div></article></div></div></div></div></div>' : `<div id="view" data-slot="card-group" data-shadcn="card" class="qpu-view" data-tool="${tool}"><span data-slot="spinner" data-shadcn="spinner"></span> ${PROSE.quantumProcessingMcpApps_s1}<div data-slot="skeleton" data-shadcn="skeleton"></div></div>`}
<script>
(function () {
  var seq = 0, view = document.getElementById('view'), args = document.getElementById('args'), statusEl = document.getElementById('status'), pending = {}
  var send = function (m) { parent.postMessage(Object.assign({ jsonrpc: '2.0' }, m), '*') }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
  var setStatus = function (state, label) { if (statusEl) { statusEl.setAttribute('data-state', state); statusEl.textContent = label || state } }
  var size = function () { var h = Math.min(Math.max(Math.ceil(document.documentElement.scrollHeight), 48), 520); send({ method: 'ui/notifications/size-changed', params: { height: h } }) }
  var resolveColor = function (raw) {
    if (!raw || typeof document === 'undefined' || !document.body) return raw || ''
    if (/^(#|rgb|color\\(srgb)/i.test(raw)) return raw
    var el = document.createElement('span')
    el.className = 'qpu-probe'
    el.style.setProperty('--qpu-probe', raw)
    document.body.appendChild(el)
    var c = getComputedStyle(el).color
    el.remove()
    return c || raw
  }
  var luma = function (raw) {
    var c = resolveColor(String(raw || '').trim())
    var m = c && c.match(/^rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)/)
    var cs = !m && c && c.match(/^color\\(srgb\\s+([\\d.]+)\\s+([\\d.]+)\\s+([\\d.]+)/i)
    var hex6 = !m && !cs && /^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/i.exec(c)
    var hex3 = !m && !cs && !hex6 && /^#([0-9a-f]{3})$/i.exec(c)
    var r = m ? +m[1] : cs ? +cs[1] * 255 : hex6 ? parseInt(hex6[1].slice(0, 2), 16) : hex3 ? parseInt(hex3[1][0] + hex3[1][0], 16) : -1
    var g = m ? +m[2] : cs ? +cs[2] * 255 : hex6 ? parseInt(hex6[1].slice(2, 4), 16) : hex3 ? parseInt(hex3[1][1] + hex3[1][1], 16) : -1
    var b = m ? +m[3] : cs ? +cs[3] * 255 : hex6 ? parseInt(hex6[1].slice(4, 6), 16) : hex3 ? parseInt(hex3[1][2] + hex3[1][2], 16) : -1
    return r >= 0 ? (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 : -1
  }
  var applyHostContext = function (ctx) {
    if (!ctx || typeof ctx !== 'object') return
    var root = document.documentElement, rs = root.style, gcs = getComputedStyle(root)
    if (ctx.site || ctx.host) root.dataset.host = String(ctx.site || ctx.host)
    if (ctx.create) root.dataset.create = String(ctx.create)
    if (ctx.styles && ctx.styles.variables) {
      var vars = ctx.styles.variables
      var hostMap = {
        '--color-background-primary': ['--background', '--card', '--popover', '--ui-background'],
        '--color-background-secondary': ['--secondary'],
        '--color-background-tertiary': ['--muted', '--ui-muted'],
        '--color-border-primary': ['--border', '--input', '--ui-border', '--ui-input'],
        '--color-text-primary': ['--foreground', '--card-foreground', '--popover-foreground', '--ui-foreground'],
        '--color-text-secondary': ['--muted-foreground', '--ring', '--ui-muted-foreground', '--ui-ring', '--ui-ring-border'],
        '--border-radius-md': ['--radius', '--ui-radius'],
      }
      for (var vk in vars) {
        var val = String(vars[vk])
        rs.setProperty(vk, val)
        var aliases = hostMap[vk]
        if (aliases) for (var ai = 0; ai < aliases.length; ai++) rs.setProperty(aliases[ai], val)
      }
    }
    if (ctx.theme === 'dark' || ctx.theme === 'light') { root.dataset.theme = ctx.theme; root.dataset.colorScheme = ctx.theme }
    else {
      var bgRaw = gcs.getPropertyValue('--color-background-primary').trim() || getComputedStyle(document.body).backgroundColor
      var bgLum = luma(bgRaw), sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      if ((bgLum >= 0 && bgLum < 0.35) || (bgLum < 0 && sysDark)) {
        root.dataset.theme = 'dark'
        root.dataset.colorScheme = 'dark'
      }
    }
    if (root.dataset.theme === 'dark' || root.dataset.colorScheme === 'dark') {
      var priLum = luma(gcs.getPropertyValue('--color-text-primary').trim())
      if (priLum < 0 || priLum < 0.7) {
        rs.setProperty('--color-text-primary', '#fafafa')
        rs.setProperty('--foreground', '#fafafa')
        rs.setProperty('--ui-foreground', '#fafafa')
        rs.setProperty('--card-foreground', '#fafafa')
        rs.setProperty('--text-primary', '#fafafa')
      }
      var secLum = luma(getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim())
      if (secLum < 0 || secLum < 0.55) {
        rs.setProperty('--color-text-secondary', '#d4d4d8')
        rs.setProperty('--muted-foreground', '#d4d4d8')
        rs.setProperty('--ui-muted-foreground', '#d4d4d8')
        rs.setProperty('--text-secondary', '#d4d4d8')
      }
      var terLum = luma(gcs.getPropertyValue('--color-text-tertiary').trim())
      if (terLum < 0 || terLum < 0.45) {
        rs.setProperty('--color-text-tertiary', '#a1a1aa')
        rs.setProperty('--text-muted', '#a1a1aa')
      }
    } else {
      var priLight = luma(gcs.getPropertyValue('--color-text-primary').trim())
      if (priLight > 0.45) {
        rs.setProperty('--color-text-primary', '#09090b')
        rs.setProperty('--foreground', '#09090b')
        rs.setProperty('--ui-foreground', '#09090b')
        rs.setProperty('--card-foreground', '#09090b')
        rs.setProperty('--text-primary', '#09090b')
      }
      var secLight = luma(getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim())
      if (secLight > 0.65) {
        rs.setProperty('--color-text-secondary', '#52525b')
        rs.setProperty('--muted-foreground', '#52525b')
        rs.setProperty('--ui-muted-foreground', '#52525b')
        rs.setProperty('--text-secondary', '#52525b')
      }
      var terLight = luma(gcs.getPropertyValue('--color-text-tertiary').trim())
      if (terLight > 0.7) {
        rs.setProperty('--color-text-tertiary', '#52525b')
        rs.setProperty('--text-muted', '#52525b')
      }
    }
    if (ctx.styles && ctx.styles.css && ctx.styles.css.fonts) {
      var st = document.getElementById('qpu-host-fonts') || document.head.appendChild(document.createElement('style'))
      st.id = 'qpu-host-fonts'; st.textContent = String(ctx.styles.css.fonts)
    }
    size()
  }
  var samples = [], period = ${key * SCAN.vortex}
  if ('${tool}' !== 'chat') document.addEventListener('pointerdown', function (e) { var a = document.getAnimations ? document.getAnimations()[0] : null; var phase = (a && typeof a.currentTime === 'number' ? a.currentTime : performance.now()) % period; var nonce = (self.crypto && crypto.getRandomValues) ? crypto.getRandomValues(new Uint32Array(1))[0] : 0; samples.push({ phase: phase, t: performance.now(), nonce: nonce, x: e.clientX, y: e.clientY }); document.documentElement.style.setProperty('--qpu-phase', String(Math.floor(phase))); if (samples.length % 36 === 0) send({ id: ++seq, method: 'tools/call', params: { name: 'seal', arguments: { text: location.href, entropy: samples.slice(-36) } } }) })
  var parsePayload = function (r) {
    if (r && r.structuredContent !== undefined) return r.structuredContent
    if (r && Array.isArray(r.content) && r.content[0] && typeof r.content[0].text === 'string') {
      try { return JSON.parse(r.content[0].text) } catch (_e) { return r.content[0].text }
    }
    return r
  }
  var summaryHtml = function (payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return ''
    var keys = Object.keys(payload), out = '<div data-slot="card-group" class="qpu-grid">', count = 0
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], v = payload[k]
      if (v === undefined || typeof v === 'function') continue
      var val = Array.isArray(v) ? '[' + v.length + ']' : (v && typeof v === 'object') ? '{' + Object.keys(v).length + '}' : String(v)
      out += '<div data-slot="card" class="qpu-kv"><div data-slot="card-header"><b data-slot="card-title">' + esc(k) + '</b></div><span data-slot="card-content">' + esc(val) + '</span></div>'
      count++
    }
    return count ? out + '</div>' : ''
  }
  var render = function (r, el) {
    var meta = r && r._meta ? r._meta : {}, target = el || document.getElementById('view'), goalBtn = document.getElementById('goalBtn')
    if (goalBtn && meta.goal && meta.goal.path) { goalBtn.setAttribute('data-goal', String(meta.goal.path)); goalBtn.setAttribute('data-family', meta.goal.family ? String(meta.goal.family) : ''); goalBtn.textContent = meta.goal.family ? '/goal · ' + meta.goal.family : '/goal' }
    if (meta.theme) for (var k in meta.theme) target.style.setProperty(k, meta.theme[k])
    setStatus(r && r.isError ? 'error' : 'ok', r && r.isError ? 'error' : 'ok')
    var payload = parsePayload(r)
    if (meta.widget) {
      target.innerHTML = meta.widget
      var blks = target.querySelectorAll('.qpu-block')
      for (var bi = 0; bi < blks.length; bi++) {
        var blk = blks[bi]
        ;['--surface-1', '--surface-2', '--text-primary', '--text-secondary', '--text-muted', '--fill-accent', '--border', '--radius', '--font-sans', '--qpu-surface', '--qpu-ink', 'border-left', 'padding-left'].forEach(function (p) { blk.style.removeProperty(p) })
      }
      var navs = target.querySelectorAll('.qpu-block nav.qpu-type')
      for (var ni = 0; ni < navs.length; ni++) {
        var nav = navs[ni]
        var navLinks = nav.querySelectorAll('a')
        for (var li = 0; li < navLinks.length; li++) {
          navLinks[li].classList.add('qpu-type')
          navLinks[li].style.removeProperty('color')
          navLinks[li].style.removeProperty('text-decoration')
        }
        if (nav.closest && nav.closest('details')) continue
        var det = document.createElement('details'), sum = document.createElement('summary')
        det.setAttribute('data-slot', 'collapsible'); det.setAttribute('data-shadcn', 'collapsible')
        sum.setAttribute('data-slot', 'collapsible-trigger')
        sum.textContent = navLinks.length + ' parts'
        nav.parentNode.insertBefore(det, nav); det.appendChild(sum); det.appendChild(nav)
      }
    } else {
      var rawJson = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 1)
      var grid = summaryHtml(payload)
      target.innerHTML = grid ? grid + '<details data-slot="collapsible" data-shadcn="collapsible" class="qpu-raw"><summary data-slot="collapsible-trigger">JSON (' + (rawJson ? rawJson.length : 0) + ' chars)</summary><pre data-slot="code-block" data-shadcn="code-block">' + esc(rawJson) + '</pre></details>' : '<pre data-slot="code-block" data-shadcn="code-block">' + esc(rawJson) + '</pre>'
    }
    var sc = r && r.structuredContent, v = sc && (sc.verify || (sc.decision && sc.decision.verify))
    if (v && v.length) {
      var box = document.createElement('div'); box.className = 'qpu-verify'
      v.forEach(function (x) {
        var row = document.createElement('div'), b = document.createElement('button'), out = document.createElement('span')
        b.type = 'button'; b.setAttribute('data-slot', 'button'); b.setAttribute('data-shadcn', 'button'); b.setAttribute('data-agent-confirm', 'Verifies ' + x.theorem); b.textContent = 'Verify ' + x.theorem
        b.onclick = function () { var id = ++seq; pending[id] = function (m) { var a = m.result && m.result.structuredContent; out.textContent = a ? (a.accepted ? ' accepted: ' : ' unaccepted: ') + (a.statement || a.theorem) : ' ' + JSON.stringify(m.error || m.result) }; out.textContent = ' asking'; send({ id: id, method: 'tools/call', params: x.call }) }
        row.appendChild(b)
        if (x.online) {
          var sl = document.createElement('button')
          sl.type = 'button'; sl.setAttribute('data-slot', 'button'); sl.setAttribute('data-shadcn', 'button'); sl.setAttribute('data-variant', 'outline'); sl.textContent = 'Lean source'
          sl.onclick = function () { send({ id: ++seq, method: 'ui/open-link', params: { url: x.online } }) }
          row.appendChild(sl)
        }
        row.appendChild(out); box.appendChild(row)
      })
      target.appendChild(box)
    }
    size()
  }
  window.addEventListener('message', function (e) {
    var m = e.data || {}
    if (m.method === 'ping' && m.id !== undefined) { send({ id: m.id, result: {} }); return }
    if (m.id === 1) {
      if (m.result) { applyHostContext(m.result.hostContext); setStatus('ready', 'ready'); send({ method: 'ui/notifications/initialized' }) }
      else if (m.error) { setStatus('error', 'error'); view.textContent = (m.error.message || JSON.stringify(m.error)); size() }
      return
    }
    if (m.method === 'ui/notifications/host-context-changed') { applyHostContext(m.params); return }
    if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; size(); return }
    if (m.method === 'ui/notifications/tool-input') { var show = function (v) { if (!v || typeof v !== 'object') return v; var o = Array.isArray(v) ? [] : {}; if (Array.isArray(v)) return v.map(show); for (var key in v) o[key] = /token|secret|password|authorization|api[-_]?key/i.test(key) && typeof v[key] === 'string' ? '[sealed]' : show(v[key]); return o }; args.textContent = JSON.stringify(show(m.params && m.params.arguments)); size() }
    if (m.method === 'ui/notifications/tool-result' && m.params) render(m.params)
    if (m.method === 'ui/notifications/tool-cancelled') { setStatus('error', 'cancelled'); view.textContent = 'cancelled'; size() }
  })
  var ask = function (s, choice) {
    var id = ++seq
    var host = view.querySelector('[data-slot="message-scroller-content"]') || view
    var item = document.createElement('div'); item.setAttribute('data-slot', 'message-scroller-item')
    var msg = document.createElement('article'); msg.setAttribute('data-slot', 'message'); msg.setAttribute('data-shadcn', 'message')
    var mc = document.createElement('div'); mc.setAttribute('data-slot', 'message-content')
    var bub = document.createElement('div'); bub.setAttribute('data-slot', 'bubble'); bub.setAttribute('data-shadcn', 'bubble')
    var bc = document.createElement('div'); bc.setAttribute('data-slot', 'bubble-content')
    bub.appendChild(bc); mc.appendChild(bub); msg.appendChild(mc); item.appendChild(msg)
    host.insertBefore(item, host.firstChild)
    pending[id] = function (m) {
      var r = m.result || { structuredContent: m.error }, q = r.structuredContent && r.structuredContent.question
      render(r, bc)
      if (q) {
        var grp = document.createElement('div'); grp.setAttribute('data-slot', 'radio-group'); grp.setAttribute('data-shadcn', 'radio-group'); grp.setAttribute('role', 'radiogroup'); grp.setAttribute('aria-label', String(q.asks || 'Choice'))
        mc.append(q.asks)
        q.options.forEach(function (o) {
          var opt = document.createElement('button')
          opt.type = 'button'; opt.setAttribute('role', 'radio'); opt.setAttribute('data-slot', 'radio-group-item'); opt.setAttribute('data-shadcn', 'radio-group'); opt.setAttribute('aria-checked', 'false'); opt.setAttribute('aria-label', String(o)); opt.textContent = String(o)
          opt.onclick = function () { ask(s, o) }
          grp.appendChild(opt)
        })
        mc.appendChild(grp)
      }
    }
    send({ id: id, method: 'tools/call', params: { name: 'match', arguments: { statement: s, chat: { choice: choice } } } })
  }
  var s = document.getElementById('s'), go = function () { if (s.value) ask(s.value); s.value = '' }; if (s) { s.onkeydown = function (e) { if (e.key === 'Enter') go() }; document.getElementById('go').onclick = go }
  var k = document.getElementById('k'), ok = document.getElementById('ok'), tok = document.getElementById('tok')
  var accept = function () {
    var raw = k.value
    k.value = ''
    if (!raw || !(self.crypto && crypto.subtle && self.TextEncoder)) { tok.textContent = ' refused'; return }
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw)).then(function (buf) {
      var hex = Array.from(new Uint8Array(buf)).map(function (b) { return ('0' + b.toString(16)).slice(-2) }).join('')
      send({ method: 'ui/accept-token', params: { authorization: raw } })
      raw = ''
      var id = ++seq
      pending[id] = function (m) { var a = m.result && m.result.structuredContent; tok.textContent = a && a.accepted && a.secret === false && a.travelled === false ? ' accepted' : ' refused' }
      send({ id: id, method: 'tools/call', params: { name: 'seal', arguments: { token: { witness: hex, via: 'widget' } } } })
    }).catch(function () { tok.textContent = ' refused' })
  }
  var goalBtn = document.getElementById('goalBtn')
  if (goalBtn) goalBtn.onclick = function () { var fam = goalBtn.getAttribute('data-family'); var nist = fam ? { goals: true, family: fam } : { goals: true }; var id = ++seq; pending[id] = function (m) { if (m && m.result) render(m.result) }; send({ id: id, method: 'tools/call', params: { name: 'imagine', arguments: { catalog: { nist: nist } } } }) }
  if (k && ok) { k.onkeydown = function (e) { if (e.key === 'Enter') accept() }; ok.onclick = accept }
  var shadcnPal = new Set(['slate','gray','zinc','neutral','stone','red','orange','amber','yellow','lime','green','emerald','teal','cyan','sky','blue','indigo','violet','purple','fuchsia','pink','rose'])
  var shadcnPfx = new Set(['bg','text','border','ring','fill','stroke']), shadcnBw = new Set(['white','black']), shadcnObs = false
  var gateShadcnNode = function (el) {
    if (!el || el.nodeType !== 1 || !el.getAttribute) return 0
    var n = 0, st = el.getAttribute('style'), cn = el.getAttribute('class')
    if (st) { var keep = st.split(';').map(function (d) { return d.trim() }).filter(function (d) { return d.indexOf('--') === 0 }).join(';'); if (keep !== st.trim()) { if (keep) el.setAttribute('style', keep); else el.removeAttribute('style'); n++ } }
    if (cn && typeof cn === 'string') {
      var toks = cn.split(/\\s+/).filter(Boolean), kept = toks.filter(function (t) {
        var ps = t.split('-'); var raw = (shadcnPfx.has(ps[0]) && ps.length >= 3 && shadcnPal.has(ps[1])) || ((ps[0] === 'bg' || ps[0] === 'text') && ps.length === 2 && shadcnBw.has(ps[1]))
        var sp = ps[0] === 'space' && (ps[1] === 'x' || ps[1] === 'y'); var dk = t.slice(0, 5) === 'dark:' && shadcnPfx.has(t.slice(5).split('-')[0])
        return !(raw || sp || dk)
      })
      if (kept.length !== toks.length) { el.setAttribute('class', kept.join(' ')); n += toks.length - kept.length }
    }
    return n
  }
  var gateShadcnDom = function (root) { if (shadcnObs || !root || !root.querySelectorAll) return; shadcnObs = true; try { var hits = gateShadcnNode(root); var list = root.querySelectorAll('[style],[class]'); for (var i = 0; i < list.length; i++) hits += gateShadcnNode(list[i]); document.documentElement.setAttribute('data-shadcn-gate', hits ? 'remediated:' + hits : 'strict') } finally { shadcnObs = false } }
  if (typeof MutationObserver === 'function') new MutationObserver(function () { gateShadcnDom(document.documentElement) }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class'] })
  gateShadcnDom(document.documentElement)
  applyHostContext({})
  send({ id: ++seq, method: 'ui/initialize', params: { protocolVersion: '${PROTOCOL_VERSION}', appCapabilities: { availableDisplayModes: ['inline'] }, appInfo: { name: 'qpu', version: '${VERSION}' } } })
  new ResizeObserver(size).observe(document.documentElement)
})()
</script></body></html>
`
  return { uri: `ui://qpu/${tool}`, name: `qpu · ${tool}`, mimeType: MCP_APPS.mimeType, html, csp: { connectDomains: [], resourceDomains: [] }, prefersBorder: true }
}

export const build = (toolsNow: readonly string[]): string => uuid(`catalogue${toolsNow.join(',')}`).slice(0, 8)
