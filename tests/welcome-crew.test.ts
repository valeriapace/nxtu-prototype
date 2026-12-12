import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mockData } from '../src/mock/mockData.ts'
import { demoClients } from '../src/services/profileStory.ts'
import { readRoute, screenPath } from '../src/services/routes.ts'
import { applyCrewFilter, crewFilters, crewMembers, crewSeed, postAsk, seededAsks, takeAsk } from '../src/services/welcomeCrew.ts'

const uids = mockData.people.map(person => person.uid)
const joined = (uid: string) => !!mockData.seededPreferences[uid]?.buddyVolunteer

test('Basecamp has its own route', () => {
  assert.equal(screenPath('basecamp'), '/basecamp')
  assert.deepEqual(readRoute('/nxtu-prototype/basecamp', '/nxtu-prototype/'), { kind: 'screen', screen: 'basecamp' })
})

test('the Welcome Crew is everyone with the switch on, never the viewer, with a role for each', () => {
  const crew = crewMembers(uids, joined, crewSeed, demoClients)
  assert.equal(crew.length, 8)
  assert.ok(crew.every(member => joined(member.uid)))
  assert.ok(!crewMembers(uids, joined, crewSeed, demoClients, 'demo-mateo').some(member => member.uid === 'demo-mateo'))
  assert.deepEqual(crewMembers(['demo-lucia'], () => true, {}, demoClients), [{ uid: 'demo-lucia', kind: 'guide' }], 'no seed means Guide')
})

test('a client that cannot be named on profiles shows as "a client" in the Crew too', () => {
  const beatriz = crewMembers(uids, joined, crewSeed, demoClients).find(member => member.uid === 'demo-beatriz')
  assert.equal(beatriz?.clientName, 'a client')
  const mateo = crewMembers(uids, joined, crewSeed, demoClients).find(member => member.uid === 'demo-mateo')
  assert.equal(mateo?.clientName, 'Lumen Bank')
})

test('Crew filters: All, Core team, one per client, Guides; each filter keeps only its people', () => {
  const crew = crewMembers(uids, joined, crewSeed, demoClients)
  assert.deepEqual(crewFilters(crew).map(filter => filter.label), ['All', 'Core team', 'Lumen Bank', 'Orbit Studios', 'Other clients', 'Guides'])
  assert.deepEqual(applyCrewFilter(crew, 'core').map(member => member.uid).sort(), ['demo-amara', 'demo-klara'])
  assert.deepEqual(applyCrewFilter(crew, 'client:Lumen Bank').map(member => member.uid).sort(), ['demo-lucas', 'demo-mateo'])
  assert.deepEqual(applyCrewFilter(crew, 'guide').map(member => member.uid).sort(), ['demo-nadia-benali', 'demo-samir'])
  assert.equal(applyCrewFilter(crew, 'all').length, crew.length)
  assert.deepEqual(crewFilters(applyCrewFilter(crew, 'guide')).map(filter => filter.label), ['All', 'Guides'], 'empty filters are hidden')
})

test('"What do you need?" posts a short ask; one Crew member takes it, once', () => {
  assert.deepEqual(postAsk([], 'demo-eugenia', '   ', '2026-12-12T10:00:00Z'), { ok: false, reason: 'empty' })
  assert.deepEqual(postAsk([], 'demo-eugenia', 'x'.repeat(281), '2026-12-12T10:00:00Z'), { ok: false, reason: 'long' })
  const posted = postAsk(seededAsks, 'demo-eugenia', ' Where do I find the PTO calendar? ', '2026-12-12T10:00:00Z')
  assert.ok(posted.ok)
  if (!posted.ok) return
  const ask = posted.asks[0]
  assert.equal(ask.text, 'Where do I find the PTO calendar?')
  assert.deepEqual(takeAsk(posted.asks, ask.id, 'demo-lucia', false), { ok: false, reason: 'not-crew' })
  assert.deepEqual(takeAsk(posted.asks, ask.id, 'demo-eugenia', true), { ok: false, reason: 'own' })
  const taken = takeAsk(posted.asks, ask.id, 'demo-mateo', true)
  assert.ok(taken.ok)
  if (!taken.ok) return
  assert.equal(taken.asks.find(row => row.id === ask.id)?.takenBy, 'demo-mateo')
  assert.deepEqual(takeAsk(taken.asks, ask.id, 'demo-klara', true), { ok: false, reason: 'taken' })
})
