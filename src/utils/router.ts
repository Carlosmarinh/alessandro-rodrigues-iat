export type AppRoute = 'home' | 'admin'

function getNormalizedBasePath(): string {
  const rawBase = import.meta.env.BASE_URL || '/'
  if (rawBase === './' || rawBase === '.') {
    return '/'
  }
  const withLeading = rawBase.startsWith('/') ? rawBase : `/${rawBase}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

export function resolveCurrentRoute(): AppRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '')
  const hash = window.location.hash.replace(/\/+$/, '')

  if (pathname.endsWith('/admin') || hash === '#/admin') {
    return 'admin'
  }

  return 'home'
}

export function buildRoutePath(route: AppRoute): string {
  const base = getNormalizedBasePath()
  if (route === 'admin') {
    return `${base}admin`
  }
  return base
}

export function navigateToRoute(route: AppRoute): void {
  const target = buildRoutePath(route)
  window.history.pushState({}, '', target)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
