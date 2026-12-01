<script setup lang="ts">
// The receipts streaming live from this deployment's /api/receipts (serveReceipts): every receipt the tree holds, then each answer the
// moment it is sealed. Each card builds its own widget from its receipt as it arrives (ReceiptCard). Client only: the page is static and
// the stream is the deployment's own, so what is shown is what the server sealed, never a copy.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import ReceiptCard from './ReceiptCard.vue'

type Item = { key: string; event: 'receipt' | 'answer'; data: Record<string, any> }
const items = ref<Item[]>([])
const state = ref<'connecting' | 'live' | 'done' | 'closed'>('connecting')
const end = ref<{ receipts: number; answers: number } | null>(null)
const css = ref('')
let source: EventSource | null = null

onMounted(() => {
  source = new EventSource('/api/receipts')
  const take = (event: Item['event']) => (m: Event) => {
    const data = JSON.parse((m as MessageEvent).data)
    state.value = 'live'
    items.value.push({ key: `${event}:${data.uuid ?? data.address}:${items.value.length}`, event, data })
  }
  source.addEventListener('style', (m) => { css.value = JSON.parse((m as MessageEvent).data).css })
  source.addEventListener('receipt', take('receipt'))
  source.addEventListener('answer', take('answer'))
  source.addEventListener('end', (m) => { end.value = JSON.parse((m as MessageEvent).data); state.value = 'done'; source?.close() })
  source.onerror = () => { if (state.value !== 'done') state.value = 'closed'; source?.close() }
})
onBeforeUnmount(() => source?.close())
</script>

<template>
  <div class="receipt-stream">
    <div class="bar" role="status" aria-live="polite">
      <span class="dot" :class="state" />
      <span>{{ state }}</span>
      <span>· {{ items.length }} receipt{{ items.length === 1 ? '' : 's' }}</span>
      <span v-if="end">· {{ end.receipts }} held, {{ end.answers }} answered now</span>
    </div>
    <TransitionGroup name="rise" tag="div" class="cards">
      <ReceiptCard v-for="it in items" :key="it.key" :event="it.event" :data="it.data" :css="css" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.receipt-stream { margin: 16px 0; }
.bar { display: flex; gap: 6px; align-items: center; font-size: 13px; color: var(--vp-c-text-2); margin-bottom: 12px; font-variant-numeric: tabular-nums; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--vp-c-text-3); }
.dot.live { background: var(--vp-c-green-1, #16a34a); animation: pulse 1s ease-in-out infinite; }
.dot.done { background: var(--vp-c-brand-1); }
.dot.closed { background: var(--vp-c-danger-1); }
.cards { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
.rise-enter-active { transition: opacity .35s ease, transform .35s ease; }
.rise-enter-from { opacity: 0; transform: translateY(8px); }
@keyframes pulse { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .dot.live { animation: none; } .rise-enter-active { transition: none; } }
</style>
