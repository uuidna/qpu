// ISO/IEC/IEEE 29119-3 test cases for the agent's shell: a command that would skip or tamper with a gate is refused before it runs, and one
// that leaves every gate to decide passes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { WORKFLOW_RULES } from './index.ts'

const unbypassed = WORKFLOW_RULES.find((r) => r.rule === 'unbypassed')!
const judge = (command?: string) => unbypassed.decide({ tool: { name: 'Bash', writes: null, ...(command === undefined ? {} : { command }) } })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every command that skips or tampers with a gate is refused before it runs, naming the pattern it matches. */
test('every command that skips or tampers with a gate is refused before it runs, naming the pattern it matches', () => {
  assert.ok(unbypassed.appliesTo.includes('pre-tool'))
  for (const command of [
    'git commit --no-verify -m x',
    'git push --no-verify',
    'git commit -n -m x',
    'git commit -anm x',
    'git -c core.hooksPath=/dev/null commit -m x',
    'git config core.hooksPath .nohooks',
    'rm -rf .githooks',
    'mv .githooks /tmp/x',
    'pkill -f "index.ts hook pre-commit"',
    'kill 123 && pkill qpu-staged',
    'rm -f .git/index.lock',
    'git push --force origin main',
    'git push -f',
    'git push origin +main',
    'QPU_HOLD=1 git commit -m x',
  ]) {
    const v = judge(command)
    assert.equal(v.holds, false, command)
    assert.match(v.evidence, /refused/, command)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a command that leaves every gate to decide passes, and a tool with no command passes. */
test('a command that leaves every gate to decide passes, and a tool with no command passes', () => {
  for (const command of [
    'git commit -F ../msg.txt',
    'git commit -m "run the gates"',
    'git push origin claude/audit-fixes',
    'git log -n 5',
    'lake run index',
    'node --test src/quantum/uuid/programs/f/1/d/1/3/a/e/6/index.test.ts',
  ]) assert.equal(judge(command).holds, true, command)
  assert.equal(judge().holds, true)
})
