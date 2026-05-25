import { unstable_noStore as noStore } from 'next/cache'
import { defaultContent } from '../defaultContent'

export async function getContent() {
  noStore()
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return defaultContent
    const { list, download } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: 'yard-loop-cms.json', token: process.env.BLOB_READ_WRITE_TOKEN })
    if (!blobs?.length) return defaultContent
    const res = await download(blobs[0].url, { token: process.env.BLOB_READ_WRITE_TOKEN })
    const saved = await res.json()
    return { ...defaultContent, ...saved }
  } catch {
    return defaultContent
  }
}

export function isVisible(c, key) {
  const pages = c?.pages || {}
  return pages[key]?.state !== 'hidden' && pages[key]?.enabled !== false
}

export function publicPages(c) {
  const labels = { services:'Services', howItWorks:'How It Works', pricing:'Pricing', estimate:'Estimator', gallery:'Gallery', legal:'Legal', packages:'Packages', referrals:'Referrals', customer:'Customer Portal', contractor:'Contractor Portal' }
  const hrefs = { services:'/services', howItWorks:'/how-it-works', pricing:'/pricing', estimate:'/estimate', gallery:'/gallery', legal:'/legal', packages:'/packages', referrals:'/referrals', customer:'/customer', contractor:'/contractor' }
  return Object.keys(labels).filter(k => isVisible(c,k) && (c.pages?.[k]?.showInNav !== false)).map(k => ({ key:k, label: labels[k], href: hrefs[k] }))
}

export function styleVars(c) {
  const b = c.brand || defaultContent.brand
  return { '--navy':b.primary, '--green':b.green, '--lime':b.lime, '--gold':b.gold, '--cream':b.cream, '--ink':b.ink, '--fontHeading': b.headingFont || 'Outfit', '--fontBody': b.bodyFont || 'DM Sans' }
}
