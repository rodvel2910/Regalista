export function parseRoute() {
  const rawHash = window.location.hash.replace(/^#/, '') || '/'
  const [pathPart, queryPart] = rawHash.split('?')
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`
  const segments = path.split('/').filter(Boolean)
  const query = new URLSearchParams(queryPart || '')

  if (segments.length === 0) {
    return { name: 'home', params: {}, query }
  }
  if (segments[0] === 'crear') {
    return { name: 'create', params: {}, query }
  }
  if (segments[0] === 'confirmacion' && segments[1]) {
    return { name: 'confirmation', params: { slug: decodeURIComponent(segments[1]) }, query }
  }
  if (segments[0] === 'l' && segments[1]) {
    return { name: 'shared', params: { slug: decodeURIComponent(segments[1]) }, query }
  }
  if (segments[0] === 'admin' && segments[1]) {
    return { name: 'admin', params: { slug: decodeURIComponent(segments[1]) }, query }
  }

  return { name: 'home', params: {}, query }
}

export function navigate(path) {
  const target = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else {
    window.location.hash = target
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function buildShareUrl(slug) {
  const origin = window.location.origin
  const pathname = window.location.pathname
  return `${origin}${pathname}#/l/${slug}`
}
