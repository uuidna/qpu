import assert from 'node:assert/strict'
import test from 'node:test'

import { call } from '../../../../../../../../3/8/5/9/0/2/0/f/index.ts'
import { evaluateEuSpecs, planEuResearch, readEuResearch, developEuArtifacts, verifyEuMcp } from './index.ts'

const SEDIA_FIXTURE = JSON.stringify({
  totalResults: 2,
  results: [
    {
      reference: '51348921TOPICSen',
      url: 'https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/topic-details/HORIZON-JU-EUROHPC-2026-QML-07-01',
      metadata: {
        identifier: ['HORIZON-JU-EUROHPC-2026-QML-07-01'],
        title: ['Quantum Machine Learning'],
        status: ['31094502'],
        deadlineDate: ['2027-01-28T00:00:00.000+0000'],
        frameworkProgramme: ['43108390'],
      },
    },
    {
      reference: '50312660TOPICSen',
      url: 'https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/topic-details/HORIZON-CL4-2027-SPACE-07-83',
      metadata: {
        identifier: ['HORIZON-CL4-2027-SPACE-07-83'],
        title: ['Space critical EEE components for EU non-dependence'],
        status: ['31094501'],
        deadlineDate: ['2028-01-20T00:00:00.000+0000'],
        frameworkProgramme: ['43108390'],
      },
    },
  ],
})

const CORDIS_FIXTURE = JSON.stringify({
  content: {
    header: { total: 3418 },
    hits: [
      { source: { id: '101201649', acronym: 'CCnoisyQC', title: 'Classical Complexity of Noisy Quantum Circuits', rcn: '274492' } },
    ],
  },
})

const invoke = (name: string, args: Record<string, unknown>) => {
  const res = call(name, args)
  assert.equal(res.error, undefined, `${name}: ${res.error?.message}`)
  assert.ok(res.result)
  return res.result.structuredContent as any
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: every EU-funded programme carries exact technical specs, TRL gates, and passes serverless MCP verification. */
test('every EU-funded programme carries exact technical specs, TRL gates, and passes serverless MCP verification', () => {
  const specs = invoke('compete', { eu: true })
  assert.equal(specs.serverlessMcp, true)
  assert.equal(specs.zeroFs, true)
  assert.equal(specs.zeroShell, true)
  assert.equal(specs.count, 6)
  assert.equal(specs.technicalReady, 6)
  for (const c of specs.cases) {
    assert.equal(c.specs.eu, true)
    assert.ok(c.specs.trl?.start && c.specs.trl?.target)
    assert.ok(c.specs.weights && Object.keys(c.specs.weights).length >= 3)
    assert.ok(c.specs.thresholds && Object.keys(c.specs.thresholds).length >= 2)
    assert.ok(Array.isArray(c.specs.protocols) && c.specs.protocols.length >= 3)
    assert.ok(Array.isArray(c.specs.deliverables) && c.specs.deliverables.length >= 4)
    assert.ok(Array.isArray(c.specs.apis) && c.specs.apis.length >= 1)
  }

  const plan = invoke('compete', { eu: { op: 'plan' } })
  assert.equal(plan.phase, 'eu-plan')
  assert.ok(plan.requests.some((r: { id: string }) => r.id === 'eu-sedia-quantum'))
  assert.ok(plan.requests.some((r: { id: string }) => r.id === 'eu-cordis-quantum'))

  const research = invoke('compete', {
    eu: {
      op: 'research',
      answers: [
        { id: 'eu-sedia-quantum', status: 200, text: SEDIA_FIXTURE },
        { id: 'eu-cordis-quantum', status: 200, text: CORDIS_FIXTURE },
        { id: 'eu-nlnet-propose', status: 200, text: '<html>nlnet</html>' },
      ],
    },
  })
  assert.equal(research.holds, true)
  assert.equal(research.sealed, true)
  assert.equal(research.sediaTotal, 2)
  assert.equal(research.calls.length, 2)
  assert.equal(research.projects.length, 1)

  const dev = invoke('compete', { eu: { op: 'develop', licence: 'MIT' } })
  assert.equal(dev.holds, true)
  assert.equal(dev.sealed, true)
  assert.equal(dev.passed, 6)
  assert.equal(dev.cases.find((c: { id: string }) => c.id === 'nlnet-ngi-zero-open-calls').artifact.osiCompliant, true)
  assert.equal(dev.cases.find((c: { id: string }) => c.id === 'sovereign-tech-fund').artifact.osiCompliant, true)

  const verify = invoke('compete', { eu: { op: 'verify' } })
  assert.equal(verify.holds, true)
  assert.equal(verify.sealed, true)
  assert.equal(verify.passed, 6)
  assert.equal(verify.failed, 0)
  assert.ok(verify.checksTotal >= 40 && verify.checksPassed === verify.checksTotal)
  assert.equal(evaluateEuSpecs('MIT').licenceCompliant, 6)
  assert.ok(planEuResearch().requests.length >= 6)
  assert.equal(readEuResearch([{ id: 'eu-sedia-quantum', status: 200, text: SEDIA_FIXTURE }]).calls.length, 2)
  assert.equal(developEuArtifacts((n, a) => call(n, a)).passed, 6)
  assert.equal(verifyEuMcp((n, a) => call(n, a)).passed, 6)
})
