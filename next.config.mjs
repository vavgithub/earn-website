/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async redirects() {
    const permanent = (source, destination) => ({ source, destination, permanent: true })
    return [
      permanent('/blogs', '/resources'),
      permanent('/blogs/:slug', '/resources/:slug'),
      { source: '/home', destination: '/', permanent: false },
      // These eight article paths must stay ahead of /insights/:slug.
      permanent('/insights/maintain-compliance-with-new-eu-methane-regulations', '/eu-methane-regulation'),
      permanent('/insights/churchill-real-estate-looks-to-the-future-of-tech-to-scale-lending-transactions-today', '/resources'),
      permanent('/insights/what-are-scope-2-emissions-and-how-to-reduce-them', '/resources'),
      permanent('/insights/scope-3-emissions-reducing-the-largest-part-of-your-footprint', '/resources'),
      permanent('/insights/offsetting-corporate-emissions-with-high-quality-differentiated-energy-attribute-tokens-tm', '/resources'),
      permanent('/insights/the-importance-of-reducing-methane-emissions', '/resources'),
      permanent('/insights/the-state-of-emissions-mitigation', '/resources'),
      permanent('/insights/digitize-and-monetize-your-sustainability-with-qet-v2-0', '/quantified-emissions-token'),
      permanent('/insights/:slug', '/resources/:slug'),
      permanent('/insights', '/resources'),
      permanent('/insights-categories/:slug', '/resources'),
      permanent('/eu-methane', '/eu-methane-regulation'),
      permanent('/hyperscalers-neoclouds', '/data-centers-hyperscalers'),
      permanent('/qet-lng', '/eu-methane-regulation'),
      permanent('/qet', '/quantified-emissions-token'),
      permanent('/environmental-tokens-qet', '/quantified-emissions-token'),
      permanent('/blockchain', '/quantified-emissions-token'),
      permanent('/solutions/commodity-producers', '/natural-gas-producers'),
      permanent('/solutions/sales-and-marketing-teams', '/marketers'),
      permanent('/solutions/measurement-and-verification', '/quantified-emissions-token'),
      permanent('/solutions/sustainability-and-reporting', '/corporates-industrials'),
      permanent('/privacy-policy-old', '/privacy-policy'),
      permanent('/terms-of-service-old', '/terms-of-service'),
      permanent('/earndlt-downloadable-resources', '/resources'),
      permanent('/developers', '/resources#developers'),
      permanent('/developer', '/resources#developers'),
      permanent('/payne-eu-methane', '/resources/payne-institute-identifies-qet-for-eu-methane-regulation'),
      permanent('/access', 'https://share.hsforms.com/1lOQYRyruQl6qdoVMc9DhEA3rej7'),
      permanent('/rockcliff-qet-announcement', '/resources/first-natural-gas-transactions-with-quantified-emissions-tokens-by-earndlt'),
      permanent('/why-blockchain', '/quantified-emissions-token'),
      permanent('/quantified-emissions', '/quantified-emissions-token'),
      permanent('/offsetting-corporate-emissions-with-deats', '/resources'),
    ]
  },
};

export default nextConfig;
