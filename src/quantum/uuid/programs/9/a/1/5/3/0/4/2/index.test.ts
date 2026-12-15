// ISO/IEC/IEEE 29119-3 test cases for the Rails validations as Payload fields: what a tenant writes enters the generated validator as a literal.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'

const validate = async (validation: Record<string, unknown>) => ((await call('mongo', { op: 'validate', validation })) as { result: { structuredContent: { validate: string } } }).result.structuredContent.validate

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a validation's message and pattern enter the generated code as literals no script tag or line separator can close. */
test('a validation\'s message and pattern enter the generated code as literals no script tag or line separator can close', async () => {
  const message = '</script><script>alert(1)</script> done'
  for (const source of await Promise.all([validate({ name: 'title', helper: 'absence', options: { message } }), validate({ name: 'title', helper: 'format', options: { with: '^</script>$', message } })])) {
    assert.ok(!source.includes('</script>') && !source.includes('<') && !source.includes(' '), source)
    const run = new Function(`return ${source}`)() as (value: unknown, ctx: { siblingData: unknown; operation: string }) => unknown
    assert.equal(run('x', { siblingData: {}, operation: 'create' }), message)
  }
})
