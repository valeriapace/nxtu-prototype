import { CheckIcon } from './icons.tsx'
import type { NewcomerStepState } from '../services/onboarding.ts'

/** The newcomer's first steps after onboarding. Only the newcomer sees it, until every step is done. */
export default function NewcomerCard({ steps, onStep, onBasecamp }: { steps: NewcomerStepState[]; onStep(key: string, opener: HTMLElement): void; onBasecamp?(): void }) {
  const done = steps.filter(step => step.done).length
  if (done === steps.length) return null
  const keys: Record<string, { label: string; tone: 'pri' | 'gh' }> = { book: { label: 'Book', tone: 'pri' }, call: { label: 'I’m in', tone: 'gh' }, hello: { label: 'Write', tone: 'gh' } }
  return <section aria-labelledby="first-steps-title" className="first-steps">
    <div className="first-steps-head"><span className="ob-k">Only you see this</span><span className="first-steps-count">{done} of {steps.length}</span></div>
    <h2 id="first-steps-title" className="first-steps-title">Your first steps</h2>
    <div role="progressbar" aria-label="First steps done" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={done} className="first-steps-bar"><i style={{ width: `${done / steps.length * 100}%` }} /></div>
    <ul className="first-steps-list">
      {steps.map(step => <li key={step.key} className={`first-step ${step.done ? 'done' : ''}`}>
        <span className="ck" aria-hidden="true">{step.done && <CheckIcon size={15} />}</span>
        <b>{step.label}<span className="sr-only">{step.done ? ', done' : ', not done yet'}</span></b>
        {!step.done && keys[step.key] && <button type="button" className={`ob-btn ${keys[step.key].tone} sm`} onClick={event => onStep(step.key, event.currentTarget)}>{keys[step.key].label}</button>}
      </li>)}
    </ul>
    {onBasecamp && <button type="button" className="first-steps-basecamp" onClick={onBasecamp}>Questions? Your Welcome Crew is in Basecamp ›</button>}
  </section>
}
