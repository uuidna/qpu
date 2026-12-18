import { PROSE } from '../../../../../../../../5/9/e/4/9/1/a/4/index.ts'
// The one connector every MCP client mounts: the QPU's own MCP endpoint, and the website routes an LLM sends as function tools.

export const WEBSITE_ORIGIN = 'https://qpu.uuidna.com'
export const BACKEND_HOST = 'qpu.uuidna.com'
export const FRONTEND_HOST = 'qpu.psg.bg'
export const BUSINESS_HOST = 'psg.bg'
export const BACKEND_ORIGIN = WEBSITE_ORIGIN
export const FRONTEND_ORIGIN = `https://${FRONTEND_HOST}`
export const PSG_COMMERCIAL_ORIGIN = 'https://psg.bg'
export const PSG_VULNERABILITY_REPORTING_ENDPOINT = `${PSG_COMMERCIAL_ORIGIN}/api/vulnerability-reports`
export const QPU_SPLIT_ARCHITECTURE = {
  backend: {
    origin: BACKEND_ORIGIN,
    hostname: BACKEND_HOST,
    tenant: 'uuidna' as const,
    role: 'backend-api-mcp-qfs' as const,
    endpoints: ['/api/*', '/api/mcp', '/mcp', '/api/graphql', '/api/receipts', '/api/feed', '/.well-known/*'] as const,
    fallback: {
      repo: 'uuidna/qpu' as const,
      branch: 'main' as const,
      rawOrigin: 'https://raw.githubusercontent.com/uuidna/qpu/main' as const,
      apiOrigin: 'https://api.github.com/repos/uuidna/qpu' as const,
      staticArtifacts: {
        receipt: 'docs/public/receipt.json',
        configs: 'docs/public/configs.json',
        prose: 'docs/public/prose.json',
        programs: 'docs/public/receipts/programs/index.json',
        manifest: 'docs/public/manifest.webmanifest',
        server: 'server.json',
        zenodo: '.zenodo.json',
        citation: 'CITATION.cff',
        agencies: 'docs/agencies.md',
        mcp: 'docs/mcp.md',
      } as const,
      routes: {
        '/api/receipts': 'docs/public/receipt.json',
        '/api/feed': 'server.json',
        '/api/globals/catalog': 'docs/public/configs.json',
        '/api/products': 'docs/public/receipts/programs/index.json',
        '/api/mcp/server-card': 'server.json',
      } as const,
      forensics: {
        webCommitsUrl: 'https://github.com/uuidna/qpu/commits/main' as const,
        apiCommitsUrl: 'https://api.github.com/repos/uuidna/qpu/commits?sha=main&per_page=30' as const,
        apiCommitTemplate: 'https://api.github.com/repos/uuidna/qpu/commits/{sha}' as const,
        apiTreeUrl: 'https://api.github.com/repos/uuidna/qpu/git/trees/main?recursive=1' as const,
        apiReleasesUrl: 'https://api.github.com/repos/uuidna/qpu/releases' as const,
        apiTagsUrl: 'https://api.github.com/repos/uuidna/qpu/tags' as const,
        webCommitTemplate: 'https://github.com/uuidna/qpu/commit/{sha}' as const,
        webCompareTemplate: 'https://github.com/uuidna/qpu/compare/{base}...{head}' as const,
        webBlameTemplate: 'https://github.com/uuidna/qpu/blame/main/{path}' as const,
        corsAnonymousPublicApi: true as const,
        workerDeadForensicsSlaPercent: 100 as const,
      } as const,
      slaTargetPercent: 100 as const,
      workerDeadFallbackMode: 'github-raw+static-qfs-read-verify' as const,
    },
  },
  frontend: {
    origin: FRONTEND_ORIGIN,
    hostname: FRONTEND_HOST,
    commercialHost: PSG_COMMERCIAL_ORIGIN,
    jurisdiction: 'EU-BG' as const,
    tenant: 'psg' as const,
    role: 'technical-tools-and-proofs' as const,
    orientation: 'technical-tools-and-proofs' as const,
    monetisedBy: PSG_COMMERCIAL_ORIGIN,
    routes: ['/', '/receipts', '/forensics', '/studio', '/payload', '/agencies', '/partnerships', '/pages', '/blog', '/admin', '/catalog/*', '/os-marketplace', '/goal', '/releases'] as const,
  },
  business: {
    origin: PSG_COMMERCIAL_ORIGIN,
    hostname: BUSINESS_HOST,
    jurisdiction: 'EU-BG' as const,
    tenant: 'psg' as const,
    role: 'business-monetisation' as const,
    orientation: 'business-monetisation' as const,
    monetisesOrigin: FRONTEND_ORIGIN,
    capabilities: ['per-challenge-stripe-checkout', 'commercial-legal-team-contracts', 'enterprise-agency-monetisation', 'eu-bg-grants-co-applications', 'hndl-post-quantum-solutions'] as const,
  },
  sharedSecrets: 0 as const,
  corsAllowedOrigins: [FRONTEND_ORIGIN, BACKEND_ORIGIN, PSG_COMMERCIAL_ORIGIN] as const,
} as const
export const GITHUB_FORENSICS_FALLBACK = QPU_SPLIT_ARCHITECTURE.backend.fallback
/** The MCP endpoint every connector names. */
export const WEBSITE_CLIENT = `${WEBSITE_ORIGIN}/api/mcp`
/** The one connector. Every name below fetches this plugin. */
export const QPU_CONNECTOR = { name: 'qpu' as const, plugin: 'qpuMcpPlugin' as const, api: WEBSITE_CLIENT, via: 'payload-api' as const }
/** Cursor, Claude, and every other connector. Each one is QPU_CONNECTOR. */
export const ADAPTED_CONNECTORS = ['cursor', 'claude', 'gemini', 'cirq-google', 'cloudflare', 'registry', 'oauth', 'drive', 'gmail', 'calendar'] as const

export const WEBSITE_ROUTES = [
  { name: 'find_pages', method: 'GET' as const, path: '/api/pages', collection: 'pages', description: PROSE.quantumNetConnector_p1 },
  { name: 'find_posts', method: 'GET' as const, path: '/api/posts', collection: 'posts', description: PROSE.quantumNetConnector_p2 },
  { name: 'find_case_studies', method: 'GET' as const, path: '/api/case-studies', collection: 'case-studies', description: PROSE.quantumNetConnector_p3 },
  { name: 'find_media', method: 'GET' as const, path: '/api/media', collection: 'media', description: 'Find media uploads.' },
] as const

/** Function tools an LLM sends. Each one is a website route. */
export const llmTools = () => WEBSITE_ROUTES.map((route) => ({
  name: route.name,
  description: `${route.method} ${route.path}. ${route.description}`,
  input_schema: { type: 'object' as const, properties: { where: { type: 'object' }, limit: { type: 'integer' } } },
}))
