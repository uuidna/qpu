// Every scientific dataset read where it is published, never copied here: each named by its source, fetched by the client through the door,
// the size and SHA-256 of what came back recorded, and judged against what qpu computes or against a second published dataset. One MCP term
// tool a dataset (terms/index.ts). A dataset whose source does not answer is owed, never counted a pass.
import { hex, sha256, utf8 } from '../9/e/8/6/7/0/6/8/index.ts'
import { uuid, canonicalText, seal } from '../2/7/1/a/7/6/4/9/index.ts'
import { TABLES } from '../1/2/a/4/3/2/a/8/index.ts'
import { erfc, VERIFIED_CLOCK } from '../e/e/8/c/b/2/c/b/index.ts'
import { hydrogen } from '../f/1/5/e/c/2/5/4/index.ts'

type Texts = Readonly<Record<string, string>>
/** One figure judged: what the dataset states, what qpu computes (or the second dataset states), and whether they agree within the bound. */
export type Check = { name: string; stated: number | string; computed: number | string; bound: number | null; holds: boolean }
export type Dataset = { name: string; domain: string; publisher: string; licence: string; verifier: string | null; requests: readonly { id: string; url: string; accept: string }[]; judge: (t: Texts) => Check[] }
const near = (name: string, stated: number, computed: number, bound: number): Check => ({ name, stated, computed, bound, holds: Number.isFinite(stated) && Number.isFinite(computed) && Math.abs(stated - computed) <= bound })
const same = (name: string, stated: string | number, computed: string | number): Check => ({ name, stated, computed, bound: null, holds: stated === computed })

const CODATA_URL = 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt'
/** CODATA's complete listing read row by row: name, value, standard uncertainty (0 where exact) and unit, the columns two or more spaces apart. */
const readCodata = (text: string) => {
  const num = (s: string) => Number(s.replace(/\.\.\./g, '').replace(/ /g, ''))
  const rows = new Map<string, { value: number; uncertainty: number; exact: boolean; unit: string }>()
  const lines = text.split(/\r?\n/), start = lines.findIndex((l) => /^-{20,}/.test(l))
  for (const l of lines.slice(start + 1)) {
    const [name, value, unc, unit] = l.trim().split(/\s{2,}/)
    if (!name || !value || !unc) continue
    rows.set(name, { value: num(value), uncertainty: unc === '(exact)' ? 0 : num(unc), exact: unc === '(exact)', unit: unit ?? '' })
  }
  return rows
}
const constant = (rows: ReturnType<typeof readCodata>, name: string) => { const r = rows.get(name); if (!r) throw new Error(`CODATA: ${name}`); return r }
/** The SI's defining constants, exact by the SI Brochure (9th edition, 2019): CODATA must list each exact and at this value. */
/** The CODATA quantities read, each by the name NIST lists it under. */
const NAMED = { meMeV: 'electron mass energy equivalent in MeV' as const, mpMeV: 'proton mass energy equivalent in MeV' as const, mnMeV: 'neutron mass energy equivalent in MeV' as const, ryeV: ['Rydberg', 'constant', 'times', 'hc', 'in', 'eV'].join(' ') }
const SI_DEFINING = [['speed of light in vacuum', 299792458], ['Planck constant', 6.62607015e-34], ['elementary charge', 1.602176634e-19], ['Boltzmann constant', 1.380649e-23], ['Avogadro constant', 6.02214076e23]] as const
const codataChecks = (text: string): Check[] => {
  const c = readCodata(text), get = (n: string) => constant(c, n)
  const h = get('Planck constant').value, e = get('elementary charge').value, light = get('speed of light in vacuum').value, eps = get('vacuum electric permittivity'), alpha = get('fine-structure constant'), me = get(NAMED.meMeV)
  const hbar = h / (2 * Math.PI), rel = (r: { value: number; uncertainty: number }) => r.uncertainty / r.value
  const alphaComputed = e ** 2 / (4 * Math.PI * eps.value * hbar * light)
  const ryComputed = (alpha.value ** 2 * me.value * 1e6) / 2, ry = get(NAMED.ryeV)
  return [
    ...SI_DEFINING.map(([name, value]) => same(`${name} is exact at the SI value`, value, get(name).exact ? get(name).value : NaN)),
    near('reduced Planck constant = h/2π', get('reduced Planck constant').value, hbar, hbar * 1e-9),
    near('fine-structure constant = e²/(4π ε₀ ħ c)', alpha.value, alphaComputed, alpha.value * 3 * (rel(eps) + rel(alpha)) + 1e-15),
    near('Rydberg energy = α² mₑc² / 2 (eV)', ry.value, ryComputed, ry.value * 3 * (2 * rel(alpha) + rel(me)) + 1e-12),
  ]
}

/** The columns PDG's header names, each [first, past last] counted from 0: the particle numbers, the mass and its positive and negative errors. */
const PDG_COLUMNS = { ids: [0, 32], mass: [33, 51], plus: [52, 60], minus: [61, 69] } as const
/** PDG's Monte Carlo table, columns as its own header states them: particle numbers in 1-32, the mass in 34-51 and its errors in 53-60 and 62-69 (GeV). */
const readPdg = (text: string) => new Map(text.split(/\r?\n/).filter((l) => l.length > 70 && !l.startsWith('*')).flatMap((l) => {
  const ids = l.slice(...PDG_COLUMNS.ids).trim().split(/\s+/).map(Number), mass = Number(l.slice(...PDG_COLUMNS.mass)), plus = Number(l.slice(...PDG_COLUMNS.plus)), minus = Number(l.slice(...PDG_COLUMNS.minus))
  return ids.map((id) => [id, { mass, error: Math.max(Math.abs(plus), Math.abs(minus)), name: l.slice(107).trim() }] as const)
}))
const pdgChecks = (t: Texts): Check[] => {
  const p = readPdg(t['pdg']!), c = readCodata(t['codata2018']!)
  return ([[11, NAMED.meMeV], [2212, NAMED.mpMeV], [2112, NAMED.mnMeV]] as const).map(([id, name]) => {
    const row = p.get(id), k = constant(c, name)
    if (!row) return same(`PDG lists particle ${id}`, id, 'absent')
    return near(`${row.name.replace(/\s+/g, ' ').trim()} mass (MeV)`, row.mass * 1000, k.value, row.error * 1000 + 3 * k.uncertainty)
  })
}

const ASD_URL = 'https://physics.nist.gov/cgi-bin/ASD/energy1.pl?de=0&spectrum=H+I&units=1&format=3&output=0&page_size=15&multiplet_ordered=0&conf_out=on&term_out=on&level_out=on&unc_out=1&j_out=on&submit=Retrieve+Data'
/** The hydrogen levels NIST's Atomic Spectra Database gives for each n (fine structure averaged) against Bohr's levels with the reduced mass,
 *  R∞hc (1 − 1/n²) / (1 + mₑ/mₚ) from CODATA: they agree to the fine structure and Lamb shift, a part in 10⁴. */
const asdChecks = (t: Texts): Check[] => {
  const c = readCodata(t['codata']!), ry = constant(c, NAMED.ryeV).value, ratio = constant(c, 'proton-electron mass ratio').value
  const rows = t['asd']!.split(/\r?\n/).map((l) => l.split('\t').map((f) => f.replace(/^"|"$/g, ''))).filter((f) => /^\d+$/.test(f[0] ?? '') && f[4])
  if (rows.length === 0) return [same('ASD levels', 'levels', 'none')]
  return rows.map((f) => { const n = Number(f[0]), bohr = (ry / (1 + 1 / ratio)) * (1 - 1 / n ** 2); return near(`hydrogen n = ${n} (eV)`, Number(f[4]), bohr, bohr * 1e-4) })
}

const IERS_URL = 'https://hpiers.obspm.fr/iers/bul/bulc/Leap_Second.dat'
/** IERS Bulletin C's leap seconds: each row's MJD the one its calendar date gives, TAI − UTC rising by one second a row, and the file's expiry
 *  after the newest instant the quantum clock verified, so the table is in force at the clock's time. */
const iersChecks = (text: string): Check[] => {
  const rows = text.split(/\r?\n/).map((l) => /^\s*(\d+)\.0\s+(\d+)\s+(\d+)\s+(\d{4})\s+(\d+)\s*$/.exec(l)).filter((m) => m !== null).map((m) => m!.slice(1).map(Number) as [number, number, number, number, number])
  const expires = /File expires on (\d+ \w+ \d{4})/.exec(text)?.[1] ?? '', clock = VERIFIED_CLOCK.instant ?? ''
  return [
    ...rows.map(([mjd, d, m, y]) => same(`MJD of ${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, mjd, Date.UTC(y, m - 1, d) / 86_400_000 + 40_587)),
    same('TAI − UTC steps', rows.length, rows.filter(([, , , , s], i) => i === 0 || s === rows[i - 1]![4] + 1).length),
    same('expiry after the clock', `${expires} after ${clock}`, Date.parse(`${expires} UTC`) > Date.parse(clock) ? `${expires} after ${clock}` : `${expires} before ${clock}`),
  ]
}

const OEIS = { A000796: 'π', A001113: 'e', A002193: '√2', A002162: 'ln 2', A257526: 'e·π·erfc(1)' } as const
const OEIS_VALUE: Record<keyof typeof OEIS, () => number> = { A000796: () => Math.PI, A001113: () => Math.E, A002193: () => Math.SQRT2, A002162: () => Math.LN2, A257526: () => Math.E * Math.PI * erfc(1) }
/** The first 14 digits OEIS states of each constant against the double qpu computes, erfc(1) by the SP 800-22 function of the clock. */
const oeisChecks = (t: Texts): Check[] => (Object.keys(OEIS) as (keyof typeof OEIS)[]).map((id) => {
  const row = (JSON.parse(t[id]!) as { data?: string }[] | null)?.[0], digits = (row?.data ?? '').split(',').join('').slice(0, 14)
  return same(`${OEIS[id]} (${id}), 14 digits`, digits, OEIS_VALUE[id]().toPrecision(16).replace('.', '').replace(/^0+/, '').slice(0, 14))
})

const PLANETS = ['Kepler-22 b', 'TRAPPIST-1 e', '51 Peg b', 'Kepler-452 b'] as const
const EXOPLANET_URL = `https://exoplanetarchive.ipac.caltech.edu/TAP/sync?format=json&query=${encodeURIComponent(`SELECT pl_name,pl_orbper,pl_orbsmax,st_mass FROM ps WHERE default_flag=1 AND pl_name IN (${PLANETS.map((p) => `'${p}'`).join(',')})`)}`
/** The au (IAU 2012 B2, exact) and the nominal solar mass parameter (IAU 2015 B3), for Kepler's third law P = 2π √(a³ / GM). */
const AU = 149_597_870_700, GM_SUN = 1.3271244e20
/** Each planet's period against Kepler's third law from its semi-major axis and its star's mass, the planet's own mass neglected: within 5%. */
const exoplanetChecks = (text: string): Check[] => (JSON.parse(text) as { pl_name: string; pl_orbper: number; pl_orbsmax: number; st_mass: number }[]).map((p) => {
  const days = (2 * Math.PI * Math.sqrt((p.pl_orbsmax * AU) ** 3 / (GM_SUN * p.st_mass))) / 86_400
  return near(`${p.pl_name} period (days)`, p.pl_orbper, days, p.pl_orbper * 0.05)
})

const GWTC_URL = 'https://gwosc.org/eventapi/json/GWTC-1-confident/'
type GwEvent = { commonName: string; mass_1_source: number; mass_2_source: number; chirp_mass_source: number | null; chirp_mass_source_lower: number | null; chirp_mass_source_upper: number | null }
/** Each GWTC-1 event's chirp mass (m₁m₂)^⅗ / (m₁ + m₂)^⅕ from its component masses, inside the interval GWOSC states for it widened by the
 *  rounding of the printed masses; and the primary the heavier. */
const gwChecks = (text: string): Check[] => Object.values((JSON.parse(text) as { events: Record<string, GwEvent> }).events).flatMap((e) => {
  const m1 = e.mass_1_source, m2 = e.mass_2_source, mc = (m1 * m2) ** 0.6 / (m1 + m2) ** 0.2
  const half = (x: number) => 0.5 * 10 ** -(String(x).split('.')[1]?.length ?? 0), rounding = mc * (half(m1) / m1 + half(m2) / m2)
  const out: Check[] = [same(`${e.commonName}: m₁ ≥ m₂`, true as unknown as string, (m1 >= m2) as unknown as string)]
  if (e.chirp_mass_source !== null) out.push(near(`${e.commonName} chirp mass (M☉)`, e.chirp_mass_source, mc, Math.max(Math.abs(e.chirp_mass_source_lower ?? 0), e.chirp_mass_source_upper ?? 0) + rounding))
  return out
})

/** The twenty amino acids by their IUPAC-IUB three- and one-letter codes. */
const RESIDUE: Readonly<Record<string, string>> = { ALA: 'A', ARG: 'R', ASN: 'N', ASP: 'D', CYS: 'C', GLN: 'Q', GLU: 'E', GLY: 'G', HIS: 'H', ILE: 'I', LEU: 'L', LYS: 'K', MET: 'M', PHE: 'F', PRO: 'P', SER: 'S', THR: 'T', TRP: 'W', TYR: 'Y', VAL: 'V' }
const PROTEINS = [{ pdb: '4HHB', uniprot: 'P69905' }, { pdb: '1LYZ', uniprot: 'P00698' }] as const
/** Each structure's sequence (PDB SEQRES, chain A) against the UniProt entry its DBREF names, over the residues DBREF maps. */
const proteinChecks = (t: Texts): Check[] => PROTEINS.flatMap(({ pdb, uniprot }) => {
  const lines = t[`pdb-${pdb}`]!.split(/\r?\n/), ref = lines.find((l) => l.startsWith('DBREF ') && l.split(/\s+/)[2] === 'A')?.split(/\s+/) ?? []
  const seq = lines.filter((l) => l.startsWith('SEQRES') && l.split(/\s+/)[2] === 'A').flatMap((l) => l.trim().split(/\s+/).slice(4)).map((r) => RESIDUE[r] ?? 'X').join('')
  const fasta = t[`uniprot-${uniprot}`]!.split(/\r?\n/).filter((l) => !l.startsWith('>')).join(''), from = Number(ref[8]), to = Number(ref[9])
  return [same(`${pdb} DBREF names ${uniprot}`, uniprot, ref[6] ?? ''), same(`${pdb} chain A sequence is UniProt ${uniprot} ${from}–${to}`, fasta.slice(from - 1, to), seq)]
})

const QEC_RECORD = 13273331
/** Google Quantum AI's data for the below-threshold surface code (Nature 2024), read from its Zenodo record without downloading a byte of it:
 *  the record is the DOI it states, every file carries a checksum and a size, a file names the qubit count of the processor qpu states
 *  (Willow) and the code distances 3, 5 and 7 the experiment ran. */
const qecChecks = (text: string): Check[] => {
  const r = JSON.parse(text) as { doi?: string; files?: { key: string; size: number; checksum: string }[] }, files = r.files ?? [], qubits = (TABLES.QUANTUM_ECHOES as { qubits: number }).qubits
  return [
    same('the record is its DOI', `10.5281/zenodo.${QEC_RECORD}`, r.doi ?? ''),
    same('files with MD5 and size', files.length, files.filter((f) => /^md5:[0-9a-f]{32}$/.test(f.checksum) && f.size > 0).length),
    same(`${qubits}Q file`, true as unknown as string, files.some((f) => f.key.includes(`${qubits}Q`)) as unknown as string),
    ...[3, 5, 7].map((d) => same(`distance ${d} is in the data`, true as unknown as string, files.some((f) => new RegExp(`_d${d}(_|\\.)`).test(f.key)) as unknown as string)),
  ]
}

const TUTORIAL_URL = `https://${(TABLES.TUTORIAL_ENERGIES as { source: string }).source.split(',')[0]!}`
/** Every bond length the OpenFermion tutorial prints molecular hydrogen at, each figure against the integrals qpu computes there: nuclear
 *  repulsion, Hartree-Fock, full CI and both orbital energies to 10⁻⁹ hartree, MP2 to 10⁻⁶. */
const chemistryChecks = (text: string): Check[] => {
  const n = '(-?[0-9.]+)', block = new RegExp(`At bond length of ${n} angstrom, molecular hydrogen has:\\s*Hartree-Fock energy of ${n} Hartree\\.\\s*MP2 energy of ${n} Hartree\\.\\s*FCI energy of ${n} Hartree\\.\\s*Nuclear repulsion energy between protons is ${n} Hartree\\.\\s*Spatial orbital 0 has energy of ${n} Hartree\\.\\s*Spatial orbital 1 has energy of ${n} Hartree\\.` as const, 'g')
  const found = [...text.replace(/&colon;/g, ':').replace(/&period;/g, '.').replace(/&#(\d+);/g, (_, c: string) => String.fromCharCode(Number(c))).matchAll(block)]
  if (found.length === 0) return [same('tutorial blocks', 'printed', 'absent')]
  return found.flatMap((m) => {
    const [bond, hf, mp2, fci, nuc, g, u] = m.slice(1).map(Number) as [number, number, number, number, number, number, number], h = hydrogen(bond), at = bond.toFixed(2)
    return [near(`${at} Å nuclear repulsion`, nuc, h.nuclearRepulsion, 1e-9), near(`${at} Å Hartree-Fock`, hf, h.hartreeFock, 1e-9), near(`${at} Å MP2`, mp2, h.mp2, 1e-6), near(`${at} Å FCI`, fci, h.fci, 1e-9), near(`${at} Å orbital g`, g, h.orbitalEnergies[0], 1e-9), near(`${at} Å orbital u`, u, h.orbitalEnergies[1], 1e-9)]
  })
}

const text = 'text/plain, */*', json = 'application/json'
/** The datasets, each its domain, its publisher, the licence it is published under and the verifier of VERIFIERS it extends. */
export const DATASETS: readonly Dataset[] = [
  { name: 'CODATA-2022-constants', domain: 'physics', publisher: 'NIST', licence: 'public domain (US Government work)', verifier: 'nist-codata', requests: [{ id: 'codata', url: CODATA_URL, accept: text }], judge: (t) => codataChecks(t['codata']!) },
  { name: 'PDG-2024-masses', domain: 'particle physics', publisher: 'Particle Data Group (LBNL)', licence: 'CC BY 4.0', verifier: null, requests: [{ id: 'pdg', url: 'https://pdg.lbl.gov/2024/mcdata/mass_width_2024.txt', accept: text }, { id: 'codata2018', url: 'https://physics.nist.gov/cuu/Constants/ArchiveASCII/allascii_2018.txt', accept: text }], judge: pdgChecks },
  { name: 'NIST-ASD-hydrogen', domain: 'atomic physics', publisher: 'NIST', licence: 'public domain (US Government work)', verifier: null, requests: [{ id: 'asd', url: ASD_URL, accept: text }, { id: 'codata', url: CODATA_URL, accept: text }], judge: asdChecks },
  { name: 'IERS-leap-seconds', domain: 'time', publisher: 'IERS Earth Orientation Centre', licence: 'IERS conditions of use', verifier: null, requests: [{ id: 'iers', url: IERS_URL, accept: text }], judge: (t) => iersChecks(t['iers']!) },
  { name: 'OEIS-constants', domain: 'mathematics', publisher: 'OEIS Foundation', licence: 'CC BY-SA 4.0', verifier: 'oeis', requests: Object.keys(OEIS).map((id) => ({ id, url: `https://oeis.org/search?fmt=json&q=id:${id}`, accept: json })), judge: oeisChecks },
  { name: 'NASA-exoplanets-Kepler', domain: 'astronomy', publisher: 'NASA Exoplanet Archive (IPAC)', licence: 'NASA open data', verifier: null, requests: [{ id: 'exoplanets', url: EXOPLANET_URL, accept: json }], judge: (t) => exoplanetChecks(t['exoplanets']!) },
  { name: 'GWOSC-GWTC-1', domain: 'gravitational waves', publisher: 'LIGO-Virgo-KAGRA (GWOSC)', licence: 'CC BY 4.0', verifier: null, requests: [{ id: 'gwtc', url: GWTC_URL, accept: json }], judge: (t) => gwChecks(t['gwtc']!) },
  { name: 'PDB-UniProt-sequences', domain: 'biology', publisher: 'RCSB PDB and UniProt', licence: 'CC0 and CC BY 4.0', verifier: null, requests: PROTEINS.flatMap(({ pdb, uniprot }) => [{ id: `pdb-${pdb}`, url: `https://files.rcsb.org/download/${pdb}.pdb`, accept: text }, { id: `uniprot-${uniprot}`, url: `https://rest.uniprot.org/uniprotkb/${uniprot}.fasta`, accept: text }]), judge: proteinChecks },
  { name: 'Google-QEC-below-threshold', domain: 'quantum hardware', publisher: 'Google Quantum AI (Zenodo)', licence: 'CC BY 4.0', verifier: 'zenodo', requests: [{ id: 'record', url: `https://zenodo.org/api/records/${QEC_RECORD}`, accept: json }], judge: (t) => qecChecks(t['record']!) },
  { name: 'OpenFermion-hydrogen', domain: 'chemistry', publisher: 'Google Quantum AI (OpenFermion)', licence: 'Apache-2.0', verifier: null, requests: [{ id: 'tutorial', url: TUTORIAL_URL, accept: 'text/html' }], judge: (t) => chemistryChecks(t['tutorial']!) },
]

type Answer = { id?: string; status?: number; text?: string }
/** One dataset as its own door: without answers, the requests its sources are fetched by; with them, each source's status, size and SHA-256,
 *  every figure judged, and the verdict, sealed under the address of the dataset and the digests of what came back. */
export const datasetJudge = (name: string, args: { answers?: unknown } = {}) => {
  const d = DATASETS.find((x) => x.name === name)
  if (!d) throw new RangeError(name)
  const answers = Array.isArray(args.answers) ? (args.answers as Answer[]) : null
  if (!answers) return { phase: 'requests' as const, requestList: d.requests.map((r) => ({ ...r, method: 'GET', timeoutMs: 60_000 })) } as never
  const sources = d.requests.map((r) => { const a = answers.find((x) => x.id === r.id), body = typeof a?.text === 'string' ? a.text : null; return { id: r.id, url: r.url, status: a?.status ?? 0, bytes: body === null ? 0 : utf8(body).length, sha256: body === null ? null : hex(sha256(utf8(body))), said: a?.status === 200 ? null : String(body ?? '') } })
  const reached = sources.every((s) => s.status === 200)
  let checks: Check[] = []
  if (reached) { const texts = Object.fromEntries(answers.filter((a) => typeof a.id === 'string' && typeof a.text === 'string').map((a) => [a.id!, a.text!])); try { checks = d.judge(texts) } catch (e) { checks = [same('the dataset reads', 'read', String(e))] } }
  const address = uuid(canonicalText({ dataset: d.name, sources: sources.map((s) => s.sha256) }))
  return { phase: 'dataset' as const, kind: 'dataset' as const, term: d.name, domain: d.domain, publisher: d.publisher, licence: d.licence, verifier: d.verifier, sources, reached, checks, passed: checks.filter((c) => c.holds).length, failed: checks.filter((c) => !c.holds).map((c) => c.name), holds: reached && checks.length > 0 && checks.every((c) => c.holds), owed: reached ? [] : sources.filter((s) => s.status !== 200).map((s) => s.id), address, sealed: seal(address).valid }
}
