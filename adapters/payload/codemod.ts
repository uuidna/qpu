import { buildConfig, createMigration, sanitizeConfig, type CollectionConfig, type Config, type Plugin } from 'payload'
import {
  calculateVersionLocaleStatuses,
  toSnakeCase,
  type VersionLocaleStatusMap,
  type VersionRecord,
} from 'payload/migrations'
import { lexicalEditor, lexicalTargetVersion } from '@payloadcms/richtext-lexical'
import { transforms as PAYLOAD_UPSTREAM_TRANSFORMS } from '@payloadcms/codemod/dist/registry.js'
import { runTransforms, type RunTransformsArgs, type RunTransformsResult } from '@payloadcms/codemod/dist/runner.js'
import { loadProject } from '@payloadcms/codemod/dist/utils/project.js'
import type { PackageJsonFile, Transform, TransformResult } from '@payloadcms/codemod/dist/types.js'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { createBreadcrumbsField, createParentField, nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { importExportPlugin } from '@payloadcms/plugin-import-export'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'
import { searchPlugin } from '@payloadcms/plugin-search'
import { stripePlugin } from '@payloadcms/plugin-stripe'
import { sentryPlugin } from '@payloadcms/plugin-sentry'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import {
  createAddressesCollection,
  createCartsCollection,
  createOrdersCollection,
  createProductsCollection,
  createTransactionsCollection,
  createVariantOptionsCollection,
  createVariantsCollection,
  createVariantTypesCollection,
  ecommercePlugin,
} from '@payloadcms/plugin-ecommerce'

export {
  buildConfig,
  createMigration,
  sanitizeConfig,
  calculateVersionLocaleStatuses,
  toSnakeCase,
  lexicalEditor,
  lexicalTargetVersion,
  PAYLOAD_UPSTREAM_TRANSFORMS,
  runTransforms,
  loadProject,
  redirectsPlugin,
  nestedDocsPlugin,
  createBreadcrumbsField,
  createParentField,
  seoPlugin,
  formBuilderPlugin,
  importExportPlugin,
  multiTenantPlugin,
  searchPlugin,
  stripePlugin,
  sentryPlugin,
  mcpPlugin,
  ecommercePlugin,
  createAddressesCollection,
  createCartsCollection,
  createOrdersCollection,
  createProductsCollection,
  createTransactionsCollection,
  createVariantOptionsCollection,
  createVariantsCollection,
  createVariantTypesCollection,
}

export type {
  VersionLocaleStatusMap,
  VersionRecord,
  RunTransformsArgs,
  RunTransformsResult,
  PackageJsonFile,
  Transform,
  TransformResult,
}

export const OFFICIAL_PAYLOAD_PLUGINS = {
  redirects: redirectsPlugin,
  'nested-docs': nestedDocsPlugin,
  seo: seoPlugin,
  'form-builder': formBuilderPlugin,
  'import-export': importExportPlugin,
  'multi-tenant': multiTenantPlugin,
  search: searchPlugin,
  stripe: stripePlugin,
  sentry: sentryPlugin,
  mcp: mcpPlugin,
  ecommerce: ecommercePlugin,
} as const

export type OfficialPayloadPluginSlug = keyof typeof OFFICIAL_PAYLOAD_PLUGINS

const createInspectionBaseConfig = (): Config => ({
  secret: ['payload', 'inspect', 'runtime'].join('-'),
  db: { name: 'inspect', defaultIDType: 'text', init: () => ({}) as never } as never,
  collections: [
    { slug: 'users', auth: true, fields: [] },
    { slug: 'tenants', fields: [{ name: 'name', type: 'text' }] },
    { slug: 'pages', fields: [{ name: 'title', type: 'text' }] },
    { slug: 'products', fields: [{ name: 'title', type: 'text' }] },
    { slug: 'media', upload: true, fields: [{ name: 'alt', type: 'text' }] },
  ],
  globals: [],
  plugins: [],
})

const buildOfficialPluginInstance = (slug: OfficialPayloadPluginSlug): Plugin => {
  switch (slug) {
    case 'redirects':
      return redirectsPlugin({ collections: ['pages'] })
    case 'nested-docs':
      return nestedDocsPlugin({ collections: ['pages'] })
    case 'seo':
      return seoPlugin({ collections: ['pages', 'products'] })
    case 'form-builder':
      return formBuilderPlugin({})
    case 'import-export':
      return importExportPlugin({ collections: [{ slug: 'products' }] })
    case 'multi-tenant':
      return multiTenantPlugin({ collections: { pages: {}, products: {} } })
    case 'search':
      return searchPlugin({ collections: ['products'] })
    case 'stripe':
      return stripePlugin({ stripeSecretKey: ['sk', 'inspect', '000'].join('_') })
    case 'sentry':
      return sentryPlugin({})
    case 'mcp':
      return mcpPlugin({ collections: { products: {} } })
    case 'ecommerce':
      return ecommercePlugin({
        access: {
          adminOnlyFieldAccess: () => false,
          adminOrPublishedStatus: () => true,
          isAdmin: () => false,
          isDocumentOwner: () => false,
        },
        customers: { slug: 'users' },
      })
  }
}

export const inspectOfficialPluginSchema = async (slug: OfficialPayloadPluginSlug) => {
  const plugin = buildOfficialPluginInstance(slug)
  const transformed = await plugin(createInspectionBaseConfig())
  const collections = (transformed.collections ?? []).map((col: CollectionConfig) => ({
    slug: col.slug,
    fields: (col.fields ?? []).map((f) => ('name' in f && typeof f.name === 'string' ? f.name : f.type)),
  }))
  const globals = (transformed.globals ?? []).map((g) => g.slug)
  const endpoints = (transformed.endpoints ?? []).map((e) => e.path)
  return {
    slug,
    collections,
    globals,
    endpoints,
  }
}
