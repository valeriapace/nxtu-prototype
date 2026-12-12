import { useId } from 'react'
import type { PreferenceKey, Preferences, Theme } from '../types'
import Sheet from './Sheet'
function Switch({ title, description, checked, onChange }: { title: string; description: string; checked: boolean; onChange(value: boolean): void }) {
  const id = useId()
  return <button type="button" role="switch" aria-checked={checked} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} onClick={() => onChange(!checked)} className="settings-switch">
    <span><span id={`${id}-title`} className="block text-sm font-semibold">{title}</span><span id={`${id}-description`} className="mt-1 block text-xs leading-5 text-muted">{description}</span></span>
    <span aria-hidden="true" className="settings-switch-track"><span className="settings-switch-thumb" /></span>
  </button>
}
const choices: { key: PreferenceKey; title: string; description: string }[] = [
  { key: 'repliesAndMentions', title: 'Replies and mentions', description: 'Replies to your posts and comments, and posts that mention you.' },
  { key: 'thanksAndRewards', title: 'Thanks and rewards', description: 'Thank-you notes, X-Coins and other challenge rewards.' },
  { key: 'reactions', title: 'Reactions', description: 'Grouped updates when people react to your posts or replies.' },
  { key: 'trophies', title: 'Achievements and anniversaries', description: 'Milestones you earn in NXTU.' },
]
export default function Settings({ theme, preferences, active, opener, onClose, onTheme, onPreference }: { theme: Theme; preferences: Preferences; active: boolean; opener: HTMLElement | null; onClose(): void; onTheme(theme: Theme): void; onPreference(key: PreferenceKey, value: boolean): void }) {
  return <Sheet title="Settings" wide stickyHeader active={active} returnFocus={opener} onClose={onClose}>
    <p className="mb-5 text-xs text-muted">Your preferences · changes apply immediately.</p>
    <section className="border-b border-line pb-5"><h2 className="text-xl">Appearance</h2><p className="mt-2 text-sm leading-6 text-muted">Dark Mode is the default. Your choice is remembered in this browser.</p>
      <fieldset className="mt-3 grid grid-cols-2 gap-3"><legend className="sr-only">Theme / Appearance</legend>{(['dark', 'light'] as const).map(value => <label key={value} className={`flex min-h-14 cursor-pointer items-center gap-3 border-2 p-3 text-sm font-semibold ${theme === value ? 'border-ink bg-line-soft' : 'border-line bg-card'}`}><input type="radio" name="appearance" value={value} checked={theme === value} onChange={() => onTheme(value)} className="size-4 accent-purple" />{value === 'dark' ? 'Dark Mode' : 'Light Mode'}</label>)}</fieldset>
    </section>
    <section className="border-b border-line py-5"><h2 className="text-xl">Calendar</h2><Switch title="Every event in my Google Calendar" description="For future events you say ‘I’m in’ to. Calendar syncing is simulated; no account is connected and nothing is sent." checked={preferences.allEventsToGoogle} onChange={value => onPreference('allEventsToGoogle', value)} /></section>
    <section className="border-b border-line py-5"><h2 className="text-xl">Welcome Crew</h2><Switch title="Join the Welcome Crew" description="Help newcomers in Basecamp: they can ask you something, ask for a quick call, or send asks you can pick up. Nobody is assigned to you." checked={preferences.buddyVolunteer} onChange={value=>onPreference('buddyVolunteer',value)}/></section>
    <section className="pt-5"><h2 className="text-xl">Inbox notifications</h2><p className="mt-2 text-sm leading-6 text-muted">Choose what appears in your Inbox. Turning a category off hides it without deleting its history.</p><div className="mt-2 divide-y divide-line">{choices.map(choice => <Switch key={choice.key} title={choice.title} description={choice.description} checked={preferences[choice.key]} onChange={value => onPreference(choice.key, value)} />)}</div></section>
    <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-muted">Welcome Crew, calendar and notification choices belong to the active fictional persona for this session. Reset demo restores them. No emails, push notifications or Slack messages are sent.</p>
  </Sheet>
}
