import { canManageRecruiting, isAdministrator, isWizard } from '../services/permissions'
import type { Person } from '../types'
import Avatar from './Avatar'
import { AdminIcon, BoxIcon, TargetIcon, TentIcon, CalendarIcon, SettingsIcon, SignOutIcon } from './icons'

/** One grouped hierarchy for the phone drawer and desktop account popover. */
export default function AccountMenu({person, scheduledCount, draftCount, onProfile, onOrders, onScheduled, onDrafts, onSettings, onAdmin, onRecruiting, onWizard, onWelcome, onBasecamp, onFit, onSignOut}: {
  person:Person; scheduledCount:number; draftCount:number
  onProfile():void; onOrders():void; onScheduled():void; onDrafts():void; onSettings():void; onAdmin():void; onRecruiting():void; onWizard():void; onWelcome():void; onBasecamp():void; onFit():void; onSignOut():void
}) {
  return <div className="account-menu">
    <button type="button" className="drawer-summary" onClick={onProfile} aria-label="My profile"><Avatar uid={person.uid} name={person.displayName} size={54}/><span><strong>{person.displayName}</strong><small>See your profile ›</small></span></button>
    <section aria-label="Profile actions" className="drawer-links">
      {person.newcomer && <button type="button" onClick={onWelcome}><BoxIcon size={20}/><span>Your first steps</span></button>}
      <button type="button" onClick={onBasecamp}><TentIcon size={20}/><span>Basecamp<small>Welcome Crew</small></span></button>
      {!person.newcomer && <button type="button" onClick={onFit}><TargetIcon size={20}/><span>Your fit<small>Roles that match your skills</small></span></button>}
      <button type="button" onClick={onOrders}><BoxIcon size={20}/><span>Orders and private details</span></button>
      <button type="button" onClick={onScheduled}><CalendarIcon size={20}/><span>Scheduled posts<small>{scheduledCount} waiting</small></span></button>
      <button type="button" onClick={onDrafts}><BoxIcon size={20}/><span>Drafts<small>{draftCount} saved</small></span></button>
    </section>
    <section aria-label="Settings" className="account-settings drawer-links"><h3>Settings</h3>
      <button type="button" onClick={onSettings}><SettingsIcon size={20}/><span>Settings</span></button>
      {canManageRecruiting(person) && <button type="button" onClick={onRecruiting}><BoxIcon size={20}/><span>Candidates</span></button>}
      {(isWizard(person) || isAdministrator(person)) && <button type="button" onClick={onWizard}><CalendarIcon size={20}/><span>Joining this week</span></button>}
      {isAdministrator(person) && <button type="button" onClick={onAdmin}><AdminIcon size={20}/><span>Admin</span></button>}
    </section>
    <section aria-label="Sign out" className="account-signout drawer-links"><button type="button" onClick={onSignOut}><SignOutIcon size={20}/><span>Sign out</span></button><p>All orders and details are fictional.</p></section>
  </div>
}
