import type { ProfileClient } from './profileStory.ts'

/**
 * Welcome Crew: X-Teamers who raised their hand to help newcomers in Basecamp.
 * Nobody is assigned one to one. A newcomer picks anyone from the Crew: core team,
 * people on a client, or guides who help in general. The Wizard (People & Culture)
 * stays the official contact; the Crew is peers.
 */
export type CrewKind = 'core' | 'client' | 'guide'
export interface CrewRole { kind: CrewKind; clientId?: string }
export interface CrewMember { uid: string; kind: CrewKind; clientName?: string }
export type CrewFilter = 'all' | 'core' | 'guide' | `client:${string}`

/** How the seeded volunteers help. Anyone who turns the Settings switch on without a seed joins as a guide. */
export const crewSeed: Record<string, CrewRole> = {
  'demo-klara': { kind: 'core' },
  'demo-amara': { kind: 'core' },
  'demo-mateo': { kind: 'client', clientId: 'lumen' },
  'demo-lucas': { kind: 'client', clientId: 'lumen' },
  'demo-diego-morales': { kind: 'client', clientId: 'orbit' },
  'demo-beatriz': { kind: 'client', clientId: 'northwind' },
  'demo-nadia-benali': { kind: 'guide' },
  'demo-samir': { kind: 'guide' },
}

export const crewKindLabel: Record<CrewKind, string> = { core: 'Core team', client: 'On a client', guide: 'Guide' }

/** Client names follow the same rule as profiles: a client that can't be named shows as "a client". */
export function crewClientName(clientId: string | undefined, clients: readonly ProfileClient[]) {
  return clients.find(client => client.id === clientId && client.allowed)?.name ?? 'a client'
}

/** Everyone whose Welcome Crew switch is on, in the order given, never the viewer themselves. */
export function crewMembers(uids: readonly string[], joined: (uid: string) => boolean, roles: Record<string, CrewRole>, clients: readonly ProfileClient[], viewerUid?: string): CrewMember[] {
  return uids.filter(uid => uid !== viewerUid && joined(uid)).map(uid => {
    const role = roles[uid] ?? { kind: 'guide' as const }
    return role.kind === 'client' ? { uid, kind: 'client', clientName: crewClientName(role.clientId, clients) } : { uid, kind: role.kind }
  })
}

/** Filter chips: All, Core team, one per client in the Crew, then Guides. */
export function crewFilters(crew: readonly CrewMember[]): { id: CrewFilter; label: string }[] {
  const clientNames = [...new Set(crew.flatMap(member => member.kind === 'client' && member.clientName ? [member.clientName] : []))]
    .sort((a, b) => Number(a === 'a client') - Number(b === 'a client') || a.localeCompare(b))
  const filters: { id: CrewFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'core', label: 'Core team' },
    ...clientNames.map(name => ({ id: `client:${name}` as CrewFilter, label: name === 'a client' ? 'Other clients' : name })),
    { id: 'guide', label: 'Guides' },
  ]
  return filters.filter(filter => filter.id === 'all' || applyCrewFilter(crew, filter.id).length > 0)
}

export function applyCrewFilter(crew: readonly CrewMember[], filter: CrewFilter) {
  if (filter === 'all') return [...crew]
  if (filter.startsWith('client:')) return crew.filter(member => member.kind === 'client' && member.clientName === filter.slice(7))
  return crew.filter(member => member.kind === filter)
}

/** "What do you need?": a short open ask the whole Crew sees. Anyone in the Crew can take it. */
export interface CrewAsk { id: string; fromUid: string; text: string; postedAt: string; takenBy?: string }
export const CREW_ASK_MAX = 280

export function postAsk(asks: readonly CrewAsk[], fromUid: string, text: string, at: string): { ok: true; asks: CrewAsk[] } | { ok: false; reason: 'empty' | 'long' } {
  const clean = text.trim()
  if (!clean) return { ok: false, reason: 'empty' }
  if (clean.length > CREW_ASK_MAX) return { ok: false, reason: 'long' }
  return { ok: true, asks: [{ id: `ask-${fromUid}-${asks.length + 1}`, fromUid, text: clean, postedAt: at }, ...asks] }
}

/** Only someone else in the Crew can take an ask, and only while nobody has. */
export function takeAsk(asks: readonly CrewAsk[], id: string, uid: string, inCrew: boolean): { ok: true; asks: CrewAsk[] } | { ok: false; reason: 'not-crew' | 'own' | 'taken' | 'missing' } {
  const ask = asks.find(row => row.id === id)
  if (!ask) return { ok: false, reason: 'missing' }
  if (!inCrew) return { ok: false, reason: 'not-crew' }
  if (ask.fromUid === uid) return { ok: false, reason: 'own' }
  if (ask.takenBy) return { ok: false, reason: 'taken' }
  return { ok: true, asks: asks.map(row => row.id === id ? { ...row, takenBy: uid } : row) }
}

/** Seeded so the Crew view has something to take: another fictional newcomer asked yesterday. */
export const seededAsks: CrewAsk[] = [
  { id: 'ask-seed-1', fromUid: 'demo-eugenia', text: 'How do people usually set up their first week with a new client? Any checklist?', postedAt: '2026-12-02T09:10:00Z' },
]
