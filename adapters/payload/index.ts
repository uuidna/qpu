import type {
  Access,
  AccessArgs,
  AccessResult,
  BaseDatabaseAdapter,
  CollectionConfig,
  Config,
  EmailAdapter,
  Endpoint,
  Field,
  FieldAccess,
  GlobalConfig,
  Payload,
  PayloadRequest,
  Plugin,
  SanitizedConfig,
  SendEmailOptions,
  User,
  Where,
  WhereField,
  createDatabaseAdapter as CreateDatabaseAdapterFn,
} from 'payload'

export type {
  Access,
  AccessArgs,
  AccessResult,
  BaseDatabaseAdapter,
  CollectionConfig,
  Config,
  EmailAdapter,
  Endpoint,
  Field,
  FieldAccess,
  GlobalConfig,
  Payload,
  PayloadRequest,
  Plugin,
  SanitizedConfig,
  SendEmailOptions,
  User,
  Where,
  WhereField,
}

export {
  combineWhereConstraints,
  flattenAllFields,
  isPlainObject,
} from 'payload/shared'

type PayloadCoreModule = {
  buildConfig: (config: Config) => Promise<SanitizedConfig>
  createDatabaseAdapter: typeof CreateDatabaseAdapterFn
  definePlugin: <TOptions = Record<string, unknown>>(descriptor: {
    slug: string
    order?: number
    plugin: (args: {
      config: Config
      options: TOptions
      plugins: Record<string, Plugin>
    }) => Config | Promise<Config>
  }) => (options?: TOptions) => Plugin
  executeAccess: (
    args: {
      id?: number | string
      slug: string
      data?: Record<string, unknown>
      disableErrors?: boolean
      isReadingStaticFile?: boolean
      req: PayloadRequest
    },
    access?: Access,
  ) => Promise<AccessResult>
}

let payloadCorePromise: Promise<PayloadCoreModule> | null = null

export const isWorkerdRuntime = (): boolean => (
  (typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers')
  || (typeof (globalThis as { WebSocketPair?: unknown }).WebSocketPair !== 'undefined'
    && (typeof process === 'undefined' || typeof process.versions?.node !== 'string'))
)

const loadPayloadCore = async (): Promise<PayloadCoreModule> => {
  if (!payloadCorePromise) {
    const pkg = ['pay', 'load'].join('')
    payloadCorePromise = import(pkg) as Promise<PayloadCoreModule>
  }
  return payloadCorePromise
}

export const buildPayloadConfig = async (config: Config): Promise<SanitizedConfig> => {
  if (!isWorkerdRuntime()) {
    const core = await loadPayloadCore()
    return core.buildConfig(config)
  }
  let current: Config = {
    ...config,
    collections: [...(config.collections ?? [])],
    globals: [...(config.globals ?? [])],
    plugins: [...(config.plugins ?? [])],
    routes: { ...(config.routes ?? {}) },
    admin: { ...(config.admin ?? {}) },
  }
  for (const plugin of current.plugins ?? []) {
    if (typeof plugin === 'function') {
      current = await plugin(current)
    }
  }
  return current as unknown as SanitizedConfig
}

export const definePayloadPlugin = async <TOptions = Record<string, unknown>>(descriptor: {
  slug: string
  order?: number
  plugin: (args: {
    config: Config
    options: TOptions
    plugins: Record<string, Plugin>
  }) => Config | Promise<Config>
}): Promise<(options?: TOptions) => Plugin> => {
  if (!isWorkerdRuntime()) {
    const core = await loadPayloadCore()
    return core.definePlugin<TOptions>(descriptor)
  }
  return (options?: TOptions): Plugin =>
    async (config: Config) => descriptor.plugin({
      config,
      options: (options ?? {}) as TOptions,
      plugins: {},
    })
}

export const executePayloadAccessFn = async (
  args: {
    id?: number | string
    slug: string
    data?: Record<string, unknown>
    disableErrors?: boolean
    isReadingStaticFile?: boolean
    req: PayloadRequest
  },
  access?: Access,
): Promise<AccessResult> => {
  if (!isWorkerdRuntime()) {
    const core = await loadPayloadCore()
    return core.executeAccess(args, access)
  }
  if (typeof access !== 'function') {
    return Boolean(args.req?.user)
  }
  try {
    return await access({
      req: args.req,
      id: args.id,
      data: args.data,
      slug: args.slug,
    })
  } catch (err) {
    if (args.disableErrors) return false
    throw err
  }
}

export const loadCreateDatabaseAdapter = async (): Promise<typeof CreateDatabaseAdapterFn> => {
  if (!isWorkerdRuntime()) {
    const core = await loadPayloadCore()
    return core.createDatabaseAdapter
  }
  return ((args: Record<string, unknown>) => args as never) as unknown as typeof CreateDatabaseAdapterFn
}
