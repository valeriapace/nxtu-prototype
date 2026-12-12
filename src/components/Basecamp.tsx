import { useEffect, useState } from 'react'
import type { Person, Profile } from '../types'
import type { NewcomerStepState } from '../services/onboarding.ts'
import { applyCrewFilter, CREW_ASK_MAX, crewFilters, crewKindLabel, type CrewAsk, type CrewFilter, type CrewMember } from '../services/welcomeCrew.ts'
import Avatar from './Avatar'
import NewcomerCard from './NewcomerCard.tsx'
import PersonLink from './PersonLink.tsx'
import Sheet from './Sheet'
import WizardBox from './WizardBox.tsx'

const localTime = (zone?: string, at = new Date()) => {
  try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(at) } catch { return '' }
}
const awake = (zone?: string) => { const hour = Number(localTime(zone).slice(0, 2)); return hour >= 8 && hour < 20 }
const ago = (iso: string) => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(iso))

type Contact = { uid: string; mode: 'ask' | 'call'; opener: HTMLElement }

/**
 * Basecamp: where a newcomer lands before heading out to explore. First steps, their Wizard,
 * and the Welcome Crew, X-Teamers who raised their hand to help (core team, people on a client, guides).
 * Crew members see the open asks here and can take one.
 */
export default function Basecamp({ viewer, people, profiles, firstSteps, onFirstStep, wizard, wizardProfile, wizardBooked, onBookWizard, onMessageWizard,
  crew, inCrew, onJoinCrew, asks, onAsk, onTake, onNotice, onBack }: {
  viewer: Person; people: Person[]; profiles: Profile[]
  firstSteps: NewcomerStepState[] | null; onFirstStep(key: string, opener: HTMLElement): void
  wizard?: Person; wizardProfile?: Profile; wizardBooked: boolean; onBookWizard(opener: HTMLElement): void; onMessageWizard(): void
  crew: CrewMember[]; inCrew: boolean; onJoinCrew(): void
  asks: CrewAsk[]; onAsk(text: string): string | null; onTake(id: string): void
  onNotice(text: string): void; onBack(): void
}) {
  const [filter, setFilter] = useState<CrewFilter>('all')
  const [contact, setContact] = useState<Contact | null>(null)
  const [need, setNeed] = useState('')
  const [needError, setNeedError] = useState('')
  const [, tick] = useState(0)
  useEffect(() => { const timer = setInterval(() => tick(value => value + 1), 30_000); return () => clearInterval(timer) }, [])

  const person = (uid: string) => people.find(row => row.uid === uid)
  const profile = (uid: string) => profiles.find(row => row.uid === uid)
  const filters = crewFilters(crew)
  const activeFilter = filters.some(row => row.id === filter) ? filter : 'all'
  const shown = applyCrewFilter(crew, activeFilter)
  const newcomer = !!viewer.newcomer
  const myAsks = asks.filter(ask => ask.fromUid === viewer.uid)
  const openAsks = asks.filter(ask => ask.fromUid !== viewer.uid && (!ask.takenBy || ask.takenBy === viewer.uid))

  const sendNeed = () => {
    const error = onAsk(need)
    setNeedError(error ?? '')
    if (!error) setNeed('')
  }

  return <section className="basecamp" aria-labelledby="basecamp-title">
    <header className="basecamp-hero">
      <button type="button" className="directory-back fr-back" aria-label="Back to the Feed" onClick={onBack}>‹</button>
      <span className="ob-k">Basecamp</span>
      <h1 id="basecamp-title" className="basecamp-title">{newcomer ? 'Get your bearings' : 'Where newcomers land'}<span className="sheet-title-stop">.</span></h1>
      <p className="basecamp-lead">{newcomer
        ? 'Before you head out to explore: your first steps, your Wizard, and a crew of X-Teamers who want to help. Ask anything, jump on a call, or tell the Crew what you need.'
        : 'New X-Teamers start here. The Welcome Crew answers their questions, jumps on quick calls and picks up what they need, from the core team, from clients, or just as guides.'}</p>
    </header>

    <div className="basecamp-grid">
      <div className="basecamp-main">
        {newcomer && firstSteps && <NewcomerCard steps={firstSteps} onStep={onFirstStep} />}

        <section className="crew" aria-labelledby="crew-title">
          <div className="crew-head">
            <div><span className="ob-k">Welcome Crew · {crew.length}</span><h2 id="crew-title" className="crew-title">{newcomer ? 'Pick anyone' : 'The Crew'}</h2></div>
            {!newcomer && !inCrew && <button type="button" className="ob-btn pri sm" onClick={onJoinCrew}>Join the Welcome Crew</button>}
            {!newcomer && inCrew && <span className="crew-joined">You’re in the Crew</span>}
          </div>
          <p className="crew-lead">{newcomer ? 'Nobody is assigned to you. These people raised their hand to help: write, call or just say hi.' : 'X-Teamers who raised their hand to help newcomers. Nobody is assigned one to one: newcomers pick whoever fits.'}</p>
          <div role="group" aria-label="Filter the Welcome Crew" className="crew-filters no-scrollbar">
            {filters.map(row => <button key={row.id} type="button" aria-pressed={activeFilter === row.id} className={`crew-filter ${activeFilter === row.id ? 'is-active' : ''}`} onClick={() => setFilter(row.id)}>{row.label}</button>)}
          </div>
          <ul className="crew-list">
            {shown.map(member => {
              const who = person(member.uid), card = profile(member.uid)
              if (!who) return null
              const time = localTime(card?.timeZone)
              return <li key={member.uid} className="crew-card" data-kind={member.kind}>
                <div className="crew-card-top">
                  <PersonLink uid={who.uid} label={`View ${who.displayName}’s profile`}><Avatar uid={who.uid} name={who.displayName} size={48} className="crew-photo" /></PersonLink>
                  <div className="crew-card-copy">
                    <b><PersonLink uid={who.uid}>{who.displayName}</PersonLink></b>
                    <span>{card?.roleTitle}</span>
                    <span className="crew-card-meta">{[card?.city, time && `${time} there`].filter(Boolean).join(' · ')}{awake(card?.timeZone) && <i className="crew-awake">Awake</i>}</span>
                  </div>
                  <span className={`crew-tag crew-tag-${member.kind}`}>{member.kind === 'client' ? `@ ${member.clientName}` : crewKindLabel[member.kind]}</span>
                </div>
                {!!card?.helpsWith.length && <p className="crew-helps"><span>Ask me about</span> {card.helpsWith.join(', ')}</p>}
                <div className="crew-card-keys">
                  <button type="button" className="ob-btn pri sm" onClick={event => setContact({ uid: who.uid, mode: 'ask', opener: event.currentTarget })}>Ask me</button>
                  <button type="button" className="ob-btn gh sm" onClick={event => setContact({ uid: who.uid, mode: 'call', opener: event.currentTarget })}>Quick call</button>
                </div>
              </li>
            })}
          </ul>
          {!shown.length && <p className="crew-empty">Nobody here yet. Try another filter.</p>}
        </section>
      </div>

      <aside className="basecamp-side" aria-label="Help in Basecamp">
        {newcomer && wizard && <WizardBox wizard={wizard} profile={wizardProfile} booked={wizardBooked} onBook={onBookWizard} onMessage={onMessageWizard} />}

        {newcomer ? <section className="need-box" aria-labelledby="need-title">
          <span className="ob-k">Tell the Crew</span>
          <h2 id="need-title" className="need-title">What do you need?</h2>
          <p className="need-lead">Everyone in the Crew sees it. The first person who can help picks it up.</p>
          <label className="sr-only" htmlFor="need-text">What do you need?</label>
          <textarea id="need-text" className="ob-textarea need-text" maxLength={CREW_ASK_MAX} placeholder="e.g. Who can show me how code reviews work on Lumen Bank?" value={need}
            aria-invalid={!!needError} aria-describedby={needError ? 'need-error' : undefined} onChange={event => { setNeed(event.target.value); setNeedError('') }} />
          <div className="need-foot"><span>{need.trim().length}/{CREW_ASK_MAX}</span><button type="button" className="ob-btn pri sm" disabled={!need.trim()} onClick={sendNeed}>Send to the Crew</button></div>
          {needError && <p id="need-error" role="alert" className="need-error">{needError}</p>}
          {!!myAsks.length && <ul className="ask-list" aria-label="Your asks">{myAsks.map(ask => {
            const taker = ask.takenBy ? person(ask.takenBy) : undefined
            return <li key={ask.id} className="ask-row"><p>{ask.text}</p><span className={`ask-state ${taker ? 'is-taken' : ''}`}>{taker ? `${taker.displayName.split(' ')[0]} is on it` : 'Waiting for someone'} · {ago(ask.postedAt)}</span></li>
          })}</ul>}
        </section>
        : <section className="need-box" aria-labelledby="asks-title">
          <span className="ob-k">From newcomers</span>
          <h2 id="asks-title" className="need-title">Open asks</h2>
          {!inCrew && <p className="need-lead">Join the Welcome Crew to pick these up.</p>}
          {openAsks.length ? <ul className="ask-list">{openAsks.map(ask => {
            const from = person(ask.fromUid)
            return <li key={ask.id} className="ask-row">
              <div className="ask-from">{from && <Avatar uid={from.uid} name={from.displayName} size={28} />}<b>{from?.displayName ?? 'A newcomer'}</b><span>{ago(ask.postedAt)}</span></div>
              <p>{ask.text}</p>
              {ask.takenBy === viewer.uid ? <span className="ask-state is-taken">You’re on it</span>
                : <button type="button" className="ob-btn gh sm" disabled={!inCrew} onClick={() => onTake(ask.id)}>I’ll take it</button>}
            </li>
          })}</ul> : <p className="need-lead">No open asks right now.</p>}
        </section>}
      </aside>
    </div>

    {contact && <ContactSheet contact={contact} person={person(contact.uid)} profile={profile(contact.uid)} onClose={() => setContact(null)}
      onDone={text => { setContact(null); onNotice(text) }} />}
  </section>
}

function ContactSheet({ contact, person, profile, onClose, onDone }: { contact: Contact; person?: Person; profile?: Profile; onClose(): void; onDone(text: string): void }) {
  const [text, setText] = useState('')
  const name = person?.displayName.split(' ')[0] ?? 'them'
  const time = localTime(profile?.timeZone)
  const up = awake(profile?.timeZone)
  return <Sheet title={contact.mode === 'ask' ? `Ask ${name}` : `Quick call with ${name}`} returnFocus={contact.opener} onClose={onClose}>
    {contact.mode === 'ask' ? <div className="contact-sheet">
      <p className="contact-lead">Your message goes to {name} on Slack. No question is too small.</p>
      <label className="sr-only" htmlFor="contact-text">Your question</label>
      <textarea id="contact-text" className="ob-textarea" maxLength={CREW_ASK_MAX} placeholder={`Hi ${name}! I’m new and wondering…`} value={text} onChange={event => setText(event.target.value)} />
      <button type="button" className="ob-btn pri contact-send" disabled={!text.trim()} onClick={() => onDone(`Sent to ${name} on Slack (simulated). Nothing was sent.`)}>Send</button>
    </div> : <div className="contact-sheet">
      <p className="contact-lead">It’s {time} for {name}{profile?.city ? ` in ${profile.city}` : ''}. A Slack huddle, 15 minutes, no prep.</p>
      <div className="contact-options">
        {up && <button type="button" className="ob-btn pri" onClick={() => onDone(`Huddle request sent to ${name} (simulated). Nothing was sent.`)}>Huddle now</button>}
        <button type="button" className={`ob-btn ${up ? 'gh' : 'pri'}`} onClick={() => onDone(`Asked ${name} for a call later today (simulated). Nothing was sent.`)}>Later today</button>
        <button type="button" className="ob-btn gh" onClick={() => onDone(`Asked ${name} for a call tomorrow (simulated). Nothing was sent.`)}>Tomorrow</button>
      </div>
      {!up && <p className="contact-hint">{name} is probably offline now, so they’ll answer when their day starts.</p>}
    </div>}
  </Sheet>
}
