import assert from 'node:assert/strict'
import test from 'node:test'
import { THEOREMS } from '../../../../../../../../3/f/0/e/7/a/6/f/index.ts'
import { cadInspectStep } from '../../../../../../../../3/2/7/5/4/2/0/1/index.ts'
import { LICENSE } from '../../../../../../../../a/f/3/d/e/a/5/f/index.ts'
import { seal, uuid } from '../../../../../../../../2/7/1/a/7/6/4/9/index.ts'
import { createQfsInMemoryStore, verifyQfsStoreIntegrity } from '../../../../../../../../sdk/payload/runtime/index.ts'
import { QPU_LOGO_DIMENSIONS, admitHandle, auditHarmonicMovieSafety, buildQuantumOsCadModel, certifyProductEfficiencyAndCompliance, classifyWordOntology, colorToHandle, createAgentContractKeypair, doubleTorusClayParity, doubleTorusMovieScript, evaluateStrictProductCodemode, exposePixelWitnessDimensions, handleToColor, handleToGlagoliticSpeech, handleToSkuProduct, qpuCoreLogoSvg, quantumOsBrowserRuntimeScript, signAgencyRoleContract, streamWitnessColorFlow, verifyAgencyRoleContract, verifyCadDimension, verifyComplete10DCad } from './index.ts'

const THEOREM_SET = new Set(THEOREMS.map((t) => t.key))

const assertCadDimensionWorking = (dim: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10) => {
  const spec = QPU_LOGO_DIMENSIONS.find((d) => d.dim === dim)
  assert.ok(spec)
  const primal = verifyCadDimension(dim)
  assert.equal(primal.phase, 'cad-10d-dimension-test')
  assert.equal(primal.dim, spec.dim)
  assert.equal(primal.id, spec.id)
  assert.equal(primal.layer, spec.layer)
  assert.equal(primal.theorem, spec.theorem)
  assert.equal(THEOREM_SET.has(primal.theorem), true)
  assert.equal(primal.dim + primal.sigmaMirrorDim, 10)
  assert.equal(primal.working, true, primal.violations.join(','))
  assert.equal(primal.sealed, true)
  assert.deepEqual(primal.violations, [])
  for (const checkVal of Object.values(primal.checks)) assert.equal(checkVal, true)
  for (const fault of ['strip-dim-svg', 'strip-dim-step', 'break-harmonic-dur', 'corrupt-step-header', 'non-finite-coord', 'tamper-dim-uuid', 'corrupt-witness-color'] as const) {
    const dual = verifyCadDimension(dim, { fault })
    assert.equal(dual.working, false, fault)
    assert.equal(dual.sealed, false, fault)
    assert.ok(dual.violations.length > 0, fault)
  }
}

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D1 proves working condition and dual fault rejection. */
test('10D CAD dimension D1 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(1) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D2 proves working condition and dual fault rejection. */
test('10D CAD dimension D2 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(2) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D3 proves working condition and dual fault rejection. */
test('10D CAD dimension D3 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(3) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D4 proves working condition and dual fault rejection. */
test('10D CAD dimension D4 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(4) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D5 proves working condition and dual fault rejection. */
test('10D CAD dimension D5 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(5) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D6 proves working condition and dual fault rejection. */
test('10D CAD dimension D6 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(6) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D7 proves working condition and dual fault rejection. */
test('10D CAD dimension D7 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(7) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D8 proves working condition and dual fault rejection. */
test('10D CAD dimension D8 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(8) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D9 proves working condition and dual fault rejection. */
test('10D CAD dimension D9 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(9) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: 10D CAD dimension D10 proves working condition and dual fault rejection. */
test('10D CAD dimension D10 proves working condition and dual fault rejection', () => { assertCadDimensionWorking(10) })

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Complete 10D CAD verifies all 10 working dimensions, STEP AP242 entities, and rejects any faulted dimension. */
test('Complete 10D CAD verifies all 10 working dimensions, STEP AP242 entities, and rejects any faulted dimension', () => {
  for (const variant of ['hero', 'icon'] as const) {
    const complete = verifyComplete10DCad({ variant })
    assert.equal(complete.phase, 'cad-10d-complete')
    assert.equal(complete.dimensionsTotal, 10)
    assert.equal(complete.workingCount, 10)
    assert.deepEqual(complete.workingDimensions, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    assert.deepEqual(complete.failedDimensions, [])
    assert.equal(complete.eulerHolds, true)
    assert.equal(complete.solids, 2)
    assert.equal(complete.closedShells, 2)
    assert.equal(complete.advancedFaces, 14)
    assert.equal(complete.wireframeEdges, 24)
    assert.equal(complete.holds, true)
    assert.equal(complete.sealed, true)
  }
  const cadModel = buildQuantumOsCadModel('qpu-10d-cad')
  const stepCheck = cadInspectStep(cadModel.stepAp242)
  assert.equal(stepCheck.holds, true)
  assert.equal(stepCheck.dimensions10D.complete, true)
  assert.equal(stepCheck.dimensions10D.count, 10)
  assert.deepEqual(stepCheck.dimensions10D.present, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  for (const spec of QPU_LOGO_DIMENSIONS) {
    const broken = verifyComplete10DCad({ fault: { dim: spec.dim, kind: 'strip-dim-step' } })
    assert.equal(broken.holds, false, spec.id)
    assert.equal(broken.sealed, false, spec.id)
    assert.deepEqual(broken.failedDimensions, [spec.dim], spec.id)
    assert.equal(broken.workingCount, 9, spec.id)
  }
  const hueSteps = cadModel.dimensionSpecs.map((ds) => ds.hueStepIndex)
  assert.equal(new Set(hueSteps).size, 10)
  for (const ds of cadModel.dimensionSpecs) {
    assert.equal(ds.hueDeg, ds.hueStepIndex * 22.5)
    assert.equal(cadModel.stepAp242.includes(`hueDeg=${ds.hueDeg}`), true)
    assert.equal(verifyCadDimension(ds.dim, { fault: 'corrupt-dim-hue' }).working, false)
  }
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Strict handle admission enforces handle=color=SKU=product bijection, fills 14 witnessing faces, exposes 10D per pixel, and streams endlessly. */
test('Strict handle admission enforces handle=color=SKU=product bijection, fills 14 witnessing faces, exposes 10D per pixel, and streams endlessly', () => {
  const rootUuid = seal(LICENSE.address).valid ? LICENSE.address.toLowerCase() : uuid(LICENSE.address)
  const adm = admitHandle(rootUuid)
  assert.equal(adm.admitted, true)
  assert.equal(adm.sealed, true)
  assert.equal(adm.witnessesCount, 14)
  assert.equal(adm.sku, 'QPU-' + adm.handle!.toUpperCase())
  assert.equal(adm.product?.['@type'], 'Product')
  const c = handleToColor(adm.handle!)
  assert.equal(colorToHandle(c.pixel[0], c.pixel[1], c.pixel[2], c.pixel[3]), adm.handle)
  const bySku = handleToSkuProduct(adm.sku!)
  assert.equal(bySku.admitted, true)
  assert.equal(bySku.uuid, rootUuid)
  const logo = qpuCoreLogoSvg({ uuid: rootUuid })
  assert.equal(logo.holds, true)
  assert.deepEqual(logo.cracks, [])
  assert.equal(logo.witnessColors.length, 14)
  for (const wc of logo.witnessColors) {
    assert.equal(logo.svg.includes('data-witness-color="' + wc.color.hex8 + '"'), true)
    assert.equal(logo.svg.includes('data-witness-sku="' + wc.sku + '"'), true)
  }
  const px = exposePixelWitnessDimensions(c.pixel, { uuid: rootUuid })
  assert.equal(px.admitted, true)
  assert.equal(px.sealed, true)
  assert.equal(px.pixelRoundTrip, true)
  assert.equal(px.dimensions10D.length, 10)
  assert.equal(px.witnesses14.length, 14)
  const gen = streamWitnessColorFlow(rootUuid)
  const seen = new Set<string>()
  for (let i = 0; i < 32; i += 1) {
    const frame = gen.next().value
    assert.equal(frame.admitted, true)
    assert.equal(frame.sealed, true)
    assert.equal(frame.endless, true)
    assert.equal(frame.stalled, false)
    assert.equal(frame.dimensions10D.length, 10)
    assert.equal(frame.witnesses14.length, 14)
    seen.add(frame.handle!)
  }
  assert.equal(seen.size, 32)
  const tampered = rootUuid.slice(0, 14) + 'f' + rootUuid.slice(15)
  for (const bad of ['deadbeef', 'QPU-DEADBEEF', '#deadbeef', '00000000', 'ffffffff', 'not-a-handle', '../etc/passwd', tampered]) {
    const denied = admitHandle(bad)
    assert.equal(denied.admitted, false, bad)
    assert.equal(denied.sealed, false, bad)
    assert.equal(denied.sku, null, bad)
    assert.equal(denied.product, null, bad)
    assert.equal(handleToSkuProduct(bad).admitted, false, bad)
    assert.equal(exposePixelWitnessDimensions(bad).admitted, false, bad)
    assert.throws(() => streamWitnessColorFlow(bad).next())
  }
  assert.equal(exposePixelWitnessDimensions([0xde, 0xad, 0xbe, 0xef]).admitted, false)
  assert.equal(exposePixelWitnessDimensions([0xde, 0xad, 0xbe, 0xef], { uuid: rootUuid }).reason, 'pixel-handle-mismatch')
  const th0 = THEOREMS[0]!
  const byThHandle = admitHandle(th0.handle)
  assert.equal(byThHandle.admitted, true)
  assert.equal(byThHandle.sealed, true)
  assert.equal(byThHandle.witnessesCount, 14)
  assert.equal(byThHandle.sku, 'QPU-' + th0.handle.toUpperCase())
  const byThKey = admitHandle(th0.key)
  assert.equal(byThKey.admitted, true)
  assert.equal(byThKey.uuid, byThHandle.uuid)
  const byThPx = exposePixelWitnessDimensions(handleToColor(th0.handle).pixel)
  assert.equal(byThPx.admitted, true)
  assert.equal(byThPx.dimensions10D.length, 10)
  assert.equal(byThPx.witnesses14.length, 14)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: Singular words map to Payload Context models, plurals map to products collections, and certified products prove efficiency and compliance. */
test('Singular words map to Payload Context models, plurals map to products collections, and certified products prove efficiency and compliance', () => {
  for (const s of ['product', 'witness', 'status', 'model']) {
    const o = classifyWordOntology(s)
    assert.equal(o.grammaticalNumber, 'singular', s)
    assert.equal(o.experienceAs, 'model', s)
    assert.equal(o.payloadLayer, 'context', s)
  }
  for (const p of ['products', 'witnesses', 'categories', 'models']) {
    const o = classifyWordOntology(p)
    assert.equal(o.grammaticalNumber, 'plural', p)
    assert.equal(o.experienceAs, 'collection', p)
    assert.equal(o.collectionSlug, 'products', p)
  }
  const rootUuid = seal(LICENSE.address).valid ? LICENSE.address.toLowerCase() : uuid(LICENSE.address)
  const cert = certifyProductEfficiencyAndCompliance(rootUuid, { word: 'product', contextHooksExecuted: true })
  assert.equal(cert.certified, true)
  assert.equal(cert.efficient, true)
  assert.equal(cert.compliant, true)
  assert.equal(cert.sealed, true)
  for (const fault of ['forged-handle', 'non-product-collection', 'corrupt-cad-10d', 'strip-witnesses', 'bypass-context-hooks'] as const) {
    const bad = certifyProductEfficiencyAndCompliance(rootUuid, { fault })
    assert.equal(bad.certified, false, fault)
    assert.equal(bad.sealed, false, fault)
  }
  const cm = evaluateStrictProductCodemode({ words: ['witness', 'products'], handles: [rootUuid] })
  assert.equal(cm.holds, true)
  assert.equal(cm.models.length, 1)
  assert.equal(cm.collections.length, 1)
  assert.equal(cm.roleGranted, false)
  assert.equal(evaluateStrictProductCodemode({ strictProductsOnly: false }).holds, false)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: codemode enforces dual ML-DSA-87 agency contracts persisted on 16-hexbit RAID and refuses unsigned, tampered, RAID-bypass, or outside-jurisdiction operations. */
test('codemode enforces dual ML-DSA-87 agency contracts persisted on 16-hexbit RAID and refuses unsigned, tampered, RAID-bypass, or outside-jurisdiction operations', () => {
  const store = createQfsInMemoryStore()
  const otherStore = createQfsInMemoryStore()
  const agentKp = createAgentContractKeypair('agent-nist-01', 'salt-a')
  const signed = signAgencyRoleContract({ agencyId: 'nist', agentId: 'agent-nist-01', role: 'verifier', jurisdiction: 'us', agentPublicKeyHex: agentKp.publicKeyHex, agentSecretKeyHex: agentKp.secretKeyHex, raidStore: store })
  assert.equal(signed.signed, true)
  assert.equal(signed.encrypted10D, true)
  assert.equal(signed.plaintextClaimsStripped, true)
  assert.equal('claims' in signed, false)
  assert.equal(signed.envelope10D?.dimensionLayers.length, 10)
  assert.equal(signed.envelope10D?.ciphertext10DHex.includes('verifier'), false)
  assert.equal(signed.envelope10D?.ciphertext10DHex.includes('agent-nist-01'), false)
  const storedContract = store.collections.get('products')!.get(signed.contractUuid!)!
  assert.equal(storedContract.claims, undefined)
  assert.equal(JSON.stringify(storedContract).includes('agent-nist-01'), false)
  assert.equal(signed.raidPersisted, true)
  assert.equal(signed.sealed, true)
  assert.equal(signed.hexbitRaid?.shards.length, 16)
  assert.equal(signed.witnessUuids.length, 14)
  assert.equal(verifyQfsStoreIntegrity(store).holds, true)
  const ok = verifyAgencyRoleContract({ contract: signed, agencyId: 'nist', agentId: 'agent-nist-01', requestedRole: 'verifier', operatingJurisdiction: 'us', raidStore: store })
  assert.equal(ok.holds, true)
  assert.equal(ok.contractSigned, true)
  assert.equal(ok.encrypted10DVerified, true)
  assert.equal(ok.decryptedDimensionsCount, 10)
  assert.equal(ok.raidVerified, true)
  assert.equal(ok.withinJurisdiction, true)
  assert.equal(ok.roleGranted, true)
  assert.equal(ok.grantedRole, 'verifier')
  const okByUuid = verifyAgencyRoleContract({ contract: signed.contractUuid, agencyId: 'nist', agentId: 'agent-nist-01', requestedRole: 'verifier', operatingJurisdiction: 'us', raidStore: store })
  assert.equal(okByUuid.roleGranted, true)
  const cmOk = evaluateStrictProductCodemode({ agencyContract: signed, agencyId: 'nist', agentId: 'agent-nist-01', requestedRole: 'verifier', operatingJurisdiction: 'us', raidStore: store, requireAgencyContract: true })
  assert.equal(cmOk.holds, true)
  assert.equal(cmOk.roleGranted, true)
  assert.equal(cmOk.raidVerified, true)
  assert.equal(cmOk.withinJurisdiction, true)
  assert.equal(signAgencyRoleContract({ agencyId: 'nist', agentId: 'agent-nist-01', role: 'verifier', jurisdiction: 'eu', raidStore: store }).reason, 'outside-agency-jurisdiction')
  assert.equal(signAgencyRoleContract({ agencyId: 'nist', agentId: 'agent-nist-01', role: 'verifier', jurisdiction: 'global', raidStore: store }).reason, 'outside-agency-jurisdiction')
  assert.equal(signAgencyRoleContract({ agencyId: 'enisa', agentId: 'agent-eu-01', role: 'verifier', jurisdiction: 'us', raidStore: store }).reason, 'outside-agency-jurisdiction')
  assert.equal(signAgencyRoleContract({ agencyId: 'rogue-agency', agentId: 'agent-x', role: 'verifier', jurisdiction: 'us', raidStore: store }).reason, 'unknown-agency')
  assert.equal(signAgencyRoleContract({ agencyId: 'nist', agentId: 'agent-nist-01', role: 'responder', jurisdiction: 'us', raidStore: store }).reason, 'role-not-permitted-in-agency')
  const noContract = evaluateStrictProductCodemode({ requireAgencyContract: true, agencyId: 'nist', requestedRole: 'verifier', operatingJurisdiction: 'us', raidStore: store })
  assert.equal(noContract.holds, false)
  assert.equal(noContract.roleGranted, false)
  assert.ok(noContract.violations.includes('unsigned-agency-contract'))
  const outJur = verifyAgencyRoleContract({ contract: signed, agencyId: 'nist', agentId: 'agent-nist-01', requestedRole: 'verifier', operatingJurisdiction: 'eu', raidStore: store })
  assert.equal(outJur.withinJurisdiction, false)
  assert.equal(outJur.roleGranted, false)
  const raidBypass = verifyAgencyRoleContract({ contract: signed, agencyId: 'nist', agentId: 'agent-nist-01', requestedRole: 'verifier', operatingJurisdiction: 'us', raidStore: otherStore })
  assert.equal(raidBypass.raidVerified, false)
  assert.equal(raidBypass.roleGranted, false)
  assert.ok(raidBypass.violations.includes('contract-not-in-hexbit-raid'))
  for (const fault of ['unsigned-contract', 'tampered-agency-signature', 'tampered-agent-signature', 'outside-jurisdiction', 'unknown-agency', 'role-mismatch', 'agent-mismatch', 'bypass-hexbit-raid', 'tampered-raid-shard', 'tampered-raid-store', 'tampered-10d-ciphertext', 'tampered-10d-kem', 'tampered-10d-dim-uuid'] as const) {
    const bad = verifyAgencyRoleContract({ contract: signed, agencyId: 'nist', agentId: 'agent-nist-01', requestedRole: 'verifier', operatingJurisdiction: 'us', raidStore: store, fault })
    assert.equal(bad.holds, false, fault)
    assert.equal(bad.roleGranted, false, fault)
  }
  const missingJur = verifyAgencyRoleContract({ contract: signed, agencyId: 'nist', agentId: 'agent-nist-01', requestedRole: 'verifier', raidStore: store })
  assert.equal(missingJur.holds, false)
  assert.equal(missingJur.encrypted10DVerified, false)
  const tamperedStore = createQfsInMemoryStore()
  const tsSigned = signAgencyRoleContract({ agencyId: 'nist', agentId: 'agent-t', role: 'auditor', jurisdiction: 'us', raidStore: tamperedStore })
  tamperedStore.collections.get('products')!.set(tsSigned.contractUuid!, { ...(tamperedStore.collections.get('products')!.get(tsSigned.contractUuid!)!), tampered: true })
  const tamperedCheck = verifyAgencyRoleContract({ contract: tsSigned, agencyId: 'nist', agentId: 'agent-t', requestedRole: 'auditor', operatingJurisdiction: 'us', raidStore: tamperedStore })
  assert.equal(tamperedCheck.raidVerified, false)
  assert.equal(tamperedCheck.roleGranted, false)
  assert.ok(tamperedCheck.violations.includes('hexbit-raid-integrity-failed'))
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: admitted handle SKU product exposes round-trip Glagolitic speech and handleToGlagoliticSpeech matches f8616365. */
test('admitted handle SKU product exposes round-trip Glagolitic speech and handleToGlagoliticSpeech matches f8616365', () => {
  const adm = admitHandle('ddcdead7')
  assert.equal(adm.admitted, true)
  assert.equal(adm.product?.glagolitic.roundTrip, true)
  assert.ok((adm.product?.glagolitic.spoken.length ?? 0) > 0)
  assert.ok((adm.product?.glagolitic.readAloud.length ?? 0) > 0)
  assert.ok((adm.product?.glagolitic.readAloudBg.length ?? 0) > 0)
  const g = handleToGlagoliticSpeech('f8616365', { dialect: 'cu-Glag' })
  assert.equal(g.glagolitic, 'ⰊⰄ Ⰷ Ⰵ Ⰰ Ⰵ Ⰲ Ⰵ Ⰴ')
  assert.equal(g.roundTrip, true)
  assert.equal(g.holds, true)
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: ceccec.psg.bg background movie renders and audits verified 10D projection and fails closed on incomplete-10d-movie. */
test('ceccec.psg.bg background movie renders and audits verified 10D projection and fails closed on incomplete-10d-movie', () => {
  const movie = doubleTorusMovieScript()
  const rt = quantumOsBrowserRuntimeScript()
  assert.ok(movie.includes('project10D'))
  assert.ok(movie.includes('drawTenDimensionalLayers'))
  assert.ok(movie.includes('DIMS_10D'))
  assert.ok(movie.includes('qpuMovieDimensions'))
  for (const dm of QPU_LOGO_DIMENSIONS) assert.ok(movie.includes(dm.id), dm.id)
  assert.ok(rt.includes('dimensions: 10'))
  assert.ok(rt.includes('project10D'))
  assert.ok(rt.includes('ceccec.psg.bg'))
  const parity = doubleTorusClayParity()
  assert.equal(parity.holds, true)
  assert.equal(parity.dimensions10D, 10)
  assert.equal(parity.dimensionsWorkingCount, 10)
  assert.equal(parity.cad10dHolds, true)
  const harm = auditHarmonicMovieSafety()
  assert.equal(harm.holds, true)
  assert.equal(harm.source, 'ceccec.psg.bg')
  assert.equal(harm.dimensions, 10)
  assert.equal(harm.dimensionLayersCount, 10)
  assert.equal(harm.dimensions10DVerified, true)
  const bad = auditHarmonicMovieSafety({ faultInject: 'incomplete-10d-movie' })
  assert.equal(bad.holds, false)
  assert.equal(bad.dimensions10DVerified, false)
  assert.ok(bad.violations.includes('incomplete-10d-movie'))
  const badParity = doubleTorusClayParity(undefined, undefined, movie.replaceAll('project10D', 'proj3'))
  assert.equal(badParity.holds, false)
  assert.ok(badParity.gaps.includes('movie-missing-10d-projection'))
})
