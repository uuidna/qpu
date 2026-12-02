// The local filesystem as an io adapter. Its modules are taken from the runtime when a call needs them (process.getBuiltinModule), so a
// bundle that never calls it (a Worker, a Next route mounting the package) carries no node:fs, and the adapter chosen stays the same.
const fs = () => process.getBuiltinModule('node:fs') as typeof import('node:fs')
const dirname = (file: string) => (process.getBuiltinModule('node:path') as typeof import('node:path')).dirname(file)

const read = (file: string) => (fs().existsSync(file) ? fs().readFileSync(file, 'utf8') : null)
const write = (file: string, text: string) => { fs().mkdirSync(dirname(file), { recursive: true }); fs().writeFileSync(file, text) }
const rename = (from: string, to: string) => { fs().mkdirSync(dirname(to), { recursive: true }); fs().renameSync(from, to) }
const list = (dir: string) => (fs().existsSync(dir) ? fs().readdirSync(dir, { recursive: true }).map(String) : [])
const exists = (file: string) => fs().existsSync(file)

const node = { pkg: 'node' as const, read, write, rename, list, exists }
export default node
// the filesystem loader, one for the tree: the program gates that walk the folders take it from here
export { fs as nodeFs }
