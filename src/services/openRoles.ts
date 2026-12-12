import type { ProfileClient } from './profileStory.ts'

/**
 * Open roles shared by Your fit, Refer someone and (later) the candidate pages.
 * Fictional demo roles: the real list lives on jobs.x-team.com.
 */
export type Seniority = 'Mid' | 'Senior' | 'Staff'
export interface OpenRole {
  id: string; title: string; clientId: string; seniority: Seniority
  engagement: 'Full time' | 'Contract'; timeZones: string
  mustHave: string[]; niceToHave: string[]
}

export const openRoles: OpenRole[] = [
  { id: 'role-rn-lumen', title: 'Senior React Native Engineer', clientId: 'lumen', seniority: 'Senior', engagement: 'Full time', timeZones: 'LATAM time zones',
    mustHave: ['React Native', 'TypeScript', 'React', 'Mobile'], niceToHave: ['Testing', 'CI/CD'] },
  { id: 'role-fe-orbit', title: 'Frontend Engineer, Design Systems', clientId: 'orbit', seniority: 'Senior', engagement: 'Contract', timeZones: 'Europe overlap',
    mustHave: ['React', 'TypeScript', 'CSS', 'Design Systems'], niceToHave: ['Accessibility', 'Figma'] },
  { id: 'role-node-orbit', title: 'Node.js Engineer', clientId: 'orbit', seniority: 'Mid', engagement: 'Contract', timeZones: 'Europe overlap',
    mustHave: ['Node.js', 'TypeScript', 'APIs', 'PostgreSQL'], niceToHave: ['GraphQL', 'Docker'] },
  { id: 'role-data-northwind', title: 'Python Data Engineer', clientId: 'northwind', seniority: 'Senior', engagement: 'Full time', timeZones: 'Any time zone',
    mustHave: ['Python', 'SQL', 'dbt'], niceToHave: ['Snowflake', 'Airflow'] },
]

/** A client that can't be named on profiles stays unnamed here too. */
export const roleClientName = (role: OpenRole, clients: readonly ProfileClient[]) =>
  clients.find(client => client.id === role.clientId && client.allowed)?.name ?? 'A client'

const key = (text: string) => text.toLowerCase().replace(/[^a-z0-9+#]/g, '')
/** Close enough to count: "Postgres" is PostgreSQL, "APIs" is API. */
const aliases: Record<string, string> = { postgres: 'postgresql', api: 'apis', node: 'nodejs', reactnative: 'reactnative', js: 'javascript' }
const norm = (text: string) => aliases[key(text)] ?? key(text)

/** Does this person have the skill? Their Helps with tags count, and so does their role title ("Senior React Native Developer" has React Native). */
export function hasSkill(skill: string, skills: readonly string[], roleTitle = '') {
  const wanted = norm(skill)
  return skills.some(own => norm(own) === wanted) || key(roleTitle).includes(key(skill))
}

const levels: Seniority[] = ['Mid', 'Senior', 'Staff']
export function seniorityOf(roleTitle: string): Seniority {
  if (/staff|principal|lead|architect|manager/i.test(roleTitle)) return 'Staff'
  if (/senior|sr\b/i.test(roleTitle)) return 'Senior'
  return 'Mid'
}

export type FitBand = 'Strong fit' | 'Close' | 'Stretch'
export interface RoleFit {
  role: OpenRole; score: number; band: FitBand
  have: string[]; missing: string[]; niceHave: string[]
  level: 'match' | 'step-up' | 'below'
}

/** Must-haves weigh 80%, nice-to-haves 20%. A step up in seniority lowers the band by one. */
export function roleFit(role: OpenRole, skills: readonly string[], roleTitle: string): RoleFit {
  const have = role.mustHave.filter(skill => hasSkill(skill, skills, roleTitle))
  const missing = role.mustHave.filter(skill => !have.includes(skill))
  const niceHave = role.niceToHave.filter(skill => hasSkill(skill, skills, roleTitle))
  const score = Math.round(have.length / role.mustHave.length * 80 + (role.niceToHave.length ? niceHave.length / role.niceToHave.length * 20 : 20))
  const gap = levels.indexOf(role.seniority) - levels.indexOf(seniorityOf(roleTitle))
  const level = gap > 0 ? 'step-up' : gap < 0 ? 'below' : 'match'
  let band: FitBand = missing.length === 0 ? 'Strong fit' : missing.length <= 1 ? 'Close' : 'Stretch'
  if (level === 'step-up' && band !== 'Stretch') band = band === 'Strong fit' ? 'Close' : 'Stretch'
  return { role, score, band, have, missing, niceHave, level }
}

/** Best fit first. Roles below your level go last: they are open to you, but rarely what you want. */
export function fitsFor(roles: readonly OpenRole[], skills: readonly string[], roleTitle: string) {
  return roles.map(role => roleFit(role, skills, roleTitle))
    .sort((a, b) => Number(a.level === 'below') - Number(b.level === 'below') || b.score - a.score)
}

/** Who can help you close a gap: people whose Helps with has the skill, Welcome Crew first. */
export function helpersFor(skill: string, people: readonly { uid: string; helpsWith: string[]; roleTitle: string }[], crewUids: readonly string[], viewerUid: string) {
  return people.filter(person => person.uid !== viewerUid && hasSkill(skill, person.helpsWith))
    .sort((a, b) => Number(crewUids.includes(b.uid)) - Number(crewUids.includes(a.uid)))
}
