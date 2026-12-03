// The qpu Worker: the receipts streaming at /api/receipts through serveReceipts, the shadcn registry as data at /r/*.json through serveRegistry, MCP at /, /mcp or /api/mcp through serveMcp, harmonized Payload/VitePress/Google/Pipeline SDK at /api/* through serveSdk, autonomous scheduled edge self-audit, and VitePress static assets.
import type { CloudflareWorkerEnv } from '../../../../../../../../sdk/schema/index.ts'
import type { MailboxNamespace } from '../../../../../../../../1/6/e/c/4/7/3/b/index.ts'
import type { ProverNamespace } from '../../../../../../../../6/a/b/e/3/a/d/f/index.ts'
export { Mailbox } from '../../../../../../../../6/1/8/6/1/c/e/2/index.ts'
export { Prover } from '../../../../../../../../3/6/6/e/b/a/3/b/index.ts'

type Env = CloudflareWorkerEnv<MailboxNamespace, ProverNamespace>

let mcpModule: Promise<typeof import('../../../../../../../../7/6/a/e/5/0/3/9/index.ts')> | undefined
let sdkModule: Promise<typeof import('../../../../../../../../sdk/index.ts')> | undefined
const loadMcp = () => (mcpModule ??= import('../../../../../../../../7/6/a/e/5/0/3/9/index.ts'))
const loadSdk = () => (sdkModule ??= import('../../../../../../../../sdk/index.ts'))

export default {
  fetch: async (request: Request, env: Env): Promise<Response> => {
    const mcp = await loadMcp()
    if (mcp.isReceipts(request)) return mcp.serveReceipts(request)
    if (mcp.isRegistry(request)) return mcp.serveRegistry(request)
    if (mcp.isMcp(request)) return mcp.serveMcp(request, env)
    const sdk = await loadSdk()
    return sdk.isSdkRequest(request) ? sdk.serveSdk(request) : env.ASSETS.fetch(request)
  },
  scheduled: async (): Promise<void> => {
    const receipt = (await loadSdk()).runAutonomousPipeline('https://qpu.uuidna.com')
    if (!receipt.holds) throw new Error(`pipeline ${receipt.passed}/${receipt.total}`)
  },
}
