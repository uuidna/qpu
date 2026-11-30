import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { eslintRuleAddress, eslintRuleRows, validateEslintRules } from './index.ts'
import { ESLINT_OPTIONS } from '../../../../../../../../7/7/3/0/8/4/e/5/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the rules linted with are the ones ESLint validated at build, by address, every rule carried. */
test('the rules linted with are the ones ESLint validated at build, by address, every rule carried', () => {
  assert.equal(eslintRuleAddress(), ESLINT_OPTIONS.address, 'a changed rule set is validated and sealed again by textbook { scripts: { eslintOptions } }')
  assert.equal(ESLINT_OPTIONS.valid, true)
  assert.deepEqual([...ESLINT_OPTIONS.rules], eslintRuleRows().map((r) => r.rule))
  assert.deepEqual(validateEslintRules(), { valid: true, error: null })
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: linting runs where code generation from strings is refused, as in a Worker, and finds what ESLint finds. */
test('linting runs where code generation from strings is refused, as in a Worker, and finds what ESLint finds', () => {
  const script = `const { lintExpression } = await import(${JSON.stringify(new URL('./index.ts', import.meta.url).href)}); console.log(JSON.stringify([lintExpression('eval(count)', ['count']), lintExpression('count + 1', ['count'])]))`
  const r = spawnSync(process.execPath, ['--disallow-code-generation-from-strings', '--input-type=module', '-e', script], { encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
  const [refused, clean] = JSON.parse(r.stdout.trim().split('\n').at(-1)!) as { clean: boolean; findings: { rule: string | null }[] }[]
  assert.deepEqual(refused!.findings.map((f) => f.rule), ['no-eval'])
  assert.equal(clean!.clean, true)
})
