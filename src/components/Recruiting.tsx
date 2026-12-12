import { openRoles } from '../services/openRoles.ts'
import { useState } from 'react'
import type { Person } from '../types'
import { candidateStages, referralStages, recruitingCandidates, referralsFor,
  type addCandidate, type CandidateAction, type CandidateRecord, type RecruitingState, type ReferralStage, type submitReferral } from '../services/recruiting'
import { canManageRecruiting } from '../services/permissions'
import Sheet from './Sheet'
import ReleaseImage from './ReleaseImage'
import { CheckIcon, FlagIcon, PeopleIcon, StarIcon } from './icons'
import Avatar from './Avatar'
import ProgressMeter from './ProgressMeter'
import { StaffTable, StaffRow } from './StaffTable'

type Input<T extends (...args: never[]) => unknown> = Parameters<T>[2]
const date = (at: string) => new Intl.DateTimeFormat('en',{month:'short',day:'numeric',year:'numeric'}).format(new Date(at))
const demoRoles = openRoles.map(role => [role.title, `${role.engagement} · ${role.timeZones}`] as const)
const stageCopy: Record<ReferralStage,string> = {
  Sent:'Recruiting has your referral.', Talking:'Recruiting is in touch.', Interviewing:'They’re meeting the team.', Hired:'They’re joining X-Team.', 'Not this time':'This application has closed.',
}

const stageTone = (stage:string) => stage === 'Hired' ? 'ok' : ['Talking','Interviewing','Signed in'].includes(stage) ? 'pu' : ['Sent','Email sent · not in yet'].includes(stage) ? 'gold' : ''

export function Refer({ state, viewer, onSend, onBack }: { state: RecruitingState; viewer: Person; onBack():void; onSend(input: Input<typeof submitReferral>): string | null }) {
  const [form,setForm] = useState<{ role:string; opener:HTMLElement } | null>(null)
  const [consent,setConsent] = useState(false)
  const [name,setName] = useState('')
  const [error,setError] = useState('')
  const [rules,setRules] = useState<HTMLElement | null>(null)
  const open = (role: string, opener: HTMLElement) => { setConsent(false);setName('');setError('');setForm({role,opener}) }
  const rows = referralsFor(state,viewer)
  return <section className="release-layout refer-page"><div><div className="release-heading"><button className="fr-back fr-phone-back" aria-label="Back from Refer someone" onClick={onBack}>‹</button><h1>Refer someone</h1></div>
    <p className="mt-2 text-sm text-muted">Know a great developer? Send them our way. Recruiting takes it from there and keeps you posted.</p></div>
    <section className="release-card referral-bonus"><p><strong>Referral bonus</strong> if they’re hired. Amount and rules: [set by recruiting].</p>
      <button type="button" className="release-link" onClick={e => setRules(e.currentTarget)}>Read the rules</button></section>
    <section className="release-group"><header><h2>Open roles</h2><a className="release-link" href="https://jobs.x-team.com/">All on jobs.x-team.com</a></header>
      <ul className="release-list">{demoRoles.map(([role,meta]) => <li className="release-card achievement-row" key={role}><div><strong>{role}</strong><p>{meta} · demo role</p></div>
        <button type="button" className="fr-btn pri sm" onClick={e => open(role,e.currentTarget)}>Refer</button></li>)}</ul>
      <button type="button" className="fr-btn gh w-full mt-2" onClick={e => open('',e.currentTarget)}>Not sure which role? Refer anyway</button>
    </section>
    <section className="release-group"><header><h2>Your referrals</h2></header>
      {rows.length ? <ul className="release-list">{rows.map(row => <li className="release-card referral-progress" key={row.id}><header><strong>{row.name}</strong><span className={`release-tag ${stageTone(row.stage)}`}>{row.stage}</span></header><ProgressMeter label={row.stage} value={referralStages.indexOf(row.stage)+1} max={referralStages.length}/><p>{stageCopy[row.stage]}</p></li>)}</ul>
        : <p className="release-card release-empty">The people you refer and their stages will show up here.</p>}
    </section>
    {rules && <Sheet title="Referral bonus" returnFocus={rules} onClose={() => setRules(null)}><p>Recruiting will set the amount and publish the rules.</p></Sheet>}
    {form && <Sheet className="release-sheet referral-sheet" title="Refer someone" returnFocus={form.opener} onClose={() => setForm(null)}><form className="release-form" onSubmit={e => {
      e.preventDefault(); const data = new FormData(e.currentTarget)
      const result = onSend({name,email:String(data.get('email')),role:String(data.get('role')),url:String(data.get('url')),note:String(data.get('note')),consent})
      setError(result ?? '');if (!result) setForm(null)
    }}>
      <label>For<select name="role" className="release-field" defaultValue={form.role}><option value="">Any suitable role</option>{demoRoles.map(([title]) => <option key={title}>{title}</option>)}</select></label>
      <label>Their name<input className="release-field" required maxLength={80} value={name} onChange={e => {setName(e.target.value);setConsent(false)}}/></label>
      <label>Their email<input className="release-field" name="email" type="email" required maxLength={254} onChange={() => setConsent(false)}/></label>
      <label>LinkedIn or GitHub (optional)<input className="release-field" name="url" type="url"/></label>
      <label>How do you know them?<textarea className="release-field" name="note" required maxLength={1000}/></label>
      <label><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}/> {name ? name + ' knows I’m referring them and is' : 'They know I’m referring them and are'} happy for X-Team recruiting to email them.</label>
      <p className="text-xs text-muted">Recruiting only uses this to contact {name || 'them'} about X-Team.</p>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="tactile-purple" disabled={!consent} data-disabled-reason="Confirm they agreed to be contacted.">Send referral</button>
    </form></Sheet>}
  </section>
}

export function Recruiting({ state, viewer, people, screen, onScreen, onAdd, onUpdate, onReferral, demoLink, onLink, onBack }: {
  state: RecruitingState; viewer: Person; people: Person[]; screen: 'candidates'|'referrals'; onScreen(screen:'candidates'|'referrals'):void
  onAdd(fields: Input<typeof addCandidate>):string|null; onUpdate(uid:string,action:CandidateAction):string|null
  onReferral(id:string,stage:ReferralStage):string|null; demoLink(uid:string): string | undefined; onLink(path:string):void; onBack():void
}) {
  const [query,setQuery] = useState('')
  const [filter,setFilter] = useState('Active')
  const [selected,setSelected] = useState('')
  const [memberUid,setMemberUid] = useState('')
  const [form,setForm] = useState<{ opener:HTMLElement; prefill?: Input<typeof addCandidate> } | null>(null)
  const [error,setError] = useState('')
  if (!canManageRecruiting(viewer)) return null
  const candidates = recruitingCandidates(state,viewer)
  const active = (candidate: CandidateRecord) => !candidate.ended && Date.parse(candidate.endsAt) > Date.now()
  const status = (candidate: CandidateRecord) => candidate.hired ? 'Hired' : !active(candidate) ? 'Access ended' : candidate.signedIn ? 'Signed in' : 'Email sent · not in yet'
    const filters = screen === 'candidates' ? ['Active','Hired','Ended'] : ['Open','Hired','Closed']
  const selectedFilter = filters.includes(filter) ? filter : filters[0]
  const names = (uid: string) => people.find(person => person.uid === uid)?.displayName ?? 'X-Team Recruiting'
  const shownCandidates = candidates.filter(row => (row.hired ? 'Hired' : active(row) ? 'Active' : 'Ended') === selectedFilter &&
    (row.name + ' ' + row.email).toLowerCase().includes(query.toLowerCase()))
  const shownReferrals = state.referrals.filter(row => (row.stage === 'Hired' ? 'Hired' : row.stage === 'Not this time' ? 'Closed' : 'Open') === selectedFilter)
  const candidate = shownCandidates.find(row => row.uid === selected) ?? shownCandidates[0]
  const referral = shownReferrals.find(row => row.id === selected) ?? shownReferrals[0]
  const choose = (id: string) => { setSelected(id); setError('') }
  return <div className="staff-frame recruiting-frame">
    <nav className="staff-nav" aria-label="Recruiting"><button type="button" onClick={onBack}>‹ Back to NXTU</button>
      <button type="button" aria-current={screen === 'candidates' ? 'page' : undefined} onClick={() => {setSelected('');onScreen('candidates')}}><PeopleIcon size={16}/>Candidates</button>
      <button type="button" aria-current={screen === 'referrals' ? 'page' : undefined} onClick={() => {setSelected('');onScreen('referrals')}}><FlagIcon size={16}/>Referrals <span className="staff-nav-count">{state.referrals.filter(row => row.stage !== 'Not this time' && row.stage !== 'Hired').length}</span></button>
      <p className="staff-nav-note">Recruiters and admins see this page.</p>
    </nav>
    <section className="release-layout admin-workspace"><div className="release-heading"><h1>{screen === 'candidates' ? 'Candidates' : 'Referrals'}</h1>
    <span className="release-tag pu">Fictional people</span>{screen === 'candidates' && <button type="button" className="fr-btn pri sm ml-auto" onClick={e => {setForm({opener:e.currentTarget});setError('')}}>Add a candidate</button>}</div>
    <p className="text-sm text-muted">{screen === 'candidates' ? 'Add someone’s email and they get their own pages for the hiring process.' : 'The referrer sees the stage you set here.'}</p>
    <div className="release-tabs" aria-label="Filter">{filters.map(value => <button type="button" key={value} aria-pressed={selectedFilter === value} onClick={() => {setSelected('');setFilter(value)}}>{value}</button>)}
      {screen === 'candidates' && <input className="release-field fr-filter-search" aria-label="Find a candidate" placeholder="Find a candidate" value={query} onChange={e => setQuery(e.target.value)}/>}
    </div>
    <div className="release-columns staff-columns"><div>
      {screen === 'candidates' ? <StaffTable headings={['Candidate','Applied for','Added by','Status','Access']}>
        {shownCandidates.map(row => <StaffRow key={row.uid} selected={candidate?.uid === row.uid} onSelect={() => choose(row.uid)}
          cells={[<><strong>{row.name}</strong><small>{row.email}</small></>, row.role || 'Any role', names(row.recruiterUid),
            <span className={`release-tag ${stageTone(status(row))}`}>{status(row)}</span>, date(row.endsAt)]}/>)}
      </StaffTable> : <StaffTable headings={['Referred','For','Referred by','Stage','Sent']}>
        {shownReferrals.map(row => <StaffRow key={row.id} selected={referral?.id === row.id} onSelect={() => choose(row.id)}
          cells={[<><strong>{row.name}</strong><small>{row.email}</small></>, row.role || 'Any role',
            <span className="staff-name"><Avatar uid={row.referrerUid} name={names(row.referrerUid)} size={22}/>{names(row.referrerUid)}</span>,
            <span className={`release-tag ${stageTone(row.stage)}`}>{row.stage === 'Sent' ? 'New' : row.stage}</span>, date(row.at)]}/>)}
      </StaffTable>}
      {!(screen === 'candidates' ? shownCandidates.length : shownReferrals.length) && <p className="release-card release-empty" role="status">Entries matching this filter will show up here.</p>}
    </div><aside className="release-aside">
      {candidate && screen === 'candidates' && <section className="release-card"><h2>{candidate.name}</h2><p>{candidate.email}</p><p>Access until {date(candidate.endsAt)}</p>
        {!candidate.hired && <><form key={candidate.uid} className="release-form" onSubmit={e => {
          e.preventDefault();const fields = new FormData(e.currentTarget);const title = String(fields.get('title')).trim();const time = String(fields.get('time'))
          if (title && !time) {setError('Choose a date and time for the next step.');return}
          setError(onUpdate(candidate.uid,{kind:'edit', stage:fields.get('stage') as CandidateRecord['stage'], nextStep:title ? { title, startsAt:new Date(time).toISOString(), duration:Number(fields.get('length')), with:String(fields.get('with')).trim() } : undefined}) ?? '')
        }}>
          <label>Stage<select name="stage" className="release-field" defaultValue={candidate.stage}>{candidateStages.map(stage => <option key={stage}>{stage}</option>)}</select></label>
          <label>Next step<input name="title" className="release-field" defaultValue={candidate.nextStep?.title}/></label>
          <label>Local date and time<input name="time" type="datetime-local" className="release-field" defaultValue={candidate.nextStep && new Date(Date.parse(candidate.nextStep.startsAt) - new Date(candidate.nextStep.startsAt).getTimezoneOffset()*60_000).toISOString().slice(0,16)}/></label>
          <label>Minutes<input name="length" type="number" min="1" className="release-field" defaultValue={candidate.nextStep?.duration ?? 60}/></label>
          <label>With<input name="with" className="release-field" defaultValue={candidate.nextStep?.with}/></label>
          <button type="submit" className="tactile-purple">Save next step</button>
        </form>
        <label>Link hired candidate to X-Team account<select className="release-field w-full" value={memberUid} onChange={e => setMemberUid(e.target.value)}>
          <option value="">Choose later</option>{people.filter(person => person.newcomer).map(person => <option key={person.uid} value={person.uid}>{person.displayName}</option>)}
        </select></label>
        <div className="release-form">{(['extend','resend','hire','end'] as const).map((kind,i) => <button key={kind} type="button" className={kind === 'end' ? 'fr-btn gh sm bad' : 'fr-btn gh sm'} onClick={() => setError(onUpdate(candidate.uid,kind==='hire' ? {kind,memberUid:memberUid || undefined} : {kind}) ?? '')}>{['Extend 30 days','Send the link again','Mark as hired','End access'][i]}</button>)}</div>
        {demoLink(candidate.uid) && <a className="release-link" href={demoLink(candidate.uid)} onClick={event => {event.preventDefault();onLink(demoLink(candidate.uid)!)}}>Open dummy sign-in link</a>}</>}
      </section>}
      {referral && screen === 'referrals' && <section className="release-card"><h2>{referral.name}</h2><p>{referral.note}</p><p>{names(referral.referrerUid)} confirmed they agreed to be contacted.</p>
        <div className="release-tabs" aria-label="Referral stage">{referralStages.map(stage => <button type="button" key={stage} aria-pressed={stage === referral.stage} onClick={() => setError(onReferral(referral.id,stage) ?? '')}>{stage === 'Sent' ? 'New' : stage}</button>)}</div>
        <button type="button" className="tactile-purple mt-3" onClick={e => setForm({opener:e.currentTarget,prefill:{name:referral.name,email:referral.email,role:referral.role}})}>Add as candidate</button></section>}
      {error && !form && <p role="alert">{error}</p>}
    </aside></div>
    {form && <Sheet title="Add a candidate" className="release-sheet staff-side-sheet" returnFocus={form.opener} onClose={() => setForm(null)}><form className="release-form" onSubmit={e => {
      e.preventDefault(); const fields = new FormData(e.currentTarget)
      const result = onAdd({name:String(fields.get('name')),email:String(fields.get('email')),role:String(fields.get('role'))})
      setError(result ?? ''); if (!result) setForm(null)
    }}><label>Name<input className="release-field" name="name" required maxLength={80} defaultValue={form.prefill?.name}/></label>
      <label>Email<input className="release-field" type="email" name="email" required placeholder="Use the email they applied with" defaultValue={form.prefill?.email}/></label>
      <label>Applied for (optional)<input className="release-field" name="role" maxLength={100} defaultValue={form.prefill?.role}/></label>
      <p>Access starts at 30 days. The preview uses a dummy email.</p>{error && <p role="alert">{error}</p>}<button type="submit" className="tactile-purple">Add and send the email</button>
    </form></Sheet>}
  </section></div>
}

export type CandidatePage = 'application' | 'ready' | 'inside'
export interface HeadStart { photo?: string; helps: string; into: string }
const candidateNav = [{id:'application',label:'Your application', Icon:FlagIcon},{id:'ready',label:'Get ready', Icon:StarIcon},{id:'inside',label:'X-Team from the inside', Icon:PeopleIcon}] as const
const inside = [
  ['Every day online','hero-from-anywhere','People connect across time zones.'],
  ['Then we meet up','wall-xsummit-2022-group','X-Summits and Outposts bring X-Teamers together in person.'],
  ['A Wizard for you','row-wizards-huddle','A person to turn to on your first days at X-Team.'],
  ['Seasons and Houses','season-13-key-art','Houses bring people together to play, learn and take on challenges.'],
]
function downloadCalendar(step: NonNullable<CandidateRecord['nextStep']>) {
  const icalDate = (at: number) => new Date(at).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z')
  const at = Date.parse(step.startsAt)
  const content = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NXTU//Candidate//EN','BEGIN:VEVENT',`UID:${crypto.randomUUID()}@nxtu.example`,
    `DTSTAMP:${icalDate(Date.now())}`,`DTSTART:${icalDate(at)}`,`DTEND:${icalDate(at+step.duration*60_000)}`,
    `SUMMARY:${step.title.replace(/[\r\n,;\\]/g,' ')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n')
  const url = URL.createObjectURL(new Blob([content],{type:'text/calendar'}))
  const anchor = document.createElement('a');anchor.href = url;anchor.download = 'x-team-next-step.ics';anchor.click()
  setTimeout(() => URL.revokeObjectURL(url),1000)
}
export function CandidatePages({ record, recruiter, page, onPage, headStart, onHeadStart, onSignOut }: {
  record:CandidateRecord; recruiter?:Person; page:CandidatePage; onPage(page:CandidatePage):void; headStart?:HeadStart
  onHeadStart(value:HeadStart):void; onSignOut():void
}) {
  const [editing,setEditing] = useState<HTMLElement|null>(null)
  const [photo,setPhoto] = useState(headStart?.photo)
  const step = record.nextStep
  const current = candidateStages.indexOf(record.stage)
  const first = record.name.split(' ')[0]
  const guideTitles = [
    ['How the technical interview works','For your next step · 5 min read'],
    ['Meeting a client','What the client interview is like'],
    ['Your setup for video calls','Camera, sound, a quiet room'],
    ['How X-Team works with clients','Teams, time zones, how you’re matched'],
  ]
  const recruiterDetails = <section className="release-card candidate-panel candidate-recruiter">
    <div className="staff-name">{recruiter && <Avatar uid={recruiter.uid} name={recruiter.displayName} size={40}/>}
      <div><strong>{recruiter?.displayName ?? 'X-Team Recruiting'}</strong><p>Your recruiter · replies within a day</p></div>
      {recruiter && <a className="fr-btn neu sm" href={`mailto:${recruiter.uid.replace(/^demo-/,'')}@x-team.example`}>Email</a>}</div>
    <p>Your access is open until {date(record.endsAt)}. {recruiter?.displayName.split(' ')[0] ?? 'Recruiting'} can extend it.</p>
  </section>
  const starter = <section className="release-card candidate-panel candidate-starter"><span className="release-tag gold">Head start</span> <span className="fr-k">Optional</span><h2>Start your X-Team card</h2><p>Add a photo, what you help with, and what you’re into. If you join, you choose what moves over.</p>
    <button type="button" className="fr-btn gh sm mt-3" onClick={e => setEditing(e.currentTarget)}>{headStart ? 'Edit your card' : 'Start your card'}</button></section>
  const insideCards = <ul className="candidate-inside">{inside.map(([title,image,copy]) => <li className="release-card" key={title}><ReleaseImage name={image} alt="" landing/><div><h2>{title}</h2><p>{copy}</p></div></li>)}</ul>
  const guides = <><div className="candidate-guides">{guideTitles.map(([title,description],index) => <details className="release-card" key={title} data-next={index === 0}>
    <summary><StarIcon size={18}/><span><strong>{title}</strong><small>{description}</small></span></summary><p>[guides: recruiting to write]</p></details>)}</div><span className="release-tag pu">[guides: recruiting to write]</span></>
  return <div className="candidate-shell" data-page={page}>
    <header className="candidate-top"><ReleaseImage landing name="brand-x-team-logo-white"/><span className="release-tag pu">Candidate</span><button type="button" className="key" title="Sign out" aria-label="Sign out" onClick={onSignOut}>{record.name.split(' ').slice(0,2).map(word => word[0]).join('')}</button></header>
    <div className="candidate-layout">
      <nav aria-label="Candidate pages">{candidateNav.map(({id,label,Icon}) => <button key={id} type="button" aria-label={label} aria-current={page === id ? 'page' : undefined} onClick={() => onPage(id)}><Icon size={20}/><span>{label}</span></button>)}</nav>
      <main className="release-layout" id="main">
        {page === 'application' && <><div><div className="release-heading"><h1>Hi {first}.</h1></div><p className="text-muted">{record.role ? record.role + '. ' : ''}Here’s where you are and what’s next.</p></div>
          <ol className="candidate-stages release-card">{candidateStages.map((stage,index) => <li key={stage} aria-current={index === current ? 'step' : undefined}>
            <span className="candidate-stage-mark">{index < current && <CheckIcon size={12}/>}</span><strong>{stage}</strong>
            {index === current ? <small>Next</small> : index < current && record.uid === 'demo-candidate-lena' && index < 2 ? <small>{['Dec 2','Dec 5'][index]}</small> : null}</li>)}</ol>
          <section className="release-card candidate-panel candidate-next"><span className="release-tag pu">Next step</span><h2>{step?.title ?? 'Your next step will appear here'}</h2>
            {step && <><p>{new Intl.DateTimeFormat('en',{dateStyle:'medium',timeStyle:'short'}).format(new Date(step.startsAt))} your time · {step.duration} min</p><p>With {step.with}</p>
              <div className="story-actions"><button type="button" className="fr-btn neu sm" onClick={() => downloadCalendar(step)}>Add to calendar</button><button type="button" className="fr-btn gh sm" onClick={() => onPage('ready')}>How to get ready</button></div></>}</section>
          <div className="candidate-desktop-extras"><section><header><h2>Get ready</h2><button type="button" className="fr-btn gh sm" onClick={() => onPage('ready')}>All guides</button></header>{guides}</section>
            <section><header><h2>X-Team from the inside</h2></header>{insideCards}</section></div></>}
        {page === 'ready' && <><div className="release-heading"><h1>Get ready</h1></div><p className="text-muted">Short guides from recruiting for each step. The one for your next step is on top.</p>{guides}</>}
        {page === 'inside' && <><div className="candidate-inside-hero"><ReleaseImage landing name="wall-xsummit-2022-group" alt="" priority/>
          <div><span className="release-tag gold">Since 2006</span><h1>X-Team from the inside</h1></div></div>{insideCards}
          <p>Picked by recruiting. Candidates don’t see the feed, People or anyone’s profile.</p></>}
      </main>
      <aside className="candidate-side">
        {recruiterDetails}{starter}<p className="candidate-cv fr-hint">Your CV and interview notes stay with recruiting.</p>
      </aside>
    </div>
    {editing && <Sheet className="release-sheet" title="Start your X-Team card" returnFocus={editing} onClose={() => setEditing(null)}><form className="release-form" onSubmit={e => {
      e.preventDefault();const fields = new FormData(e.currentTarget)
      onHeadStart({photo,helps:String(fields.get('helps')),into:String(fields.get('into'))});setEditing(null)
    }}><label>Photo<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => {
      const file = e.target.files?.[0];if (!file || file.size > 1_000_000 || !['image/png','image/jpeg','image/webp'].includes(file.type)) return
      const reader = new FileReader();reader.onload = () => setPhoto(String(reader.result));reader.readAsDataURL(file)
    }}/></label>
      <label>Helps with<input className="release-field" name="helps" maxLength={200} defaultValue={headStart?.helps}/></label>
      <label>Into<input className="release-field" name="into" maxLength={200} defaultValue={headStart?.into}/></label><button type="submit" className="tactile-purple">Save card</button>
    </form></Sheet>}
  </div>
}
