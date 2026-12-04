import Handle.Sha384
import Handle.Register

/-! # Handle tests

`#guard` checks of the `Handle` library, built by default: a failing check stops `lake build`. -/

open Handle

-- FIPS 180-4 / NIST CAVP SHA-384 vectors
#guard hex (Sha384.digest "".toUTF8) == "38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b"
#guard hex (Sha384.digest "abc".toUTF8) == "cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7"
#guard hex (Sha384.digest "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq".toUTF8) == "3391fdddfc8dc7393707a65b1b4709397cf8b1d162af05abfe8f450de5f36bc6b0455a8520bc4e6f5fe95b1fe3c8452b"
#guard hex (Sha384.digest "abcdefghbcdefghicdefghijdefghijkefghijklfghijklmghijklmnhijklmnoijklmnopjklmnopqklmnopqrlmnopqrsmnopqrstnopqrstu".toUTF8) == "09330c33f71147e83d192fc782cd1b4753111b173b3b05d22fa08086e3b0f712fcc7c71a557e2db966c3e9fa91746039"
#guard hex (Sha384.digest (ByteArray.mk (Array.replicate 1000000 97))) == "9d0e1809716474cb086e834e310a4a1ced149e9c00f248527972cec5704c2a5b07b8b3dc38ecc4ebae97ddd87f3d8985"

-- CMYK channels: K = C ⊕ M ⊕ Y, so each channel is recomputable from the other three (D3)
def d := Sha384.digest "abc".toUTF8
#guard (channels d).k == ByteArray.zipWith (· ^^^ ·) ((channels d).c) (ByteArray.zipWith (· ^^^ ·) (channels d).m (channels d).y)
#guard (channels d).c == ByteArray.zipWith (· ^^^ ·) (channels d).k (ByteArray.zipWith (· ^^^ ·) (channels d).m (channels d).y)
#guard (register (channels d)).length == 36
#guard register (channels d) == Qpu.Address.stamp (hex (channels d).k)
-- hues from the 432 key: 431 → 359.166, 432 → 0
#guard hueMilli (ByteArray.mk #[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,175]) == 359166
#guard hueText (ByteArray.mk #[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,176]) == "0.000"
