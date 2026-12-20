import type { StubRouteMeta } from '../types/navigation'

export const stubRoutes: Record<string, StubRouteMeta> = {}

export function resolveStubRoute(path: string): StubRouteMeta | undefined {
  const normalized =
    path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path
  return stubRoutes[normalized]
}
