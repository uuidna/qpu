// The qpu Worker: the receipts streaming at /api/receipts through serveReceipts, MCP at /, /mcp or /api/mcp through serveMcp, harmonized Payload/VitePress/Google/Pipeline SDK at /api/* through serveSdk, autonomous scheduled edge self-audit, VitePress static assets, and the mail of its address through deliverMail: Email Routing hands it here and it is posted to the room the recipient names. Every answer leaves with the headers of Config.securityHeaders.
import { isMcp, isReceipts, serveMcp, serveReceipts } from '../../../../../../../../7/6/a/e/5/0/3/9/index.ts'
import { isSdkRequest, runAutonomousPipeline, serveSdk } from '../../../../../../../../sdk/index.ts'
import { SECURITY_HEADERS } from '../../../../../../../../d/e/a/3/e/d/e/1/index.ts'
import type { CloudflareWorkerEnv } from '../../../../../../../../sdk/schema/index.ts'
import { deliverMail, type MailboxNamespace } from '../../../../../../../../1/6/e/c/4/7/3/b/index.ts'
import type { ProverNamespace } from '../../../../../../../../6/a/b/e/3/a/d/f/index.ts'
export { Mailbox } from '../../../../../../../../6/1/8/6/1/c/e/2/index.ts'
export { Prover } from '../../../../../../../../3/6/6/e/b/a/3/b/index.ts'

type Env = CloudflareWorkerEnv<MailboxNamespace, ProverNamespace>

// An answer with every header of Config.securityHeaders set on a copy of it, its status, body and other headers kept: Cloudflare applies the
// _headers file the site build writes to the static assets it serves without the Worker, never to an answer the Worker gives, and an answer
// of the assets cannot be changed in place. A protocol switch (101) is handed back as it is.
const secured = (response: Response): Response => {
  if (response.status === 101) return response
  const answer = new Response(response.body, response)
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) answer.headers.set(name, value)
  return answer
}

export default {
  fetch: async (request: Request, env: Env): Promise<Response> =>
    secured(await (isReceipts(request) ? serveReceipts(request) : isMcp(request) ? serveMcp(request, env) : isSdkRequest(request) ? serveSdk(request, env) : env.ASSETS.fetch(request))),
  scheduled: async (): Promise<void> => {
    const receipt = runAutonomousPipeline('https://qpu.uuidna.com')
    if (!receipt.holds) throw new Error(`pipeline ${receipt.passed}/${receipt.total}`)
  },
  // the mail of the Worker's address: a message of the room its recipient names, or a refusal the sender reads (1/6/e/c/4/7/3/b)
  email: async (message: ForwardableEmailMessage, env: Env): Promise<void> => {
    await deliverMail(env.MAILBOX, message)
  },
}
