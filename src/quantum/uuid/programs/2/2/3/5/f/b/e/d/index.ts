// ESLint on the browser OS. `eslint/universal` is the Linter build that runs without a filesystem.
// The rules are ESLint's recommended set, plus the rules that refuse eval-shaped input.
// A name is a global only when the OS already holds it, or it is a magic this OS implements.
// The expression does not choose the rules, and it does not declare a global.

import js from '@eslint/js'
import { Linter } from 'eslint/universal'
import { canonicalText, registerWorkerCacheReleaser, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { PROSE, proseFill } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
import { ESLINT_OPTIONS } from '../../../../../../../../7/7/3/0/8/4/e/5/index.ts'

let cachedLinter: Linter | null = null
const getLinter = (): Linter => (cachedLinter ??= new Linter({ configType: 'flat' }))

const kept = {
  'no-alert': 'error',
  'no-caller': 'error',
  'no-eval': 'error',
  'no-extend-native': 'error',
  'no-global-assign': 'error',
  'no-implied-eval': 'error',
  'no-iterator': 'error',
  'no-new-func': 'error',
  'no-new-wrappers': 'error',
  'no-obj-calls': 'error',
  'no-proto': 'error',
  'no-script-url': 'error',
  'no-undef': 'error',
} as const

const rules: Linter.RulesRecord = { ...js.configs.recommended.rules, ...kept }

const on = (value: Linter.RuleEntry): boolean => {
  const severity = Array.isArray(value) ? value[0] : value
  return severity !== 0 && severity !== 'off'
}

// The rule set, described as ESLint itself reads it: each rule's options schema in ESLint's normal form (getRuleOptionsSchema in
// eslint/lib/config/config.js: absent or [] accepts no options, a list its items in order, an object as written, false nothing
// to check), its default options and the options configured here. ESLint compiles each schema to a function before it lints,
// which a Worker refuses, so the validation is done where code may be generated and sealed under the address of this description.
let cachedCore: ReturnType<Linter['getRules']> | null = null
const getCore = () => (cachedCore ??= new Linter({ configType: 'eslintrc' }).getRules())
const NO_OPTIONS = { type: 'array', minItems: 0, maxItems: 0 } as const
const optionsSchema = (schema: unknown): unknown => (schema === undefined || (Array.isArray(schema) && schema.length === 0) ? NO_OPTIONS : schema === false ? null : Array.isArray(schema) ? { type: 'array', items: schema, minItems: 0, maxItems: schema.length } : schema)
export const eslintRuleRows = () => {
  const core = getCore()
  return Object.keys(rules).filter((name) => on(rules[name]!)).sort().map((rule) => {
    const meta = core.get(rule)?.meta as { schema?: unknown; defaultOptions?: unknown } | undefined, entry = rules[rule]!
    return { rule, core: meta !== undefined, schema: optionsSchema(meta?.schema), defaultOptions: meta?.defaultOptions ?? null, options: Array.isArray(entry) ? entry.slice(1) : [] }
  })
}
export const eslintRuleAddress = () => uuid(canonicalText({ version: getLinter().version, rows: eslintRuleRows() }))
/** ESLint's own validation of the rule set, as verify runs it before linting: run only where code may be generated (the build). */
export const validateEslintRules = (): { valid: boolean; error: string | null } => { try { new Linter({ configType: 'flat' }).verify('', [{ rules }]); return { valid: true, error: null } } catch (e) { return { valid: false, error: e instanceof Error ? e.message : String(e) } } }

// The rules linted with: ESLint's own, each carried with the verdict its validation was sealed under (meta.schema false says the options
// were checked already, as ESLint's getRuleOptionsSchema reads it), and only while the rules held here have the sealed address; a rule
// set that changed is refused by name until the build validates and seals it again. One path, in Node and in the Worker alike.
const SEALED = 'sealed'
let sealedRules: { plugin: { rules: Record<string, unknown> }; config: Linter.RulesRecord } | null = null
const rulesSealed = () => {
  if (sealedRules) return sealedRules
  const address = eslintRuleAddress()
  if (address !== ESLINT_OPTIONS.address || ESLINT_OPTIONS.valid !== true) throw new Error(proseFill(PROSE.quantumProcessingAlpine_eslintUnsealed, address, ESLINT_OPTIONS.address))
  const names = eslintRuleRows().map((r) => r.rule), core = getCore()
  sealedRules = {
    plugin: { rules: Object.fromEntries(names.map((name) => { const rule = core.get(name)!; return [name, { ...rule, meta: { ...rule.meta, schema: false } }] })) },
    config: Object.fromEntries(names.map((name) => [`${SEALED}/${name}`, rules[name]!])),
  }
  cachedCore = null
  return sealedRules
}
registerWorkerCacheReleaser(() => { cachedLinter = null; cachedCore = null; sealedRules = null })

/** Magics the OS implements. They stay readonly, even when the scope reuses the name. */
const MAGICS = ['$data', '$dispatch', '$el', '$focus', '$id', '$nextTick', '$persist', '$refs', '$root', '$store', '$watch', 'Alpine'] as const

export const browserEslint = {
  via: 'eslint/universal' as const,
  get version() {
    return getLinter().version
  },
  recommended: '@eslint/js' as const,
  rules: Object.keys(rules).filter((name) => on(rules[name]!)),
}

export type EslintFinding = { rule: string | null; message: string; line: number; column: number; fatal: boolean }

/** Lint one expression before the OS runs it. `names` are the scope the OS already holds. */
export const lintExpression = (code: string, names: readonly string[]) => {
  const globals: Record<string, 'readonly' | 'writable'> = {}
  for (const name of names) {
    if (/^[A-Za-z_$][\w$]*$/.test(name) && !(MAGICS as readonly string[]).includes(name)) globals[name] = 'writable'
  }
  for (const name of MAGICS) globals[name] = 'readonly'
  const sealed = rulesSealed(), linter = getLinter()
  const messages = linter.verify(code, [{ plugins: { [SEALED]: sealed.plugin as never }, languageOptions: { ecmaVersion: 'latest', sourceType: 'script', globals }, rules: sealed.config }])
  const findings: EslintFinding[] = []
  for (const message of messages) {
    if (message.severity !== 2 && message.fatal !== true) continue
    findings.push({ rule: message.ruleId?.startsWith(`${SEALED}/`) ? message.ruleId.slice(SEALED.length + 1) : message.ruleId, message: message.message, line: message.line, column: message.column, fatal: message.fatal === true })
  }
  return { via: browserEslint.via, version: linter.version, clean: findings.length === 0, findings }
}
