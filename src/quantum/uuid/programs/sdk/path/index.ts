// A path or origin without its trailing slashes, read from the end in one pass: linear in its length, so a value made of many
// slashes costs no more than any other (a /\/+$/ replace backtracks on every slash; CodeQL js/polynomial-redos).
export const trimTrailingSlashes = (value: string): string => {
  let end = value.length
  while (end > 0 && value.charCodeAt(end - 1) === 47) end--
  return value.slice(0, end)
}

/** Strip any leading runs of a single character in linear time. */
export const trimLeadingChar = (value: string, ch: string): string => {
  let start = 0
  while (start < value.length && value[start] === ch) start += 1
  return value.slice(start)
}

/** Strip both leading and trailing runs of a single character in linear time. */
export const trimEdgeChar = (value: string, ch: string): string => {
  let start = 0
  while (start < value.length && value[start] === ch) start += 1
  let end = value.length
  while (end > start && value[end - 1] === ch) end -= 1
  return value.slice(start, end)
}

/** Validate basic email syntax linearly with zero backtracking quantifiers. */
export const isValidEmailAddress = (value: string): boolean => {
  if (value.length < 3 || value.length > 320 || /\s/.test(value)) return false
  const at = value.indexOf('@')
  if (at <= 0 || value.indexOf('@', at + 1) !== -1) return false
  const domain = value.slice(at + 1)
  const dot = domain.indexOf('.')
  return dot > 0 && dot < domain.length - 1 && !domain.endsWith('.') && !domain.includes('..')
}

const isHtmlTagBoundaryChar = (ch: string | undefined): boolean =>
  ch === '>' || ch === '/' || ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r'

/** Remove named HTML block tags (<script>, <style>, etc.) until fixed point in linear scans. */
export const stripHtmlTagBlocks = (src: string, tagNames: readonly string[], replacement = ''): string => {
  let cur = src
  for (const rawName of tagNames) {
    const tag = rawName.toLowerCase()
    const openPat = '<' + tag
    const closePat = '</' + tag
    let changed = true
    while (changed) {
      changed = false
      const lower = cur.toLowerCase()
      let from = 0
      while (from < lower.length) {
        const openIdx = lower.indexOf(openPat, from)
        if (openIdx < 0) break
        const after = openIdx + openPat.length
        if (after >= lower.length || !isHtmlTagBoundaryChar(lower[after])) { from = after; continue }
        const openEnd = cur.indexOf('>', after)
        if (openEnd < 0) { cur = cur.slice(0, openIdx) + replacement; changed = true; break }
        let closeFrom = openEnd + 1
        let cutEnd = -1
        while (closeFrom < lower.length) {
          const closeIdx = lower.indexOf(closePat, closeFrom)
          if (closeIdx < 0) break
          let k = closeIdx + closePat.length
          while (k < lower.length && (lower[k] === ' ' || lower[k] === '\t' || lower[k] === '\n' || lower[k] === '\r')) k += 1
          if (k < lower.length && lower[k] === '>') { cutEnd = k + 1; break }
          closeFrom = closeIdx + closePat.length
        }
        cur = cur.slice(0, openIdx) + replacement + (cutEnd >= 0 ? cur.slice(cutEnd) : '')
        changed = true
        break
      }
    }
  }
  return cur
}
