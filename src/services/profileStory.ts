export interface StoryMoment { id: string; title: string; kind: string; date: string; description?: string; image?: string; landing?: boolean; manual?: boolean }
export interface ProfileChoices { helpsWith?: string[]; into?: string[]; clientId?: string; showClient?: boolean; cover?: string; photo?: string; highlightIds?: string[]; hiddenIds?: string[]; extra?: StoryMoment[] }
export interface ProfileClient { id: string; name: string; allowed: boolean; askedBy?: string; changedAt?: string }
export const demoClients: ProfileClient[] = [
  { id: 'riot', name: 'Riot Games', allowed: true }, { id: 'northwind', name: 'Northwind Health', allowed: false, askedBy:'demo-nadia' },
  // Fictional clients for the Welcome Crew in Basecamp.
  { id: 'lumen', name: 'Lumen Bank', allowed: true }, { id: 'orbit', name: 'Orbit Studios', allowed: true },
]

export function clientByline(choice: ProfileChoices | undefined, clients: readonly ProfileClient[]) {
  if (!choice?.showClient) return null
  return clients.find(client => client.id === choice.clientId && client.allowed)?.name ?? 'a client'
}

export const memberMonths = (start: string, at: number) => {
  const date = new Date(start), now = new Date(at)
  const months = (now.getUTCFullYear() - date.getUTCFullYear()) * 12 + now.getUTCMonth() - date.getUTCMonth()
  return Math.max(0, months - Number(now.getUTCDate() < date.getUTCDate()))
}
export const anniversaryDate = (start: string, year: number) => {
  const date = new Date(start)
  const target = date.getUTCFullYear() + year
  const day = Math.min(date.getUTCDate(), new Date(Date.UTC(target, date.getUTCMonth() + 1, 0)).getUTCDate())
  return new Date(Date.UTC(target, date.getUTCMonth(), day))
}

export function updateHighlights(current: readonly string[], id: string, replace?: string) {
  if (current.includes(id)) return current.filter(value => value !== id)
  if (current.length < 3) return [...current, id]
  return replace && current.includes(replace) ? current.map(value => value === replace ? id : value) : null
}

export const anniversaryMonthDay = (date: Date) => new Intl.DateTimeFormat('en-US', {month:'short',day:'numeric',timeZone:'UTC'}).format(date)
export const anniversaryMonthYear = (date: Date) => new Intl.DateTimeFormat('en-US', {month:'short',year:'numeric',timeZone:'UTC'}).format(date)
export const daysUntilAnniversary = (date:Date, now:number) => Math.max(0,Math.ceil((date.getTime() - now)/86_400_000))
export const anniversaryArt = (year:number) => [1,5,6,7].includes(year) ? `pin-anniversary-year-${year}-art` : undefined
