/** JSON-LD bodies from a CMS head snippet, so the page can print them in the first HTML response. */
export function ldJsonBlocks(html: string | null | undefined): string[] {
  const source = html?.trim()
  if (!source) return []

  const blocks: string[] = []
  const pattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  for (const match of source.matchAll(pattern)) {
    const body = match[1]?.trim()
    if (body) blocks.push(body)
  }
  if (blocks.length > 0) return blocks
  if (source.startsWith('{') || source.startsWith('[')) return [source]
  return []
}
