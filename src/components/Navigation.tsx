import { type ReactNode } from 'react'
import { HandshakeIcon, HomeIcon, HubIcon, InboxIcon, PersonIcon, PeopleIcon, TargetIcon, TentIcon, TrophyIcon } from './icons.tsx'
export type Screen = 'home' | 'hub' | 'inbox' | 'search' | 'groups' | 'group' | 'calendar' | 'admin' | 'achievements' | 'refer' | 'items' | 'itemLedger' | 'recruitCandidates' | 'recruitReferrals' | 'welcome' | 'wizard' | 'settings' | 'orders' | 'basecamp' | 'fit'
const tabs: { id: Screen; label: string; Icon: typeof HomeIcon }[] = [{ id: 'home', label: 'Feed', Icon: HomeIcon }, { id: 'hub', label: 'Hub', Icon: HubIcon }, { id: 'inbox', label: 'Inbox', Icon: InboxIcon }]

/** Phone bottom bar: Feed, Hub, Inbox. */
export function BottomNav({ screen, onNavigate, unreadCount = 0 }: { unreadCount?: number; screen: Screen; onNavigate(screen: Screen): void }) {
  return <nav aria-label="Main" className="mobile-bottom-nav lg:hidden">
    {tabs.map(({ id, label, Icon }) => <button key={id} type="button" aria-label={label} aria-current={(screen === id || (screen === 'calendar' && id === 'home')) ? 'page' : undefined} onClick={() => onNavigate(id)}
      className={`relative flex flex-1 flex-col items-center gap-1 pb-2 pt-2.5 font-label text-[10px] uppercase tracking-wider ${(screen === id || (screen === 'calendar' && id === 'home')) ? 'text-ink' : 'text-muted'}`}>
      <span className="relative"><Icon size={22} />{id === 'inbox' && unreadCount > 0 && <span aria-label={`${unreadCount} unread conversations needing you`} className="bottom-unread">{unreadCount > 99 ? '99+' : unreadCount}</span>}</span>
    </button>)}
  </nav>
}

const StarIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="#F5C542" stroke="#F5C542" strokeWidth="2" strokeLinejoin="round"/></svg>

function NavRow({ label, active, onClick, icon, trailing }: {
  icon: ReactNode; label: string; active?: boolean; onClick(opener: HTMLButtonElement): void; trailing?: ReactNode
}) {
  return <button type="button" aria-current={active ? 'page' : undefined} onClick={event => onClick(event.currentTarget)}
    className={`rail-nav-row flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold ${active ? 'bg-action text-on-action' : 'text-ink hover:bg-line-soft'}`}>
    <span className="flex min-w-0 items-center gap-2.5">{icon}<span className="rail-label">{label}</span></span>{trailing}
  </button>
}

interface SideNavProps {
  /** Starred Spaces (up to two). Shown under Feed and Spaces so they're one click away. */
  favorites?: { id: string; label: string; live?: boolean }[]
  activeSpaceId?: string | null
  onSpace?(id: string, opener: HTMLElement): void
  detailActive: boolean
  peopleActive: boolean
  screen: Screen
  onNavigate(screen: Screen): void
  onPeople(opener: HTMLElement): void
}

export function SideNav({ detailActive, peopleActive, screen, onNavigate, onPeople, favorites = [], activeSpaceId = null, onSpace }: SideNavProps) {
  return <nav aria-label="Main" className="desktop-sidebar sticky top-0 hidden shrink-0 self-start lg:block">
    <div className="flex flex-col gap-1">
      <NavRow icon={<HomeIcon size={18} />} label="Feed"
        active={screen === 'home' && !detailActive} onClick={() => onNavigate('home')} />
      <NavRow icon={<HubIcon size={18} />} label="Spaces"
        active={screen === 'hub' && !detailActive} onClick={() => onNavigate('hub')} />
    </div>
    <section aria-label="Favorites" className="rail-section favorites-section">
      <h2 className="rail-section-label">Favorites</h2>
      {favorites.length ? favorites.map(space => <NavRow key={space.id} icon={<StarIcon />} label={space.label} active={activeSpaceId === space.id}
        onClick={opener => onSpace?.(space.id, opener)} trailing={space.live ? <span className="rail-live-dot" aria-label="Live now" /> : undefined} />)
        : <p className="favorites-hint">Star up to 2 Spaces in Spaces to keep them here.</p>}
    </section>
    <section aria-label="Community" className="rail-section">
      <h2 className="rail-section-label">Community</h2>
      <NavRow icon={<TentIcon size={18} />} label="Basecamp" active={screen === 'basecamp' && !detailActive} onClick={() => onNavigate('basecamp')} />
      <NavRow icon={<TargetIcon size={18} />} label="Your fit" active={screen === 'fit' && !detailActive} onClick={() => onNavigate('fit')} />
      <NavRow icon={<PersonIcon size={18} />} label="People" active={peopleActive} onClick={onPeople} />
      <NavRow icon={<PeopleIcon size={18} />} label="Groups"
        active={(screen === 'groups' || screen === 'group') && !detailActive} onClick={() => onNavigate('groups')} />
      <NavRow icon={<TrophyIcon size={18} />} label="Achievements" active={screen === 'achievements'} onClick={() => onNavigate('achievements')} />
      <NavRow icon={<HandshakeIcon size={18} />} label="Refer someone" active={screen === 'refer'} onClick={() => onNavigate('refer')} />
    </section>
  </nav>
}
