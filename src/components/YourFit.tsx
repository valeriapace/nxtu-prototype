import type { Person, Profile } from '../types'
import type { ProfileClient } from '../services/profileStory.ts'
import { fitsFor, helpersFor, openRoles, roleClientName, seniorityOf, type RoleFit } from '../services/openRoles.ts'
import Avatar from './Avatar'
import { CheckIcon } from './icons.tsx'

const MAX_SKILLS = 12
const levelCopy: Record<RoleFit['level'], string> = { match: 'Your level', 'step-up': 'A step up', below: 'Below your level' }

/**
 * Your fit: open roles ranked by how well your skills match, what you're missing for each,
 * and who or what helps you close the gap. "I'm interested" tells recruiting, so more
 * X-Teamers are ready per vacancy.
 */
export default function YourFit({ viewer, profile, people, profiles, clients, crewUids, interested, onInterested, onAddSkill, onLearn, onHelper, onBack }: {
  viewer: Person; profile?: Profile; people: Person[]; profiles: Profile[]; clients: readonly ProfileClient[]; crewUids: string[]
  interested: string[]; onInterested(roleId: string): void; onAddSkill(skill: string): void
  onLearn(skill: string, opener: HTMLElement): void; onHelper(uid: string, opener: HTMLElement): void; onBack(): void
}) {
  const skills = profile?.helpsWith ?? []
  const title = profile?.roleTitle ?? ''
  const fits = fitsFor(openRoles, skills, title)
  const full = skills.length >= MAX_SKILLS
  const name = (uid: string) => people.find(person => person.uid === uid)?.displayName ?? 'Someone'

  return <section className="fit-page" aria-labelledby="fit-title">
    <header className="basecamp-hero fit-hero">
      <button type="button" className="directory-back fr-back" aria-label="Back to the Feed" onClick={onBack}>‹</button>
      <span className="ob-k">Your fit</span>
      <h1 id="fit-title" className="basecamp-title">Grow toward your next role<span className="sheet-title-stop">.</span></h1>
      <p className="basecamp-lead">Open roles ranked by how well your skills match. For each one, see what you’re missing and who can help you get there. Say you’re interested and recruiting knows you’re ready.</p>
    </header>

    <section className="need-box fit-skills" aria-labelledby="fit-skills-title">
      <span className="ob-k">From your card · {seniorityOf(title)} level</span>
      <h2 id="fit-skills-title" className="need-title">Your skills</h2>
      <ul className="fit-chips" aria-label="Your skills">{skills.map(skill => <li key={skill} className="fit-chip is-have">{skill}</li>)}</ul>
      <p className="need-lead">These come from Helps with on your card{title ? ` and your role, ${title}` : ''}. Add what you already know and the matches update.</p>
    </section>

    <ul className="fit-list" aria-label="Open roles by fit">
      {fits.map(fit => {
        const { role } = fit
        const on = interested.includes(role.id)
        return <li key={role.id} className="fit-card" data-band={fit.band}>
          <div className="fit-card-top">
            <div className="min-w-0">
              <span className="crew-tag crew-tag-client">@ {roleClientName(role, clients)}</span>
              <h3 className="fit-role">{role.title}</h3>
              <p className="fit-meta">{role.seniority} · {levelCopy[fit.level]} · {role.engagement} · {role.timeZones}</p>
            </div>
            <div className="fit-score" aria-label={`${fit.band}, ${fit.score} out of 100`}><b>{fit.score}</b><span>{fit.band}</span></div>
          </div>
          <div className="fit-bar" aria-hidden="true"><i style={{ width: `${fit.score}%` }} /></div>
          <p className="fit-count">{fit.have.length} of {role.mustHave.length} must-haves{role.niceToHave.length ? ` · ${fit.niceHave.length} of ${role.niceToHave.length} nice-to-haves` : ''}</p>
          <ul className="fit-chips" aria-label="Must-haves">{role.mustHave.map(skill => {
            const have = fit.have.includes(skill)
            return <li key={skill} className={`fit-chip ${have ? 'is-have' : 'is-missing'}`}>{have && <CheckIcon size={12} />}{skill}<span className="sr-only">{have ? ', you have it' : ', missing'}</span></li>
          })}</ul>

          {!!fit.missing.length && <div className="fit-gap">
            <span className="ob-k">Close the gap</span>
            {fit.missing.slice(0, 2).map(skill => {
              const helper = helpersFor(skill, profiles, crewUids, viewer.uid)[0]
              return <div key={skill} className="fit-gap-row">
                <b>{skill}</b>
                <div className="fit-gap-keys">
                  <button type="button" className="fit-link" onClick={event => onLearn(skill, event.currentTarget)}>Learn it in X-Academy</button>
                  {helper && <button type="button" className="fit-link fit-helper" onClick={event => onHelper(helper.uid, event.currentTarget)}>
                    <Avatar uid={helper.uid} name={name(helper.uid)} size={20} />Ask {name(helper.uid).split(' ')[0]}{crewUids.includes(helper.uid) ? ' · Crew' : ''}</button>}
                  <button type="button" className="fit-link" disabled={full} onClick={() => onAddSkill(skill)}>I already know it</button>
                </div>
              </div>
            })}
          </div>}

          <div className="fit-keys">
            <button type="button" aria-pressed={on} className={`ob-btn sm ${on ? 'gh fit-on' : 'pri'}`} onClick={() => onInterested(role.id)}>{on ? <><CheckIcon size={14} />Recruiting knows</> : 'I’m interested'}</button>
          </div>
        </li>
      })}
    </ul>
    <p className="fit-note">Demo roles. Your matches are only visible to you. Saying you’re interested tells recruiting (simulated); nothing is sent to a client.</p>
  </section>
}
