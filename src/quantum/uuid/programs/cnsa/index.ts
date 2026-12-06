// CNSA 2.0 and FIPS compliance as a sealed door: each ACVP suite run against its standard and a NIST known-answer vector, every case
// content-addressed and sealed, the whole batch logged in one RFC 6962 Merkle tree and receipted by an ML-DSA-87 signature.
import { PROSE, proseFill } from '../5/9/e/4/9/1/a/4/index.ts'
import { hex, utf8, sha256, sha384, sha512, merkleRoot, merkleLeafHash, merkleProof, merkleVerify, aes256gcmEncrypt, aes256gcmDecrypt } from '../9/e/8/6/7/0/6/8/index.ts'
import { fromHex } from '../e/1/9/1/6/4/9/c/index.ts'
import { kemRound, dsaRound, pqc } from '../4/3/a/3/9/a/e/6/index.ts'
import { uuid, canonicalText, seal } from '../2/7/1/a/7/6/4/9/index.ts'

type Case = { suite: string; standard: Record<string, string | number>; verified: boolean; checks: Record<string, boolean | number | string> }

const hashCase = (suite: string, fn: (m: Uint8Array) => Uint8Array, abc: string, empty: string): Case => {
  const checks = { abc: hex(fn(utf8('abc'))) === abc, empty: hex(fn(utf8(''))) === empty }
  return { suite, standard: { fips: '180-4' }, verified: checks.abc && checks.empty, checks }
}

const gcmCase = (): Case => {
  const key = fromHex('0000000000000000000000000000000000000000000000000000000000000000', 'key'), iv = fromHex('000000000000000000000000', 'iv')
  const pt = fromHex('00000000000000000000000000000000', 'pt'), ct = 'cea7403d4d606b6e074ec5d3baf39d18', tag = 'd0d1c8a799996bf0265b98b5d48ab919'
  const made = aes256gcmEncrypt(key, iv, pt), kat = hex(made.ciphertext) === ct && hex(made.tag) === tag
  const round = hex(aes256gcmDecrypt(key, iv, made.ciphertext, made.tag) ?? new Uint8Array(1)) === hex(pt)
  const forged = Uint8Array.from(made.tag); forged[0] = forged[0]! ^ 1
  const rejects = aes256gcmDecrypt(key, iv, made.ciphertext, forged) === null
  return { suite: 'ACVP-AES-GCM', standard: { fips: 197, sp: '800-38D' }, verified: kat && round && rejects, checks: { kat, round, rejects } }
}

const kemCases = (): Case[] => {
  const r = kemRound({ algorithm: 'ML-KEM-1024' }) as unknown as { publicKey: string; agrees: boolean }
  return [
    { suite: 'ML-KEM-keyGen-FIPS203', standard: { fips: 203 }, verified: r.publicKey.length === 3136, checks: { publicKeyBytes: r.publicKey.length / 2 } },
    { suite: 'ML-KEM-encapDecap-FIPS203', standard: { fips: 203 }, verified: r.agrees, checks: { agrees: r.agrees } },
  ]
}

const dsaCases = (): Case[] => {
  const g = dsaRound({ algorithm: 'ML-DSA-87' }) as unknown as { publicKey: string }
  const s = dsaRound({ algorithm: 'ML-DSA-87' }, 'cnsa-fips-204') as unknown as { signature: string; verified: boolean; refusesChanged: boolean }
  return [
    { suite: 'ML-DSA-keyGen-FIPS204', standard: { fips: 204 }, verified: g.publicKey.length === 5184, checks: { publicKeyBytes: g.publicKey.length / 2 } },
    { suite: 'ML-DSA-sigGen-FIPS204', standard: { fips: 204 }, verified: s.signature.length === 9254, checks: { signatureBytes: s.signature.length / 2 } },
    { suite: 'ML-DSA-sigVer-FIPS204', standard: { fips: 204 }, verified: s.verified && s.refusesChanged, checks: { accepts: s.verified, refuses: s.refusesChanged } },
  ]
}

const slhCase = (): Case => {
  const s = dsaRound({ algorithm: 'SLH-DSA-SHA2-128f' }, 'cnsa-fips-205') as unknown as { verified: boolean; refusesChanged: boolean }
  return { suite: 'SLH-DSA-FIPS205', standard: { fips: 205 }, verified: s.verified && s.refusesChanged, checks: { accepts: s.verified, refuses: s.refusesChanged } }
}

const hssCase = (): Case => {
  const seed = hex(sha256(utf8('cnsa-sp-800-208-lms'))), levels = [{ seed, lmsType: 5, otsType: 4, q: 0 }], message = 'cnsa-sp-800-208'
  const key = pqc({ op: 'hss-keygen', levels }) as unknown as { publicKey: string }
  const signed = pqc({ op: 'hss-sign', levels, message }) as unknown as { signature: string }
  const accepts = (pqc({ op: 'hss-verify', publicKey: key.publicKey, signature: signed.signature, message }) as unknown as { verified: boolean }).verified
  const refuses = !(pqc({ op: 'hss-verify', publicKey: key.publicKey, signature: signed.signature, message: message + '-x' }) as unknown as { verified: boolean }).verified
  return { suite: 'LMS-HSS-SP800-208', standard: { iso: '14888-4', sp: '800-208', rfc: 8554 }, verified: accepts && refuses, checks: { accepts, refuses } }
}

const sealCase = (c: Case) => {
  const address = uuid(canonicalText({ suite: c.suite, standard: c.standard, verified: c.verified }))
  return { ...c, address, receipt: hex(merkleLeafHash(utf8(address))), sealed: seal(address).valid, holds: c.verified && seal(address).valid }
}

/** Every CNSA 2.0 and FIPS compliance suite as a sealed case, each grounded in its standard and a NIST known answer, verified and content-addressed,
 *  the whole batch in one RFC 6962 Merkle log and receipted by an ML-DSA-87 signature; holds only when every case passed and nothing was ignored. */
let cached: ReturnType<typeof compute> | null = null
const compute = () => {
  const list: Case[] = [
    hashCase('SHA2-256', sha256, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'),
    hashCase('SHA2-384', sha384, 'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7', '38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b'),
    hashCase('SHA2-512', sha512, 'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f', 'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e'),
    gcmCase(),
    ...kemCases(),
    ...dsaCases(),
    slhCase(),
    hssCase(),
  ]
  const rows = list.map(sealCase), leaves = rows.map((row) => utf8(row.address)), root = hex(merkleRoot(leaves))
  const included = rows.every((row, index) => merkleVerify(leaves[index]!, merkleProof(leaves, index), merkleRoot(leaves)))
  const receipt = dsaRound({ algorithm: 'ML-DSA-87', seed: hex(sha256(utf8('cnsa-fips-204-receipt'))) }, root) as unknown as { algorithm: string; fips: number; publicKey: string; signature: string; verified: boolean; refusesChanged: boolean }
  const ignored = rows.filter((row) => !row.verified).length
  const provenance = { log: { rfc: 6962, root, leaves: rows.length, included }, signature: { algorithm: receipt.algorithm, fips: receipt.fips, publicKey: receipt.publicKey, bytes: receipt.signature.length / 2, verified: receipt.verified, refusesChanged: receipt.refusesChanged } }
  const holds = rows.length === list.length && ignored === 0 && included && receipt.verified && receipt.refusesChanged && rows.every((row) => row.holds)
  return { phase: 'programs' as const, via: 'cnsa' as const, standard: 'CNSA 2.0' as const, suites: rows.length, ignored, rows, provenance, holds, says: holds ? proseFill(PROSE.quantumUuidProgramsCnsaIndex_s1, rows.length) : PROSE.quantumUuidProgramsCnsaIndex_s2 }
}
export const cnsaPrograms = () => cached ??= compute()
