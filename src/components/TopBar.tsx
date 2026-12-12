import { appPath, screenPath } from '../services/routes'
import AccountMenu from './AccountMenu'
import ProfileDrawer from './ProfileDrawer'
import { useEffect, useLayoutEffect, useState, useRef, type ReactNode, type Ref } from 'react'
import ItemIcon from './ItemIcon'
import type { ItemTypeId, Person } from '../types.ts'
import Avatar from './Avatar'
import BrandMark from './BrandMark'
import { CalendarIcon, InboxIcon, SearchIcon } from './icons.tsx'
import type { Screen } from './Navigation.tsx'

export type PanelId = 'menu' | 'items' | 'calendar'
export interface HeldItem { id: ItemTypeId; name: string; held: number; showInTopBar: boolean; icon?: string }

function Key({ label, open, onClick, className = '', buttonRef, children }: { label: string; open: boolean; onClick(): void; className?: string; buttonRef?: Ref<HTMLButtonElement>; children: ReactNode }) {
  return <button ref={buttonRef} type="button" aria-label={label} aria-expanded={open} data-open={open} onClick={onClick} className={`key ${className}`}>{children}</button>
}
function Panel({ side, title, children }: { side: 'left' | 'right'; title: string; children: ReactNode }) {
  return <div role="dialog" aria-label={title} className={`absolute top-full z-40 mt-2 w-[min(20rem,calc(100vw-1.5rem))] floating-panel ${title === 'Your items' ? 'items-panel' : ''} border border-line bg-card p-4 ${side === 'left' ? 'left-3' : 'right-3'}`}>{children}</div>
}

interface TopBarProps {
  onVault(opener: HTMLElement | null): void; onOrders(opener: HTMLElement | null): void
  query: string; onSearch(query: string): void
  onSettings(opener: HTMLElement | null): void; unreadCount: number; onProfile(opener: HTMLElement | null): void; onLedger(opener: HTMLElement | null): void
  person: Person; items: HeldItem[]; screen: Screen; panel: PanelId | null
  onPanel(panel: PanelId | null): void; onNavigate(screen: Screen): void; onSignOut(): void; onWelcome():void
  onToggleUtility(screen: 'calendar' | 'inbox'): void
  draftCount:number; onDrafts(opener:HTMLElement|null):void;
  scheduledCount: number; onScheduled(opener: HTMLElement | null): void
}
/** Top bar: NXTU left, wide search in the centre on desktop, items/calendar/Inbox and the profile menu on the right. Mobile posting lives in the Feed floating key. */
export default function TopBar({ draftCount, onDrafts, onVault, onOrders, query, onSearch, person, items, screen, panel, onPanel, onNavigate, onToggleUtility, scheduledCount, onScheduled, onProfile, onLedger, unreadCount, onSettings, onSignOut, onWelcome }: TopBarProps) {
  const mobileMenuKey = useRef<HTMLButtonElement>(null)
  const [mobileMenu,setMobileMenu]=useState(false)
  const [drawerOpener,setDrawerOpener]=useState<HTMLElement|null>(null)
  useEffect(()=>{if(!mobileMenu)return;const frame=document.querySelector('.app-viewport');if(!frame)return;const observer=new ResizeObserver(()=>{if(frame.clientWidth>=1024)setMobileMenu(false)});observer.observe(frame);return()=>observer.disconnect()},[mobileMenu])
  const menuKey = useRef<HTMLButtonElement>(null)
  const itemsKey = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!panel) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onPanel(null)
        const trigger = panel === 'items' ? itemsKey.current : menuKey.current
        trigger?.focus({preventScroll:true})
      }
      if (panel === 'items' && event.key === 'Tab') {
        const first = header.current?.querySelector<HTMLButtonElement>('.items-actions button')
        if (!event.shiftKey && document.activeElement === itemsKey.current) { event.preventDefault(); first?.focus() }
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); itemsKey.current?.focus() }
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [panel, onPanel])
  const toggle = (id: PanelId) => onPanel(panel === id ? null : id)
  const itemsOpen = panel === 'items'
  const shown = items.filter(item => item.showInTopBar)
  const header = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const node = header.current, key = itemsKey.current
    if (!node || !key || !itemsOpen) return
    const align = () => {
      const rect = node.getBoundingClientRect()
      node.style.setProperty('--items-anchor-x', `${key.getBoundingClientRect().left + key.clientWidth / 2 - rect.left}px`)
      node.style.setProperty('--topbar-bottom', `${rect.bottom - (node.closest('.app-shell')?.getBoundingClientRect().top ?? 0)}px`)
    }
    align()
    const observer = new ResizeObserver(align)
    observer.observe(node); observer.observe(key)
    key.addEventListener('transitionend', align)
    return () => { observer.disconnect(); key.removeEventListener('transitionend', align) }
  }, [itemsOpen, shown.length])
  const staffArea = screen === 'admin' ? 'Admin' : screen === 'recruitCandidates' || screen === 'recruitReferrals' ? 'Recruiting' : null
  return <header ref={header} data-items-open={itemsOpen} className="topbar relative z-30 shrink-0 border-b border-line bg-card">
    {panel && <button type="button" tabIndex={-1} aria-hidden="true" className={`topbar-backdrop fixed inset-0 z-30 cursor-default ${itemsOpen ? 'bg-black/50' : 'bg-transparent'}`} onClick={() => onPanel(null)} />}
    <div className="topbar-inner"><Key label="Open profile drawer" buttonRef={mobileMenuKey} open={mobileMenu} onClick={()=>{onPanel(null);setDrawerOpener(mobileMenuKey.current);setMobileMenu(true)}} className="mobile-profile header-avatar"><Avatar uid={person.uid} name={person.displayName} size={38}/></Key>
      <a href={appPath(screenPath('home'), import.meta.env.BASE_URL)} onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        onNavigate('home')
      }} className="header-wordmark font-title text-[26px] leading-none tracking-wide text-ink no-underline" aria-label="NXTU, back to Feed"><BrandMark /><span className="wordmark-text">NXTU</span>{staffArea && <span className="release-tag pu staff-area-tag">{staffArea}</span>}</a>
      <label className="desktop-search"><SearchIcon size={17} /><input aria-label="Search people, posts, pages" placeholder="Search people, posts, pages" value={screen === 'search' ? query : ''} onClick={() => { if (screen !== 'search') onSearch('') }} onKeyDown={event => { if (event.key === 'Enter' && screen !== 'search') onSearch('') }} onChange={event => onSearch(event.target.value)} className="min-w-0 flex-1 border-0 bg-transparent outline-none" /></label>
      <div className="header-actions">
        {!staffArea && <Key label="Your items" buttonRef={itemsKey} open={itemsOpen} onClick={() => toggle('items')} className="items-key px-2">
          {shown.length ? <span className="topbar-balances" aria-hidden="true">{shown.map(item => <span key={item.id} title={item.name} className="topbar-held-item"><ItemIcon still icon={item.icon} size={18}/></span>)}</span> : <span className="text-xs">Items</span>}
        </Key>}

        <Key label="Calendar" open={screen === 'calendar'} onClick={() => onToggleUtility('calendar')}><CalendarIcon size={19} /></Key>
        <div className="header-phone-search"><Key label="Search" open={screen === 'search'} onClick={() => onSearch('')}><SearchIcon size={19} /></Key></div>
        <div className="header-inbox"><Key label="Inbox" open={screen === 'inbox'} onClick={() => onToggleUtility('inbox')} className="relative"><InboxIcon size={19} />{unreadCount > 0 && <span aria-label={`${unreadCount} unread conversations needing you`} className="unread-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>}</Key></div>
        <Key label="Your menu" open={panel === 'menu'} buttonRef={menuKey} onClick={() => toggle('menu')} className="header-avatar"><Avatar uid={person.uid} name={person.displayName} size={38} /></Key>
      </div>
    </div>
    {mobileMenu && <ProfileDrawer opener={drawerOpener} onClose={()=>setMobileMenu(false)}><AccountMenu person={person} scheduledCount={scheduledCount} draftCount={draftCount}
      onProfile={()=>{setMobileMenu(false);onProfile(mobileMenuKey.current)}} onOrders={()=>{setMobileMenu(false);onOrders(mobileMenuKey.current)}}
      onScheduled={()=>{setMobileMenu(false);onScheduled(mobileMenuKey.current)}} onDrafts={()=>{setMobileMenu(false);onDrafts(mobileMenuKey.current)}}
      onSettings={()=>{setMobileMenu(false);onSettings(mobileMenuKey.current)}} onAdmin={()=>{setMobileMenu(false);onNavigate('admin')}} onRecruiting={()=>{setMobileMenu(false);onNavigate('recruitCandidates')}} onWizard={()=>{setMobileMenu(false);onNavigate('wizard')}} onWelcome={()=>{setMobileMenu(false);onWelcome()}} onBasecamp={()=>{setMobileMenu(false);onNavigate('basecamp')}} onFit={()=>{setMobileMenu(false);onNavigate('fit')}} onSignOut={onSignOut} /></ProfileDrawer>}
    {panel === 'menu' && <Panel side="right" title="Your menu"><AccountMenu person={person} scheduledCount={scheduledCount} draftCount={draftCount}
      onProfile={()=>{onPanel(null);onProfile(menuKey.current)}} onOrders={()=>{onPanel(null);onOrders(menuKey.current)}}
      onScheduled={()=>{onPanel(null);onScheduled(menuKey.current)}} onDrafts={()=>{onPanel(null);onDrafts(menuKey.current)}}
      onSettings={()=>{onPanel(null);onSettings(menuKey.current)}} onAdmin={()=>{onPanel(null);onNavigate('admin')}} onRecruiting={()=>{onPanel(null);onNavigate('recruitCandidates')}} onWizard={()=>{onPanel(null);onNavigate('wizard')}} onWelcome={()=>{onPanel(null);onWelcome()}} onBasecamp={()=>{onPanel(null);onNavigate('basecamp')}} onFit={()=>{onPanel(null);onNavigate('fit')}} onSignOut={onSignOut} /></Panel>}

    {panel === 'items' && <Panel side="right" title="Your items">
      <div className="items-heading"><h2>Your items</h2><span>Earned only</span></div>
      <ul>{items.map(item => <li key={item.id} className="items-row">
        <ItemIcon still icon={item.icon} size={32}/><span><strong>{item.name}</strong><small>{item.id==='xcoin'?'Spend them in the Vault':item.id==='candy_cane'?'Open locked posts':!item.showInTopBar?'Not shown in the top bar':'Your current balance'}</small></span><b>{item.held.toLocaleString('en-US')}</b></li>)}</ul>
      <div className="items-actions"><button type="button" onClick={() => { onPanel(null); onLedger(itemsKey.current) }} className="tactile-black">See all your items</button><button type="button" onClick={() => onVault(itemsKey.current)} className="tactile-purple">Go to the Vault</button></div>

    </Panel>}
  </header>
}
