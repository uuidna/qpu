<script setup lang="ts">
// One receipt building its own widget as it arrives: a held receipt lays out each element ISO asks of physical evidence one after the
// other, carried (by the receipt itself, or by the receipt it names that includes it) or owed by its lead, then its measurements with their uncertainty and the process that recorded it; an answer shows the
// widget it carries, drawn by the server's own stylesheet in a sandboxed frame that runs no script, and verifies itself through the
// verify door with the canonical text it was sealed over.
import { computed, onMounted, ref } from 'vue'
import { rpc } from './mcp'

const props = defineProps<{ event: 'receipt' | 'answer'; data: Record<string, any>; css?: string }>()
const frame = computed(() => `<!doctype html><meta charset="utf-8"><style>${props.css ?? ''} body { margin: 0; font: 13px system-ui, sans-serif; }</style>${props.data.widget ?? ''}`)
const address = computed(() => String(props.data.uuid ?? props.data.address ?? ''))
const elements = computed<{ element: string; standard: string; holds: boolean; owed: string | null; by?: string | null }[]>(() => props.data.elements ?? [])
const shown = ref(0)
const built = computed(() => shown.value >= elements.value.length)
const verified = ref<boolean | null>(null)

onMounted(async () => {
  const step = () => { if (shown.value < elements.value.length) { shown.value++; setTimeout(step, 80) } }
  step()
  if (props.event === 'answer' && typeof props.data.content === 'string') {
    try {
      const r = await rpc('tools/call', { name: 'verify', arguments: { uuid: address.value, content: props.data.content } })
      verified.value = r?.result?.structuredContent?.valid === true
    } catch { verified.value = false }
  }
})
</script>

<template>
  <article class="card" :style="{ '--accent': data.accent }">
    <header>
      <code class="handle">{{ address.slice(0, 8) }}</code>
      <strong>{{ event === 'receipt' ? data.name : data.tool }}</strong>
      <span v-if="event === 'receipt'" class="badge" :class="built ? (elements.every((e) => e.holds || e.owed) ? 'ok' : 'bad') : 'pending'">
        {{ built ? `${elements.filter((e) => e.holds).length} carried · ${elements.filter((e) => e.owed).length} owed` : 'building…' }}
      </span>
      <span v-else class="badge" :class="verified === null ? 'pending' : verified ? 'ok' : 'bad'">
        {{ verified === null ? (data.content ? 'verifying…' : 'sealed') : verified ? 'verified' : 'refused' }}
      </span>
    </header>
    <p class="digest" :title="data.sha256">sha256 {{ String(data.sha256).slice(0, 16) }}…</p>
    <template v-if="event === 'receipt'">
      <ul class="elements">
        <li v-for="e in elements.slice(0, shown)" :key="e.element" :class="e.holds ? 'holds' : e.owed ? 'owed' : 'lacks'">
          <span class="mark" aria-hidden="true">{{ e.holds ? '✓' : e.owed ? '◌' : '✗' }}</span>
          <span>{{ e.element }}</span>
          <em>{{ e.standard }}</em>
          <small v-if="e.owed">owed by {{ e.owed }}</small>
          <small v-else-if="e.by">carried by receipt {{ e.by.slice(0, 8) }}</small>
        </li>
      </ul>
      <table v-if="built && data.measurement?.length" class="measurements">
        <thead><tr><th scope="col">Quantity</th><th scope="col">Value</th><th scope="col">Uncertainty</th></tr></thead>
        <tbody><tr v-for="m in data.measurement" :key="m.quantity"><td>{{ m.quantity }}</td><td>{{ m.value }} {{ m.unit }}</td><td>± {{ m.uncertainty }}</td></tr></tbody>
      </table>
      <p v-if="built && data.process" class="process">{{ data.process }}</p>
    </template>
    <template v-else>
      <p class="shows">{{ data.example }} · {{ data.rebuild ?? 'replay' }}</p>
      <iframe class="widget" sandbox="" :srcdoc="frame" :title="`widget of ${data.example}`" loading="lazy" />
    </template>
  </article>
</template>

<style scoped>
.card { border: 1px solid var(--vp-c-divider); border-left: 3px solid var(--accent, var(--vp-c-brand-1)); border-radius: 10px; padding: 12px 14px; background: var(--vp-c-bg-soft); min-width: 0; }
header { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.handle { font-size: 12px; padding: 1px 6px; border-radius: 6px; background: var(--vp-c-bg); color: var(--accent, var(--vp-c-text-1)); }
strong { font-size: 14px; overflow-wrap: anywhere; }
.badge { margin-left: auto; font-size: 12px; padding: 1px 8px; border-radius: 999px; border: 1px solid var(--vp-c-divider); white-space: nowrap; }
.badge.ok { color: var(--vp-c-green-1, #16a34a); }
.badge.bad { color: var(--vp-c-danger-1); }
.badge.pending { color: var(--vp-c-text-2); }
.digest, .shows, .process { font-family: var(--vp-font-family-mono); font-size: 12px; color: var(--vp-c-text-2); margin: 6px 0; overflow-wrap: anywhere; }
.elements { list-style: none; padding: 0; margin: 8px 0 0; font-size: 13px; }
.elements li { display: flex; gap: 6px; align-items: baseline; flex-wrap: wrap; padding: 2px 0; }
.elements em { color: var(--vp-c-text-2); font-size: 12px; }
.elements small { color: var(--vp-c-text-2); font-size: 11px; }
.holds .mark { color: var(--vp-c-green-1, #16a34a); }
.owed .mark { color: var(--vp-c-warning-1, #ca8a04); }
.lacks .mark { color: var(--vp-c-danger-1); }
.measurements { width: 100%; margin: 8px 0 0; font-size: 12px; font-variant-numeric: tabular-nums; display: table; }
.measurements td { padding: 2px 6px; border: 0; }
.widget { display: block; width: 100%; height: 260px; margin-top: 8px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: #fff; }
</style>
