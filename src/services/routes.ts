import type { Screen } from '../components/Navigation.tsx'

const screenPaths = {
  home: '/feed', hub: '/spaces', inbox: '/inbox', search: '/search',
  groups: '/groups', group: '/groups', calendar: '/calendar', admin: '/admin', achievements: '/achievements', refer: '/refer', items: '/items', itemLedger: '/items/ledger',
  recruitCandidates: '/recruiting/candidates', recruitReferrals: '/recruiting/referrals',
  welcome: '/welcome', wizard: '/welcome/newcomers', settings: '/settings', orders: '/orders', basecamp: '/basecamp', fit: '/fit',
} satisfies Record<Screen, string>

export type AppRoute =
  | { kind: 'entrance' | 'candidate' | 'people' | 'sandbox' | 'not-found' }
  | { kind: 'candidate-page'; page: 'ready' | 'inside' }
  | { kind: 'screen'; screen: Screen }
  | { kind: 'space' | 'profile' | 'post' | 'group'; id: string }

export const screenPath = (screen: Screen) => screenPaths[screen]
export const detailPath = (kind: 'space' | 'profile' | 'post' | 'group', id: string) => {
  const prefix = { space: '/spaces', profile: '/people', post: '/p', group: '/groups' }[kind]
  return `${prefix}/${encodeURIComponent(id)}`
}

function basePath(base: string) {
  return base.replace(/\/+$/, '')
}

export const appPath = (path: string, base: string) => `${basePath(base)}${path}`
export const postUrl = (origin: string, base: string, postId: string) => new URL(appPath(detailPath('post', postId), base), origin).href

export function readRoute(pathname: string, base: string): AppRoute {
  const root = basePath(base)
  if (pathname !== root && !pathname.startsWith(`${root}/`)) return { kind: 'not-found' }
  const path = pathname.slice(root.length).replace(/\/$/, '') || '/'
  switch (path) {
    case '/': return { kind: 'entrance' }
    case '/candidate': return { kind: 'candidate' }
    case '/candidate/ready': return { kind: 'candidate-page', page: 'ready' }
    case '/candidate/inside': return { kind: 'candidate-page', page: 'inside' }
    case '/recruiting': return { kind: 'screen', screen: 'recruitCandidates' }
    case '/people': return { kind: 'people' }
    case '/sandbox': return { kind: 'sandbox' }
  }
  if (/^\/admin\/(reports|people|clients|onboarding|items|spaces|banners|achievements)$/.test(path)) return { kind: 'screen', screen: 'admin' }
  for (const screen of Object.keys(screenPaths) as Screen[]) {
    if (screen !== 'group' && path === screenPaths[screen]) return { kind: 'screen', screen }
  }
  const match = /^\/(spaces|people|p|groups)\/([^/]+)$/.exec(path)
  if (match) {
    const kinds = { spaces: 'space', people: 'profile', p: 'post', groups: 'group' } as const
    try {
      const id = decodeURIComponent(match[2])
      if (id && id !== '.' && id !== '..') return { kind: kinds[match[1] as keyof typeof kinds], id }
    } catch { /* A malformed URL is not a valid detail route. */ }
  }
  return { kind: 'not-found' }
}
