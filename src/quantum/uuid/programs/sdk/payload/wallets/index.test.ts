// Black-box acceptance tests for the Quantum Wallets ledger (122 tokens per coin), hardware lane billing, idempotency, cross-tenant/guest refusal, and quantum clock anti-bypass.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  HARDWARE_LANE_TOKEN_COSTS,
  TOKENS_PER_COIN,
  WALLET_GENESIS_PREV_HASH,
  billHardwareComputeLane,
  createQuantumWallet,
  creditWalletCoins,
  debitWalletTokens,
  getWalletBalance,
  reconcileWalletLedger,
  transferWalletCoins,
} from './index.ts'
import {
  buildQpuPayloadConfig,
  createQfsInMemoryStore,
} from '../runtime/index.ts'

/** ISO/IEC/IEEE 29119-3 test case. Identifier: quantum wallets support create, credit, debit, transfer, balance, reconcile, and hardware compute lane billing with TOKENS_PER_COIN 122 conservation and sealed SHA-384 ledger. */
test('quantum wallets support create, credit, debit, transfer, balance, reconcile, and hardware compute lane billing with TOKENS_PER_COIN 122 conservation and sealed SHA-384 ledger', async () => {
  assert.equal(TOKENS_PER_COIN, 122)
  assert.equal(WALLET_GENESIS_PREV_HASH.length, 96)

  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const t0 = 1_750_000_000_000
  const alice = { id: 'u-alice', role: 'editor', tenant: 'tenant-a' }
  const bob = { id: 'u-bob', role: 'editor', tenant: 'tenant-a' }

  const createdA = await createQuantumWallet({
    store,
    config,
    user: alice,
    id: 'w-alice',
    currency: 'EUR',
    initialCoins: 5,
    idempotencyKey: 'init-alice-1',
    trustedNowMs: t0,
    clientInput: { nowMs: 1, nowSeconds: 1, issuedAt: 1, expiresAt: 9_999_999_999 },
  })
  assert.equal(createdA.ok, true)
  assert.equal(createdA.sealed, true)
  assert.equal(createdA.wallet.coinBalance, 5)
  assert.equal(createdA.wallet.tokenBalance, 5 * TOKENS_PER_COIN)
  assert.equal(createdA.wallet.remainderTokens, 0)
  assert.deepEqual(createdA.rejectedClientClockOverrides, ['nowMs', 'nowSeconds', 'issuedAt', 'expiresAt'])

  const createdB = await createQuantumWallet({
    store,
    config,
    user: bob,
    id: 'w-bob',
    currency: 'EUR',
    initialCoins: 1,
    idempotencyKey: 'init-bob-1',
    trustedNowMs: t0 + 10,
  })
  assert.equal(createdB.ok, true)

  const credited = await creditWalletCoins({
    store,
    config,
    user: alice,
    walletId: 'w-alice',
    coinsAmount: 3,
    idempotencyKey: 'credit-alice-1',
    trustedNowMs: t0 + 20,
  })
  assert.equal(credited.wallet.coinBalance, 8)
  assert.equal(credited.wallet.tokenBalance, 8 * TOKENS_PER_COIN)

  const debited = await debitWalletTokens({
    store,
    config,
    user: alice,
    walletId: 'w-alice',
    tokensAmount: 10,
    idempotencyKey: 'debit-alice-1',
    trustedNowMs: t0 + 30,
  })
  assert.equal(debited.wallet.tokenBalance, 8 * TOKENS_PER_COIN - 10)
  assert.equal(debited.wallet.coinBalance, 7)
  assert.equal(debited.wallet.remainderTokens, TOKENS_PER_COIN - 10)

  const billed = await billHardwareComputeLane({
    store,
    config,
    user: alice,
    walletId: 'w-alice',
    laneId: 'gpu-webgpu',
    units: 2,
    idempotencyKey: 'bill-gpu-1',
    trustedNowMs: t0 + 40,
  })
  assert.equal(billed.tokenCost, HARDWARE_LANE_TOKEN_COSTS['gpu-webgpu'] * 2)
  assert.equal(billed.wallet.tokenBalance, 8 * TOKENS_PER_COIN - 18)

  const xfer = await transferWalletCoins({
    store,
    config,
    user: alice,
    fromWalletId: 'w-alice',
    toWalletId: 'w-bob',
    coinsAmount: 2,
    idempotencyKey: 'xfer-1',
    trustedNowMs: t0 + 50,
  })
  assert.equal(xfer.ok, true)
  assert.equal(xfer.fromWallet.tokenBalance, 8 * TOKENS_PER_COIN - 18 - 2 * TOKENS_PER_COIN)
  assert.equal(xfer.toWallet.tokenBalance, 3 * TOKENS_PER_COIN)

  const balA = await getWalletBalance({
    store,
    config,
    user: alice,
    walletId: 'w-alice',
    trustedNowMs: t0 + 60,
    clientInput: { nowMs: 1 },
  })
  assert.equal(balA.tokensPerCoin, TOKENS_PER_COIN)
  assert.equal(balA.tokenBalance, xfer.fromWallet.tokenBalance)
  assert.deepEqual(balA.rejectedClientClockOverrides, ['nowMs'])

  const recA = await reconcileWalletLedger({ store, config, user: alice, walletId: 'w-alice' })
  const recB = await reconcileWalletLedger({ store, config, user: bob, walletId: 'w-bob' })
  assert.equal(recA.valid, true)
  assert.equal(recA.sealed, true)
  assert.deepEqual(recA.violations, [])
  assert.equal(recB.valid, true)
  assert.deepEqual(recB.violations, [])
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: quantum wallets deny double-spend idempotency keys, negative/NaN amounts, cross-tenant transfers, guest-reader access, and non-monotonic or negative quantum clock overrides. */
test('quantum wallets deny double-spend idempotency keys, negative/NaN amounts, cross-tenant transfers, guest-reader access, and non-monotonic or negative quantum clock overrides', async () => {
  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })
  const t0 = 1_750_000_000_000
  const alice = { id: 'u-alice-2', role: 'editor', tenant: 'tenant-a' }
  const foreignUser = { id: 'u-foreign', role: 'editor', tenant: 'tenant-b' }
  const guest = { id: 'u-guest', role: 'guest-reader', tenant: 'tenant-a' }

  await createQuantumWallet({
    store,
    config,
    user: alice,
    id: 'w-a2',
    initialCoins: 3,
    idempotencyKey: 'init-a2',
    trustedNowMs: t0,
  })
  await createQuantumWallet({
    store,
    config,
    user: foreignUser,
    id: 'w-b2',
    initialCoins: 1,
    idempotencyKey: 'init-b2',
    trustedNowMs: t0 + 10,
  })

  // Double-spend / duplicate idempotency key rejected
  await creditWalletCoins({
    store,
    config,
    user: alice,
    walletId: 'w-a2',
    coinsAmount: 1,
    idempotencyKey: 'dup-key-1',
    trustedNowMs: t0 + 20,
  })
  await assert.rejects(
    () => creditWalletCoins({
      store,
      config,
      user: alice,
      walletId: 'w-a2',
      coinsAmount: 1,
      idempotencyKey: 'dup-key-1',
      trustedNowMs: t0 + 30,
    }),
    /duplicate-wallet-idempotency-key/,
  )

  // Negative, zero, and NaN amounts rejected
  for (const badAmount of [-1, 0, Number.NaN, 1.5]) {
    await assert.rejects(
      () => creditWalletCoins({ store, config, user: alice, walletId: 'w-a2', coinsAmount: badAmount, idempotencyKey: `bad-c-${String(badAmount)}`, trustedNowMs: t0 + 40 }),
      /invalid-wallet-amount/,
    )
    await assert.rejects(
      () => debitWalletTokens({ store, config, user: alice, walletId: 'w-a2', tokensAmount: badAmount, idempotencyKey: `bad-d-${String(badAmount)}`, trustedNowMs: t0 + 40 }),
      /invalid-wallet-amount/,
    )
  }

  // Cross-tenant transfer denied
  await assert.rejects(
    () => transferWalletCoins({
      store,
      config,
      user: alice,
      fromWalletId: 'w-a2',
      toWalletId: 'w-b2',
      coinsAmount: 1,
      idempotencyKey: 'xfer-cross-tenant',
      trustedNowMs: t0 + 50,
    }),
    /wallet-cross-tenant-transfer-denied/,
  )

  // guest-reader refused on create and balance read
  await assert.rejects(
    () => createQuantumWallet({ store, config, user: guest, id: 'w-guest', initialCoins: 1, trustedNowMs: t0 + 60 }),
    /wallet-role-forbidden|wallet-access-denied/,
  )
  await assert.rejects(
    () => getWalletBalance({ store, config, user: guest, walletId: 'w-a2', trustedNowMs: t0 + 70 }),
    /wallet-role-forbidden|wallet-access-denied/,
  )

  // Quantum clock anti-bypass: backward tick and negative timestamp rejected
  await assert.rejects(
    () => debitWalletTokens({
      store,
      config,
      user: alice,
      walletId: 'w-a2',
      tokensAmount: 1,
      idempotencyKey: 'rewind-tick',
      trustedNowMs: t0 - 1,
    }),
    /non-monotonic-quantum-clock/,
  )
  await assert.rejects(
    () => debitWalletTokens({
      store,
      config,
      user: alice,
      walletId: 'w-a2',
      tokensAmount: 1,
      idempotencyKey: 'neg-tick',
      trustedNowMs: -50,
    }),
    /invalid-quantum-clock/,
  )

  // enforceTheoremWalletRole enforces theorem scope when only theorem is provided (without theoremRole or module)
  const scopedAdv = { id: 'u-thm-adv', role: 'editor', tenant: 'tenant-a', allowedModules: ['Qpu.General.Advantage'] }
  const scopedOther = { id: 'u-thm-oth', role: 'editor', tenant: 'tenant-a', allowedModules: ['Qpu.Verify.Uuid'] }
  await assert.rejects(
    () => createQuantumWallet({
      store,
      config,
      user: scopedAdv,
      id: 'w-thm-unknown',
      theorem: ['Nonexistent', 'theorem_key'].join('.'),
      trustedNowMs: t0 + 80,
    }),
    /unknown-theorem-wallet-theorem/,
  )
  await assert.rejects(
    () => createQuantumWallet({
      store,
      config,
      user: scopedOther,
      id: 'w-thm-denied',
      theorem: 'Advantage.advantage_unbounded',
      trustedNowMs: t0 + 81,
    }),
    /wallet-theorem-rbac-denied:role-theorem-scope-denied/,
  )
  const createdThmOnly = await createQuantumWallet({
    store,
    config,
    user: scopedAdv,
    id: 'w-thm-ok',
    initialCoins: 2,
    theorem: 'Advantage.advantage_unbounded',
    trustedNowMs: t0 + 82,
  })
  assert.equal(createdThmOnly.ok, true)
  assert.equal(createdThmOnly.wallet.module, 'Qpu.General.Advantage')

  // debitWalletTokens fails when actor's allowedModules no longer permits wallet's module
  await assert.rejects(
    () => debitWalletTokens({
      store,
      config,
      user: { id: 'u-thm-adv', role: 'editor', tenant: 'tenant-a', allowedModules: ['Qpu.Verify.Uuid'] },
      walletId: 'w-thm-ok',
      tokensAmount: 1,
      idempotencyKey: 'thm-debit-denied',
      trustedNowMs: t0 + 83,
    }),
    /wallet-theorem-rbac-denied:role-theorem-scope-denied/,
  )
})

/** ISO/IEC/IEEE 29119-3 test case. Identifier: M4 Gate 2 wallet repair rejects tenantless or mismatched-tenant createQuantumWallet with wallet-tenant-mismatch. */
test('M4 Gate 2 wallet repair rejects tenantless or mismatched-tenant createQuantumWallet with wallet-tenant-mismatch', async () => {
  const store = createQfsInMemoryStore()
  const config = await buildQpuPayloadConfig({ store })

  await assert.rejects(
    () => createQuantumWallet({
      store,
      config,
      user: { id: 'ed-no-ten', role: 'editor' },
      context: { tenant: 'tenant-x' },
      id: 'w-no-ten',
      trustedNowMs: 1_750_000_200_000,
    }),
    /wallet-tenant-mismatch/,
  )

  await assert.rejects(
    () => createQuantumWallet({
      store,
      config,
      user: { id: 'ed-other-ten', role: 'editor', tenant: 'tenant-y' },
      context: { tenant: 'tenant-x' },
      id: 'w-mismatch-ten',
      trustedNowMs: 1_750_000_200_100,
    }),
    /wallet-tenant-mismatch/,
  )

  const okWallet = await createQuantumWallet({
    store,
    config,
    user: { id: 'ed-ok-ten', role: 'editor', tenant: 'tenant-x' },
    context: { tenant: 'tenant-x' },
    id: 'w-ok-ten',
    trustedNowMs: 1_750_000_200_200,
  })
  assert.equal(okWallet.ok, true)
  assert.equal(okWallet.wallet.tenant, 'tenant-x')
})
