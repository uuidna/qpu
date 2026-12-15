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
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>qpu · ${tool}</title>
<style>
:root { color-scheme: light dark; --a432-key: ${key}; --a432-accent: ${accent}; --qpu-coin: ${accent}; --qpu-coil: hsl(${hue(key) + key / 9} 62% 44%); --chart-1: ${accent}; --chart-2: hsl(${(hue(key) + 72) % 360} 62% 46%); --chart-3: hsl(${(hue(key) + 144) % 360} 58% 44%); --chart-4: hsl(${(hue(key) + 216) % 360} 60% 48%); --chart-5: hsl(${(hue(key) + 288) % 360} 60% 46%); --background: var(--color-background-primary, var(--surface-2)); --foreground: var(--color-text-primary, var(--text-primary)); --card: var(--color-background-secondary, var(--surface-1)); --card-foreground: var(--color-text-primary, var(--text-primary)); --muted: var(--color-background-tertiary, var(--surface-1)); --muted-foreground: var(--color-text-tertiary, var(--text-muted)); --primary: var(--a432-accent); --primary-foreground: var(--color-background-primary, var(--surface-2)); --secondary: var(--color-background-secondary, var(--surface-1)); --secondary-foreground: var(--color-text-primary, var(--text-primary)); --accent: var(--a432-accent); --border: var(--color-border-primary, var(--border)); --input: var(--color-border-primary, var(--border)); --ring: var(--a432-accent); ${UI_TOKENS.map(([t, h, d]) => `${t}: var(${h}, ${d});`).join(' ')} }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --color-background-primary: #18181b; --color-background-secondary: #27272a; --color-background-tertiary: #1f1f23; --color-border-primary: #3f3f46; --color-text-primary: #f4f4f5; --color-text-secondary: #d4d4d8; --color-text-tertiary: #a1a1aa; }
}
:root[data-theme="dark"] { --color-background-primary: #18181b; --color-background-secondary: #27272a; --color-background-tertiary: #1f1f23; --color-border-primary: #3f3f46; --color-text-primary: #f4f4f5; --color-text-secondary: #d4d4d8; --color-text-tertiary: #a1a1aa; }
:root[data-theme="light"] { --color-background-primary: #ffffff; --color-background-secondary: #f4f4f5; --color-background-tertiary: #fafafa; --color-border-primary: #e4e4e7; --color-text-primary: #18181b; --color-text-secondary: #52525b; --color-text-tertiary: #71717a; }
html, body { margin: 0; padding: 0; font-family: var(--font-sans, system-ui, sans-serif); color: var(--foreground); background: var(--background); }
body { padding: 6px; box-sizing: border-box; }
.qpu-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--gap-sm); margin-bottom: var(--gap-sm); font-size: var(--font-size-footnote); color: var(--color-text-secondary, var(--text-secondary)); }
.qpu-title { display: inline-flex; align-items: center; gap: var(--gap-xs); font-weight: 600; color: var(--foreground); }
.qpu-pill { padding: 1px 6px; border-radius: 999px; border: thin solid var(--border); background: var(--card); color: var(--color-text-secondary, var(--text-secondary)); font-size: 11px; }
.qpu-pill[data-state="ok"] { border-color: var(--qpu-accent, var(--accent)); color: var(--foreground); }
.qpu-pill[data-state="error"] { border-color: #ef4444; color: #ef4444; }
details.qpu-auth, details.qpu-raw { font-size: var(--font-size-footnote); color: var(--color-text-secondary, var(--text-secondary)); }
details.qpu-auth > summary, details.qpu-raw > summary { cursor: pointer; user-select: none; list-style: none; padding: 2px 6px; border-radius: var(--radius); border: thin solid var(--border); display: inline-block; }
details.qpu-auth[open] { width: 100%; margin-top: var(--gap-xs); }
.qpu-block { border-left: 3px solid var(--qpu-accent, var(--accent)); padding-left: var(--pad-sm); }
[data-shadcn] { box-sizing: border-box; }
.qpu-args { color: var(--muted-foreground); font-size: var(--font-size-footnote); margin-bottom: var(--gap-xs); white-space: pre-wrap; word-break: break-word; }
.qpu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(108px, 1fr)); gap: 4px; margin-bottom: 6px; }
.qpu-kv { padding: 4px 8px; border-radius: var(--radius); border: thin solid var(--border); background: var(--card); font-size: var(--font-size-footnote); overflow: hidden; }
.qpu-kv b { display: block; font-size: 11px; color: var(--muted-foreground); font-weight: 500; }
.qpu-kv span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-variant-numeric: tabular-nums; }
.qpu-verify { display: flex; flex-direction: column; gap: var(--pad-sm); margin-top: var(--pad-sm); }
.qpu-verify div { display: flex; flex-wrap: wrap; align-items: center; gap: var(--pad-sm); }
.qpu-ask, #view label { display: flex; gap: var(--pad-sm); align-items: center; margin-top: var(--gap-xs); }
.qpu-ask input { flex: 1; min-width: 0; font: inherit; padding: 3px 8px; border: thin solid var(--input); border-radius: var(--radius); background: var(--card); color: var(--foreground); }
.qpu-verify button, .qpu-ask button { font: inherit; font-size: var(--font-size-footnote); padding: 3px var(--pad-sm); border-radius: var(--radius); border: thin solid var(--qpu-accent, currentColor); background: transparent; color: var(--foreground); cursor: pointer; }
.qpu-verify button:first-child { background: var(--qpu-accent, currentColor); color: var(--primary-foreground); }
.qpu-verify span { font-size: var(--font-size-footnote); }
pre { background: var(--card); color: var(--foreground); border: thin solid var(--border); border-radius: var(--radius); padding: var(--pad-sm); overflow: auto; max-height: 280px; margin: var(--gap-xs) 0 0; font-size: var(--font-size-footnote); white-space: pre-wrap; word-break: break-word; }
</style></head>
<body>
<div data-slot="menubar" data-shadcn="menubar" class="qpu-bar"><span class="qpu-title"><span>qpu · ${tool}</span><span id="status" data-slot="badge" data-shadcn="badge" data-variant="secondary" class="qpu-pill" data-state="init">init</span></span><details class="qpu-auth" data-slot="collapsible" data-shadcn="collapsible"><summary data-slot="collapsible-trigger">Auth</summary><div data-slot="field" data-shadcn="field" class="qpu-ask"><span data-slot="input-group" data-shadcn="input-group"><input data-slot="input" data-shadcn="input" id="k" type="password" autocomplete="off" spellcheck="false" aria-label="token"></span><button data-slot="button" data-shadcn="button" id="ok" type="button">Accept</button><span id="tok"></span></div></details></div>
${tool === 'chat' ? '<div data-slot="field" data-shadcn="field" class="qpu-ask"><input data-slot="input" data-shadcn="input" id="s" aria-label="problem"><button data-slot="button" data-shadcn="button" id="go" type="button">Ask</button></div>' : ''}
<div id="args" data-slot="sonner" data-shadcn="sonner" class="qpu-args" role="status" aria-live="polite"></div>
<div id="view" data-slot="${tool === 'chat' ? 'message-scroller' : 'card'}" data-shadcn="${tool === 'chat' ? 'message-scroller' : 'card'}" class="qpu-block" data-tool="${tool}">${tool === 'chat' ? '<div data-slot="message" data-shadcn="message"><div data-slot="bubble" data-shadcn="bubble"></div></div>' : `<span data-slot="spinner" data-shadcn="spinner"></span> ${PROSE.quantumProcessingMcpApps_s1}<div data-slot="skeleton" data-shadcn="skeleton"></div>`}</div>
<script>
(function () {
  var seq = 0, view = document.getElementById('view'), args = document.getElementById('args'), statusEl = document.getElementById('status'), pending = {}
  var send = function (m) { parent.postMessage(Object.assign({ jsonrpc: '2.0' }, m), '*') }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
  var setStatus = function (state, label) { if (statusEl) { statusEl.setAttribute('data-state', state); statusEl.textContent = label || state } }
  var size = function () { var h = Math.min(Math.max(Math.ceil(document.documentElement.scrollHeight), 64), 800); send({ method: 'ui/notifications/size-changed', params: { height: h } }) }
  var applyHostContext = function (ctx) {
    if (!ctx || typeof ctx !== 'object') return
    if (ctx.theme === 'dark' || ctx.theme === 'light') { document.documentElement.dataset.theme = ctx.theme; document.documentElement.style.colorScheme = ctx.theme }
    if (ctx.styles && ctx.styles.variables) { var vars = ctx.styles.variables; for (var vk in vars) document.documentElement.style.setProperty(vk, String(vars[vk])) }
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
    var meta = r && r._meta ? r._meta : {}, target = el || document.getElementById('view')
    if (meta.theme) for (var k in meta.theme) target.style.setProperty(k, meta.theme[k])
    setStatus(r && r.isError ? 'error' : 'ok', r && r.isError ? 'error' : 'ok')
    var payload = parsePayload(r)
    if (meta.widget) {
      target.innerHTML = meta.widget
    } else {
      var rawJson = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 1)
      var grid = summaryHtml(payload)
      target.innerHTML = grid ? grid + '<details class="qpu-raw"><summary>JSON (' + (rawJson ? rawJson.length : 0) + ' chars)</summary><pre>' + esc(rawJson) + '</pre></details>' : '<pre>' + esc(rawJson) + '</pre>'
    }
    var sc = r && r.structuredContent, v = sc && (sc.verify || (sc.decision && sc.decision.verify))
    if (v && v.length) { var box = document.createElement('div'); box.className = 'qpu-verify'; v.forEach(function (x) { var row = document.createElement('div'), b = document.createElement('button'), out = document.createElement('span'); b.textContent = 'Verify ' + x.theorem; b.onclick = function () { var id = ++seq; pending[id] = function (m) { var a = m.result && m.result.structuredContent; out.textContent = a ? (a.accepted ? ' accepted: ' : ' unaccepted: ') + (a.statement || a.theorem) : ' ' + JSON.stringify(m.error || m.result) }; out.textContent = ' asking'; send({ id: id, method: 'tools/call', params: x.call }) }; row.appendChild(b); if (x.online) { var s = document.createElement('button'); s.textContent = 'Lean source'; s.onclick = function () { send({ id: ++seq, method: 'ui/open-link', params: { url: x.online } }) }; row.appendChild(s) } row.appendChild(out); box.appendChild(row) }); target.appendChild(box) }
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
  var ask = function (s, choice) { var id = ++seq, el = view.insertBefore(document.createElement('div'), view.firstChild); pending[id] = function (m) { var r = m.result || { structuredContent: m.error }, q = r.structuredContent && r.structuredContent.question; render(r, el); if (q) el.append(q.asks), q.options.forEach(function (o) { var l = el.appendChild(document.createElement('label')); l.innerHTML = '<input type=radio name=q' + id + '>'; l.append(o); l.onchange = function () { ask(s, o) } }) }; send({ id: id, method: 'tools/call', params: { name: 'match', arguments: { statement: s, chat: { choice: choice } } } }) }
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
  if (k && ok) { k.onkeydown = function (e) { if (e.key === 'Enter') accept() }; ok.onclick = accept }
  send({ id: ++seq, method: 'ui/initialize', params: { protocolVersion: '${PROTOCOL_VERSION}', appCapabilities: { availableDisplayModes: ['inline'] }, appInfo: { name: 'qpu', version: '${VERSION}' } } })
  new ResizeObserver(size).observe(document.documentElement)
})()
</script></body></html>
`
  return { uri: `ui://qpu/${tool}`, name: `qpu · ${tool}`, mimeType: MCP_APPS.mimeType, html, csp: { connectDomains: [], resourceDomains: [] }, prefersBorder: true }
}

export const build = (toolsNow: readonly string[]): string => uuid(`catalogue${toolsNow.join(',')}`).slice(0, 8)
