import { WebsiteChrome } from "@/components/website/WebsiteChrome";
import BlockRenderer from "@/components/blocks/BlockRenderer";
import { ServerJsonLd } from "@/components/seo/ServerJsonLd";
import { getCachedHomepage } from "@/sanity/lib/cmsPagePageData";
import { getCanonicalOrigin, resolveCanonicalUrl } from "@/lib/siteCanonical";
import { urlForImage } from "@/sanity/lib/image";
import { stegaClean } from "next-sanity";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { page, fetchError } = await getCachedHomepage();
  let metadataBase: URL | undefined;
  try {
    metadataBase = new URL(getCanonicalOrigin());
  } catch {
    metadataBase = undefined;
  }

  const rawTitle = page?.seo?.title || page?.title || "EarnDLT";
  const title = fetchError
    ? "EarnDLT"
    : stegaClean(typeof rawTitle === "string" ? rawTitle : String(rawTitle));
  const rawDesc = page?.seo?.description;
  const description = rawDesc
    ? stegaClean(typeof rawDesc === "string" ? rawDesc : String(rawDesc))
    : undefined;
  const rawCanonical = page?.seo?.canonicalUrl;
  const canonicalOverride = rawCanonical
    ? stegaClean(typeof rawCanonical === "string" ? rawCanonical : String(rawCanonical))
    : undefined;
  const ogUrl = page?.seo?.ogImage
    ? urlForImage(page.seo.ogImage)?.width(1200).height(630).fit("crop").url()
    : undefined;
  const canonical = resolveCanonicalUrl("/", canonicalOverride);

  return {
    title,
    description,
    ...(metadataBase ? { metadataBase } : {}),
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      ...(ogUrl ? { images: [{ url: ogUrl, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: ogUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogUrl ? { images: [ogUrl] } : {}),
    },
  };
}

export default async function Page() {
  const { isDraft, studioBaseUrl, page, fetchError } = await getCachedHomepage();
  const blocks = page?.pageBuilder;
  const hasBlocks = !fetchError && Array.isArray(blocks) && blocks.length > 0;

  return (
    <>
      <ServerJsonLd html={page?.seo?.headSnippet} />
      <WebsiteChrome>
      {hasBlocks ? (
        <BlockRenderer
          blocks={blocks as never[]}
          documentId={isDraft ? page?._id : undefined}
          documentType={isDraft ? page?._type : undefined}
          studioBaseUrl={studioBaseUrl}
        />
      ) : null}
    </WebsiteChrome>
    </>
  );
}
