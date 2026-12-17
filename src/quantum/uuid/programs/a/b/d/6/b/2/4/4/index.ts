// Any statement matched against the tools, their schemas, the examples and the leads, then decided by its witnesses: served when all are
// present, impossible when one is contradicted, unknown (a new lead) when one is missing. Deterministic: no randomness, no network.

import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import type { Example } from '../../../../../../../../9/d/4/f/e/4/4/2/index.ts'
import type { Lead } from '../../../../../../../../7/b/0/4/c/3/6/8/index.ts'
import type { Rpc } from '../../../../../../../../5/b/3/0/7/9/e/2/index.ts'
import { extractFacts, createVerifyRequests, type VerifyRequest } from '../../../../../../../../d/e/5/c/7/c/2/a/index.ts'
import { LOCALES, listNumerals, translate } from '../../../../../../../../e/d/4/0/8/8/7/9/index.ts'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { TEXTBOOK_KEYS, TEXTBOOK_THEOREMS } from '../../../../../../../../3/4/7/e/0/c/e/0/index.ts'
import { TABLES } from '../../../../../../../../1/2/a/4/3/2/a/8/index.ts'
import { closedOf, evaluate, evaluateTheorem, getStatement, numbers, sides } from '../../../../../../../../2/4/6/5/f/6/3/f/index.ts'
import { TEST_INTEGER_DECIMAL, factorTestIntegerForTeam, isProtectedTestInteger, listFactors, testPrimality } from '../../../../../../../../b/1/c/2/3/6/2/1/index.ts'
import type { TeamFactorAuthInput } from '../../../../../../../../sdk/payload/runtime/index.ts'

const authorizeMatchTeamFactor = (trustedAuth?: TeamFactorAuthInput): boolean =>
  factorTestIntegerForTeam({ integer: TEST_INTEGER_DECIMAL, method: 'rho', reflections: 0n, auth: trustedAuth }).allowed

/** A prompt routed to the kernel-accepted theorems by the weight of the words it shares with them (a word weighs ln(theorems / theorems using
 *  it), so a common word routes nowhere); each theorem's examples are its routes, and a prompt that reaches none is a lead (textbook_route_or_lead). */
const ROUTE_STOP = new Set(['many', 'much', 'more', 'most', 'when', 'what', 'which', 'where', 'there', 'here', 'with', 'from', 'into', 'over', 'under', 'every', 'each', 'that', 'this', 'these', 'those', 'have', 'does', 'only', 'also', 'then', 'than', 'them', 'they', 'their', 'about', 'after', 'before', 'same', 'other', 'another', 'never', 'none', 'nothing', 'name', 'named', 'theorem', 'textbook', 'kernel', 'qpu'])
export const routeStems = (text: string): Set<string> => new Set(text.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[^a-z0-9\s_.-]/g, ' ').split(/[\s_.-]+/).filter((w) => w.length > 3 && !ROUTE_STOP.has(w)).map((w) => w.replace(/(ings?|ed|es|e|s)$/, '')).filter((w) => w.length > 2))
let routeIndex: { key: string; says: string; lean: string; examples: readonly string[]; keyStems: Set<string>; stems: Set<string> }[] | null = null
let routeIdf: Map<string, number> | null = null
// the examples naming a theorem are read from the examples each call hands in, never from the first caller's: the index is built once from the
// theorems alone, so a route is a function of the statement and the examples given, whatever was asked before
let namedBy = new WeakMap<readonly Example[], Map<string, string[]>>()
const namedOf = (examples: readonly Example[]) => { let named = namedBy.get(examples); if (!named) { named = new Map(); for (const e of examples) if (e.theorem) named.set(e.theorem, [...(named.get(e.theorem) ?? []), e.id]); namedBy.set(examples, named) } return named }
/** A statement routed strongly: its best theorem shares two words or more, since one word rare among the theorems can be common among the problems. */
export const routedStrongly = (x: { r: ReturnType<typeof routeStatement> }): boolean => x.r.routed && (x.r.theorems[0]?.shared.length ?? 0) >= 2
export const routeStatement = (statement: string, examples: readonly Example[], top?: number) => {
  if (!routeIndex || !routeIdf) {
    const textbook = TEXTBOOK_KEYS
    // a textbook theorem routes by its key and what it says, any other by its key and its module; the examples naming it are its routes
    const key = (k: string) => routeStems(k.replace(/^textbook_/, '').replace(/^Qpu\./, ''))
    routeIndex = [
      ...TEXTBOOK_THEOREMS.filter((t) => KERNEL.has(t.key)).map((t) => { const keyStems = key(t.key); return { key: t.key, says: t.says, lean: t.lean, examples: t.examples, keyStems, stems: new Set([...keyStems, ...routeStems(t.says)]) } }),
      ...THEOREMS.filter((t) => !textbook.has(t.key)).map((t) => { const keyStems = key(t.key); return { key: t.key, says: `${t.module}: ${t.statement}`, lean: `theorem ${t.key} : ${t.statement}`, examples: [] as readonly string[], keyStems, stems: new Set([...keyStems, ...routeStems(t.module.replace(/^Qpu\./, ''))]) } }),
    ]
    const df = new Map<string, number>(); for (const t of routeIndex) for (const w of t.stems) df.set(w, (df.get(w) ?? 0) + 1)
    routeIdf = new Map([...df].map(([w, n]) => [w, Math.log(routeIndex!.length / n)]))
  }
  // a word of the theorem's key weighs twice; a route needs two shared words or one key word, above the threshold. a prompt that is a theorem's own sentence routes to that theorem first
  const s = routeStems(statement)
  const row = (t: NonNullable<typeof routeIndex>[number]) => { const shared = [...t.stems].filter((w) => s.has(w)); const subject = shared.filter((w) => t.keyStems.has(w)); return { t, shared, subject, weight: shared.reduce((n, w) => n + (routeIdf!.get(w) ?? 0) * (t.keyStems.has(w) ? 2 : 1), 0) } }
  const ranked = routeIndex.map(row).filter((r) => r.t.says === statement || ((r.shared.length >= 2 || r.subject.length >= 1) && r.weight >= ROUTE_THRESHOLD)).sort((a, b) => Number(b.t.says === statement) - Number(a.t.says === statement) || b.weight - a.weight || a.t.key.localeCompare(b.t.key)).slice(0, top ?? Infinity) // top undefined: every theorem past the threshold, used at once (no cap — both sides, however many)
  const byId = new Map(examples.map((e) => [e.id, e])), named = namedOf(examples)
  const theorems = ranked.map((r) => ({ theorem: r.t.key, lean: r.t.lean, says: r.t.says, shared: r.shared, subject: r.subject, weight: Math.round(r.weight * 100) / 100, routes: [...new Set([...r.t.examples, ...(named.get(r.t.key) ?? [])])].map((id) => byId.get(id)).filter((e): e is Example => !!e).map((e) => ({ example: e.id, call: { name: e.tool, arguments: e.arguments } })) }))
  return { routed: theorems.length > 0, theorems, threshold: ROUTE_THRESHOLD, theorem: 'textbook_route_or_lead', says: theorems.length ? proseFill(PROSE.quantumProcessingMatch_s1, theorems.map((t) => t.theorem).join(', ')) : PROSE.quantumProcessingMatch_s2 }
}
/** a route needs the weight of a word only one or two theorems use plus another: ln(n / 2) for the rarest is about four and a half */
const ROUTE_THRESHOLD = 5
const KERNEL = new Set(THEOREMS.map((t) => t.key))
/** A routed textbook theorem computed as the match and the chat read it, the statement's whole numbers bound to its variables in order; null
 *  for a theorem quantified or needing a value the statement lacks. */
export const evaluateRouted = (theorem: string, statement: string) => {
  const t = TEXTBOOK_THEOREMS.find((x) => x.key === theorem), nums = numbers(statement).filter((n) => /^\d+$/.test(n)); if (!t) return null
  const values: Record<string, string> = Object.fromEntries(getStatement(t.lean).variables.flatMap((v, i) => (nums[i] ? [[v, nums[i]]] : []))), ok = (v: Record<string, string>) => { const ev = evaluateTheorem(theorem, v) as { evaluable?: boolean; needs?: string[] }; return ev.evaluable && !ev.needs?.length }
  // a general theorem the numbers cannot bind: its example's closed instance
  const closed = closedOf(theorem), lean = Object.keys(values).length ? t.lean : (closed ?? t.lean)
  return ok(values) ? { theorem, lean, values } : closed && ok({}) ? { theorem, lean: `theorem ${theorem} ${closed}`, values: {} } : null
}
/** A number read exactly as digits × 10^e (6.62607015e-34 is 662607015e-42); a stated one agrees with a witness's when equal, a decimal to the
 *  places it is written to (3.5 agrees with 3.47). */
const dec = (s: string) => { const m = /^(\d+)(?:\.(\d+))?(?:e([-+]?\d+))?$/i.exec(s.trim()); return m ? { d: BigInt(m[1]! + (m[2] ?? '')), e: Number(m[3] ?? 0) - (m[2] ?? '').length, exact: !m[2] && !m[3] } : null }
const agree = (stated: string, witness: string) => { const s = dec(stated), w = dec(witness); if (!s || !w) return false; const k = 10n ** BigInt(Math.abs(s.e - w.e)); return w.e >= s.e ? w.d * k === s.d : s.exact ? w.d === s.d * k : (2n * w.d + k) / (2n * k) === s.d }
/** A negation; a value claimed (a number after a verb or =, never inside a word or an expression, its unit after it, a percent in hundredths);
 *  an arithmetic relation. */
const NEGATION = /\b(?:not|never|false|untrue|wrong|cannot|disprove[sd]?|refute[sd]?)\b|\b\w+n['’]t\b/gi
const VERB = /\b(?:is|are|was|were|equals?|has|have|had|makes?|gives?|totals?)\b/.source
const CLAIM = new RegExp(`(${VERB}\\s*(?:to\\s+|about\\s+|exactly\\s+)?|=\\s*)?(?<![\\w.-])(\\d[\\d,.]*(?:e[-+]?\\d+)?)(%?)(?![.,]?\\w)(?!\\s*[+\\-−*/×·^]\\s*[\\w(])(\\s+(?!${VERB})[a-z]+)?`, 'gi')
const RELATION = /(?<![\w.])[\d(][\d\s().,+\-*/%^×·−]*?(?:=|≠|≤|≥|<|>)[\d\s().,+\-*/%^×·−]*\d\)*/g
import { uuid, navigate, registerWorkerCacheReleaser } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { listEnvelope } from '../../../../../../../../d/e/7/d/b/7/1/6/index.ts'
import { trimChar } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'

type Verdict = 'served' | 'impossible' | 'unknown'
/** The unit's verdict vocabularies mapped onto this tree's, so a verdict crossing the border is translated, never guessed.
 *  verify_claim: VERIFIED / UNVERIFIED / REFUTED; due process: PROVEN / NOT-PROVEN / REFUTED. */
const VERDICTS: Record<string, Verdict> = { VERIFIED: 'served', PROVEN: 'served', REFUTED: 'impossible', UNVERIFIED: 'unknown', 'NOT-PROVEN': 'unknown', NOT_PROVEN: 'unknown' }
export const translateVerdict = (foreign: string): Verdict | undefined => VERDICTS[foreign.toUpperCase().replace(/\s+/g, '-')]
export const listForeignVerdicts = (v: Verdict): string[] => Object.entries(VERDICTS).filter(([, ours]) => ours === v).map(([theirs]) => theirs)
type Witnesses = Record<'present' | 'missing' | 'contradicted', string[]>
type Candidate = { kind: 'tool' | 'example' | 'lead' | 'theorem'; id: string; score: number; hits: number; text: string }
type Reflection = {
  /** the statement's integers factored by the Shor tool within its bound; beyond it, the bound is the answer */
  factors: { n: number; factors?: string; order?: string; by: string }[]
  /** each number against the nearest schema bound d: its σ-reflection d − x (Qpu.General.Sigma) and the QFT angle 2πx/d */
  angles: { x: number; property: string; d: number; sigma: number; angle: number }[]
  /** the statement in its mirror forms (reflectStatement) */
  queries: string[]
  /** what the reflections found that the digital tokens did not */
  found: Candidate[]
  /** every reflection as a lead to develop */
  leads: Lead[]
}

type Match = { /** the content address of the recognised call: a recognition is a block like any other */ sealed?: string;
  statement: string
  verdict: Verdict
  evidence: string[]
  tool?: string
  /** the kernel-accepted theorem that serves the statement, when the textbook answers first */
  theorem?: string
  /** the theorems the prompt is routed to (routeStatement) */
  route?: ReturnType<typeof routeStatement>
  /** the pattern the statement carried (a UUID, a relation name, a dashboard, a clone…), when one was recognised */
  pattern?: string
  /** the share of the statement's words the serving match covers, and whether it is too weak to claim the match */
  coverage?: number
  /** the example whose replay answered it; its witnesses, present (recomputed now), contradicted or missing (named); the state they leave: gas
   *  (one missing), liquid (all present), solid (all present, the kernel accepting the theorem naming the answer) or collision */
  example?: string
  witnesses?: Witnesses
  state?: 'gas' | 'liquid' | 'solid' | 'collision'
  claimAudit?: { kind: 'overclaim' | 'underclaim' | 'unverified' | 'aligned'; needsVerification: boolean; treatment: 'symmetric-kernel-verify' }
  weak?: boolean
  call?: { name: string; arguments: Record<string, unknown> }
  result?: unknown
  candidates: Candidate[]
  /** the served possibilities around the statement, ranked */
  cluster: Candidate[]
  /** where the client's own MCP verifies each fact live (this handler does no I/O) */
  verify: VerifyRequest[]
  /** the hidden factors and angles in the reflection, each a lead to develop */
  reflection: Reflection
  /** the statement's address navigated: its program-space neighbours as an executed UUID stream, computed on request, none stored */
  possibilities?: ReturnType<typeof navigate>
  /** the statement as a lead: served with its tool, blocked with the proof, or open */
  lead: Lead
  /** how it was read: Glagolitic numerals as integers, a locale translated by vocabulary */
  read?: { given: string; numerals: { glyphs: string; value: number }[]; locale?: string; untranslated: string[]; verdictIn?: string }
}

/** The surface's own names: they name where, never what, so they count for nothing in coverage. */
const BRAND = new Set(['qpu', 'uuidna', 'mcp', 'tool', 'tools'])
const STOP = new Set(['the', 'a', 'an', 'of', 'per', 'to', 'in', 'on', 'for', 'and', 'or', 'is', 'are', 'it', 'its', 'with', 'as', 'by', 'at', 'from', 'this', 'that', 'be', 'can', 'do', 'does', 'what', 'how', 'me', 'i', 'you', 'we', 'please', 'show', 'give', 'run', 'use', 'using', 'now', 'today', 'here', 'there', 'then', 'just', 'also', 'very', 'any', 'all', 'some', 'one', 'two', 'not', 'no', 'yes', 'has', 'have', 'had', 'was', 'were', 'will', 'would', 'should', 'may', 'might', 'into', 'over', 'under', 'than', 'when', 'where', 'which', 'who', 'why'])
export const tokens = (text: string): string[] => text.toLowerCase().replace(/[^a-z0-9.\s_-]/g, ' ').split(/[\s_-]+/).map((t) => trimChar(t, '.')).filter((t) => t.length > 1 && !STOP.has(t))

/** The words two texts share, each counted by its weight: one, the surface's own names none. */
const overlap = (a: string[], b: string[], w: (t: string) => number = (t) => (BRAND.has(t) ? 0 : 1)): number => {
  const set = new Set(b)
  let n = 0
  for (const t of new Set(a)) if (set.has(t)) n += w(t)
  return n
}

/** Rare words rank higher than common ones: a term's weight is 1 / (1 + ln df) over every text the surface can match. */
const weighTerms = (texts: string[]): ((t: string) => number) => {
  const df = new Map<string, number>()
  for (const text of texts) for (const t of new Set(tokens(text))) df.set(t, (df.get(t) ?? 0) + 1)
  return (t) => 1 / (1 + Math.log(df.get(t) ?? 1))
}

type ToolSpec = { name: string; description: string; inputSchema: { properties?: Record<string, { type?: string; enum?: unknown[]; maximum?: number; minimum?: number; description?: string }> } }

/** Words in a statement that name a bounded parameter, and the number that follows or precedes them. */
const BOUND_WORDS = TABLES.BOUND_WORDS as unknown as Record<string, string>

const numbersNear = (statement: string): { property: string; value: number; phrase: string }[] => {
  const out: { property: string; value: number; phrase: string }[] = []
  const words = statement.toLowerCase().replace(/[^a-z0-9.\s=-]/g, ' ').split(/\s+/).filter(Boolean)
  for (let i = 0; i < words.length; i++) {
    const w = words[i]!
    // "rsa-2048", "n=35", "2048-bit"
    const joined = /^([a-z]+)[-=](\d+(?:\.\d+)?)$/.exec(w) ?? /^(\d+(?:\.\d+)?)[-=]([a-z]+)$/.exec(w)
    if (joined) {
      const [, x, y] = joined
      const word = /^\d/.test(x!) ? y! : x!
      const value = Number(/^\d/.test(x!) ? x : y)
      const property = BOUND_WORDS[word.replace(/s$/, '')] ?? BOUND_WORDS[word]
      if (property && Number.isFinite(value)) out.push({ property, value, phrase: w })
      continue
    }
    const property = BOUND_WORDS[w] ?? BOUND_WORDS[w.replace(/s$/, '')]
    if (!property) continue
    for (const j of [i + 1, i - 1, i + 2]) {
      const v = words[j]
      if (v && /^\d+(\.\d+)?$/.test(v)) { out.push({ property, value: Number(v), phrase: `${w} ${v}` }); break }
    }
  }
  return out
}

const MIRROR: Readonly<Record<string, readonly string[]>> = TABLES.MIRROR as Readonly<Record<string, readonly string[]>>
/** The stem of a word: token/tokens, list/listing meet on one form. */
export const stem = (t: string): string => t.replace(/(ing|ed|es|s)$/, '')
/** A text's words as stems (camelCase split; numbers, the surface's names and negations dropped); every number a result states with the
 *  words naming it: the keys on its path and the labels beside and above it (says names nothing). */
const stems = (text: string) => tokens(text.replace(/([a-z])([A-Z])/g, (_, a: string, b: string) => `${a} ${b}`).replace(NEGATION, () => ' ')).filter((t) => /^[a-z]/.test(t) && !BRAND.has(t)).map(stem)
const values = (v: unknown, at = '', words: readonly string[] = []): { n: string; at: string; words: Set<string> }[] => {
  const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>, n = 'mantissa' in o ? `${o.mantissa}e${o.exponent}` : String(v)
  // a row's own texts label its values (an order of 4, Willow's 105 qubits). At the top of a result they label the
  // values stated there and not everything nested below: the call's own name is not the name of every number in it
  const labels = Object.entries(o).flatMap(([k, x]) => (k !== 'says' && typeof x === 'string' && !dec(x) ? stems(x) : []))
  return (typeof v !== 'object' || 'mantissa' in o) ? (dec(n) ? [{ n, at, words: new Set(words) }] : []) : Object.entries(o).flatMap(([k, x]) => values(x, Array.isArray(v) ? `${at}[${k}]` : at ? `${at}.${k}` : k, [...words, ...(at === '' && x !== null && typeof x === 'object' && !('mantissa' in x) ? [] : labels), ...(Array.isArray(v) ? [] : stems(k))]))
}
/** The values a text claims, each with its subject (the words before it in its clause, and its unit), after a verb or anywhere when bare; a
 *  number alone in its clause continues the claim before it (the factors are 3 and 7); an input is no claim. */
const claims = (text: string, bare = false, taken: readonly string[] = []) => {
  let last: string[] = []
  return text.split(/[,;]|\band\b|\bbut\b/).flatMap((clause) => [...clause.matchAll(CLAIM)].flatMap((c) => {
    const n = numbers(c[2]!)[0], before = stems(`${clause.slice(0, c.index)} ${c[4] ?? ''}`), more = !c[1] && !before.length && last.length > 0
    if (!n || !(bare || c[1] || more) || taken.some((x) => agree(n, x))) return []
    last = before.length ? before : more ? last : stems(text)
    return [{ n: c[3] ? `${n}e-2` : n, shown: n + c[3], subject: last }]
  }))
}
/** The statement in its mirror forms: stems, the sources' synonyms and complements, and the number-free analog. */
export const reflectStatement = (statement: string): string[] => {
  const q = tokens(statement)
  const out = new Set<string>()
  const stems = q.map(stem).filter((t) => t.length > 1)
  if (stems.join(' ') !== q.join(' ')) out.add(stems.join(' '))
  for (const t of q) // own keys only: constructor or prototype must never read the object's built-ins
  for (const m of (Object.hasOwn(MIRROR, t) ? MIRROR[t] : Object.hasOwn(MIRROR, stem(t)) ? MIRROR[stem(t)] : undefined) ?? []) out.add([...q.filter((x) => x !== t), m].join(' '))
  const numberFree = q.filter((t) => !/^\d/.test(t))
  if (numberFree.length && numberFree.length !== q.length) out.add(numberFree.join(' '))
  return [...out].filter((r) => r !== q.join(' '))
}

const slug = (text: string): string => tokens(text).slice(0, 6).join('-') || 'statement'

/** Tools the matcher never calls to serve a statement: itself, the judges and layouts, the doors that run any tool they are handed (prose,
 *  the google door) and every toolbox that fetches, bills or audits. A pattern may still open any door by name. */
const META = new Set(['match', 'audit', 'verify', 'metrics', 'textbook', 'dashboard', 'clone', 'css', 'prose', 'google'])
const META_TOOLBOXES = new Set(['flow', 'legal', 'repository', 'billing', 'standards', 'extension'])

/** Shor's factoring of a small N on the simulator is deterministic: once per process; a matcher's index is built once. */
const SHOR = new Map<number, any>()
type MatchHandle = (m: Rpc, decided?: boolean, trustedAuth?: TeamFactorAuthInput) => any
type Inner = { match: (statement: string, trustedAuth?: TeamFactorAuthInput, callHandle?: MatchHandle) => Match; judge: (statement: string, m: Match, route?: ReturnType<typeof routeStatement>, trustedAuth?: TeamFactorAuthInput) => Match }

const isTeamRequiredMatchTarget = (statement: string, call?: { name?: string; arguments?: Record<string, unknown> }, exampleId?: string): boolean => {
  if (call?.name === 'fold') return false
  if (exampleId === 'algorithm-factor-test-integer') return true
  if (call?.name === 'textbook' && call.arguments?.reuse === 'algorithm-factor-test-integer') return true
  if (statement.includes('algorithm-factor-test-integer')) return true
  return isProtectedTestInteger(statement) || (call !== undefined && isProtectedTestInteger(call))
}
let INDEXES = new WeakMap<readonly Lead[], WeakMap<readonly Example[], Inner>>()
registerWorkerCacheReleaser(() => { routeIndex = null; routeIdf = null; SHOR.clear(); INDEXES = new WeakMap(); namedBy = new WeakMap() })
const indexOf = (handle: MatchHandle, allExamples: readonly Example[], leads: readonly Lead[]): Inner => {
  const byExamples = INDEXES.get(leads) ?? new WeakMap(); INDEXES.set(leads, byExamples)
  const found = byExamples.get(allExamples); if (found) return found
  const built = createInnerMatcher(handle, allExamples, leads); byExamples.set(allExamples, built); return built
}
/** The shapes a statement can carry and the door each opens, recognised before the token match. */
type Pattern = { name: string; test: RegExp; tool: string; args: (m: RegExpMatchArray, statement: string) => Record<string, unknown>; shows: string }
/** An expression of integers, exact; else its first integer. */
const int = (s: string) => { try { if (/[+*^(]/.test(s)) return String(evaluate(s, {}).value) } catch { /* first integer */ } return /\d+/.exec(s)![0] }
export const PATTERNS: readonly Pattern[] = [
  { name: 'uuid', test: /\b([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\b/i, tool: 'verify', args: (m) => ({ uuid: m[1]!.toLowerCase() }), shows: PROSE.quantumProcessingMatch_shows3 },
  { name: 'oeis', test: /\b(A\d{6})\b/, tool: 'leads', args: () => ({}), shows: PROSE.quantumProcessingMatch_shows4 },
  { name: 'relation', test: /\b(relation_\d+)\b/, tool: 'clay', args: (m) => ({ name: m[1] }), shows: 'a Clay relation by name: recomputed' },
  { name: 'clay-technique', test: /\b(clay|register)\b.*\b(reflect|reflection|vortex|trinit)/i, tool: 'clay', args: () => ({ technique: 'reflection' }), shows: PROSE.quantumProcessingMatch_shows5 },
  { name: 'dashboard', test: /\b(?:dashboard|lay out|layout|combinations?|all (?:the )?(?:options|values)) (?:of |for )?([a-z_-]+)/i, tool: 'dashboard', args: (m) => ({ tool: m[1]!.toLowerCase() }), shows: 'a tool laid out whole' },
  { name: 'clone', test: /\bclone (?:the )?([a-z-]+)(?: toolbox)?(?: as ([a-z0-9-]+))?/i, tool: 'clone', args: (m) => ({ toolbox: m[1]!.toLowerCase(), ...(m[2] ? { as: m[2].toLowerCase() } : {}) }), shows: 'a toolbox cloned whole' },
  { name: 'translate', test: /\btranslate\b\s*(?:"([^"]+)"|'([^']+)'|(.+))\s+(?:to|into)\s+([a-z]+)\b/i, tool: 'translate', args: (m) => ({ text: m[1] ?? m[2] ?? m[3] ?? '', from: 'en', to: Object.keys(LOCALES).find((k) => LOCALES[k]!.name.toLowerCase() === m[4]!.toLowerCase()) ?? m[4]!.toLowerCase() }), shows: 'a text translated by vocabulary' },
  { name: 'css-of', test: /\b(?:css|stylesheet|colou?rs?|aura) (?:of |for )?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\b/i, tool: 'css', args: (m) => ({ uuid: m[1]!.toLowerCase() }), shows: 'the CSS variables of a UUID' },
  { name: 'scan', test: /\bscan\b[^[]*(\[[\s\S]*\])/i, tool: 'verify', args: (m) => { try { return { scan: JSON.parse(m[1]!) } } catch { return { scan: [] } } }, shows: PROSE.quantumProcessingMatch_shows6 },
  { name: 'metrics', test: /\b(metrics|how many (?:tools|examples|theorems|leads)|coins paid)\b/i, tool: 'metrics', args: () => ({}), shows: 'the tree\'s metrics now' },
  { name: 'textbook', test: /\b(?:reuse|replay) (?:example )?([a-z0-9-]+)/i, tool: 'textbook', args: (m) => ({ reuse: m[1]!.toLowerCase() }), shows: 'an example reused by id' },
  { name: 'shor', test: /\b(?:factor(?:ise|ize)?|is(?=[^a-z]+(?:a\s+)?prime\b))\s+(\d(?:[\d\s()+*^-]*[\d)])?)/i, tool: 'algorithm', args: (m) => ({ name: 'factor', integer: int(m[1]!) }), shows: PROSE.quantumProcessingMatch_shows8 },
  // an exploit is re-fused to patching: a hack, vulnerability, breach or CVE opens audit { repair } (a live patch, or a remediation lead), never a denial
  { name: 'repair', test: /\b(?:hack(?:ed|ing)?|exploit(?:ed|s|ing)?|vulnerab(?:le|ility|ilities)|breach(?:ed|es)?|compromis(?:e|ed)|malware|ransomware|CVE-\d{4}-\d{1,7})\b/i, tool: 'audit', args: (m, statement) => { const cve = /\bCVE-\d{4}-\d{1,7}\b/i.exec(statement)?.[0]; const mod = /\b(?:in|package|module|library|dependency|the)\s+([a-z0-9@._/-]{2,})/i.exec(statement)?.[1] ?? /\b(linux|kernel|openssl|openssh|glibc|systemd|sudo|log4j|node)\b/i.exec(statement)?.[1]; return { repair: [{ module: (mod ?? 'reported').toLowerCase(), severity: 'critical', ...(cve ? { cve } : {}), title: statement }] } }, shows: PROSE.quantumProcessingMatch_shows10 },
  // splitting under a bound (bytes): the quoted text, or the statement itself
  { name: 'fold', test: /\b(?:split|fold|shard)\b[^"'\n]*?(?:"([^"]+)"|'([^']+)')?[^"'\n]*?\b(?:under|into pieces of|by|bound(?: of)?)\s+(\d+)\s*(?:bytes?|b)?\b/i, tool: 'fold', args: (m, statement) => ({ text: m[1] ?? m[2] ?? statement, bound: Number(m[3]) }), shows: PROSE.quantumProcessingMatch_shows11 },
  // sealing: a text named by its SHA-256, its fold address and, with a key, its HMAC
  { name: 'seal', test: /\b(?:seal|sha-?256|hmac|hash)\b\s*(?:of\s+|:\s*)?(?:"([^"]+)"|'([^']+)')?(?:.*?\bwith (?:the )?key\s+(?:"([^"]+)"|'([^']+)'|(\S+)))?/i, tool: 'seal', args: (m, statement) => ({ text: m[1] ?? m[2] ?? statement, ...(m[3] ?? m[4] ?? m[5] ? { key: m[3] ?? m[4] ?? m[5] } : {}) }), shows: PROSE.quantumProcessingMatch_shows12 },
]
/** The pattern a statement carries, if any, and the call it makes; the first pattern that matches wins, in the order above. */
export const getPattern = (statement: string): { pattern: Pattern; call: { name: string; arguments: Record<string, unknown> }; sealed: string } | null => {
  for (const p of PATTERNS) { const m = statement.match(p.test); if (m) { const call = { name: p.tool, arguments: p.args(m, statement) }; return { pattern: p, call, sealed: uuid(`${call.name}${JSON.stringify(call.arguments)}`) } } }
  return null
}

/** One tools/call through the handler the matcher was given. */
const toolsCall = (handle: MatchHandle, params: unknown, trustedAuth?: TeamFactorAuthInput) =>
  trustedAuth !== undefined
    ? handle({ jsonrpc: '2.0', id: 1, method: 'tools/call', params }, false, trustedAuth)
    : handle({ jsonrpc: '2.0', id: 1, method: 'tools/call', params })
export const createMatcher = (handle: MatchHandle, allExamples: readonly Example[], leads: readonly Lead[], defaultTrustedAuth?: TeamFactorAuthInput): ((statement: string, locale?: string, trustedAuth?: TeamFactorAuthInput) => Match) => {
  const { match: inner, judge } = indexOf(handle, allExamples, leads)
  return (given: string, locale?: string, trustedAuth: TeamFactorAuthInput | undefined = defaultTrustedAuth): Match => {
    const num = listNumerals(given)
    const tr = locale && locale !== 'en' ? translate(num.text, locale, 'en') : null
    const text = tr ? tr.text : num.text
    const recognised = getPattern(text)
    // whichever door answers, the judge decides; the route is read when the statement states a number
    const route = numbers(text).length ? routeStatement(text, allExamples) : undefined
    const m = { ...judge(text, (() => {
      if (recognised && recognised.call.name !== 'leads') {
        if (isTeamRequiredMatchTarget(text, recognised.call) && !authorizeMatchTeamFactor(trustedAuth)) {
          const base = inner(text, trustedAuth, handle)
          return { ...base, verdict: 'impossible' as const, tool: recognised.call.name, call: recognised.call, result: undefined, example: undefined, sealed: recognised.sealed, evidence: ['team-required-for-test-integer', ...base.evidence], pattern: recognised.pattern.name, lead: { ...base.lead, status: 'open' as const, tool: recognised.call.name, reason: 'team-required-for-test-integer' } }
        }
        const reply = toolsCall(handle, recognised.call, trustedAuth)
        const base = inner(text, trustedAuth, handle)
        if ('result' in reply) return { ...base, verdict: 'served' as const, tool: recognised.call.name, call: recognised.call, result: reply.result.structuredContent, example: undefined, sealed: recognised.sealed, evidence: [`pattern ${recognised.pattern.name}: ${recognised.pattern.shows}; ${recognised.call.name} answered`, ...base.evidence], pattern: recognised.pattern.name, lead: { ...base.lead, status: 'served' as const, tool: recognised.call.name } }
        const refusedByTeam = reply.error?.message === 'team-required-for-test-integer'
        return { ...base, ...(refusedByTeam ? { verdict: 'impossible' as const, tool: recognised.call.name, call: recognised.call, result: undefined, lead: { ...base.lead, status: 'open' as const, tool: recognised.call.name, reason: 'team-required-for-test-integer' } } : {}), sealed: recognised.sealed, evidence: [`pattern ${recognised.pattern.name}: ${recognised.call.name} refused: ${reply.error.message}`, ...base.evidence], pattern: recognised.pattern.name }
      }
      const base = inner(text, trustedAuth, handle)
      return recognised ? { ...base, pattern: recognised.pattern.name, sealed: recognised.sealed } : base
    })(), route, trustedAuth), route }
    if (!num.numerals.length && !tr) return m
    return { ...m, read: { given, numerals: num.numerals, locale, untranslated: tr?.untranslated ?? [], verdictIn: tr ? translate(m.verdict, 'en', locale!).text : undefined } }
  }
}

const createInnerMatcher = (handle: MatchHandle, allExamples: readonly Example[], leads: readonly Lead[]): Inner => {
  const list = handle(listEnvelope({ full: true }))
  const allTools: ToolSpec[] = 'result' in list ? list.result.tools : []
  const tools = allTools.filter((t) => !META.has(t.name) && !META_TOOLBOXES.has((t as { _meta?: { toolbox?: string } })._meta?.toolbox ?? ''))
  const callable = new Set(tools.map((t) => t.name))
  // an example made by rule carries no words of its own: a statement is matched against what is written
  const examples = allExamples.filter((e) => callable.has(e.tool) && e.made !== true)
  const toolText = (t: ToolSpec) => `${t.name} ${t.description} ${Object.keys(t.inputSchema.properties ?? {}).join(' ')} ${Object.values(t.inputSchema.properties ?? {}).flatMap((p) => (p.enum ?? []).map(String)).join(' ')}`
  // an example's arguments enter the index by their words, never their keys (a key named `now` is no statement about now)
  const leaves = (v: unknown): string[] => (typeof v === 'string' ? [v] : typeof v === 'number' ? [String(v)] : Array.isArray(v) ? v.flatMap(leaves) : v && typeof v === 'object' ? Object.values(v as Record<string, unknown>).flatMap(leaves) : [])
  const exampleText = (e: Example) => `${e.tool} ${e.id} ${e.shows} ${leaves(e.arguments).join(' ')}`
  // a lead found at an address (a DOI, a URL) names where by it, never what: the address's words, the numbers of a DOI among them, count for
  // nothing in what the lead states, so a number in an address never matches a statement nor weighs the words the doors use
  const leadText = (l: Lead) => {
    const where = /^https?:\/\//.test(l.source ?? '') ? new Set(tokens(l.source!.replace(/[./:]/g, ' '))) : null
    const words = tokens(`${l.id} ${l.statement} ${where ? '' : l.source} ${l.tool ?? ''} ${l.reason ?? ''}`)
    return (where ? words.flatMap((w) => (w.includes('.') ? w.split('.') : [w])).filter((w) => w.length > 1 && !where.has(w)) : words).join(' ')
  }
  const w = weighTerms([...tools.map(toolText), ...examples.map(exampleText), ...leads.map(leadText)])
  const toolTok = tools.map((t) => tokens(toolText(t)))
  const exTok = examples.map((e) => tokens(exampleText(e)))
  const theoremTok = THEOREMS.map((t) => tokens(`${t.key} ${t.key.replace(/_/g, ' ')} ${t.statement}`))
  const leadTok = leads.map((l) => tokens(leadText(l)))
  const servedLeads = new Set(leads.filter((l) => l.status === 'served').map((l) => l.id))
  const bounds: { property: string; d: number }[] = tools.flatMap((t) => Object.entries(t.inputSchema.properties ?? {}).filter(([, p]) => typeof p.maximum === 'number').map(([property, p]) => ({ property, d: p.maximum as number })))
  /** each bound a statement names and the schema bounds it exceeds */
  const exceeded = (statement: string) => numbersNear(statement).map(({ property, value, phrase }) => {
    const bounded = tools.some((t) => typeof t.inputSchema.properties?.[property]?.maximum === 'number')
    return { property, phrase, text: /\d+(?:\.\d+)?/.exec(phrase)![0], bounded, exceeded: tools.flatMap((t) => { const p = t.inputSchema.properties?.[property]; return p && typeof p.maximum === 'number' && (value > p.maximum || (typeof p.minimum === 'number' && value < p.minimum)) ? [proseFill(PROSE.quantumProcessingMatch_s13, t.name, property, p.minimum ?? '…', p.maximum, phrase, p.description ? ` (${p.description})` : '')] : [] }) }
  })

  const match = (statement: string, trustedAuth?: TeamFactorAuthInput, callHandle: MatchHandle = handle): Match => {
  const teamAuth = () => ({ allowed: authorizeMatchTeamFactor(trustedAuth) })
  const statementProtected = (isProtectedTestInteger(statement) || statement.includes('algorithm-factor-test-integer')) && getPattern(statement)?.call.name !== 'fold'
  const q = tokens(statement), substantive = q.filter((t) => !BRAND.has(t))
  // the textbook first: a statement naming a kernel-accepted theorem is served by it before any tool is called; named means every word of its
  // key is in the statement and the key has two words (sigma reflect) or the statement is the bare word (Willow's qubits stay with the processor)
  if (substantive.length) {
    let best: { key: string; statement: string; hits: number } | null = null
    for (const [i, th] of THEOREMS.entries()) {
      const keyWords = th.key.toLowerCase().split(/[_.]+/).filter((k) => k.length > 1)
      const named = keyWords.length > 0 && keyWords.every((k) => q.includes(k)) && (keyWords.length >= 2 || substantive.length === 1)
      if (!named) continue
      const hits = overlap(q, theoremTok[i]!) + 2
      if (!best || hits > best.hits || (hits === best.hits && th.key.length > best.key.length)) best = { key: th.key, statement: th.statement, hits }
    }
    if (best) {
      // the next steps: the other theorems of its module, ranked by the words shared
      const module = THEOREMS.find((t) => t.key === best!.key)?.module
      const cluster: Candidate[] = THEOREMS.map((t, i) => ({ t, i })).filter(({ t }) => t.module === module && t.key !== best!.key).map(({ t, i }) => ({ kind: 'theorem' as const, id: t.key, score: overlap(q, theoremTok[i]!), hits: overlap(q, theoremTok[i]!), text: t.statement })).sort((a, b) => b.score - a.score)
      return { statement, verdict: 'served', theorem: best.key, evidence: [`proven by the kernel: theorem ${best.key}: ${best.statement}`, proseFill(PROSE.quantumProcessingMatch_s14, cluster.length, module)], candidates: [{ kind: 'theorem', id: best.key, score: best.hits, hits: best.hits, text: best.statement }], cluster, verify: [], reflection: { factors: [], angles: [], queries: [], leads: [], found: [] }, lead: { id: slug(statement), source: 'statement', statement, status: 'served', tool: 'clay', reason: `theorem ${best.key}` } }
    }
  }
  const candidates: Candidate[] = []
  for (const [i, t] of tools.entries()) {
    const tt = toolTok[i]!
    const hits = overlap(q, tt) + (q.includes(t.name.toLowerCase()) ? 2 : 0)
    if (hits > 0) candidates.push({ kind: 'tool', id: t.name, score: overlap(q, tt, w) + (q.includes(t.name.toLowerCase()) ? 2 : 0), hits, text: t.description })
  }
  for (const [i, e] of examples.entries()) {
    const et = exTok[i]!
    const hits = overlap(q, et)
    if (hits > 0) candidates.push({ kind: 'example', id: e.id, score: overlap(q, et, w) + 0.5, hits: hits + 1, text: e.shows })
  }
  for (const [i, l] of leads.entries()) {
    const lt = leadTok[i]!
    const hits = overlap(q, lt)
    // a lead the statement names in full (every word of the lead's own statement is in it) is the lead it is about,
    // as a tool named by the statement is its tool: it outranks a longer lead that only shares common words
    const own = tokens(l.statement), named = own.length > 0 && own.every((x) => q.includes(x)) ? 2 : 0
    if (hits > 0) candidates.push({ kind: 'lead', id: l.id, score: overlap(q, lt, w) + named, hits: hits + named, text: `${l.status}${l.tool ? ` by ${l.tool}` : ''}${l.reason ? `: ${l.reason}` : ''}` })
  }
  candidates.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
  const top = candidates[0]
  const cluster = candidates.filter((c) => c.kind === 'example' || c.kind === 'tool' || servedLeads.has(c.id))
  const matchedLeads = candidates.filter((c) => c.kind === 'lead').map((c) => leads.find((l) => l.id === c.id)!).filter((l) => l.source && l.source !== 'statement')

  // the hidden factors and angles in the reflection, each a lead
  const rawIntegers = [...new Set(statement.match(/\b\d+\b/g) ?? [])]
  const integers = [...new Set(rawIntegers.map(Number).filter((n) => n >= 2))]
  const factors: Reflection['factors'] = integers.map((n) => {
    const tokenProtected = statementProtected || isProtectedTestInteger(n) || rawIntegers.some((raw) => isProtectedTestInteger(raw) && Number(raw) === n)
    if (tokenProtected && !teamAuth().allowed) return { n, by: 'team-required-for-test-integer' }
    const width = BigInt(n).toString(2).length
    if (width <= 8 && n >= 3) {
      const reply = SHOR.get(n) ?? (() => { const r = toolsCall(callHandle, { name: 'algorithm', arguments: { name: 'shor', N: n, a: 7 } }, trustedAuth); SHOR.set(n, r); return r })()
      if ('result' in reply) {
        const rows: unknown[][] = reply.result.structuredContent?.summary ?? []
        const f = rows.find((r) => r[0] === 'Factors')?.[1] as string | undefined
        const o = rows.find((r) => r[0] === 'Order of a mod N')?.[1] as string | undefined
        if (f && f !== 'not found') return { n, factors: f, order: o, by: proseFill(PROSE.quantumProcessingMatch_by15, 3 * width) }
      }
    }
    const done = listFactors(BigInt(n), 1n << 12n)
    const door = done.left.length ? 'cofactor' : done.factors.length <= 1 ? 'prime' : done.searched > 0n ? 'σ-reflection' : 'trial'
    const shown = [...done.factors, ...done.left].map(String).join(' × ')
    return { n, factors: shown || undefined, by: door }
  })
  const angles: Reflection['angles'] = integers.flatMap((x) => bounds.filter((b) => x <= b.d).map((b) => ({ x, property: b.property, d: b.d, sigma: b.d - x, angle: (2 * Math.PI * x) / b.d })))
  const queries = reflectStatement(statement)
  const found: Candidate[] = []
  for (const r of queries) {
    const rq = tokens(r)
    for (const [i, t] of tools.entries()) {
      const score = overlap(rq, toolTok[i]!)
      if (score >= 2 && !candidates.some((c) => c.kind === 'tool' && c.id === t.name)) found.push({ kind: 'tool', id: t.name, score, hits: score, text: `via "${r}": ${t.description}` })
    }
    for (const [i, e] of examples.entries()) {
      const score = overlap(rq, exTok[i]!)
      if (score >= 2 && !candidates.some((c) => c.kind === 'example' && c.id === e.id)) found.push({ kind: 'example', id: e.id, score, hits: score, text: `via "${r}": ${e.shows}` })
    }
  }
  found.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
  const mirror = { source: `reflection of: ${statement}`, status: 'open' as const }
  const reflectionLeads: Lead[] = [
    ...factors.filter((f) => f.factors).map((f) => ({ id: `factors-${f.n}`, ...mirror, statement: `${f.n} = ${f.factors} (order ${f.order}) by ${f.by}`, tool: 'algorithm', reason: PROSE.quantumProcessingMatch_reason16 })),
    ...angles.map((a) => ({ id: `angle-${a.property}-${a.x}`, ...mirror, statement: `σ_${a.d}(${a.x}) = ${a.sigma} on ${a.property}; QFT angle ${a.angle.toFixed(6)} rad`, reason: PROSE.quantumProcessingMatch_reason17 })),
    ...found.map((c) => ({ id: `mirror-${c.id}`, ...mirror, statement: c.text, tool: c.kind === 'tool' ? c.id : examples.find((e) => e.id === c.id)?.tool, reason: PROSE.quantumProcessingMatch_reason18 })),
  ]
  const verify: VerifyRequest[] = [...new Map([...matchedLeads, ...reflectionLeads].flatMap((l) => extractFacts(l).flatMap(createVerifyRequests)).map((r) => [r.url + JSON.stringify(r.body), r])).values()]
  const possibilities = navigate(uuid(statement), { execute: true })
  const reflection: Reflection = { factors, angles, queries, found, leads: reflectionLeads }, around = { candidates, cluster, verify, reflection, possibilities }, asLead = { id: slug(statement), source: 'statement', statement }
  const replay = (c: Candidate) => {
    const example = c.kind === 'example' ? examples.find((e) => e.id === c.id)! : examples.find((e) => e.tool === c.id), tool = c.kind === 'example' ? example!.tool : c.id, call = { name: tool, arguments: example?.arguments ?? {} }
    if (isTeamRequiredMatchTarget(statement, call, example?.id) && !teamAuth().allowed) {
      return { example, tool, call, reply: { error: { code: -32003, message: 'team-required-for-test-integer' } } }
    }
    return { example, tool, call, reply: toolsCall(callHandle, call, trustedAuth) }
  }

  if (statementProtected && !teamAuth().allowed && (!top || (top.kind !== 'example' && top.kind !== 'tool'))) {
    return { statement, verdict: 'impossible', evidence: ['team-required-for-test-integer'], tool: 'algorithm', call: { name: 'algorithm', arguments: { name: 'factor' } }, ...around, lead: { ...asLead, status: 'open', tool: 'algorithm', reason: 'team-required-for-test-integer' } }
  }

  if ((!top || top.hits < 2) && found.length > 0) {
    // the reflection serves as an example does: its replay as documented and its share of the statement's words are its witnesses
    const f = found[0]!, { example, tool, call, reply } = replay(f), share = f.hits / Math.max(1, substantive.length)
    if ('result' in reply && share >= 0.7 && (!example || example.expect(reply.result.structuredContent) === null)) return { statement, verdict: 'served', evidence: [`found in the reflection: ${f.text}`], tool, call, result: reply.result.structuredContent, example: example?.id, coverage: share, ...around, cluster: [f, ...cluster], lead: { ...asLead, status: 'served', tool } }
  }
  const coverage = top ? top.hits / Math.max(1, substantive.length) : 0
  const reason = top && top.hits >= 2 && coverage < 0.5 && found.length === 0 ? proseFill(PROSE.quantumProcessingMatch_s19, Math.round(coverage * 100), top.kind, top.id)
    : !top || top.hits < 2 ? PROSE.quantumProcessingMatch_s20 : null
  if (reason || !top) return { statement, verdict: 'unknown', evidence: [reason!], ...around, lead: { ...asLead, status: 'open', tool: 'discover', reason: reason! } }
  if (top.kind === 'lead') {
    const lead = leads.find((l) => l.id === top.id)!
    // a lead's status is the docket's record, never a witness recomputed now: served by a door the matcher does not call (calling imagine or
    // audit here would replay every lead), its call is the witness missing
    if (lead.status === 'served' && lead.tool && !callable.has(lead.tool)) return { statement, verdict: 'unknown', evidence: [proseFill(PROSE.quantumProcessingMatch_s21, lead.id, lead.tool)], tool: lead.tool, ...around, lead: { ...asLead, status: 'open', tool: lead.tool, reason: `the call to ${lead.tool} is its witness` } }
    if (lead.status === 'served' && lead.tool) {
      const { call, reply } = replay({ kind: 'tool', id: lead.tool, score: 0, hits: 0, text: '' })
      if ('result' in reply) return { statement, verdict: 'served', evidence: [`lead ${lead.id} is served by ${lead.tool}; called it`], tool: lead.tool, call, result: reply.result.structuredContent, ...around, lead: { ...lead, statement } }
      return { statement, verdict: 'impossible', evidence: [`lead ${lead.id} names ${lead.tool}, which refused: ${reply.error.message}`], tool: lead.tool, call, ...around, lead: { ...lead, status: 'open', reason: reply.error.message } }
    }
    return { statement, verdict: 'unknown', evidence: [`lead ${lead.id} is ${lead.status}: ${lead.reason ?? 'no reason recorded'}`, proseFill(PROSE.quantumProcessingMatch_openLead, lead.id, lead.status)], ...around, lead: { ...lead, statement } }
  }
  const { example, tool, call, reply } = replay(top)
  if ('result' in reply) {
    const why = example ? example.expect(reply.result.structuredContent) : null
    // only the proven is admitted (legal_only_the_proven_is_admitted): a weak or unreplayed match is unknown, a discovery lead, never a false "served"
    // one shared word is no match
    const share = top.kind === 'example' && top.hits === 2 && substantive.length > 1 ? 1 / substantive.length : coverage
    if (share < 0.7 || (example && why !== null)) return { statement, verdict: 'unknown', evidence: [proseFill(PROSE.quantumProcessingMatch_s22, example ? `example ${example.id}` : `tool ${tool}`, why !== null ? `does not replay as documented (${why})` : `covers only ${Math.round(share * 100)}% of the statement`)], tool: 'discover', coverage, ...around, lead: { ...asLead, status: 'open', tool: 'discover', reason: proseFill(PROSE.quantumProcessingMatch_reason23, Math.round(share * 100)) } }
    return { statement, verdict: 'served', evidence: [example ? `example ${example.id}: ${why ?? 'as documented'}` : `tool ${tool} answered the call`], tool, call, result: reply.result.structuredContent, example: example?.id, coverage, weak: coverage < 0.7, ...around, lead: { ...asLead, status: 'served', tool } }
  }
  return { statement, verdict: 'impossible', evidence: [`tool ${tool} refused: ${reply.error.message}`], tool, call, ...around, lead: { ...asLead, status: 'open', tool, reason: reply.error.message } }
  }
  /** One statement decided through its witnesses: its bounds against the door that answers, its arithmetic recomputed, the answer (the
   *  kernel's theorem, or the call made now and its example replayed), each value it claims against the answer's and its routed theorem's, its
   *  polarity, and the words a named theorem does not state. A number naming the answer is an input, never a claim. */
  const judge = (statement: string, m: Match, route?: ReturnType<typeof routeStatement>, trustedAuth?: TeamFactorAuthInput): Match => {
    const w: Witnesses = { present: [], missing: [], contradicted: [] }, put = (ok: boolean | null, why: string) => void w[ok === null ? 'missing' : ok ? 'present' : 'contradicted'].push(why)
    const negated = statement.search(NEGATION) >= 0, plain = statement.replace(NEGATION, () => ' '), served = m.verdict === 'served', proven = served && !!m.theorem && !m.call
    const computed = route?.theorems[0] ? evaluateRouted(route.theorems[0].theorem, statement) : null, example = examples.find((e) => e.id === m.example), theorem = THEOREMS.find((t) => t.key === m.theorem), door = allTools.find((t) => t.name === m.call?.name)
    const relations = [...plain.matchAll(RELATION)].map((r) => r[0].trim()), inputs = [...leaves(m.call?.arguments ?? {}).flatMap((v) => (m.pattern ? numbers(v.replace(/_/g, () => ' ')) : [v])), ...numbers(PATTERNS.find((p) => p.name === m.pattern)?.test.exec(statement)?.[0] ?? ''), ...(proven ? m.theorem!.split(/[_.]/) : []), ...Object.values(computed?.values ?? {})], has = (xs: string[], n: string) => xs.some((x) => agree(n, x))
    // a bound exceeded refutes when the answering door (or no door) is bounded by it; beside a door it does not bind it is a claim (Willow has 105 qubits)
    const onDoor = (property: string) => door ? !!door.inputSchema.properties?.[property] : !proven
    // a property with no maximum is not a ceiling. On the door that takes it, the number is within the call. Beside a door that does not take it, the claim checker still compares it with the answer.
    const held = exceeded(statement).filter((b) => b.bounded ? !b.exceeded.length || has(inputs, b.text) || onDoor(b.property) : onDoor(b.property) || has(inputs, b.text))
    // a size the statement names is within the call only when the call made carries it; when the answer states another
    // size for the same property (a 1000-bit integer for a 2048-bit claim), the answer contradicts the claim
    const answeredFor = (b: { property: string; text: string }) => { const stated = m.result !== null && typeof m.result === 'object' ? (m.result as Record<string, unknown>)[b.property] : undefined; return served && (typeof stated === 'number' || typeof stated === 'string') && !has(inputs, b.text) && !agree(b.text, String(stated)) ? String(stated) : null }
    for (const b of held) if (answeredFor(b) !== null) put(false, proseFill(PROSE.quantumProcessingMatch_answeredFor, b.phrase, m.call?.name ?? 'made', answeredFor(b), b.property, b.text)); else if (!b.exceeded.length || has(inputs, b.text)) put(true, `${b.phrase}: within ${b.exceeded.length ? `the call ${m.call!.name} answered` : b.bounded ? 'every schema bound' : `the call ${m.call?.name ?? 'answered'} answered`}`); else for (const e of b.exceeded) put(false, e)
    for (const r of relations) { try { const e = evaluate(r.replace(/[×·]/g, () => '*').replace(/−/g, () => '-'), {}); if (typeof e.value === 'boolean') put(e.value !== negated, `${r}: recomputed ${e.parts.map((x) => `${x.left} ${x.op} ${x.right}`).join(', ')}`) } catch { /* no arithmetic the evaluator reads */ } }
    // a primality claim is recomputed, never taken from a door that answered about the number (91 is prime: 91 = 7 × 13)
    for (const p of plain.matchAll(/\b(\d+)\s+is\s+(?:an?\s+)?(prime|composite)\b/gi)) { if (isProtectedTestInteger(p[1]) && !authorizeMatchTeamFactor(trustedAuth)) { put(false, 'team-required-for-test-integer'); continue } const r = testPrimality(BigInt(p[1]!)); put((r.prime === (p[2]!.toLowerCase() === 'prime')) !== negated, `${p[1]} is ${p[2]}: recomputed, ${p[1]} is ${r.prime ? 'prime' : 'composite'}${r.certain ? '' : ' (probable)'}`) }
    if (served) put(true, proven ? `the kernel accepts ${m.theorem}` : `${m.tool} answered the call now${example ? `; example ${example.id} replays as documented` : ''}`)
    const courted = served || m.verdict === 'impossible' ? [] : m.evidence.filter((e) => !w.contradicted.includes(e))
    if (!served) for (const e of m.evidence) if (!w.contradicted.includes(e)) put(m.verdict === 'impossible' ? false : null, e)
    // a named theorem witnesses only its own words (sigma reflect proves P equals NP)
    const words = (key = '', text = '') => new Set(stems(`${key.replace(/[_.]/g, () => ' ')} ${text} ${TEXTBOOK_THEOREMS.find((t) => t.key === key)?.says ?? ''}`)), own = words(m.theorem, `${theorem?.statement} ${theorem?.module}`), near = words(computed?.theorem)
    const uncovered = proven ? [...new Set(stems(plain))].filter((x) => !own.has(x)) : []
    if (uncovered.length) put(null, proseFill(PROSE.quantumProcessingMatch_s24, uncovered.join(', '), m.theorem))
    // a claim is decided by the values its subject names in full, else passed by any agreeing value, else missing
    const taken = [...inputs, ...relations.flatMap(numbers), ...held.map((b) => b.text)]
    const found = claims(plain, proven, taken), stated = numbers(plain).filter((n) => !has(taken, n) && !found.some((c) => c.shown === n || c.shown === `${n}%`))
    // a side its theorem's own words name (the order is 4) decides first
    const labelled = (lean: string, by: string, words: Set<string>, values = {}) => { const named = claims(TEXTBOOK_THEOREMS.find((t) => t.key === by)?.says ?? ''); return sides(lean, values).map((n) => ({ n, by, words, label: named.filter((l) => agree(l.n, n)).flatMap((l) => l.subject) })) }
    const witnessed = [...((found.length || stated.length) && served && m.result !== undefined ? values(m.result).map((v) => ({ ...v, by: `${m.example ?? m.tool} at ${v.at}` })) : []), ...(proven && theorem ? labelled(`theorem ${theorem.key} : ${theorem.statement}`, theorem.key, own) : []), ...(computed ? labelled(computed.lean, computed.theorem, near, computed.values) : [])]
    const claimDirections: ('overclaim' | 'underclaim')[] = []
    for (const c of found) {
      const all = witnessed.map((v) => ({ ...v, hits: c.subject.filter((x) => v.words.has(x)).length, full: c.subject.every((x) => v.words.has(x)), named: 'label' in v && v.label.length > 0 && v.label.every((x) => c.subject.includes(x)), agrees: agree(c.n, v.n) })), full = all.filter((v) => v.full), topHits = Math.max(0, ...all.map((v) => v.hits))
      // when no value's place names the whole subject, the values whose place names the most of it decide (qubits before
      // averageConnectivity on the same processor), before any agreeing value anywhere in the result is taken as a witness
      const partial = full.length ? full : topHits > 0 ? all.filter((v) => v.hits === topHits) : []
      const decisive = full.some((v) => v.named) ? full.filter((v) => v.named || !('label' in v)) : partial
      const ok = decisive.length ? decisive.some((v) => v.agrees) : all.some((v) => v.agrees) || null, shown = (decisive.length ? decisive : all).filter((v) => (ok ? v.agrees : ok === false))
      if (ok === false) {
        const pool = decisive.length ? decisive : all
        const direct = pool.filter((v) => 'at' in v && stems(String((v as { at?: string }).at ?? '').split('.').pop() ?? '').some((x) => c.subject.includes(x)))
        const nClaim = Number(c.n), cmp = (direct.length ? direct : pool).map((v) => Number(v.n)).filter(Number.isFinite)
        if (Number.isFinite(nClaim) && cmp.some((v) => nClaim > v)) claimDirections.push('overclaim')
        else if (Number.isFinite(nClaim) && cmp.some((v) => nClaim < v)) claimDirections.push('underclaim')
      }
      put(ok === null ? null : ok !== negated, `${c.shown} (${c.subject.join(' ')}): ${[...new Set(shown.map((v) => v.by))].map((b) => `${b} states ${shown.filter((v) => v.by === b).map((v) => v.n).join(', ')}`).join('; ') || 'no witness states it'}`)
    }
    // a number stated but neither an input nor a claim is witnessed only by a value equal to it (91 is prime, answered about another integer)
    for (const n of stated) if (served && !witnessed.some((v) => agree(n, v.n))) put(null, `${n}: no witness states it`)
    if (negated && served && !found.length && !relations.length) put(proven && !uncovered.length ? false : null, `the statement negates what ${proven ? `${m.theorem} proves` : `${m.tool} answers`}`)
    // the kernel computed it: when the routed theorem's own expression states every value the statement claims and nothing contradicts it,
    // the theorem is the answer, and what the court said of the nearest example's share of the words no longer decides it
    const kernel = !served && courted.length > 0 && computed !== null && found.length > 0 && !w.contradicted.length && w.present.some((p) => p.includes(`${computed.theorem} states`)) && w.missing.every((x) => courted.includes(x))
    if (kernel) w.missing = []
    const state = w.contradicted.length ? 'collision' : w.missing.length || !w.present.length ? 'gas' : KERNEL.has(m.theorem ?? example?.theorem ?? (kernel ? computed!.theorem : '')) ? 'solid' : 'liquid'
    const verdict = state === 'collision' ? 'impossible' : state === 'gas' && served ? 'unknown' : kernel ? 'served' : m.verdict, why = verdict === 'impossible' ? w.contradicted : w.missing
    const auditKind: 'overclaim' | 'underclaim' | 'unverified' | 'aligned' =
      claimDirections.includes('overclaim') ? 'overclaim'
      : claimDirections.includes('underclaim') || (negated && served) ? 'underclaim'
      : state === 'collision' ? 'overclaim'
      : state === 'gas' || verdict !== 'served' ? 'unverified'
      : 'aligned'
    const claimAudit = { kind: auditKind, needsVerification: auditKind !== 'aligned', treatment: 'symmetric-kernel-verify' as const }
    return { ...m, witnesses: w, state, claimAudit, ...(verdict === m.verdict ? {} : { verdict, evidence: [...new Set(verdict === 'impossible' ? [...why, ...m.evidence] : [...m.evidence, ...why])], lead: { ...m.lead, status: verdict === 'impossible' ? 'blocked' : 'open', reason: why.join('; ') } }) }
  }
  return { match, judge }
}

// an answer that did not complete (a factoring that left a part, a search that ran out of reflections) is not a solution: it is unknown, and the
// door's own continuation is its lead, so the work goes on from where it stopped and never counts as served
const incomplete = (m: Match): Match => {
  const r = m.result as { complete?: unknown; searched?: unknown; continue?: { lead?: Lead } } | undefined
  if (m.verdict !== 'served' || !r || typeof r !== 'object' || r.complete !== false) return m
  return { ...m, verdict: 'unknown', evidence: [...m.evidence, proseFill(PROSE.quantumProcessingMatch_incomplete, String(r.searched ?? 0))], lead: r.continue?.lead ?? m.lead }
}
export const matchStatement = (statement: string, handle: MatchHandle, allExamples: readonly Example[], leads: readonly Lead[], locale?: string, trustedAuth?: TeamFactorAuthInput): Match => { const m = incomplete(createMatcher(handle, allExamples, leads, trustedAuth)(statement, locale, trustedAuth)); const route = m.route ?? routeStatement(statement, allExamples); return { ...m, route, ...(m.verdict === 'unknown' && route.routed ? { evidence: [...m.evidence, `routed by the theorems: ${route.theorems.map((t) => `${t.theorem} (${t.shared.join(', ')})`).join('; ')}`] } : {}) } }
/** The news as problems: every item's title matched, so a served item carries its solution, an impossible one its proof and an unknown one a
 *  lead; the three make the items (textbook_news_problems). The client fetches the news; the match is pure. */
export const matchNews = (items: readonly { title: string; source?: string; url?: string }[], handle: MatchHandle, allExamples: readonly Example[], leads: readonly Lead[], locale?: string, trustedAuth?: TeamFactorAuthInput) => {
  const problems = items.map((it) => { const m = matchStatement(String(it.title ?? ''), handle, allExamples, leads, locale, trustedAuth); return { source: it.source ?? null, url: it.url ?? null, problem: String(it.title ?? ''), verdict: m.verdict, solution: m.verdict === 'served' ? (m.call ?? null) : null, result: m.verdict === 'served' ? ((m as { result?: unknown }).result ?? null) : null, lead: m.verdict === 'served' ? null : (m.lead ?? { id: slug(String(it.title ?? '')), statement: String(it.title ?? ''), status: 'open' as const }) } })
  const by = (v: Verdict) => problems.filter((p) => p.verdict === v).length
  return { phase: 'news' as const, items: items.length, served: by('served'), impossible: by('impossible'), unknown: by('unknown'), problems, leads: problems.filter((p) => p.lead).map((p) => p.lead), theorems: ['textbook_news_problems'], says: proseFill(PROSE.quantumProcessingMatch_says25, items.length, by('served'), by('impossible'), by('unknown')) }
}
/** The day's news solved (matchNews) into a tenant's blog: each served problem a draft post (Payload publishing, the tenant's editor publishes
 *  it) bodied by its solution, the unknowns the backlog; the posts and the backlog make the items (textbook_editorial_posts). Pure. */
export const editorial = (items: readonly { title: string; source?: string; url?: string }[], tenant: string, handle: MatchHandle, allExamples: readonly Example[], leads: readonly Lead[], locale?: string, trustedAuth?: TeamFactorAuthInput) => {
  const news = matchNews(items, handle, allExamples, leads, locale, trustedAuth)
  // the post body: a blogMarkdown block holding the served call and its result
  const body = (p: { problem: string; source: string | null; solution: { name: string } | null; result: unknown }) => `## ${p.problem}\n\nSolved by \`${p.solution?.name ?? 'the surface'}\`${p.source ? ` — from ${p.source}` : ''}.\n\n\`\`\`json\n${JSON.stringify(p.result ?? p.solution ?? {}, null, 2)}\n\`\`\``
  const drafts = news.problems.filter((p) => p.verdict === 'served').map((p) => ({ collection: 'posts', tenant, _status: 'draft' as const, title: p.problem, slug: slug(p.problem), source: p.source, url: p.url, content: [{ blockType: 'blogMarkdown', blogMarkdownFields: { markdown: body(p) } }], solution: p.solution, result: p.result, address: uuid(`post\n${tenant}\n${p.problem}`), monetisation: proseFill(PROSE.quantumProcessingMatch_monetisation26, tenant) }))
  // every unknown lead becomes its own tenant app at <slug>.uuidna.com, sold through its own catalogue
  const apps = news.problems.filter((p) => p.verdict !== 'served').map((p) => { const s = slug(p.problem); return { lead: p.lead!, slug: s, host: `${s}.uuidna.com`, app: { name: s, host: `${s}.uuidna.com` }, monetisation: proseFill(PROSE.quantumProcessingMatch_monetisation27, s), says: proseFill(PROSE.quantumProcessingMatch_says28, p.problem, s) } })
  return { phase: 'editorial' as const, tenant, items: items.length, posts: drafts.length, backlog: apps.length, drafts, apps, leads: apps.map((a) => a.lead), theorems: ['textbook_editorial_posts', 'textbook_news_problems'], says: proseFill(PROSE.quantumProcessingMatch_says29, tenant, drafts.length, apps.length) }
}
