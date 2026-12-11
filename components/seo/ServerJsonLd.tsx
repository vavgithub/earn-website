import { stegaClean } from 'next-sanity'
import { ldJsonBlocks } from '@/lib/ldJsonBlocks'

/** Structured data in the server HTML. Crawlers that do not run JavaScript can read it. */
export function ServerJsonLd({ html }: { html?: string | null }) {
  const blocks = ldJsonBlocks(html ? stegaClean(html) : html)
  if (blocks.length === 0) return null
  return (
    <>
      {blocks.map((json) => (
        <script key={json} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
    </>
  )
}
