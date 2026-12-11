import { ResourcesMergedPage } from '@/components/resources/ResourcesMergedPage'
import { ResourcesHubSpotForms } from '@/components/resources/ResourcesHubSpotForms'
import { ResourcesHubSpotFormsLegacy } from '@/components/resources/ResourcesHubSpotFormsLegacy'
import { HashDialogManager } from '@/components/website/HashDialogManager'
import { ResourcesTabs } from '@/components/website/ResourcesTabs'
import { WebsiteChrome } from '@/components/website/WebsiteChrome'
import { getSanityForRequest } from '@/sanity/lib/liveClient'
import { blogIndexQuery } from '@/sanity/lib/blogListingQuery'
import { applyInternalPageLinks } from '@/lib/applyInternalPageLinks'
import { resourcesHubQuery } from '@/sanity/lib/resourcesQuery'
import type { ResourcesHubData } from '@/types/resources'
import { RESOURCES_INDEX_PATH } from '@/lib/resourcePaths'
import { canonicalUrl } from '@/lib/siteCanonical'
import { pageMetadata } from '@/lib/sitePageMetadata'
import { client } from '@/sanity/lib/client'
import { urlForImage } from '@/sanity/lib/image'
import type { Metadata } from 'next'

const description =
  'Methodologies, framework reporting guides (SBTi, CDP, TCR), case studies, and industry analysis on verified emissions data, QETs, and the EarnDLT registry.'

const socialDescription =
  'Methodologies, framework reporting guides (SBTi, CDP, TCR), case studies, governance documentation, and industry analysis on verified emissions data, Quantified Emissions Tokens (QETs), and the EarnDLT registry.'

const socialTitle = 'Resources | EarnDLT'

export async function generateMetadata(): Promise<Metadata> {
  let ogUrl: string | undefined
  try {
    const settings = await client.fetch<{ defaultListingImage?: { asset?: { _ref?: string } } } | null>(
      `*[_id == "blogSettings"][0]{ defaultListingImage }`,
    )
    if (settings?.defaultListingImage) {
      ogUrl = urlForImage(settings.defaultListingImage)?.width(1200).height(630).fit('crop').url()
    }
  } catch {
    ogUrl = undefined
  }

  return pageMetadata(RESOURCES_INDEX_PATH, {
    title: socialTitle,
    description,
    openGraph: {
      type: 'website',
      siteName: 'EarnDLT',
      locale: 'en_US',
      title: socialTitle,
      description: socialDescription,
      url: canonicalUrl(RESOURCES_INDEX_PATH),
      ...(ogUrl ? { images: [{ url: ogUrl, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: ogUrl ? 'summary_large_image' : 'summary',
      site: '@earndlt',
      title: socialTitle,
      description: socialDescription,
      ...(ogUrl ? { images: [ogUrl] } : {}),
    },
  })
}

function resourcesJsonLd() {
  const pageUrl = canonicalUrl(RESOURCES_INDEX_PATH)
  const homeUrl = canonicalUrl('/')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': pageUrl + '#webpage',
        url: pageUrl,
        name: socialTitle,
        description: socialDescription,
        isPartOf: { '@id': homeUrl + '#website' },
        inLanguage: 'en-US',
      },
      {
        '@type': 'WebSite',
        '@id': homeUrl + '#website',
        url: homeUrl,
        name: 'Earn',
        inLanguage: 'en-US',
      },
    ],
  }
}

/** Avoid ISR serving a non-draft page before Presentation sets the draft cookie. */
export const dynamic = 'force-dynamic'

type Search = { category?: string; tag?: string }

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<Search>
}) {
  const sp = await searchParams
  const categorySlug =
    typeof sp.category === 'string' && sp.category.trim() ? sp.category.trim() : null
  const tagSlug = typeof sp.tag === 'string' && sp.tag.trim() ? sp.tag.trim() : null

  const { sanityClient } = await getSanityForRequest()

  let bundle: {
    settings: any
    categories: any[]
    tags: any[]
    posts: any[]
  } | null = null
  let resourcesHub: ResourcesHubData | null = null
  let fetchError: unknown = null

  // Published edits must show on the next refresh. A 60s fetch cache kept old previews.
  const fetchOpts = { cache: 'no-store' as const }

  try {
    const [blogBundle, hub] = await Promise.all([
      sanityClient.fetch(blogIndexQuery, {}, fetchOpts),
      sanityClient.fetch<ResourcesHubData>(resourcesHubQuery, {}, fetchOpts),
    ])
    bundle = blogBundle
    resourcesHub = hub
    if (hub) await applyInternalPageLinks(hub, sanityClient, fetchOpts)
  } catch (err) {
    fetchError = err
  }

  const hasPosts = (bundle?.posts?.length ?? 0) > 0
  const useCmsResourceTabs = (resourcesHub?.tabs?.length ?? 0) > 0

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resourcesJsonLd()) }}
      />
      <WebsiteChrome>
      {fetchError ? (
        <div className="min-h-screen bg-earn-work px-5 md:px-10 lg:px-[100px] py-20 max-w-content mx-auto">
          <div className="rounded-lg border border-earn-gray-800 bg-earn-ink p-8 md:p-10 text-center">
            <h2 className="font-plex-sans text-2xl text-earn-paper mb-3">Can’t load resources right now</h2>
            <p className="font-inter text-earn-gray-200 max-w-2xl mx-auto">
              We couldn’t reach Sanity from this dev server. This is usually a network, VPN, or firewall issue.
            </p>
            <p className="mt-6 text-sm text-earn-gray-200">
              Try checking your connection, then restart <code className="font-mono text-earn-paper">npm run dev</code>.
            </p>
          </div>
        </div>
      ) : !hasPosts ? (
        <>
          <div className="min-h-screen bg-earn-work">
            <section className="bg-earn-med-slate">
              <div className="max-w-content mx-auto w-full px-5 md:px-10 lg:px-[100px] pt-10 md:pt-16 pb-3 md:pb-4">
                <h1 className="m-0 font-outfit text-resource-title font-medium text-earn-paper">
                  Resources
                </h1>
              </div>
            </section>
            <p className="py-12 text-center font-inter text-earn-gray-200">
              No articles yet. Add blog posts in Sanity Studio.
            </p>
          </div>
          <ResourcesTabs />
          <HashDialogManager />
          {useCmsResourceTabs ? (
            <ResourcesHubSpotForms
              items={resourcesHub?.items}
              hubspotSettings={resourcesHub?.hubspotSettings}
            />
          ) : (
            <ResourcesHubSpotFormsLegacy />
          )}
        </>
      ) : (
        <>
          <ResourcesMergedPage
            settings={bundle?.settings ?? null}
            categories={bundle?.categories ?? []}
            tags={bundle?.tags ?? []}
            posts={bundle?.posts ?? []}
            categorySlug={categorySlug}
            tagSlug={tagSlug}
            resourcesHub={resourcesHub}
          />
          <ResourcesTabs />
          <HashDialogManager />
          {useCmsResourceTabs ? (
            <ResourcesHubSpotForms
              items={resourcesHub?.items}
              hubspotSettings={resourcesHub?.hubspotSettings}
            />
          ) : (
            <ResourcesHubSpotFormsLegacy />
          )}
        </>
      )}
      </WebsiteChrome>
    </>
  )
}
