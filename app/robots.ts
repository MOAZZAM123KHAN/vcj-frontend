import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/_next/'],
      }
    ],
    sitemap: 'https://vcjjewellers.com/sitemap.xml',
    host: 'https://vcjjewellers.com',
  }
}
