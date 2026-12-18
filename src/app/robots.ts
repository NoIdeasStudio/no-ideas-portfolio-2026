import type { MetadataRoute } from 'next'
import { getSiteSettings, resolveSiteUrl } from '../lib/metadata'
import { shouldBlockSearchIndexing } from '../sanity/lib/preview'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSiteSettings()
  const baseUrl = resolveSiteUrl(settings)
  const noIndex = shouldBlockSearchIndexing() || settings?.seo?.noIndex === true

  return {
    rules: noIndex
      ? { userAgent: '*', disallow: ['/', '/proposals/'] }
      : { userAgent: '*', allow: '/', disallow: '/proposals/' },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
