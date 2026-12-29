// Publishing a post posts a release, and the release refreshes the DOI. The network here is a stub: no release is created.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildReleaseNotes, evaluateReachedRdStandardLevel, nextTag, planRelease, postRelease, publishesNow, resolveReleaseVersion, UNIT_CONCEPT_DOI } from './index.ts'
import { hostIs, urlsIn } from '../../../../../../../../3/2/b/b/2/3/c/c/index.ts'

const post = { title: 'The register is one UUID', slug: 'the-register-is-one-uuid', description: 'What changed.', status: 'published', previousStatus: 'draft' }
const stub = (answers: Record<string, { ok: boolean; status: number; body: unknown }>) => {
  const calls: { url: string; method: string; authorization?: string; body?: any }[] = []
  const fetch = async (url: string, init?: { method?: string; headers?: Record<string, string>; body?: string }) => {
    calls.push({ url, method: init?.method ?? 'GET', authorization: init?.headers?.authorization, body: init?.body ? JSON.parse(init.body) : undefined })
    const answer = answers[`${init?.method ?? 'GET'} ${url}`] ?? { ok: false, status: 404, body: {} }
    return { ok: answer.ok, status: answer.status, json: async () => answer.body }
  }
  return { calls, fetch }
}
const LATEST = 'GET https://api.github.com/repos/uuidna/qpu/releases/latest', ZENODO = 'GET https://zenodo.org/api/records/22700098', CREATE = 'POST https://api.github.com/repos/uuidna/qpu/releases'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: the next tag is one patch above the highest version GitHub or Zenodo holds. */
test('the next tag is one patch above the highest version GitHub or Zenodo holds', () => {
  assert.equal(nextTag(['v1.0.1', '1.1.0']), 'v1.1.1')
  assert.equal(nextTag(['v2.3.9', 'v2.3.10']), 'v2.3.11')
  assert.equal(nextTag([undefined, 'not a version']), 'v0.0.1')
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: only the change that publishes a post posts a release. */
test('only the change that publishes a post posts a release', async () => {
  assert.equal(publishesNow(post), true)
  assert.equal(publishesNow({ ...post, previousStatus: 'published' }), false)
  assert.equal(publishesNow({ ...post, status: 'draft' }), false)
  const net = stub({})
  const again = await postRelease({ post: { ...post, previousStatus: 'published' }, fetch: net.fetch, token: 'named-not-real', origin: 'https://qpu.uuidna.com' })
  assert.equal(again.sent, false)
  const tokenless = await postRelease({ post, fetch: net.fetch, token: undefined, origin: 'https://qpu.uuidna.com' })
  assert.equal(tokenless.sent, false)
  assert.equal(net.calls.length, 0)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a published post posts one release named after it, under the concept DOI. */
test('a published post posts one release named after it, under the concept DOI', async () => {
  const net = stub({ [LATEST]: { ok: true, status: 200, body: { tag_name: 'v1.0.1' } }, [ZENODO]: { ok: true, status: 200, body: { metadata: { version: '1.1.0' } } }, [CREATE]: { ok: true, status: 201, body: { html_url: 'https://github.com/uuidna/qpu/releases/tag/v1.1.1' } } })
  const result = await postRelease({ post, fetch: net.fetch, token: 'named-not-real', origin: 'https://qpu.uuidna.com/' })
  assert.equal(result.posted, true)
  assert.equal(result.tag, 'v1.1.1')
  assert.equal(result.conceptDoi, UNIT_CONCEPT_DOI)
  const created = net.calls.filter((c) => c.method === 'POST')
  assert.equal(created.length, 1)
  assert.equal(created[0]!.authorization, 'Bearer named-not-real')
  assert.deepEqual({ tag: created[0]!.body.tag_name, name: created[0]!.body.name, target: created[0]!.body.target_commitish, draft: created[0]!.body.draft }, { tag: 'v1.1.1', name: post.title, target: 'main', draft: false })
  assert.equal(urlsIn(created[0]!.body.body).some((u) => hostIs(u, 'qpu.uuidna.com') && new URL(u).pathname === '/posts/the-register-is-one-uuid'), true)
  assert.equal(created[0]!.body.body.includes(UNIT_CONCEPT_DOI), true)
  assert.equal(net.calls.filter((c) => c.method === 'GET').every((c) => c.authorization === undefined), true)
  assert.deepEqual(planRelease(post, ['v1.0.1', '1.1.0'], 'https://qpu.uuidna.com').request.body, created[0]!.body)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: a refused release is reported and the post stays published. */
test('a refused release is reported and the post stays published', async () => {
  const net = stub({ [CREATE]: { ok: false, status: 422, body: {} } })
  const result = await postRelease({ post, fetch: net.fetch, token: 'named-not-real', origin: 'https://qpu.uuidna.com' })
  assert.equal(result.sent, true)
  assert.equal(result.posted, false)
  assert.equal(result.status, 422)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: resolveReleaseVersion validates monotonic SemVer progression and buildReleaseNotes cross-links site, repo, npm, DOI, and evidence URLs within GitHub limits. */
test('resolveReleaseVersion validates monotonic SemVer progression and buildReleaseNotes cross-links site, repo, npm, DOI, and evidence URLs within GitHub limits', () => {
  const patch = resolveReleaseVersion('1.1.1', ['v1.0.1', 'v1.1.0', '1.0.1', undefined])
  assert.deepEqual(patch, { tag: 'v1.1.1', version: '1.1.1', highest: 'v1.1.0', minimumNext: 'v1.1.1', ahead: true, bump: 'patch' })

  assert.equal(resolveReleaseVersion('1.2.0', ['v1.1.1']).bump, 'minor')
  assert.equal(resolveReleaseVersion('1.2.0', ['v1.1.1']).ahead, true)
  assert.equal(resolveReleaseVersion('2.0.0', ['v1.1.1']).bump, 'major')
  assert.equal(resolveReleaseVersion('1.1.0', ['v1.1.0']).bump, 'none')
  assert.equal(resolveReleaseVersion('1.1.0', ['v1.1.0']).ahead, false)
  assert.equal(resolveReleaseVersion('bad', ['v1.1.0']).bump, 'invalid')

  const sampleUuid = '9dba9826-c223-2dfd-978c-64ac6dd2df5f'
  const notes = buildReleaseNotes({
    tag: 'v1.1.1',
    version: '1.1.1',
    commit: 'd26d03b1c83d951a26664998667568248da5ee49',
    previousTag: 'v1.1.0',
    siteOrigin: 'https://qpu.uuidna.com',
    zenodo: {
      license: 'cc-by-nc-nd-4.0',
      notes: `receipt ${sampleUuid}\nsha256 abcd`,
      alternate_identifiers: [{ identifier: 'https://qpu.uuidna.com', scheme: 'url' }],
      related_identifiers: [{ identifier: 'https://csrc.nist.gov/', relation: 'references', scheme: 'url' }],
      references: ['NIST (2024). FIPS 203. https://csrc.nist.gov/pubs/fips/203/final', 'Unrelated paper (2020). https://doi.org/10.1000/x'],
    },
    commits: ['d26d03b Add dual-pyramid catalog'],
  })

  assert.ok(notes.length < 120000)
  for (const needle of [
    'https://qpu.uuidna.com',
    'https://qpu.uuidna.com/api/mcp',
    'https://qpu.uuidna.com/releases',
    'https://qpu.uuidna.com/api/globals/catalog?view=cnsa-self-audit',
    'https://qpu.uuidna.com/api/globals/clay-1000bit?view=fill-gaps',
    'https://qpu.uuidna.com/api/globals/clay-1000bit?view=cmi-google',
    `https://qpu.uuidna.com/${sampleUuid}`,
    'https://github.com/uuidna/qpu/tree/v1.1.1/lean',
    'https://www.npmjs.com/package/@uuidna/qpu',
    UNIT_CONCEPT_DOI,
    'https://csrc.nist.gov/',
    'NIST (2024). FIPS 203.',
    'https://github.com/uuidna/qpu/commit/d26d03b',
  ]) {
    assert.ok(notes.includes(needle), needle)
  }
  assert.equal(notes.includes('Unrelated paper'), false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: evaluateReachedRdStandardLevel gates patch, minor, major, and invalid SemVer releases by verified R&D level. */
test('evaluateReachedRdStandardLevel gates patch, minor, major, and invalid SemVer releases by verified R&D level', () => {
  const base = { ciPassed: true, deployPassed: true, leanSorryCount: 0, isoPackageVerified: true, nistAcvpLeanCovered: false, clayAllSevenProved: false, thousandBitFactored: false }
  const patch = evaluateReachedRdStandardLevel({ ...base, version: '1.1.1' })
  assert.deepEqual({ tier: patch.tier, reachedStandardLevel: patch.reachedStandardLevel, tagAllowed: patch.tagAllowed }, { tier: 'patch', reachedStandardLevel: 'L1-patch-iso-lean-verified', tagAllowed: true })

  assert.equal(evaluateReachedRdStandardLevel({ ...base, version: '1.1.1', leanSorryCount: 1 }).tagAllowed, false)
  assert.equal(evaluateReachedRdStandardLevel({ ...base, version: '1.2.0' }).tagAllowed, false)
  const minor = evaluateReachedRdStandardLevel({ ...base, version: '1.2.0', nistAcvpLeanCovered: true })
  assert.deepEqual({ tier: minor.tier, reachedStandardLevel: minor.reachedStandardLevel, tagAllowed: minor.tagAllowed }, { tier: 'minor', reachedStandardLevel: 'L2-minor-nist-acvp-complete', tagAllowed: true })

  assert.equal(evaluateReachedRdStandardLevel({ ...base, version: '2.0.0', nistAcvpLeanCovered: true, clayAllSevenProved: true }).tagAllowed, false)
  const major = evaluateReachedRdStandardLevel({ ...base, version: '2.0.0', nistAcvpLeanCovered: true, clayAllSevenProved: true, thousandBitFactored: true })
  assert.deepEqual({ tier: major.tier, reachedStandardLevel: major.reachedStandardLevel, tagAllowed: major.tagAllowed }, { tier: 'major', reachedStandardLevel: 'L3-major-clay-rsa-milestone', tagAllowed: true })

  assert.equal(evaluateReachedRdStandardLevel({ ...base, version: 'bad' }).tagAllowed, false)
})
