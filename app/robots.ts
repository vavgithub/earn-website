import type { MetadataRoute } from 'next'
import { getCanonicalOrigin } from '@/lib/siteCanonical'

export default function robots(): MetadataRoute.Robots {
  const origin = getCanonicalOrigin()
  let host = ''
  try {
    host = new URL(origin).hostname
  } catch {
    host = ''
  }
  if (host.endsWith('.vercel.app')) {
    return {
      rules: { userAgent: '*', disallow: '/' },
    }
  }
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${origin}/sitemap.xml`,
  }
}
