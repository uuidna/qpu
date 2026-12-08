import assert from 'node:assert/strict'
import test from 'node:test'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import node, { nodeFs } from './index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the io adapter writes, reads, lists and finds a file through the filesystem it takes from the runtime. */
test('the io adapter writes, reads, lists and finds a file through the filesystem it takes from the runtime', () => {
  const dir = nodeFs().mkdtempSync(join(tmpdir(), 'qpu-io-')), file = join(dir, 'a', 'b.txt')
  node.write(file, 'x')
  assert.equal(node.exists(file), true)
  assert.equal(node.read(file), 'x')
  assert.equal(node.read(join(dir, 'none')), null)
  assert.deepEqual(node.list(dir).sort(), ['a', join('a', 'b.txt')])
  nodeFs().rmSync(dir, { recursive: true })
  assert.equal(node.exists(file), false)
})
