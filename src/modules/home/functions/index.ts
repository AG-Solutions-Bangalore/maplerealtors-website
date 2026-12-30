export function wrapIndex(index: number, delta: number, length: number) {
  return (index + delta + length) % length
}

export function getSwipeDirection(startX: number, endX: number, threshold = 45) {
  const distance = startX - endX
  return Math.abs(distance) > threshold ? Math.sign(distance) : 0
}

export function getDetailPath(type: 'service' | 'gallery', slug: string) {
  const section = type === 'service' ? 'services' : 'projects'
  return `/${section}/${slug}/`
}

export function getShareUrl(network: string, url: string) {
  if (network === 'Facebook') return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
  if (network === 'LinkedIn') return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
  return undefined
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
