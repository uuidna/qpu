<script setup lang="ts">
// The Lean feed, served by this deployment's Quantum OS Worker (/api/feed, serveFeed): every theorem as a receipt at its Lean address.
// Without an id it is the feed: a search over name, statement and module, and the tags Lean gives (module path, axioms, verified),
// narrowed until any case shows; with an id it is that one receipt, each element ISO asks of physical evidence decided, and the theorems
// around it linked by their own addresses. Client only: the page holds no copy, so what is shown is what the Worker served.
import { computed, onMounted, ref, watch } from 'vue'
import ReceiptCard from './ReceiptCard.vue'

type Receipt = { '@id': string; identifier: string; name: string; text: string; isPartOf: string; keywords: string[]; citation: string[]; citedBy?: string[]; sha256: string; accent: string; elements: { element: string; standard: string; holds: boolean; owed: string | null; by?: string | null }[]; inclusion?: { receipt: string; index: number; leaves: number; root: string; path: { hash: string; right: boolean }[]; verified: boolean } | null }
const props = defineProps<{ id?: string }>()
const q = ref(''), tags = ref<string[]>([]), page = ref(0)
const items = ref<Receipt[]>([]), total = ref(0), counts = ref<{ tag: string; n: number }[]>([])
const one = ref<Receipt | null>(null)
const state = ref<'loading' | 'ready' | 'failed'>('loading')
const pathOf = (iri: string) => new URL(iri).pathname
const load = async () => {
  state.value = 'loading'
  try {
    if (props.id) { const r = await fetch(`/api/feed?id=${encodeURIComponent(props.id)}`); one.value = r.ok ? await r.json() : null; state.value = r.ok ? 'ready' : 'failed'; return }
    const params = new URLSearchParams()
    if (q.value) params.set('q', q.value)
    for (const t of tags.value) params.append('tag', t)
    params.set('page', String(page.value))
    const body = await (await fetch(`/api/feed?${params}`)).json()
    items.value = page.value === 0 ? body.items : [...items.value, ...body.items]
    total.value = body.total
    counts.value = body.tags
    state.value = 'ready'
  } catch { state.value = 'failed' }
}
const toggle = (tag: string) => { tags.value = tags.value.includes(tag) ? tags.value.filter((t) => t !== tag) : [...tags.value, tag]; page.value = 0; void load() }
const next = () => { page.value++; void load() }
let timer: ReturnType<typeof setTimeout> | undefined
watch(q, () => { clearTimeout(timer); timer = setTimeout(() => { page.value = 0; void load() }, 250) })
const more = computed(() => items.value.length < total.value)
onMounted(() => {
  const asked = new URLSearchParams(location.search)
  tags.value = asked.getAll('tag')
  void load()
})
</script>

<template>
  <div class="receipt-feed">
    <template v-if="id">
      <p v-if="state !== 'ready' || !one" class="bar" role="status" aria-live="polite">{{ state === 'loading' ? 'loading the receipt' : 'no receipt at this address' }}</p>
      <article v-else class="receipt" :style="{ '--accent': one.accent }">
        <h1>{{ one.name }}</h1>
        <p class="meta"><code>{{ one.identifier }}</code> · {{ one.isPartOf }} · <a :href="`/api/feed?id=${one.identifier}`" type="application/ld+json">JSON-LD</a></p>
        <pre class="statement"><code>{{ one.text }}</code></pre>
        <ul class="tags" aria-label="tags"><li v-for="t in one.keywords" :key="t"><a :href="`/?tag=${encodeURIComponent(t)}`">{{ t }}</a></li></ul>
        <ReceiptCard event="receipt" :data="{ ...one, uuid: one.identifier, name: 'ISO elements' }" />
        <p v-if="one.inclusion" class="meta">{{ one.inclusion.verified ? 'included in' : 'not included in' }} kernel receipt <code>{{ one.inclusion.receipt }}</code> · leaf {{ one.inclusion.index + 1 }} of {{ one.inclusion.leaves }} · RFC 6962 audit path of {{ one.inclusion.path.length }} hashes to root <code>{{ one.inclusion.root.slice(0, 16) }}…</code></p>
        <h2>Cites</h2>
        <ul class="links"><li v-for="c in one.citation" :key="c"><a :href="pathOf(c)">{{ pathOf(c).slice(1) }}</a></li></ul>
        <h2>Cited by</h2>
        <ul class="links"><li v-for="c in one.citedBy ?? []" :key="c"><a :href="pathOf(c)">{{ pathOf(c).slice(1) }}</a></li></ul>
      </article>
    </template>
    <template v-else>
      <label class="search">Search the Lean feed <input v-model="q" type="search" placeholder="name, statement or module" /></label>
      <ul class="tags" aria-label="filter by tag">
        <li v-for="c in counts" :key="c.tag"><button type="button" :aria-pressed="tags.includes(c.tag)" @click="toggle(c.tag)">{{ c.tag }} <small>{{ c.n }}</small></button></li>
      </ul>
      <p class="bar" role="status" aria-live="polite">{{ state === 'failed' ? 'the feed did not answer' : `${total} receipt${total === 1 ? '' : 's'}` }}</p>
      <ol class="cards">
        <li v-for="r in items" :key="r.identifier" class="card" :style="{ '--accent': r.accent }">
          <a :href="`/${r.identifier}`"><strong>{{ r.name }}</strong></a>
          <code>{{ r.identifier.slice(0, 8) }}</code>
          <p>{{ r.text }}</p>
          <small>{{ r.isPartOf }} · {{ r.elements.filter((e) => e.holds).length }} of {{ r.elements.length }} ISO elements carried</small>
        </li>
      </ol>
      <button v-if="more" type="button" class="more" @click="next">more</button>
    </template>
  </div>
</template>

<style scoped>
.receipt-feed { margin: 16px 0; }
.search { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--vp-c-text-2); }
.search input { padding: 8px 10px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 15px; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; padding: 0; margin: 12px 0; }
.tags button, .tags a { min-height: 36px; display: inline-flex; align-items: center; gap: 4px; font-size: 12px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); text-decoration: none; cursor: pointer; }
.tags button[aria-pressed='true'] { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.tags small { color: var(--vp-c-text-2); }
.bar { font-size: 13px; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.cards { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); list-style: none; padding: 0; }
.card { border: 1px solid var(--vp-c-divider); border-left: 3px solid var(--accent, var(--vp-c-brand-1)); border-radius: 10px; padding: 12px 14px; background: var(--vp-c-bg-soft); min-width: 0; }
.card p, .statement { font-family: var(--vp-font-family-mono); font-size: 12px; overflow-wrap: anywhere; white-space: pre-wrap; }
.card small, .meta { font-size: 12px; color: var(--vp-c-text-2); }
.links { font-family: var(--vp-font-family-mono); font-size: 12px; }
.more { min-height: 44px; min-width: 44px; margin: 12px 0; padding: 8px 16px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg-soft); cursor: pointer; }
a:focus-visible, button:focus-visible, input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
</style>
