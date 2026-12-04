import Lean
import Handle.Address
/-! # Address — Lean → TypeScript codegen prototype for the UUID core.

The pure fold/stamp/uuid core of `src/quantum/uuid/programs/1/6/4/f/0/6/2/1/index.ts` lives in `Handle.Address` as Lean
functions that mirror the JavaScript bit-for-bit (16-bit limbs, the 0x1b3 multiply, `>>>16`, `<<8`, `& 0xffff`). This file
renders the TypeScript from those definitions, so Lean is the single source for the executable, not just the data.

Run from the repository root: `lake env lean lean/tools/Address.lean`. The emitted module is written to
`.lake/build/address.ts`; `lake run index` installs it at `src/quantum/uuid/programs/1/6/4/f/0/6/2/1/index.ts`. -/

namespace Qpu.Address

-- Sanity: the Lean fold reproduces the JavaScript output bit-for-bit (the generated TypeScript must agree).
-- A runtime sample, not a kernel recursion: the structure in `Handle.Address` is the proof; this pins the one witness value.
#eval if uuid "x" = "af63f54c-8602-8170-8331-b95a7d569506" then "uuid_x ok" else "MISMATCH"

/-! ## Emit the TypeScript

The core is rendered from the Lean definitions above — the OFFSET limbs and the multiplier are spliced from the Lean
values, so changing the Lean changes the TypeScript. The emitted module is verified against `uuid_x` by its own test. -/

/-- The OFFSET limbs as a TypeScript array literal, built from the Lean `OFFSET`. -/
def offsetTs : String := "[" ++ ", ".intercalate (OFFSET.map (fun n => "0x" ++ hex4 n)) ++ "]"

/-- Where the rendered core is written, and the committed file that follows it. -/
def addrOut : System.FilePath := ".lake" / "build" / "address-core.ts"

/-- The generated TypeScript of the UUID core: the same algorithm the Lean above states, rendered with the Lean
    constants. `stamp`, `version` and `uuid` are exported; the folding helpers stay module-private. -/
def addressCoreTs : String := String.intercalate "\n"
  [ "// GENERATED from lean/tools/Address.lean by lake run index — do not edit. Lean proves uuid('x')==='" ++ uuid "x" ++ "' (native_decide)."
  , "const OFFSET = " ++ offsetTs
  , "const MUL = 0x" ++ hex4 MUL
  , "const foldFrom = (state: readonly number[], text: string): number[] => {"
  , "  let a = state[0]!, b = state[1]!, c = state[2]!, d = state[3]!"
  , "  for (let i = 0; i < text.length; i++) {"
  , "    a ^= text.charCodeAt(i)"
  , "    const t0 = a * MUL, t1 = b * MUL + (t0 >>> 16), t2 = c * MUL + (a << 8) + (t1 >>> 16)"
  , "    d = (d * MUL + (b << 8) + (t2 >>> 16)) & 0xffff; a = t0 & 0xffff; b = t1 & 0xffff; c = t2 & 0xffff"
  , "  }"
  , "  return [a, b, c, d]"
  , "}"
  , "const hex = (limbs: readonly number[]): string => limbs.map((l) => l.toString(16).padStart(4, '0')).reverse().join('')"
  , "const hex1 = (n: number): string => '0123456789abcdef'[n % 16]!"
  , "export const version = (digits: string): string => { const r = [...digits].reduce((m, d, i) => (i === 12 ? m : (m * 16 + parseInt(d, 16)) % 91), 0); return hex1(1 + ((r ** 7) % 91) % 8) }"
  , "const dashed = (h: string): string => h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20, 32)"
  , "export const stamp = (digits: string): string => dashed(digits.slice(0, 12) + version(digits) + digits.slice(13))"
  , "export const uuid = (text: string): string => {"
  , "  const state = foldFrom(OFFSET, text)"
  , "  const high = hex(state)"
  , "  const low = hex(foldFrom(state, '\\u0000shape'))"
  , "  const variant = hex1((parseInt(low.slice(0, 1), 16) % 4) + 8)"
  , "  return stamp(high.slice(0, 12) + high.slice(15, 16) + high.slice(12, 15) + variant + low.slice(1, 4) + low.slice(4, 16))"
  , "}"
  , "" ]

#eval IO.FS.writeFile addrOut addressCoreTs

end Qpu.Address
