import { isAdministrator } from '../services/permissions'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import type { Balance, Banner, Person, Post, PostFilter } from '../types.ts'
import type { DemoData } from '../mock/mockData.ts'
import { applyFilter, incomingPostAction, POST_FILTERS, splitCaughtUp, visiblePosts } from '../services/feedLogic.ts'
import { postSocial, type SocialState, type SocialWorld } from '../services/socialState.ts'
import Avatar from './Avatar'
import IncomingPostsNotice from './IncomingPostsNotice'
import BannerStrip from './Banner.tsx'
import NewcomerCard from './NewcomerCard.tsx'
import type { NewcomerStepState } from '../services/onboarding.ts'
import PostCard from './PostCard.tsx'
import { spaceLabel } from '../services/favoriteSpaces.ts'

interface HomeProps {
  bannerEditor?: ReactNode
  active?: boolean
  data: DemoData; viewer: Person; balance: Balance; canes: number; itemNames: Record<string, string>
  hidden: string[]; votes: Record<string, number>; incomingShown: boolean; newcomerOpen: boolean; scrollRef: RefObject<HTMLDivElement | null>
  mineFor(postId: string): string[]; countsFor(post: Post): Record<string, number>; pollVotesFor(id: string): number[]
  world: SocialWorld; social: SocialState
  onOpenThread(postId: string, opener: HTMLElement | null): void; onSayThanks(postId: string, opener: HTMLElement | null): void
  onTakeChallenge(postId: string, opener: HTMLElement | null): void; onAutoAction(postId: string, opener: HTMLElement | null): void
  onReaction(postId: string, key: string): void; onVote(postId: string, option: number): void; onHide(postId: string): void
  onShowIncoming(): void; onToggleNewcomer(): void; onWelcome(): void
  firstSteps: NewcomerStepState[] | null; onFirstStep(key: string, opener: HTMLElement): void; onBasecamp?(): void
  banners: Banner[]; postedTick: number; onCompose(opener: HTMLElement | null): void
}

/** Home: composer, newcomer card or strip, banner, type filters, then the feed (newest first, always). */
export default function Home(props: HomeProps) {
  const { data, viewer, balance, canes, itemNames, hidden, votes, incomingShown, scrollRef, mineFor, countsFor, pollVotesFor, world, social, onOpenThread, onSayThanks, onTakeChallenge, onAutoAction, onReaction, onVote, onHide, onShowIncoming, firstSteps, onFirstStep, onBasecamp, banners, postedTick, onCompose } = props
  const active = props.active !== false
  const heading = useRef<HTMLHeadingElement>(null)
  const feed = useRef<HTMLDivElement>(null)
  const postList = useRef<HTMLUListElement>(null)
  const [filter, setFilter] = useState<PostFilter>('All')
  const [notice, setNotice] = useState('')
  const [arrivalsReady, setArrivalsReady] = useState(false)
  const [showIncomingPill, setShowIncomingPill] = useState(false)

  // A "new posts" pill instead of the feed jumping: two queued posts arrive about 10 seconds after Home opens.
  useEffect(() => { const timer = setTimeout(() => setArrivalsReady(true), 10_000); return () => clearTimeout(timer) }, [])
  // After you post, show the whole feed so your post is not hidden by a filter.
  const [seenTick, setSeenTick] = useState(postedTick)
  if (seenTick !== postedTick) { setSeenTick(postedTick); setFilter('All') }
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 5000); return () => clearTimeout(timer) }, [notice])

  const everything = [...social.posts.filter(post => !social.removedByModeration?.includes(post.id)), ...(incomingShown ? [...data.incomingPosts, ...data.posts] : data.posts)]
  const visible = visiblePosts(everything, data.groups, viewer.uid, hidden)
  const shown = applyFilter(visible, filter)
  const spaceNames = Object.fromEntries(data.spaces.map(space => [space.id, spaceLabel(space)]))
  const { fresh, older } = splitCaughtUp(shown)
  const incoming = !incomingShown && arrivalsReady
    ? visiblePosts(data.incomingPosts, data.groups, viewer.uid, hidden).filter(post => !everything.some(row => row.id === post.id))
    : []
  const unseenCount = incoming.length
  useLayoutEffect(() => {
    const scroller = scrollRef.current
    const list = postList.current
    const home = feed.current
    if (!active || !unseenCount || !scroller || !list || !home) {
      setShowIncomingPill(false)
      return
    }

    const sync = () => {
      const postsAboveViewport = list.getBoundingClientRect().top < scroller.getBoundingClientRect().top
      const action = incomingPostAction(unseenCount, scroller.scrollTop, postsAboveViewport)
      setShowIncomingPill(action === 'show-pill')
      if (action === 'reveal') onShowIncoming()
    }
    const observer = new ResizeObserver(sync)
    observer.observe(scroller)
    observer.observe(home)
    scroller.addEventListener('scroll', sync, { passive: true })
    sync()
    return () => {
      observer.disconnect()
      scroller.removeEventListener('scroll', sync)
    }
  }, [active, unseenCount, scrollRef, onShowIncoming])

  const jumpToIncoming = () => {
    setFilter('All')
    onShowIncoming()
    heading.current?.focus({ preventScroll: true })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollRef.current?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  const card = (postId: string) => {
    const post = shown.find(item => item.id === postId)!
    return <li key={post.id}><PostCard spaceName={post.spaceId ? spaceNames[post.spaceId] : undefined} profiles={data.profiles} itemIcons={Object.fromEntries(data.itemTypes.map(i=>[i.id,i.icon]))} post={post} viewer={viewer} people={data.people} groups={data.groups} balance={balance} canes={canes} itemNames={itemNames}
      mine={mineFor(post.id)} counts={countsFor(post)} pollVotes={pollVotesFor(post.id)} vote={votes[post.id] ?? null} social={postSocial(world, social, post, viewer, countsFor(post))}
      onReaction={onReaction} onVote={onVote} onHide={onHide} onNotice={setNotice}
      onOpenThread={onOpenThread} onSayThanks={onSayThanks} onTakeChallenge={onTakeChallenge} onAutoAction={onAutoAction} /></li>
  }
  return <div ref={feed} className="home-feed flex flex-col gap-4">
    {active && <h1 ref={heading} tabIndex={-1} className="sr-only">Feed</h1>}
    {active && showIncomingPill && unseenCount > 0 && <IncomingPostsNotice posts={incoming} people={data.people} onJump={jumpToIncoming} />}
    <section aria-label="Create a post" className="home-composer border border-line bg-card">
      <Avatar uid={viewer.uid} name={viewer.displayName} />
      <button type="button" aria-label="Write a post" onClick={event => onCompose(event.currentTarget)} className="composer-prompt min-w-0 flex-1 bg-page px-3 py-3 text-left text-sm text-muted">What’s on your mind?</button>
      <button type="button" onClick={event => onCompose(event.currentTarget)} className="primary-button shrink-0 px-4 py-3 text-sm font-semibold">+ Post</button>
    </section>
    {firstSteps && <NewcomerCard steps={firstSteps} onStep={onFirstStep} onBasecamp={onBasecamp} />}
    <BannerStrip editing={!!props.bannerEditor} posts={everything} events={data.upNext} banners={banners} isAdmin={isAdministrator(viewer)} people={data.people} onNotice={setNotice} />
    {props.bannerEditor}
    <div className="feed-filter-block"><div role="group" aria-label="Filter the feed" className="feed-filters no-scrollbar">
      {POST_FILTERS.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}
        className={`shrink-0 border-2 ${filter === item ? 'border-ink bg-action text-on-action' : 'border-line bg-card text-ink hover:border-ink'}`}>{item === 'Prompts' ? 'Polls' : item}</button>)}
    </div>
    {/* Only a filtered feed gets a summary line, so All doesn't reserve an empty row above the first post. */}
    <p className={`feed-filter-summary ${filter==='All'?'is-empty':''}`} aria-hidden={filter==='All'} aria-live="polite">{filter === 'Prompts' ? 'Polls' : filter}, newest first · {shown.length}</p></div>
    {shown.length === 0 && <p className="border border-line bg-card p-6 text-sm text-muted">Nothing here yet. Try another filter.</p>}
    <ul ref={postList} className="flex flex-col gap-4" aria-label="Feed">
      {fresh.map(post => card(post.id))}
      {fresh.length > 0 && older.length > 0 && <li role="separator" className="caught-up-divider"><p><span aria-hidden="true">✓ </span>You're all caught up</p><p>That's everything from the last 3 days. Older posts keep coming below.</p></li>}
      {older.map(post => card(post.id))}
    </ul>
    <div className="pointer-events-none sticky bottom-3 z-20 h-0"><div className="absolute inset-x-0 bottom-0 flex justify-center">
      {notice && <p role="status" className="pointer-events-auto max-w-[92%] bg-action px-4 py-2.5 text-[13px] text-on-action shadow-[4px_4px_0_var(--color-shadow)]">{notice}</p>}
    </div></div>
  </div>
}
