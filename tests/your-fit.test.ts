import { test } from 'node:test'
import assert from 'node:assert/strict'
import { demoClients } from '../src/services/profileStory.ts'
import { readRoute, screenPath } from '../src/services/routes.ts'
import { fitsFor, hasSkill, helpersFor, openRoles, roleClientName, roleFit, seniorityOf } from '../src/services/openRoles.ts'

const rn = openRoles.find(role => role.id === 'role-rn-lumen')!
const lucia = { skills: ['TypeScript', 'React'], title: 'Senior React Native Developer' }

test('Your fit has its own route', () => {
  assert.equal(screenPath('fit'), '/fit')
  assert.deepEqual(readRoute('/nxtu-prototype/fit', '/nxtu-prototype/'), { kind: 'screen', screen: 'fit' })
})

test('skills count from Helps with and from the role title, with common aliases', () => {
  assert.ok(hasSkill('React Native', lucia.skills, lucia.title), 'the role title counts')
  assert.ok(hasSkill('PostgreSQL', ['Postgres']))
  assert.ok(hasSkill('Node.js', ['nodejs']))
  assert.ok(!hasSkill('Mobile', lucia.skills, lucia.title))
})

test('fit: must-haves weigh 80, nice-to-haves 20; one missing must-have is Close', () => {
  const fit = roleFit(rn, lucia.skills, lucia.title)
  assert.deepEqual(fit.have, ['React Native', 'TypeScript', 'React'])
  assert.deepEqual(fit.missing, ['Mobile'])
  assert.equal(fit.score, 60)
  assert.equal(fit.band, 'Close')
  const full = roleFit(rn, [...lucia.skills, 'Mobile', 'Testing', 'CI/CD'], lucia.title)
  assert.equal(full.score, 100)
  assert.equal(full.band, 'Strong fit')
})

test('a step up in seniority lowers the band; roles below your level go last', () => {
  assert.equal(seniorityOf('Staff Backend Engineer'), 'Staff')
  assert.equal(seniorityOf('Frontend Engineer'), 'Mid')
  const step = roleFit(rn, [...lucia.skills, 'Mobile'], 'React Native Developer')
  assert.equal(step.level, 'step-up')
  assert.equal(step.band, 'Close', 'all must-haves, but a step up')
  const order = fitsFor(openRoles, lucia.skills, lucia.title)
  assert.equal(order[0].role.id, 'role-rn-lumen')
  assert.equal(order.at(-1)?.level, 'below')
})

test('a client that cannot be named stays unnamed; helpers come from Helps with, Crew first', () => {
  assert.equal(roleClientName(openRoles.find(role => role.clientId === 'northwind')!, demoClients), 'A client')
  assert.equal(roleClientName(rn, demoClients), 'Lumen Bank')
  const people = [
    { uid: 'a', helpsWith: ['Mobile'], roleTitle: '' },
    { uid: 'b', helpsWith: ['Mobile'], roleTitle: '' },
    { uid: 'me', helpsWith: ['Mobile'], roleTitle: '' },
  ]
  assert.deepEqual(helpersFor('Mobile', people, ['b'], 'me').map(person => person.uid), ['b', 'a'])
})
