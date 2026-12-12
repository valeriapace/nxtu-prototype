import SpaceSubmissions from './components/SpaceSubmissions'
import { EntranceAction, EntranceFrame } from './components/Entrance'
import LandingPage from './components/landing/LandingPage'
import CandidateSignIn from './components/landing/CandidateSignIn'
import { appPath, detailPath, readRoute, screenPath } from './services/routes'
import { canReadItems, canManageRecruiting, canSeeCoinValue, canSeeNewcomer, isWizard, canAccessCommunityData, canCreateSpace, isAdministrator, isSpaceMaker } from './services/permissions'
import { gifProvider, rememberSentGif, type GifItem } from './services/gifProvider'
import { BannerLikes } from './components/bannerLikesContext'
import MobileComposeKey from './components/MobileComposeKey'
import { eventInvitations } from './services/block6Presentation'
import { inboxAttentionCount } from './services/inboxBadge'
import { scheduledProfileExample } from './mock/audit7Data'
import { EmojiLibraryProvider } from './components/EmojiLibrary'
import { Activity, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { originalScrollAnchor } from './components/useScrollLock'
import { useMotionFeedback } from './components/useMotionFeedback'
import Toast from './components/Toast'
import { clearBannerCrops, readBannerCrops, restoreBannerCrop, saveBannerCrop } from './services/bannerCropStorage'
import RewardSheet from './components/RewardSheet'
import ThanksMoment from './components/ThanksMoment'
import Admin, { BannerForm, type AdminTab } from './components/Admin'
import { AdminNavigation, BannerNavigation, RewardNavigation } from './components/adminNavigation'
import { importedShipping, administer, directorySpaces, itemsFor, testItemBalance, isAdmin, type AdminAction } from './services/socialState'
import { mockData, previewPersonas, publicVisitor, demoCandidate, spaceMaker, type DemoData } from './mock/mockData'
import { loadDemoData, type DataSource } from './services/dataService'
import { castPollVote, sharedReactionCounts, DEMO_NOW, firstName, toggleKey } from './services/feedLogic'
import { saveSantaShipping, saveUnpublished, scheduledToDraft, draftsFor, inboxFor, markInboxRead, markInboxDone, recordReaction, syncTrophyAwards, canReadPost, globalEventTarget, canSeePost, mentionsToTokens, allPosts, awardsFor, balanceFor, bannersFor, cancelScheduled, reschedulePost, createPost, createReply, emptySocial, joinThanks, publishScheduled, replyCountFor, sayHiPrefill, scheduledFor, takeChallenge, thanksParticipants, thanksView, visibleReplies, type ActionError, type ChallengeResult, type PostInput, type SocialState, type SocialWorld } from './services/socialState'
import { attendanceCounts, isGoing, toggleAttendance, toggleCalendar, type Attendance } from './services/attendance'
import { EventNavigation } from './components/eventNavigation'
import { GroupNavigation } from './components/groupNavigation'
import { GroupsDirectory, GroupDetail, GroupForm } from './components/Groups'
import { CalendarView, EventList } from './components/Calendar'
import PostCard from './components/PostCard'
import { canReadGroup, canSeeEvent, changeGroup, createEvent, eventAnnouncement, eventLocal, emptyCommunity, isClosed, liveGroups, saveGroup, type GroupAction, type GroupDraft, type EventDraft } from './services/community'
import { postSocial, canSubmitChallenge } from './services/socialState'
import Hub from './components/Hub'
import SantaShippingSheet from './components/SantaShippingSheet'
import Space, { OrdersPage } from './components/Space'
import { requestSpaceSpend, saveShipping, returnedSubmissions, submissionsFor, submitSpace } from './services/socialState'
import Search from './components/Search'
import Sheet from './components/Sheet'
import { searchDemo, rememberSearch, type SearchKind, type SearchResult } from './services/search'
import ReleaseSettings, { type Appearance, type DeliveryChoices } from './components/ReleaseSettings'
import ReleaseState from './components/ReleaseState'
import { AdminClients, AdminFrame, AdminPeople, Reports, adminSections, type AdminSection, type Report } from './components/AdminRelease'
import { Onboarding, ReleaseReward, WelcomeEditor, WizardBooking, WizardNewcomers, type WizardHello } from './components/Onboarding'
import WizardBox from './components/WizardBox'
import { ReportNavigation } from './components/reportNavigation'
import { defaultWelcome, newcomerAssignments, newcomerFirstSteps, welcomeSteps, type WelcomeCase, type WelcomeProgress, type WelcomeVersion } from './services/onboarding'
import { anniversaryDate, memberMonths } from './services/profileStory'
import { APPEARANCE_KEY, visibleNotifications } from './services/preferences'
import Inbox from './components/Inbox'
import Profile from './components/Profile'
import Achievements from './components/Achievements'
import { CandidatePages, Recruiting, Refer, type CandidatePage, type HeadStart } from './components/Recruiting'
import { addCandidate, candidateFor, demoRecruiting, redeemCandidateLink, sendCandidateLink, stageReferral, submitReferral, updateCandidate } from './services/recruiting'
import { demoClients, type ProfileChoices } from './services/profileStory'
import Basecamp from './components/Basecamp.tsx'
import YourFit from './components/YourFit.tsx'
import { crewMembers, crewSeed, postAsk, seededAsks, takeAsk, type CrewAsk, type CrewRole } from './services/welcomeCrew.ts'
import { showProfileDetail, ownPrivateDetails, savePersonalEmail, ledgerFor, type ProfileDetailsField } from './services/socialState'
import YourItems from './components/YourItems'
import { settleSeasonItems, itemEnded } from './services/releaseItems'
import { ProfileNavigation } from './components/profileNavigation'
import type { Post, ShippingDetails, SpaceSubmission, InboxItem, ItemDefinition, Person, ScopedGrant, PreviewRole, Preferences, PreferenceKey, Theme } from './types'
import DevBar from './components/DevBar'
import usePreviewViewport from './components/usePreviewViewport'
import ChallengeSheet from './components/ChallengeSheet'
import Composer, { type ComposerDraft } from './components/Composer'
import Home from './components/Home'
import { useMobileBars } from './components/useMobileBars'
import { BottomNav, SideNav, type Screen } from './components/Navigation'
import ScheduledSheet from './components/ScheduledSheet'
import ThanksSheet from './components/ThanksSheet'
import Thread from './components/Thread'
import TopBar, { type HeldItem, type PanelId } from './components/TopBar'
import UpNext from './components/UpNext'
import YourSpaces from './components/YourSpaces'
import { favoritesFor, readFavorites, saveFavorites, spaceLabel, toggleFavorite, type FavoriteSpaces } from './services/favoriteSpaces'
import { isLiveSpace } from './components/spacePresentation'

const startingWelcome = () => Object.fromEntries(newcomerAssignments.map(row => [row.uid,{
  version:defaultWelcome, case:row.case, wizardUid:row.wizardUid, completed:[], answers:{},
}])) as Record<string,WelcomeProgress>
const demoInventory: ItemDefinition[] = [
  { id:'trivia_key', icon:'preset:key', name:'Trivia keys', type:'coins', showInTopBar:false },
  { id:'raffle_ticket', icon:'preset:ticket', name:'Raffle tickets', type:'coins', showInTopBar:false },
  { id:'season_shard', icon:'preset:shard', name:'Season shards', type:'coins', showInTopBar:false, season:'S13', endsAt:'2027-01-01T00:00:00Z' },
  { id:'xtv_star', icon:'preset:star', name:'XTV stars', type:'coins', showInTopBar:false },
  { id:'outpost_stamp', icon:'preset:stamp', name:'Outpost stamps', type:'collectibles', showInTopBar:false },
  { id:'sticker_sheet', icon:'preset:sticker', name:'Sticker sheets', type:'collectibles', showInTopBar:false },
  { id:'vault-tee', icon:'image:vault-xlbl-tee-back', name:'XLBL tee', type:'vault', showInTopBar:false },
  { id:'vault-kit', icon:'image:row-welcome-kit', name:'Welcome kit', type:'vault', showInTopBar:false },
  { id:'vault-tree', icon:'image:space-xforest-cover', name:'A tree in XForest', type:'vault', showInTopBar:false },
  { id:'vault-mat', icon:'image:vault-kmf-wordmark', name:'KMF desk mat', type:'vault', showInTopBar:false },
  { id:'s12-pass', icon:'preset:ticket', name:'Season 12 passes', type:'coins', showInTopBar:false, season:'S12', endsAt:'2026-11-01T00:00:00Z' },
  { id:'s12-shards', icon:'preset:shard', name:'Season 12 shards', type:'coins', showInTopBar:false, season:'S12', endsAt:'2026-11-01T00:00:00Z' },
  { id:'s12-stamps', icon:'preset:stamp', name:'Season 12 stamps', type:'collectibles', showInTopBar:false, season:'S12', endsAt:'2026-11-01T00:00:00Z' },
]
const initialReports = (): Report[] => {
  const sample = mockData.posts[0]
  return [
    { authorUid:'demo-teo', subject:'Post by Teo Benítez', body:'Selling my old mechanical keyboard, DM me if you want it. Shipping from Bogotá.',
      reasons:['Off topic','Selling directly in the Feed.'], reporterUids:['demo-lucia','demo-rafa'] },
    { authorUid:'demo-priya', subject:'Reply in Pixel Art Club', body:'A fictional reply in a discussion about artwork.',
      reasons:['Unkind'], reporterUids:['demo-lucia'] },
    { authorUid:'demo-rafa', subject:'Photo in Lisbon Outpost 2027', body:'A fictional photo shared with the group.',
      reasons:['Private information'], reporterUids:['demo-nadia'] },
  ].map(({authorUid,body,subject,reasons,reporterUids},index) => ({
    id:'demo-report-'+index, post:{...sample,id:'demo-reported-post-'+index,type:'plain',authorUid,body,thanks:undefined},
    subject,reasons,reporterUids,at:'2026-12-03T12:00:00Z',
  }))
}
const initialPreviewState = (): SocialState => ({
  ...emptySocial(),
  itemTypes:Object.fromEntries(demoInventory.map(item => [item.id,item])),
  itemDelta:{'demo-lucia':{trivia_key:3,raffle_ticket:1,season_shard:12,xtv_star:6,outpost_stamp:4,sticker_sheet:2,arena_token:-4}},
  scheduled: [{ post:scheduledProfileExample, scheduledFor:scheduledProfileExample.publishedAt }],
  ledger: [
    { id:'demo-candy', uid:'demo-lucia', itemTypeId:'candy_cane', delta:1, balanceAfter:2, why:'reward', title:'Candy cane found', reason:'Road to X-MAS, Door 2', refType:'admin', refId:'demo-candy', otherUid:'nxtu', publishedAt:'2026-11-28T10:00:00Z', historical:true },
    { id:'demo-rafa-thanks', uid:'demo-lucia', itemTypeId:'xcoin', delta:50, balanceAfter:1930, why:'thanks_received', title:'Thanks from Rafa', reason:'“The cache trick alone was worth it”', refType:'admin', refId:'demo-rafa-thanks', otherUid:'demo-rafa', publishedAt:'2026-11-28T11:00:00Z', historical:true },
    { id:'demo-mat-spend', uid:'demo-lucia', itemTypeId:'xcoin', delta:-400, balanceAfter:1530, why:'space_spend', title:'Spent at the Vault', reason:'KMF desk mat · you said yes in NXTU', orderId:'demo-order-mat', refType:'space', refId:'vault', otherUid:'vault', publishedAt:'2026-12-02T10:00:00Z', historical:true },
    { id:'demo-trivia', uid:'demo-lucia', itemTypeId:'trivia_key', delta:1, balanceAfter:3, why:'reward', title:'Trivia key won', reason:'Trivia Dungeon, Tuesday round', refType:'admin', refId:'demo-trivia', otherUid:'nxtu', publishedAt:'2026-12-03T12:00:00Z', historical:true },
    { id:'demo-door-reward', uid:'demo-lucia', itemTypeId:'xcoin', delta:20, balanceAfter:1550, why:'reward', title:'Reward for a challenge', reason:'Road to X-MAS, Door 3 · by Priya', refType:'admin', refId:'demo-door-reward', otherUid:'demo-priya', publishedAt:'2026-12-03T13:00:00Z', historical:true },
  ],
  orders: [
    { id:'demo-welcome-kit', uid:'demo-lucia', spaceId:'vault', itemLabel:'Welcome kit', price:0, status:'delivered', placedAt:'2021-03-15T12:00:00Z', openingInventory:true },
    { id:'demo-xforest-tree', uid:'demo-lucia', spaceId:'xforest', itemLabel:'A tree in XForest', price:200, status:'planted', placedAt:'2026-12-03T11:30:00Z', openingInventory:true },
    { id:'demo-order-mat', uid:'demo-lucia', spaceId:'vault', itemLabel:'KMF desk mat', price:400, status:'placed', placedAt:'2026-12-02T10:00:00Z', statusLabel:'Ordered · ships next week' },
  ],
})

interface SearchReturn { anchor: string; overlay: boolean; screen: Screen; depth: number; scroll: number; opener: HTMLElement | null; query: string; kind: SearchKind; previous: SearchReturn | null }

type UtilityScreen = 'calendar' | 'inbox'
const isUtilityScreen = (screen: Screen): screen is UtilityScreen => screen === 'calendar' || screen === 'inbox'
interface LocationEntry { key: string; pathname: string; search?: string; returnable: boolean; previousKey?: string; utility?: true }
interface SpaceView { id: string }
interface StandinView { id: string; name: string; opener: HTMLElement | null }
interface ThreadView { postId: string; prefill: string; quoteId?: string; opener: HTMLElement | null; n: number; openedHere?: boolean }
interface DetailView { kind: 'profile'; uid: string; opener: HTMLElement | null; sourceScroll?: number }

const base = import.meta.env.BASE_URL
const newEntry = (pathname: string, returnable = false): LocationEntry => ({ key: crypto.randomUUID(), pathname, returnable })
const readEntry = (): LocationEntry => window.history.state?.nxtu ?? { ...newEntry(window.location.pathname), search: window.location.search }
const personaKey = 'nxtu-preview-persona'
function initialPersona(): PreviewRole {
  try {
    const saved = sessionStorage.getItem(personaKey)
    if (saved && Object.hasOwn(previewPersonas, saved)) return saved as PreviewRole
  } catch { /* The preview still works for this page. */ }
  const route = readRoute(window.location.pathname, base)
  return route.kind === 'entrance' || route.kind === 'candidate' || route.kind === 'candidate-page' ? 'Public Visitor' : 'Member'
}

export default function App() {
  const [previewView, setPreviewView] = usePreviewViewport()
  const [seedData, setData] = useState<DemoData>(mockData)
  const [recruiting, setRecruiting] = useState(demoRecruiting)
  const recruitingRef = useRef(recruiting)
  const saveRecruiting = (next: typeof recruiting) => { recruitingRef.current = next; setRecruiting(next) }
  const [candidateSession, setCandidateSession] = useState<typeof demoCandidate | null>(null)
  const [headStarts, setHeadStarts] = useState<Record<string, HeadStart>>({})
  const [expiredCandidateLink, setExpiredCandidateLink] = useState(false)
  const [profileChoices, setProfileChoices] = useState<Record<string, ProfileChoices>>({ 'demo-nadia': { showClient: true, clientId: 'riot' } })
  const [clients, setClients] = useState(demoClients)
  const [crewAsks, setCrewAsks] = useState<CrewAsk[]>(seededAsks)
  const [interestedRoles, setInterestedRoles] = useState<Record<string, string[]>>({})
  const [moreAchievements, setMoreAchievements] = useState<import('./types').Trophy[]>([])
  const [releaseNotices, setReleaseNotices] = useState<import('./types').InboxItem[]>([])
  const [reports, setReports] = useState(initialReports)
  const [reporting, setReporting] = useState<{ post:Post; opener:HTMLElement } | null>(null)
  const [staffOverrides, setStaffOverrides] = useState<Record<string,Partial<Person>>>({})
  const [houseOverrides, setHouseOverrides] = useState<Record<string,string>>({})
  const [welcomeHistory, setWelcomeHistory] = useState<WelcomeVersion[]>([defaultWelcome])
  const [welcomeRecords, setWelcomeRecords] = useState(startingWelcome)
  const [greetings, setGreetings] = useState<Record<string,WizardHello>>({})
  const [hiredLinks, setHiredLinks] = useState<Record<string,string>>({})
  const [welcomePreview, setWelcomePreview] = useState<WelcomeProgress | null>(null)
  const [deliveryOverrides, setDeliveryOverrides] = useState<Record<string,DeliveryChoices>>({})
  const [shareAnniversary, setShareAnniversary] = useState<Record<string,boolean>>({})
  const [seenAnniversary, setSeenAnniversary] = useState<Record<string,string>>(() => {
    try { return JSON.parse(localStorage.getItem('nxtu-demo-anniversary') ?? '{}') ?? {} }
    catch { return {} }
  })
  const [openedAt] = useState(Date.now)
  useEffect(() => {
    try { localStorage.setItem('nxtu-demo-anniversary',JSON.stringify(seenAnniversary)) } catch { /* Browser storage is optional. */ }
  },[seenAnniversary])
  // Favorite Spaces live in this browser, per persona, so the preview keeps them across reloads.
  const [favoriteSpaces, setFavoriteSpaces] = useState<FavoriteSpaces>(() => readFavorites(localStorage))
  useEffect(() => { saveFavorites(favoriteSpaces, localStorage) }, [favoriteSpaces])
  const [offline, setOffline] = useState(() => !navigator.onLine)
  const [retrySource, setRetrySource] = useState(0)
  const [loadingSource, setLoadingSource] = useState(false)
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine)
    window.addEventListener('online', update); window.addEventListener('offline', update)
    return () => {window.removeEventListener('online', update);window.removeEventListener('offline',update)}
  },[])
  const [community, setCommunity] = useState(emptyCommunity)
  const communityRef = useRef(community)
  const saveCommunity = (next: typeof community) => { communityRef.current = next; setCommunity(next) }
  const [selectedEventId, setSelectedEventId] = useState<string | undefined>()
  const [groupId, setGroupId] = useState<string | null>(null)
  const [groupForm, setGroupForm] = useState<{ id?: string; opener: HTMLElement | null } | null>(null)
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const [appearance,setAppearance] = useState<Appearance>(() => {
    try { const stored = localStorage.getItem(APPEARANCE_KEY); return stored === 'light' || stored === 'device' ? stored : 'dark' }
    catch { return 'dark' }
  })
  const [deviceDark,setDeviceDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const theme: Theme = appearance === 'device' ? (deviceDark ? 'dark' : 'light') : appearance
  const setTheme = setAppearance
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setDeviceDark(media.matches)
    media.addEventListener('change',update)
    return () => media.removeEventListener('change',update)
  },[])
  useEffect(() => { try { localStorage.setItem(APPEARANCE_KEY,appearance) } catch { /* Browser storage is optional. */ } },[appearance])
  const [attendance, setAttendance] = useState<Attendance>({})
  const [preferenceOverrides, setPreferenceOverrides] = useState<Record<string, Preferences>>({})
  const [source, setSource] = useState<DataSource>('memory')
  const [role, setRole] = useState<PreviewRole>(initialPersona)
  const [inlineBannerId,setInlineBannerId] = useState<string|null>(null)
  const [adminBannerId,setAdminBannerId] = useState<string|null>(null)
  const [screen, setScreen] = useState<Screen>('home')
  const [activeSpace, setActiveSpace] = useState<SpaceView | null>(null)
  const [barsOff, setBarsOff] = useState(false)
  const [barsNotice, setBarsNotice] = useState(false)
  const [standin, setStandin] = useState<StandinView | null>(null)
  const [searchDepth, setSearchDepth] = useState(0)
  const [query, setQuery] = useState('')
  const [searchKind, setSearchKind] = useState<SearchKind>('All')
  const [searchOverlay, setSearchOverlay] = useState(false)
  const [recent, setRecent] = useState<Record<string,string[]>>({[previewPersonas.Member]: ['mentoring', 'Secret Santa', 'Rafa Alves']})
  const [, setDestination] = useState<{ result: SearchResult; opener: HTMLElement } | null>(null)
  const searchReturn = useRef<SearchReturn | null>(null)
  const [panel, setPanel] = useState<PanelId | null>(null)
  // Preview state only: in memory, per persona, never written anywhere (survives a persona switch, not a refresh).
  const [reactions, setReactions] = useState<Record<string, Record<string, string[]>>>({})
  const reactionsRef = useRef(reactions)
  const [votes, setVotes] = useState<Record<string, Record<string, number>>>({})
  const [hidden, setHidden] = useState<Record<string, string[]>>({})
  const [incomingShown, setIncomingShown] = useState(false)
  const showIncoming = useCallback(() => setIncomingShown(true), [])
  const [newcomerOpen, setNewcomerOpen] = useState(true)
  const [feedBooking, setFeedBooking] = useState<HTMLElement | null>(null)
  const [bannerLikes, setBannerLikes] = useState<Record<string, string[]>>({})
  const [resetKey, setResetKey] = useState(0)
  // Replies, thanks joins, challenge entries and coin moves. Memory only, shared by every persona, cleared by Reset demo.
  const [social, setSocial] = useState<SocialState>(initialPreviewState)
  const socialRef = useRef(social)
  const [restoredCrops, setRestoredCrops] = useState(readBannerCrops)
  const data = useMemo(() => ({ ...seedData, people:seedData.people.map(person => ({...person,...staffOverrides[person.uid]})),
    profiles:seedData.profiles.map(profile => ({...profile, house:houseOverrides[profile.uid] ?? profile.house,
      helpsWith:profileChoices[profile.uid]?.helpsWith ?? profile.helpsWith, into:profileChoices[profile.uid]?.into ?? profile.into,
      clientName: profileChoices[profile.uid]?.showClient ? (clients.find(client => client.id === profileChoices[profile.uid]?.clientId && client.allowed)?.name ?? 'a client') : undefined })),
    banners: seedData.banners.map(banner => restoreBannerCrop(banner, restoredCrops)), posts:seedData.posts.filter(post => !social.removedByModeration?.includes(post.id)).map(p=>social.postEdits?.[p.id]??p), incomingPosts:seedData.incomingPosts.filter(post => !social.removedByModeration?.includes(post.id)).map(p=>social.postEdits?.[p.id]??p), itemTypes: itemsFor(seedData,social), spaces: directorySpaces(seedData,social), groups: liveGroups(seedData.groups, community), upNext: [...seedData.upNext, ...community.events] }), [seedData, restoredCrops, community, social, staffOverrides, houseOverrides, profileChoices, clients])
  const [thread, setThread] = useState<ThreadView | null>(null)
  const [sheet, setSheet] = useState<{ kind: 'thanks' | 'challenge' | 'reward'; postId: string; opener: HTMLElement | null } | null>(null)
  const [composer, setComposer] = useState<{ opener: HTMLElement | null; initialThanksUid?: string; initialGroupId?: string; editingId?:string; draftId?:string; draftKey?: string; draft?: ComposerDraft; rememberDraft?(draft: ComposerDraft): void } | null>(null)
  const composerDrafts = useRef(new Map<string, ComposerDraft>())
  const [scheduledOpen, setScheduledOpen] = useState<{ opener: HTMLElement | null; tab?:'scheduled'|'drafts' } | null>(null)
  const [postedTick, setPostedTick] = useState(0)
  const [detailStack, setDetailStack] = useState<DetailView[]>([])
  const [detailSuspended, setDetailSuspended] = useState(false)
  const openProfile = (personUid: string, opener: HTMLElement | null) => {
    if (canReadCommunity && data.people.some(person => person.uid === personUid)) {
      recordLocation(detailPath('profile', personUid), { opener, returnable: true }); setThread(null); setPanel(null); setDetailSuspended(false); setDetailStack(stack => [...stack, { kind: 'profile', uid: personUid, opener, sourceScroll: scrollRef.current?.scrollTop ?? 0 }]) }
  }
  const openLedger = (opener: HTMLElement | null, ownerUid?: string) => {
    if (canReadItems(viewer, ownerUid ?? uid)) goTo(`/items/ledger${ownerUid && ownerUid !== uid ? `?owner=${encodeURIComponent(ownerUid)}` : ''}`, { returnable: true, opener })
  }
  const openItems = (opener: HTMLElement | null) => goTo('/items', { returnable: true, opener })
  const openSettings = (opener: HTMLElement | null) => goTo('/settings', { returnable:true, opener })
  const openWelcome = () => goTo('/welcome', {returnable:true})
  const openAdminSection = (section: AdminSection) => {
    if (isAdministrator(viewer)) goTo('/admin/' + section)
  }
  const [thanksMoment,setThanksMoment]=useState<string|null>(null)
  const [toastState, setToastState] = useState({ text: '', id: 0 })
  const toast = toastState.text
  const setToast = useCallback((text: string) => setToastState(previous => ({ text, id: previous.id + 1 })), [])
  useMotionFeedback(setToast)
  const shellRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const spaceChromeRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const greetingAnchor = useRef<{node:HTMLElement;top:number}|null>(null)
  useLayoutEffect(() => {
    const anchor = greetingAnchor.current, scroller = scrollRef.current
    if(anchor?.node.isConnected && scroller) scroller.scrollTop += anchor.node.getBoundingClientRect().top - anchor.top
    if(!thread) greetingAnchor.current = null
  }, [thread])

  const uid = candidateSession?.uid ?? previewPersonas[role]
  const viewer = role === 'Public Visitor' ? publicVisitor : role === 'Space Maker' ? spaceMaker : role === 'Candidate' ? (candidateSession ?? demoCandidate) : data.people.find(person => person.uid === uid)!
  const canReadCommunity = canAccessCommunityData(viewer)
  useEffect(() => {
    try { sessionStorage.setItem(personaKey, candidateSession ? 'Public Visitor' : role) } catch { /* Optional preview persistence. */ }
  }, [role, candidateSession])

  useEffect(() => {
    if (!import.meta.env.DEV || !canReadCommunity) return
    let active = true
    void loadDemoData().then(result => { if (active) { setData(result.data); setSource(result.source); setLoadingSource(false) } })
    return () => { active = false }
  }, [canReadCommunity, retrySource])

  useEffect(() => { if (!toastState.text) return; const timer = setTimeout(() => setToast(''), 3400); return () => clearTimeout(timer) }, [toastState, setToast])

  const openFreshComposer = (opener: HTMLElement | null, context: {initialGroupId?: string; initialThanksUid?: string} = {}) => {
    const draftKey = JSON.stringify([uid, context.initialGroupId ?? null, context.initialThanksUid ?? null])
    setComposer({opener, ...context, draftKey, draft:composerDrafts.current.get(draftKey),
      rememberDraft: draft => { composerDrafts.current.set(draftKey, draft) }})
  }
  const world: SocialWorld = useMemo(() => canReadCommunity ? ({ itemTypes: data.itemTypes, spaceSubmissions: data.spaceSubmissions, banners: data.banners, upNext: data.upNext, people: [...data.people, spaceMaker], profiles: data.profiles, spaces: data.spaces, storeItems: data.storeItems, orders: data.orders, treePrice: data.treePrice, posts: [...data.posts, ...data.incomingPosts], groups: data.groups, replies: data.replies, thanksJoins: data.thanksJoins, startingBalances: data.startingBalances, inbox: [...data.inbox, ...releaseNotices], trophies: [...data.trophies, {id:'arrived',name:'Arrived',value:'was_there',kind:'given',threshold:null,metric:null}, ...moreAchievements], seedTrophyAwards: data.seedTrophyAwards, counters: data.counters }) : {
    people: isSpaceMaker(viewer) ? [spaceMaker] : [],
    spaceSubmissions: data.spaceSubmissions.filter(row => row.uid === uid),
    posts: [], groups: [], replies: [], thanksJoins: [], startingBalances: {},
  }, [canReadCommunity, data, uid, viewer, moreAchievements, releaseNotices])
  const preferences = preferenceOverrides[uid] ?? data.seededPreferences?.[uid] ?? data.defaultPreferences
  const changePreference = (key: PreferenceKey, value: boolean) => setPreferenceOverrides(previous => ({ ...previous, [uid]: { ...(previous[uid] ?? data.seededPreferences?.[uid] ?? data.defaultPreferences), [key]: value } }))
  const accessibleEvents = canReadCommunity ? data.upNext.filter(e => canSeeEvent(e, data.groups, viewer) && Date.parse(e.endsAt ?? e.startsAt) > DEMO_NOW).sort((a,b) => a.startsAt.localeCompare(b.startsAt)) : []
  const going = Object.fromEntries(accessibleEvents.map(e => [e.id, isGoing(e, attendance, uid)]))
  const feedEvents = accessibleEvents.filter(event => event.kind === 'official' || going[event.id]).slice(0, 3)
  const eventCounts = attendanceCounts(canReadCommunity ? data.upNext : [], attendance)
  const toggleEvent = (id: string) => {
    const event = accessibleEvents.find(e => e.id === id)
    if (!event || (event.groupId && data.groups.some(g => g.id === event.groupId && isClosed(g)))) { setToast('This event is unavailable or its group is read only.'); return }
    setAttendance(previous => toggleAttendance(data.upNext, previous, uid, id, preferences.allEventsToGoogle))
  }
  const addCalendar = (id: string) => {
    const event = accessibleEvents.find(e => e.id === id); if (!event) return
    setAttendance(previous => toggleCalendar(data.upNext, previous, uid, id))
    setToast(attendance[uid]?.[id]?.addedToCalendar ? 'Removed from your calendar (simulated). No invitation sent.' : 'Added to your calendar (simulated). No invitation sent.')
  }
  const balance = balanceFor(world, social, uid)
  const canes = balance.candy_cane
  const itemNames = Object.fromEntries(data.itemTypes.map(item => [item.id, item.name]))
  const items: HeldItem[] = canReadCommunity ? data.itemTypes.filter(item => !itemEnded(item)).map(item => ({ ...item, held: balance[item.id] ?? 0 })) : []

  const [location, setLocation] = useState(readEntry)
  const route = readRoute(location.pathname, base)
  const ordersOpen = route.kind === 'screen' && route.screen === 'orders'
  const adminSection:AdminSection = adminSections.find(([id]) => location.pathname === appPath('/admin/' + id,base))?.[0] ?? 'reports'
  const itemOwnerUid = new URLSearchParams(location.search).get('owner') ?? uid
  const itemOwner = canReadItems(viewer, itemOwnerUid) ? data.people.find(person => person.uid === itemOwnerUid) : undefined
  const pageTheme = route.kind === 'entrance' ? 'dark' : theme
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = pageTheme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageTheme === 'dark' ? '#0B0B0C' : '#F6F5F1')
  }, [pageTheme])
  const locationRef = useRef(location)
  const initialized = useRef(false)
  const savedFeed = useRef(new Map<PreviewRole, number>())
  const openers = useRef(new Map<string, HTMLElement>())
  const pendingRestore = useRef<{ key: string; top?: number; focus?: HTMLElement | null } | null>(null)
  const [retainedPage, setRetainedPage] = useState<{ key: string; content: ReactNode; thread: ReactNode } | null>(null)
  const closingUtility = useRef(false)

  const navigationView = () => ({
    screen, activeSpace, standin, barsOff, detailStack, detailSuspended, thread,
    groupId, selectedEventId, searchDepth, query, searchKind, searchOverlay,
    adminBannerId, inlineBannerId,
    utilitySourceKey: locationRef.current.utility ? locationRef.current.previousKey : undefined,
    searchReturn: searchReturn.current,
    top: readRoute(locationRef.current.pathname, base).kind === 'entrance' ? window.scrollY : scrollRef.current?.scrollTop ?? 0,
  })
  const views = useRef(new Map<string, ReturnType<typeof navigationView>>())
  const rememberLocation = () => {
    const view = navigationView()
    views.current.set(locationRef.current.key, view)
    if (screen === 'home' && !activeSpace && !profilePage && !ordersOpen && scrollRef.current) {
      savedFeed.current.set(role, view.top)
    }
  }

  function recordLocation(path: string, options: { replace?: boolean; returnable?: boolean; opener?: HTMLElement | null; utility?: true } = {}) {
    const { pathname, search } = new URL(appPath(path, base), window.location.origin)
    const current = locationRef.current
    if (pathname === current.pathname && search === (current.search ?? '') && !options.replace) return false
    rememberLocation()
    const next = { ...newEntry(pathname, options.returnable), search, previousKey: options.replace ? current.previousKey : current.key, utility: options.utility }
    const method = options.replace ? 'replaceState' : 'pushState'
    window.history[method]({ nxtu: next }, '', pathname + search)
    if (options.opener) openers.current.set(next.key, options.opener)
    locationRef.current = next
    setLocation(next)
    return true
  }
  const restoreLocation = (entry: LocationEntry, focus?: HTMLElement | null, returningFromUtility = false) => {
    closeAll(); setPanel(null); setBarsNotice(false); setDestination(null); setAdminBannerId(null)
    const url = readRoute(entry.pathname, base)
    const saved = views.current.get(entry.key)
    if (saved && returningFromUtility) {
      setAdminBannerId(saved.adminBannerId)
      setInlineBannerId(saved.inlineBannerId)
    }
    const defaultScreen = url.kind === 'screen' ? url.screen : url.kind === 'space' ? 'hub'
      : url.kind === 'people' ? 'search' : url.kind === 'group' ? 'group' : 'home'
    const nextScreen = saved?.screen ?? defaultScreen
    const space = canReadCommunity && url.kind === 'space' ? data.spaces.find(item => item.id === url.id) : undefined
    const person = canReadCommunity && url.kind === 'profile' ? data.people.find(item => item.uid === (url.kind === 'profile' && url.id !== 'me' ? url.id : uid)) : undefined
    setScreen(nextScreen)
    setActiveSpace(saved?.activeSpace ?? (space?.available ? { id: space.id } : null))
    setStandin(saved?.standin ?? (space && !space.available ? { id: space.id, name: space.name, opener: null } : null))
    setBarsOff(saved?.barsOff ?? space?.opensWith === 'bars_off')
    setGroupId(saved?.groupId ?? (url.kind === 'group' ? url.id : null))
    setSelectedEventId(saved?.selectedEventId)
    setDetailStack(saved?.detailStack ?? (person ? [{ kind: 'profile', uid: person.uid, opener: null }] : []))
    setDetailSuspended(saved?.detailSuspended ?? false)
    setThread(saved?.thread ?? (url.kind === 'post' ? { postId: url.id, prefill: '', opener: null, n: 1 } : null))
    searchReturn.current = saved?.searchReturn ?? null
    setQuery(saved?.query ?? ''); setSearchDepth(saved?.searchDepth ?? 0)
    setSearchKind(saved?.searchKind ?? (url.kind === 'people' ? 'People' : 'All'))
    setSearchOverlay(saved?.searchOverlay ?? false)
    const top = saved?.top ?? (url.kind !== 'entrance' && nextScreen === 'home' && !person ? savedFeed.current.get(role) ?? 0 : 0)
    pendingRestore.current = { key: entry.key, top, focus }
  }
  useLayoutEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      window.history.scrollRestoration = 'manual'
      window.history.replaceState({ nxtu: location }, '')
      restoreLocation(location)
    }
    const pop = () => {
      const from = locationRef.current, entry = readEntry()
      closingUtility.current = false
      if (from.key === entry.key && readRoute(entry.pathname, base).kind === 'entrance') {
        const anchor = document.getElementById(window.location.hash.slice(1))
        if (anchor) anchor.scrollIntoView({ behavior: 'instant', block: 'start', inline: 'start' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
        return
      }
      rememberLocation()
      const focus = from.previousKey === entry.key ? openers.current.get(from.key) : undefined
      locationRef.current = entry
      restoreLocation(entry, focus, from.utility === true && from.previousKey === entry.key)
      setLocation(entry)
    }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  })
  useLayoutEffect(() => {
    if (screen === 'group') scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [screen, groupId])
  useLayoutEffect(() => {
    const restore = pendingRestore.current
    if (restore?.key !== location.key) return
    pendingRestore.current = null
    if (restore.top !== undefined) {
      if (readRoute(location.pathname, base).kind === 'entrance') window.scrollTo({ top: restore.top, behavior: 'instant' })
      else scrollRef.current?.scrollTo({ top: restore.top, behavior: 'instant' })
    }
    if (restore.focus !== undefined) {
      const opener = restore.focus
      const target = opener?.getClientRects().length ? opener :
        (opener?.id && document.getElementById(opener.id)) || document.getElementById('main')
      target?.focus({ preventScroll: true })
    }
  }, [location])
  const goTo = (path: string, options: { replace?: boolean; returnable?: boolean; opener?: HTMLElement | null } = {}) => {
    if (recordLocation(path, options)) restoreLocation(locationRef.current, null)
  }
  const returnTo = (fallback: string) => {
    if (locationRef.current.returnable) window.history.back()
    else goTo(fallback, { replace: true })
  }

  const openOrders = (opener: HTMLElement | null, editShipping = false) => {
    if (!canReadCommunity) return
    setPanel(null)
    if (recordLocation(screenPath('orders') + (editShipping ? '?edit=shipping' : ''), { returnable: true, opener })) {
      pendingRestore.current = { key: locationRef.current.key, top: 0 }
    }
  }

  const beginSearch = (text = '', kind: SearchKind = 'All', opener: HTMLElement | null = document.activeElement as HTMLElement, overlay = kind !== 'People') => {
    if (!canReadCommunity) return
    if (recordLocation(overlay ? '/search' : '/people', { returnable: true, opener }) && !overlay) {
      pendingRestore.current = { key: locationRef.current.key, top: 0 }
    }
    setSearchOverlay(overlay)
    setActiveSpace(null); setBarsOff(false)
    if (screen !== 'search' || detailStack.length > (searchReturn.current?.depth ?? 0)) searchReturn.current = { anchor: scrollRef.current ? originalScrollAnchor(scrollRef.current) : '', overlay: searchOverlay, screen, depth: detailStack.length, scroll: scrollRef.current?.scrollTop ?? 0, opener, query, kind: searchKind, previous: searchReturn.current }
    setSearchDepth(searchReturn.current?.depth ?? 0); setQuery(text); setSearchKind(kind); setScreen('search'); setPanel(null); setThread(null)
  }
  const backSearch = () => {
    if (locationRef.current.returnable || !searchReturn.current) { returnTo('/feed'); return }
    const previous = searchReturn.current, scroller = scrollRef.current
    if (scroller) scroller.style.setProperty('overflow-anchor', 'none')
    setSearchOverlay(previous?.overlay ?? false)
    setScreen(previous?.screen ?? 'home'); setDetailStack(stack => stack.slice(0, previous?.depth ?? 0)); searchReturn.current = previous?.previous ?? null; setSearchDepth(previous?.previous?.depth ?? 0); setQuery(previous?.query ?? ''); setSearchKind(previous?.kind ?? 'All')
    requestAnimationFrame(() => { scroller?.scrollTo({ top: previous?.scroll ?? 0 }); previous?.opener?.focus({ preventScroll: true }); requestAnimationFrame(() => { scroller?.scrollTo({ top: previous?.scroll ?? 0 }); if (scroller) scroller.style.setProperty('overflow-anchor', previous?.anchor ?? '') }) })
  }
  const navigate = (next: Screen, id?: string, switchUtility = false) => {
    greetingAnchor.current = null
    if (!canReadCommunity || (next === 'admin' && !isAdmin(world,viewer)) ||
      ((next === 'recruitCandidates' || next === 'recruitReferrals') && !canManageRecruiting(viewer)) ||
      (next === 'wizard' && !isWizard(viewer) && !isAdmin(world,viewer))) return
    const current = locationRef.current
    const currentRoute = readRoute(current.pathname, base)
    const onUtilityRoute = currentRoute.kind === 'screen' && isUtilityScreen(currentRoute.screen)
    if (isUtilityScreen(next) && !onUtilityRoute) {
      // Keep the current page mounted so its own tabs and filters survive the utility view.
      setRetainedPage({ key: current.key, content: pageContent, thread: threadContent })
    }
    const changed = recordLocation(next === 'group' && id ? detailPath('group', id) : screenPath(next), isUtilityScreen(next)
      ? { utility: true, replace: switchUtility, returnable: !switchUtility || current.returnable }
      : undefined)
    if (changed) pendingRestore.current = {
      key: locationRef.current.key, top: next === 'home' ? savedFeed.current.get(role) ?? 0 : 0,
    }
    if(next !== 'admin')setAdminBannerId(null)
    setSelectedEventId(undefined); setGroupForm(null); setActiveSpace(null); setBarsOff(false); setStandin(null); searchReturn.current = null; setSearchDepth(0); setDestination(null); setScreen(next); setDetailStack([]); setPanel(null); setThread(null); setSheet(null); setComposer(null); setScheduledOpen(null); if (next === 'calendar') requestAnimationFrame(() => {
      if (!document.querySelector('.sheet-layer:not([hidden])')) document.getElementById('main')?.focus({preventScroll:true})
    }) }
  const toggleUtility = (next: UtilityScreen) => {
    if (!canReadCommunity || closingUtility.current) return
    const current = locationRef.current
    const currentRoute = readRoute(current.pathname, base)
    if (currentRoute.kind !== 'screen' || currentRoute.screen !== next) {
      navigate(next, undefined, currentRoute.kind === 'screen' && isUtilityScreen(currentRoute.screen))
    } else if (current.utility && current.returnable) {
      closingUtility.current = true
      window.history.back()
    } else {
      goTo('/feed', { replace: true })
    }
  }
  const mineFor = (postId: string) => reactions[uid]?.[postId] ?? data.seedReactions[uid]?.[postId] ?? []
  const countsFor = (item: Pick<Post,'id'|'reactionCounts'>) => sharedReactionCounts(item, data.seedReactions, reactions)
  const pollVotesFor = (id: string) => Object.values(votes).flatMap(person => person[id] === undefined ? [] : [person[id]])
  const seedMineFor = (postId: string) => data.seedReactions[uid]?.[postId] ?? []
  const commit = (next: SocialState) => { const synced = syncTrophyAwards(world, settleSeasonItems(world, next, DEMO_NOW)); socialRef.current = synced; setSocial(synced) }
  const closeAll = () => { greetingAnchor.current = null; setInlineBannerId(null); setSelectedEventId(undefined); setGroupForm(null); setSearchDepth(0); setDetailSuspended(false); setDetailStack([]); setThread(null); setSheet(null); setComposer(null); setScheduledOpen(null); setThanksMoment(null) }
  const adminAction = (action: AdminAction, key: string) => {
    if (!isAdmin(world, viewer)) return 'Admin access is required.'
    const result = administer(world,socialRef.current,viewer,action,key)
    if(!result.ok)return result.error.message
    if (action.kind === 'save_banner' && !result.duplicate && !saveBannerCrop(seedData.banners, action.banner)) {
      setToast('Crop saved for this session. Browser storage is unavailable.')
    }
    commit(result.state)
    return null
  }
  const reset = () => {
    const clearedCrops = clearBannerCrops()
    setRestoredCrops({})
    views.current.clear()
    setRetainedPage(null)
    savedFeed.current.clear()
    const atEntrance = route.kind === 'entrance'
    recordLocation(atEntrance ? '/' : '/feed', { replace: true })
    pendingRestore.current = { key: locationRef.current.key, top: 0 }
    composerDrafts.current.clear()
    setBannerLikes({})
    setProfileChoices({ 'demo-nadia': { showClient: true, clientId: 'riot' } }); setClients(demoClients); setCrewAsks(seededAsks); setInterestedRoles({})
    setReports(initialReports()); setReporting(null); setStaffOverrides({}); setHouseOverrides({})
    setWelcomeHistory([defaultWelcome]); setWelcomeRecords(startingWelcome()); setWelcomePreview(null)
    setGreetings({}); setHiredLinks({}); setDeliveryOverrides({}); setShareAnniversary({}); setSeenAnniversary({})
    setMoreAchievements([]); setReleaseNotices([]); saveRecruiting(demoRecruiting()); setHeadStarts({}); setCandidateSession(null)
    reactionsRef.current = {}
    saveCommunity(emptyCommunity()); setGroupId(null); setGroupForm(null); setActiveSpace(null); setBarsOff(false); setStandin(null); searchReturn.current = null; setDestination(null); setQuery(''); setSearchKind('All'); setRecent({}); setAttendance({}); setPreferenceOverrides({}); setAdminBannerId(null); setRole(atEntrance ? 'Public Visitor' : 'Member'); setScreen('home'); setPanel(null); setReactions({}); setVotes({}); setHidden({})
    gifProvider.clearMockRecents()
    setIncomingShown(false); setNewcomerOpen(true); setResetKey(key => key + 1); commit(initialPreviewState()); closeAll(); setToast(clearedCrops ? '' : 'Browser storage could not be cleared.')
  }
  // Works for posts and replies alike: reply ids never clash with post ids.
  const writablePost = (id: string) => { const post = allPosts(world, socialRef.current).find(p => p.id === id || visibleReplies(world, socialRef.current, p, viewer).some(r => r.id === id)); return !!post && canReadPost(world, socialRef.current, post, uid) && !world.groups.some(g => g.id === post.groupId && isClosed(g)) }
  const toggleReaction = (id: string, key: string) => {
    if (!writablePost(id)) { setToast('This group is read only or unavailable.'); return }
    const previous = reactionsRef.current
    const next = toggleKey(previous[uid]?.[id] ?? seedMineFor(id), key)
    reactionsRef.current = { ...previous, [uid]: { ...previous[uid], [id]: next } }
    setReactions(reactionsRef.current)
    commit(recordReaction(world, socialRef.current, viewer, id, next.length > 0))
  }
  const openThread = (postId: string, opener: HTMLElement | null, prefill = '', quoteId?:string) => {
    const post = allPosts(world, socialRef.current).find(item => item.id === postId)
    if (!post || !canReadPost(world, socialRef.current, post, uid)) {
      setToast(post?.lock && canSeePost(world, post, uid) ? `Needs ${post.lock.amount} ${itemNames[post.lock.itemTypeId]} to open.` : 'This post is unavailable.')
      return false
    }
    greetingAnchor.current = null
    recordLocation(detailPath('post', postId), { returnable: true, opener })
    setSheet(null); setThread(previous => previous?.postId === postId && previous.quoteId === quoteId && previous.prefill === prefill ? previous : ({ postId, prefill, quoteId, opener, n: (previous?.n ?? 0) + 1, openedHere: true })); return true }
  const openSheet = (kind: 'thanks' | 'challenge') => (postId: string, opener: HTMLElement | null) => setSheet({ kind, postId, opener })
  // Say hi and Wish well add their emoji and open the thread. Say hi arrives with "Welcome, {first name}!" in the box. Challenge closed opens the replies.
  const autoAction = (postId: string, opener: HTMLElement | null) => {
    const post = allPosts(world, socialRef.current).find(item => item.id === postId)
    if (!post?.auto) return
    const key = post.auto.kind === 'new_member' ? '👋' : post.auto.kind === 'birthday' ? '🎂' : null
    if (key && !mineFor(postId).includes(key)) toggleReaction(postId, key)
    openThread(postId, opener, post.auto.kind === 'new_member' ? sayHiPrefill(post) : '')
    if(opener && ['new_member','birthday'].includes(post.auto.kind)) greetingAnchor.current = {node:opener,top:opener.getBoundingClientRect().top}
  }
  const posts = canReadCommunity ? allPosts(world, social) : []
  const threadPost = thread ? posts.find(post => post.id === thread.postId && canReadPost(world,social,post,uid)) : undefined
  const sheetPost = sheet ? posts.find(post => post.id === sheet.postId && canReadPost(world,social,post,uid)) : undefined
  // A permission change closes an in-app thread back to its source. Direct links keep their return state.
  useEffect(() => {
    if (thread?.openedHere && !threadPost && route.kind === 'post') returnTo('/feed')
  })
  if (sheet && !sheetPost) setSheet(null)
  const sendReply = (body: string, photos: number, quotedReplyId: string | null, requestId: string, gif?: GifItem): ActionError | null => {
    if (!thread) return null
    const result = createReply(world, socialRef.current, { requestId, postId: thread.postId, viewer, body, photos, quotedReplyId, gif })
    if (!result.ok) return result.error
    if (!result.duplicate) rememberSentGif(gif, uid)
    commit(markInboxDone(result.state, uid, inboxFor(world, result.state, viewer).filter(row => row.postId === thread.postId && row.needsAction).map(row => row.id))); return null
  }
  const sendThanks = (line: string, coins: number, requestId: string, gif?: GifItem): ActionError | null => {
    if (!sheet || !sheetPost?.thanks) return null
    const result = joinThanks(world, socialRef.current, { requestId, postId: sheet.postId, uid, line, coins, gif })
    if (!result.ok) return result.error
    if (!result.duplicate) rememberSentGif(gif, uid)
    commit(result.state); setSheet(null)
    const to = firstName(data.people.find(person => person.uid === sheetPost.thanks!.toUid)?.displayName ?? 'them')
    setThanksMoment(to)
    setToast(coins > 0 ? `You said thanks. ${coins} X-Coins went to ${to}.` : 'You said thanks.')
    return null
  }
  // The + composer. The service checks everything again (role, balance, limits, request key); the sheet only asks.
  const sendPost = (input: Omit<PostInput, 'requestId' | 'viewer'>, requestId: string): ActionError | null => {
    if (composer?.editingId) {
      const result=saveUnpublished(world,socialRef.current,viewer,composer.editingId,input)
      if(!result.ok)return result.error
      commit(result.state);setComposer(null);setScheduledOpen({opener:composer.opener});setToast('Scheduled post updated.');return null
    }
    const result = createPost(world, socialRef.current, { ...input, requestId, viewer })
    if (!result.ok) return result.error
    if (composer?.draftKey) composerDrafts.current.delete(composer.draftKey)
    if (!result.duplicate && !result.data.scheduled) rememberSentGif(input.gif, uid)
    if (!result.data.scheduled && input.groupId) {
      const group=liveGroups(seedData.groups,communityRef.current).find(g=>g.id===input.groupId)
      if(group)saveCommunity({...communityRef.current,groups:{...communityRef.current.groups,[group.id]:{...group,hasNewFor:[...new Set([...group.hasNewFor,...group.memberUids.filter(id=>id!==uid&&!group.mutedUids?.includes(id))])]}}})
    }
    commit(composer?.draftId ? {...result.state,drafts:result.state.drafts.filter(post=>post.id!==composer.draftId)} : result.state);
    if (composer?.initialGroupId && input.groupId === composer.initialGroupId) navigate('group', composer.initialGroupId)
    else navigate('home')
    pendingRestore.current = null; setComposer(null); setPostedTick(tick => tick + 1); scrollRef.current?.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    const thanked = input.addOn.kind === 'thanks' ? firstName(data.people.find(person => person.uid === (input.addOn as { toUid: string }).toUid)?.displayName ?? 'them') : ''
    if(input.addOn.kind==='thanks')setThanksMoment(thanked)
    setToast(result.data.scheduled ? 'Scheduled. Find it in Your menu, Scheduled posts.' : input.addOn.kind === 'thanks' && input.addOn.coins > 0 ? `Thanks sent. ${input.addOn.coins} X-Coins went to ${thanked}.` : 'Posted.')
    return null
  }
  const postScheduledNow = (postId: string, requestId: string): ActionError | null => {
    const waiting = socialRef.current.scheduled.find(p=>p.post.id===postId)
    if(waiting?.post.groupId && !world.groups.some(g=>g.id===waiting.post.groupId && g.memberUids.includes(uid) && !isClosed(g)))return { code:'closed',message:'Join an open group before publishing this scheduled post.',retryable:false }
    const result = publishScheduled(socialRef.current, { requestId, uid, postId })
    if (!result.ok) return result.error
    if (!result.duplicate) rememberSentGif(waiting?.post.gif, uid)
    commit(result.state); navigate('home'); setIncomingShown(true); setPostedTick(tick => tick + 1); setToast('Posted.'); return null
  }
  const cancelScheduledPost = (postId: string): ActionError | null => {
    const result = cancelScheduled(socialRef.current, { uid, postId })
    if (!result.ok) return result.error
    commit(result.state); setToast('Scheduled post deleted.'); return null
  }
  const sendChallenge = (text: string, photo: boolean, requestId: string): { ok: true; data: ChallengeResult } | { ok: false; error: ActionError } => {
    if (!sheet) return { ok: false, error: { code: 'not_found', message: 'This challenge is gone.', retryable: false } }
    const result = takeChallenge(world, socialRef.current, { requestId, postId: sheet.postId, uid, text, photo })
    if (!result.ok) return result
    commit(result.state); return { ok: true, data: result.data }
  }

  const myFavoriteIds = favoritesFor(favoriteSpaces, uid, data.spaces.map(space => space.id))
  const myFavoriteSpaces = myFavoriteIds.map(id => data.spaces.find(space => space.id === id)!).filter(Boolean)
  const toggleFavoriteSpace = (id: string) => {
    const result = toggleFavorite(favoriteSpaces, uid, id)
    if (!result.ok) { setToast('You can keep 2 favorite Spaces. Unstar one first.'); return }
    setFavoriteSpaces(result.favorites)
    const space = data.spaces.find(item => item.id === id)
    if (space) setToast(result.added ? `${spaceLabel(space)} added to favorites.` : `${spaceLabel(space)} removed from favorites.`)
  }

  const enterSpace = (id: string, opener: HTMLElement | null) => {
    if (!canReadCommunity) return
    const space = data.spaces.find(item => item.id === id)
    if (!space) return
    recordLocation(detailPath('space', id), { returnable: true, opener })
    setBarsNotice(false); setToast(''); setPanel(null); setDestination(null); setThread(null)
    if (!space.available) { setStandin({ id, name: space.name, opener }); return }
    setDetailStack([]); setActiveSpace({ id }); setBarsOff(space.opensWith === 'bars_off')
    pendingRestore.current = { key: locationRef.current.key, top: 0, focus: null }
  }
  const leaveSpace = () => returnTo('/spaces')
  const saveDetails = (details: ShippingDetails) => {
    const result = saveShipping(world, socialRef.current, viewer, details)
    if (!result.ok) return result.error.message
    commit(result.state); return null
  }
  const sendSpace = (input: Omit<SpaceSubmission, 'id' | 'uid' | 'status'>, requestId: string, revisionId?: string) => {
    const result = submitSpace(world, socialRef.current, viewer, input, requestId, revisionId)
    if (!result.ok) return result.error.message
    commit(result.state); setToast('Submission saved for engineer review (simulated). No app connected.'); return null
  }
  const eventRows: InboxItem[] = accessibleEvents.filter(e => going[e.id] && Date.parse(e.startsAt)-3600000 <= DEMO_NOW).map(e => ({ id: `event-${e.id}-${uid}`, uid, kind: 'event', actorUids: [], eventId: e.id, text: `${e.title} · You’re in. Starts ${new Intl.DateTimeFormat('en',{ timeZone:zone, dateStyle:'medium',timeStyle:'short' }).format(new Date(e.startsAt))} (${zone}).`, publishedAt: new Date(Date.parse(e.startsAt)-3600000).toISOString(), needsAction:false }))
  const invitations = eventInvitations(accessibleEvents, data.groups, viewer, going, social.inboxDone[uid] ?? [], zone)
  const inboxRows = visibleNotifications([...inboxFor(world, social, viewer), ...eventRows, ...invitations], { ...preferences, repliesAndMentions:true })
    .filter(row => row.target || (row.kind === 'event' ? deliveryOverrides[uid]?.eventInvitesInbox !== false : row.kind === 'group_post' ? deliveryOverrides[uid]?.groupPostsInbox !== false : true)).sort((a,b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  const unreadCount = inboxAttentionCount(inboxRows, social.inboxRead[uid] ?? [])
  const openInboxItem = (row: InboxItem, opener: HTMLElement) => {
    commit(markInboxRead(socialRef.current, uid, [row.id]))
    if (row.kind === 'event') { navigate('calendar');setSelectedEventId(row.eventId) }
    else if (row.kind === 'reward') openLedger(opener)
    else if (row.target === 'referral') navigate('refer')
    else if (row.target === 'client') openProfile(uid, opener)
    else if (row.target === 'moderation') setToast(row.text)
    else if (row.kind === 'trophy') navigate('achievements')
    else if (row.postId) openThread(row.postId, opener)
  }
  const replyInbox = (row: InboxItem, body: string, requestId: string, gif?: GifItem): string | null => {
    if (!row.postId) return 'This post is unavailable.'
    const result = createReply(world, socialRef.current, { requestId, postId: row.postId, viewer, body: mentionsToTokens(body, data.people), photos: 0, quotedReplyId: row.replyId ?? null, gif })
    if (!result.ok) return result.error.message
    if (!result.duplicate) rememberSentGif(gif, uid)
    commit(markInboxDone(result.state, uid, [row.id])); return null
  }
  const searchResults = searchDemo(data, world, social, uid, query, { ...balance, candy_cane: canes })
  const openResult = (result: SearchResult, opener: HTMLElement) => {
    setRecent(previous => ({...previous, [uid]: rememberSearch(previous[uid] ?? [], query)}))
    if (result.kind === 'People') openProfile(result.id, opener)
    else if (result.kind === 'Posts') { if (result.title === 'Say hi') autoAction(result.id, opener); else openThread(result.id, opener) }
    else if (result.kind === 'Groups') openGroup(result.id)
    else if (result.kind === 'Events') { navigate('calendar');setSelectedEventId(result.id) }
    else if (result.kind === 'Spaces') enterSpace(result.id, opener)
    else setDestination({ result, opener })
  }
  const profileIndex = detailStack.findLastIndex((d, i) => d.kind === 'profile' && (screen !== 'search' || i >= searchDepth))
  const profilePage = profileIndex >= 0
  useMobileBars({ shell:shellRef, scroller:scrollRef, header:headerRef, bottom:bottomRef, space:spaceChromeRef,
    pageKey:`${screen}:${activeSpace?.id ?? ''}:${barsOff}:${role}:${resetKey}:${detailStack.length}:${ordersOpen}:${searchOverlay}` })
  const detailPost = (postId: string, opener: HTMLElement) => { if (openThread(postId, opener)) setDetailSuspended(true) }

  const activeGroup = data.groups.find(g => g.id === groupId)
  const openGroup = (id: string) => {
    const group = data.groups.find(g => g.id === id); if (!group) return
    const read = changeGroup(data.people,group,uid,'read')
    if (typeof read !== 'string') saveCommunity({ ...communityRef.current, groups: { ...communityRef.current.groups, [id]: read } })
    navigate('group', id); setGroupId(id)
  }
  const groupAction = (group: typeof data.groups[number], action: GroupAction, target?: string) => {
    const latest = liveGroups(seedData.groups,communityRef.current).find(g=>g.id===group.id); if(!latest)return
    const next = changeGroup(data.people,latest,uid,action,target)
    if (typeof next === 'string') { setToast(next); return }
    saveCommunity({ ...communityRef.current, groups: { ...communityRef.current.groups, [group.id]: next } })
    if (action === 'goal' && !isClosed(latest)) {
      const id=`goal-${group.id}`
      commit({ ...socialRef.current, posts: [...socialRef.current.posts, { id, type:'auto', authorUid:'nxtu', groupId:group.access === 'invite_only' ? group.id : null, body:'', publishedAt:new Date(DEMO_NOW+1000).toISOString(), edited:false,replyCount:0,reactionCounts:{high_five:0,heart:0,check:0},photos:0,linkPreview:null, auto:{kind:'group_goal',refId:group.id,headline:`${group.name} reached its goal`,detail:group.goal??'',buttonText:'See the group',countLine:null} }] })
    }
    if(action==='remove')navigate('groups')
    if(action!=='read')setToast(action === 'invite' ? 'Invitation saved (simulated). Switch to that persona to join.' : action==='remove_post' ? 'Group post removed for this session.' : 'Group updated.')
  }
  const saveGroupDraft = (draft: GroupDraft) => {
    const existing=groupForm?.id ? liveGroups(seedData.groups,communityRef.current).find(g=>g.id===groupForm.id) : undefined
    const group=saveGroup(data.people,uid,draft,`g-live-${crypto.randomUUID()}`,existing)
    if(typeof group==='string')return group
    saveCommunity({ ...communityRef.current, groups:{ ...communityRef.current.groups,[group.id]:group } });setGroupForm(null);navigate('group');setGroupId(group.id);return null
  }
  const addEvent = (draft: EventDraft, banner: boolean, announcement?:string|null) => {
    const event=createEvent(data.people,data.groups,uid,draft,`e-live-${crypto.randomUUID()}`)
    if(typeof event==='string')return event
    const currentBanners=bannersFor(data.banners,socialRef.current,world)
    if (banner && !globalEventTarget(event, data.groups)) return 'Private group events stay in their group.'
    if(banner && !isAdministrator(viewer))return 'Only admins can add a banner.'
    let nextSocial=socialRef.current
    if(announcement!==null&&announcement!==undefined){
      const error=eventAnnouncement(data.people,data.groups,uid,event,announcement)
      if(error)return error
      const result=createPost(world,nextSocial,{requestId:`event-announcement-${event.id}`,viewer,groupId:announcement||null,body:`${event.title}\n${draft.about}\n${eventLocal(event.startsAt,zone)} (${zone})`,photos:0,addOn:{kind:'none'},lock:null,putInBanner:false,scheduledFor:null})
      if(!result.ok)return result.error.message
      nextSocial={...result.state,posts:result.state.posts.map(p=>p.id===result.data.ref?{...p,eventId:event.id}:p)}
    }
    saveCommunity({ ...communityRef.current,events:[...communityRef.current.events,event] })
    if(nextSocial!==socialRef.current){commit(nextSocial);setPostedTick(t=>t+1)}
    if(banner)commit({...socialRef.current,banners:[...socialRef.current.banners,{id:`banner-${event.id}`,order:currentBanners.length+1,image:event.image,title:event.title,line:event.about??'',buttonText:'See the event',buttonColor:'purple',tone:'light',dotTone:'dark',lastEditedByUid:uid,lastEditedAt:new Date(DEMO_NOW).toISOString(),eventId:event.id}]})
    setToast('Fictional event created for this session.');return null
  }
  const feedBanners = canReadCommunity ? bannersFor(data.banners, social, world) : []
  const eventProps = { events:accessibleEvents,groups:data.groups,viewer,people:data.people,profiles:data.profiles,attendance,counts:eventCounts,zone,onToggle:toggleEvent,onAddCalendar:addCalendar,onSpace:enterSpace }
  const hidePost = (id:string) => setHidden(previous=>({...previous,[uid]:[...(previous[uid]??[]),id]}))
  const votePost = (id: string, option: number) => {
    const post = posts.find(post => post.id === id)
    if (!post || !writablePost(id)) { setToast('This poll is unavailable or read only.'); return }
    setVotes(previous => castPollVote(previous, post, uid, option))
  }
  const groupFeed = activeGroup && canReadGroup(activeGroup,viewer) ? posts.filter(p=>p.groupId===activeGroup.id && canSeePost(world,p,uid) && !(hidden[uid]??[]).includes(p.id)).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)) : []
  const switchPersona = (next: PreviewRole) => {
    const sameSurface = canReadCommunity && (
      route.kind === 'people' || route.kind === 'group' ||
      (route.kind === 'screen' && !['admin','recruitCandidates','recruitReferrals','wizard'].includes(route.screen))
    )
    const nextPath = next === 'Public Visitor' ? '/' : next === 'Space Maker' ? '/sandbox' : next === 'Candidate' ? '/candidate' :
      sameSurface ? location.pathname.slice(appPath('', base).length) : '/feed'
    setToast('')
    setRetainedPage(null)
    setRole(next)
    setReporting(null)
    setWelcomePreview(null)
    setCandidateSession(null)
    setExpiredCandidateLink(false)
    goTo(nextPath, { replace: true })
    if (nextPath === '/feed') pendingRestore.current = {
      key: locationRef.current.key, top: savedFeed.current.get(next) ?? 0,
    }
    if (sameSurface && nextPath === '/search') setSearchOverlay(searchOverlay)
  }
  const candidatePath = (page: CandidatePage) => page === 'application' ? '/candidate' : '/candidate/' + page
  const redeemLink = new URLSearchParams(location.search).get('link')
  useEffect(() => {
    if (!redeemLink || route.kind !== 'candidate') return
    setToast('')
    const outcome = redeemCandidateLink(recruitingRef.current, redeemLink, Date.now())
    if (outcome.ok) {
      saveRecruiting(outcome.state)
      setCandidateSession({ ...demoCandidate, uid:outcome.data.uid, displayName:outcome.data.name })
      setRole('Candidate')
      setExpiredCandidateLink(false)
    } else setExpiredCandidateLink(true)
    goTo('/candidate', { replace:true })
  // Link redemption is a one-time navigation action.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redeemLink])
  const requestCandidateLink = (email: string) => saveRecruiting(sendCandidateLink(recruitingRef.current,email,Date.now(),crypto.randomUUID()))
  const addRecruitingCandidate = (input: Parameters<typeof addCandidate>[2]) => {
    const result = addCandidate(recruitingRef.current,viewer,input,crypto.randomUUID(),Date.now(),crypto.randomUUID())
    if (!result.ok) return result.error
    saveRecruiting(result.state); setToast('Candidate added. Dummy sign-in link ready.')
    return null
  }
  const changeCandidate = (candidateUid: string, action: Parameters<typeof updateCandidate>[3]) => {
    const result = updateCandidate(recruitingRef.current,viewer,candidateUid,action,Date.now(),crypto.randomUUID())
    if (!result.ok) return result.error
    saveRecruiting(result.state)
    if (action.kind === 'hire' && action.memberUid && data.people.some(person => person.uid === action.memberUid && canAccessCommunityData(person))) {
      const memberUid = action.memberUid
      setHiredLinks(rows => ({...rows,[memberUid]:candidateUid}))
      setWelcomeRecords(rows => ({ ...rows, [memberUid]: { version:welcomeHistory.at(-1)!, case:'hired',
        wizardUid:'demo-rafa', completed:[], answers:{} } }))
    }
    setToast(action.kind === 'resend' ? 'Dummy sign-in link renewed.' : 'Candidate updated.')
    return null
  }
  const refer = (input: Parameters<typeof submitReferral>[2]) => {
    const result = submitReferral(recruitingRef.current,viewer,input,crypto.randomUUID(),Date.now())
    if (!result.ok) return result.error
    saveRecruiting(result.state); setToast('Referral sent to recruiting.')
    return null
  }
  const changeReferral = (id: string, stage: Parameters<typeof stageReferral>[3]) => {
    const result = stageReferral(recruitingRef.current,viewer,id,stage)
    if (!result.ok) return result.error
    saveRecruiting(result.state)
    const { data } = result
    const notice: import('./types').InboxItem = { uid:data.referrerUid, id:crypto.randomUUID(),kind:'trophy', actorUids:[uid],
      text:`Referral update · ${data.name}: ${data.stage}`, publishedAt:new Date(DEMO_NOW).toISOString(), needsAction:false, target:'referral' }
    setReleaseNotices(rows => [...rows,notice])
    return null
  }
  const signIn = () => {
    if (!canReadCommunity) { setRole('Member'); setCandidateSession(null) }
    goTo('/feed')
  }
  const isLandingVisitor = route.kind === 'entrance' && !canReadCommunity
  // Public demo controls edit only the bundled Member fixture.
  const testUid = isLandingVisitor ? previewPersonas.Member : uid
  const testWorld = isLandingVisitor ? {
    ...world, people: mockData.people, itemTypes: mockData.itemTypes, startingBalances: mockData.startingBalances,
  } : world
  const testBalance = isLandingVisitor ? balanceFor(testWorld, social, testUid) : balance
  const testItems = isLandingVisitor ? mockData.itemTypes.map(item => ({
    ...item, held: testBalance[item.id] ?? 0,
  })) : items
  const devBar = <DevBar source={isLandingVisitor ? 'memory' : source} theme={theme} onTheme={setTheme} view={previewView}
    onView={setPreviewView} role={role} items={testItems} onRole={switchPersona}
    onBalance={(id, value) => {
      if (!canReadCommunity && !isLandingVisitor) return
      const result = testItemBalance(testWorld, socialRef.current, testUid, id, value)
      if (result.ok) commit(result.state); else setToast(result.error.message)
    }} onReset={reset} />
  const specialView = (content: React.ReactNode) => <div className="preview-workspace">
    <div className={`app-viewport ${previewView === 'mobile' ? 'phone-frame' : ''}`}>
      <div className="app-shell flex flex-col bg-page text-ink" data-ui>{content}{toast && <Toast key={toastState.id} message={toast} />}</div>
    </div>{devBar}
  </div>
  const entranceReturn = <EntranceAction path="/" onOpen={() => returnTo('/')}>Return to entrance</EntranceAction>
  const feedReturn = <EntranceAction path="/feed" onOpen={() => goTo('/feed', { replace: true })}>Return to Feed</EntranceAction>
  const notFound = () => specialView(<EntranceFrame title="Page not found" description="This page is unavailable or the link has changed.">
    {isSpaceMaker(viewer)
      ? <EntranceAction path="/sandbox" onOpen={() => goTo('/sandbox', { replace: true })}>Return to sandbox</EntranceAction>
      : canReadCommunity ? feedReturn : entranceReturn}
  </EntranceFrame>)

  if (route.kind === 'entrance') return <LandingPage onSignIn={signIn} view={previewView} prototypeBar={devBar} onCandidateLink={requestCandidateLink} />
  if ((route.kind === 'candidate' || route.kind === 'candidate-page') && !isSpaceMaker(viewer)) {
    const candidate = expiredCandidateLink ? undefined : candidateFor(recruiting,viewer)
    if (!candidate) {
      if (canReadCommunity && !redeemLink && !expiredCandidateLink) return notFound()
      const expired = expiredCandidateLink || new URLSearchParams(location.search).get('preview') === 'expired'
      return <CandidateSignIn expired={expired} onReturn={() => returnTo('/')} onRequest={requestCandidateLink} />
    }
    return specialView(<CandidatePages key={candidate.uid} record={candidate} recruiter={data.people.find(person => person.uid === candidate.recruiterUid)}
      page={route.kind === 'candidate-page' ? route.page : 'application'} onPage={page => goTo(candidatePath(page))}
      headStart={headStarts[uid]} onHeadStart={value => setHeadStarts(rows => ({...rows,[uid]:value}))} onSignOut={() => switchPersona('Public Visitor')}/>)
  }
  if (route.kind === 'sandbox' && canCreateSpace(viewer, { kind: 'sandbox', id: 'demo-sandbox' })) {
    return specialView(<EntranceFrame title="Space sandbox"
      description="Submit a fictional Space build and track its review.">
      <SpaceSubmissions active showAdd pending={submissionsFor(world, social).filter(row => row.uid === uid && !social.reviews[row.id])} returned={returnedSubmissions(world,social,uid)} onSubmit={sendSpace} />
      {entranceReturn}
    </EntranceFrame>)
  }
  if (!canReadCommunity || route.kind === 'sandbox' || route.kind === 'not-found' ||
    (route.kind === 'candidate' || route.kind === 'candidate-page') ||
    (route.kind === 'screen' && ['recruitCandidates','recruitReferrals'].includes(route.screen) && !canManageRecruiting(viewer)) ||
    (route.kind === 'screen' && route.screen === 'wizard' && !isWizard(viewer) && !isAdmin(world,viewer)) ||
    (route.kind === 'screen' && route.screen === 'admin' && !isAdmin(world, viewer)) ||
    (route.kind === 'screen' && ['items','itemLedger'].includes(route.screen) && !itemOwner) ||
    (route.kind === 'space' && !data.spaces.some(space => space.id === route.id)) ||
    (route.kind === 'profile' && route.id !== 'me' && !data.people.some(person => person.uid === route.id)) ||
    (route.kind === 'group' && !data.groups.some(group => group.id === route.id)) ||
    (route.kind === 'post' && !threadPost && !thread?.openedHere)) return notFound()

  const utilitySourceKey = location.utility ? location.previousKey
    : ordersOpen && location.previousKey ? views.current.get(location.previousKey)?.utilitySourceKey : undefined
  const suspendedPage = utilitySourceKey && retainedPage?.key === utilitySourceKey ? retainedPage : null
  const threadContent = thread && threadPost && <Thread readOnly={!!threadPost.groupId && data.groups.some(g=>g.id===threadPost.groupId&&isClosed(g))} key={`${thread.postId}-${thread.n}`} post={threadPost} viewer={viewer} people={data.people}
      replies={visibleReplies(world, social, threadPost, viewer)} replyTotal={replyCountFor(social, threadPost, viewer)}
      participants={thanksParticipants(world, social, threadPost)} thanksTotal={thanksView(social, threadPost)?.totalCoins ?? 0}
      initialQuoteId={thread.quoteId} prefill={thread.prefill} returnFocus={thread.opener} mineFor={mineFor} countsFor={countsFor} onReaction={toggleReaction} onClose={() => returnTo('/feed')} onSend={sendReply} />
  const revealDetail = (ownerUid: string, field: ProfileDetailsField) => {
    const result = showProfileDetail(world,socialRef.current,viewer,ownerUid,field)
    if (!result.ok) { setToast(result.error.message); return null }
    commit(result.state)
    return result.data
  }
  const addAchievement = (name: string, value: import('./types').Trophy['value'], threshold: number) => {
    if (!isAdmin(world,viewer) || !name) return
    const metrics = { servant_heart: 'thanks_received', grateful_mind: 'thanks_given', kmf: 'challenges_taken', was_there: null }
    setMoreAchievements(rows => [...rows, { id: crypto.randomUUID(), name, value, kind: value === 'was_there' ? 'given' : 'automatic',
      metric: metrics[value], threshold: value === 'was_there' ? null : threshold }])
  }
  const grantAchievement = (id: string, recipients: string[]) => {
    const item = world.trophies?.find(trophy => trophy.id === id && trophy.kind === 'given')
    if (!item || !isAdmin(world,viewer)) return
    const current = socialRef.current
    const at = new Date(DEMO_NOW).toISOString()
    const recipientsToGrant = data.people.filter(person => recipients.includes(person.uid) &&
      !awardsFor(world,current,person.uid).some(award => award.trophyId === id))
    if (!recipientsToGrant.length) return
    commit({ ...current, earnedTrophies: [...current.earnedTrophies, ...recipientsToGrant.map(person => ({ uid: person.uid, trophyId: id, awardedAt: at }))],
      audit: [...current.audit, { id: crypto.randomUUID(), actorUid: uid, action: 'grant_achievement', target: id, reason: recipientsToGrant.map(person => person.uid).join(','), at }] })
  }
  const shareAchievement = (body: string) => {
    const result = createPost(world,socialRef.current,{requestId:crypto.randomUUID(),viewer,groupId:null,body,photos:0,addOn:{kind:'none'},lock:null,putInBanner:false,scheduledFor:null})
    if (result.ok) { commit(result.state); setPostedTick(tick => tick + 1); navigate('home'); setToast('Posted.') }
    else setToast(result.error.message)
  }
  const postReport = (post:Post, opener:HTMLElement) => {
    if (canReadCommunity && canReadPost(world,socialRef.current,post,uid)) setReporting({post,opener})
  }
  const auditRelease = (action: string, target: string, reason = '') => {
    const current = socialRef.current
    commit({...current,audit:[...current.audit,{id:crypto.randomUUID(),actorUid:uid,action,target,reason,at:new Date().toISOString()}]})
  }
  const saveReport = (reason:string) => {
    if (!reporting || !reason.trim()) return
    const { post } = reporting
    setReports(rows => {
      const existing = rows.find(row => row.post.id === post.id && !row.decision)
      if (existing?.reporterUids.includes(uid)) return rows
      return existing ? rows.map(row => row.id === existing.id ? { ...row,reasons:[...row.reasons,reason],reporterUids:[...row.reporterUids,uid] } : row)
        : [...rows,{id:crypto.randomUUID(),post,reasons:[reason],reporterUids:[uid],at:new Date().toISOString()}]
    })
    setReporting(null);setToast('Report sent. Only admins see reports.')
  }
  const decideReport = (id:string,decision:'kept'|'removed',reason:string) => {
    const report = reports.find(row => row.id===id && !row.decision)
    if (!report || !isAdmin(world,viewer)) return 'This report is unavailable.'
    if (decision === 'removed' && !reason.trim()) return 'Enter a reason for removing the post.'
    setReports(rows => rows.map(row => row.id === id ? {...row,decision,reason} : row))
    if (decision === 'removed') {
      const state = socialRef.current
      commit({...state, removedByModeration:[...(state.removedByModeration ?? []),report.post.id]})
      setReleaseNotices(rows => [...rows,{id:crypto.randomUUID(),uid:report.post.authorUid,kind:'trophy',target:'moderation',actorUids:[],
        text:'Your post was removed. ' + reason,publishedAt:new Date(DEMO_NOW).toISOString(),needsAction:false}])
    }
    auditRelease('report_' + decision,id,reason)
    return null
  }
  const changeRole = (personUid:string,role:ScopedGrant['kind'],enabled:boolean) => {
    const person = data.people.find(person => person.uid===personUid)
    if (!person || person.uid === uid || !isAdmin(world,viewer) || (role === 'admin' && !canSeeCoinValue(viewer))) return
    const grant:ScopedGrant = role === 'wizard' ? {kind:'wizard',spaceIds:[]} : role === 'space_maker' ? {kind:'space_maker',sandboxId:'demo-sandbox'} : {kind:role}
    setStaffOverrides(rows => ({...rows,[personUid]:{...rows[personUid], grants:[...person.grants.filter(row => row.kind !== role),...(enabled ? [grant] : [])]}}))
    auditRelease('role_updated',personUid,role)
  }
  const saveClient = (id:string,value:boolean) => {
    if (!isAdmin(world,viewer)) return
    const client = clients.find(row => row.id===id)
    if (!client) return
    setClients(rows => rows.map(row => row.id === id ? {...row,allowed:value,askedBy:undefined,changedAt:new Date().toISOString()} : row))
    if (client.askedBy) setReleaseNotices(rows => [...rows,{id:crypto.randomUUID(),uid:client.askedBy!,kind:'trophy',target:'client',actorUids:[],
      text:value ? `${client.name} can now be named on your profile.` : `${client.name} can’t be named on profiles.`,publishedAt:new Date(DEMO_NOW).toISOString(),needsAction:false}])
    auditRelease('client_updated',id,value?'Can be named':'Can’t be named')
  }
  const profile = data.profiles.find(person => person.uid===uid)
  const welcomeVersion = welcomeHistory.at(-1)!
  const savedWelcome = welcomeRecords[uid]
  const progress = welcomePreview ?? (savedWelcome && (savedWelcome.completed.length || savedWelcome.finished)
    ? savedWelcome
    : { ...savedWelcome, version:welcomeVersion, case:savedWelcome?.case ?? 'new', completed:[], answers:{}, wizardUid:savedWelcome?.wizardUid ?? 'demo-rafa' })
  const newcomerWizard = data.people.find(person => person.uid === (savedWelcome?.wizardUid ?? data.newcomer.buddyUid))
  const newcomerWizardProfile = data.profiles.find(person => person.uid === newcomerWizard?.uid)
  const newcomerCall = accessibleEvents.find(event => event.title === 'New at X-Team call')
  const firstSteps = newcomerFirstSteps(savedWelcome, newcomerWizard?.displayName.split(' ')[0] ?? 'your Wizard', {
    call: !!(newcomerCall && going[newcomerCall.id]),
    hello: social.posts.some(post => post.authorUid === uid && !post.auto) || social.replies.some(reply => reply.authorUid === uid),
  })
  const showFirstSteps = !!viewer.newcomer && firstSteps.some(step => !step.done)
  // Welcome Crew: whoever has the Settings switch on. Their role comes from the seed, or from the client on their profile, else Guide.
  const crewRole = (person:string):CrewRole => crewSeed[person] ?? (profileChoices[person]?.showClient ? {kind:'client',clientId:profileChoices[person]?.clientId} : {kind:'guide'})
  const joinedCrew = (person:string) => !!(preferenceOverrides[person] ?? data.seededPreferences?.[person] ?? data.defaultPreferences).buddyVolunteer
  const crew = crewMembers(data.people.filter(person => !person.newcomer && person.accountType === 'member').map(person => person.uid), joinedCrew,
    Object.fromEntries(data.people.map(person => [person.uid, crewRole(person.uid)])), clients, uid)
  const inCrew = !viewer.newcomer && joinedCrew(uid)
  const sendCrewAsk = (text:string) => {
    const result = postAsk(crewAsks, uid, text, new Date(DEMO_NOW).toISOString())
    if (!result.ok) return result.reason === 'empty' ? 'Write what you need first.' : 'Keep it short: 280 characters or fewer.'
    setCrewAsks(result.asks); setToast(`Sent to the Welcome Crew (${crew.length} people). You’ll see here who picks it up.`); return null
  }
  const takeCrewAsk = (id:string) => {
    const result = takeAsk(crewAsks, id, uid, inCrew)
    if (!result.ok) { setToast(result.reason === 'taken' ? 'Someone already took this one.' : result.reason === 'not-crew' ? 'Join the Welcome Crew to pick up asks.' : 'This ask is unavailable.'); return }
    const from = data.people.find(person => person.uid === crewAsks.find(ask => ask.id === id)?.fromUid)
    setCrewAsks(result.asks); setToast(`You’re on it. ${from?.displayName.split(' ')[0] ?? 'The newcomer'} sees your name (simulated).`)
  }
  const firstStep = (key:string, opener:HTMLElement) => {
    if (key === 'book') setFeedBooking(opener)
    else if (key === 'call' && newcomerCall && !going[newcomerCall.id]) toggleEvent(newcomerCall.id)
    else if (key === 'hello') openFreshComposer(opener)
    else if (key === 'mark' || key === 'wizard') openWelcome()
  }
  const updateWelcome = (value:WelcomeProgress) => {
    if (welcomePreview) setWelcomePreview(value)
    else if (canReadCommunity) setWelcomeRecords(rows => ({...rows,[uid]:value}))
  }
  const finishWelcome = () => {
    if (progress.finished || welcomeSteps(progress.version,progress.case).some(step => !progress.completed.includes(step))) return
    updateWelcome({...progress,finished:true})
    if (welcomePreview) return
    const current = socialRef.current
    if (current.receipts['welcome:'+uid]) return
    const at = new Date(DEMO_NOW).toISOString()
    const reward = progress.version.reward
    const parseTags = (text?:string) => text?.split(',').map(tag => tag.trim()).filter(Boolean).slice(0,12)
    const headStart = progress.answers.copyHeadStart ? headStarts[hiredLinks[uid]] : undefined
    const houseName = progress.answers.house ?? profile?.house
    const roleTitle = progress.answers.role ?? profile?.roleTitle
    const cityName = progress.answers.city?.split(',')[0] ?? profile?.city
    const helps = parseTags(headStart?.helps ?? progress.answers.helps) ?? []
    const into = parseTags(headStart?.into ?? progress.answers.into) ?? []
    const wizardFirst = data.people.find(person => person.uid === progress.wizardUid)?.displayName.split(' ')[0]
    const listWords = (words:string[]) => words.length < 2 ? words.join('') : `${words.slice(0,-1).join(', ')} and ${words.at(-1)}`
    setProfileChoices(rows => ({...rows,[uid]:{...rows[uid],helpsWith:parseTags(headStart?.helps ?? progress.answers.helps),
      into:parseTags(headStart?.into ?? progress.answers.into),photo:progress.answers.photo ?? headStart?.photo ?? rows[uid]?.photo}}))
    if (progress.answers.house) setHouseOverrides(rows => ({...rows,[uid]:progress.answers.house!}))
    if (progress.answers.calendar) changePreference('allEventsToGoogle',true)
    if (progress.answers.slack) setDeliveryOverrides(rows => ({...rows,[uid]:{...rows[uid],repliesAndMentionsSlack:true}}))
    commit({...current,
      receipts:{...current.receipts,['welcome:'+uid]:'arrived'},
      earnedTrophies:[...current.earnedTrophies,{uid,trophyId:'arrived',awardedAt:at}],
      coinDelta:{...current.coinDelta,[uid]:(current.coinDelta[uid]??0)+reward},
      ledger:reward ? [...current.ledger,{id:'welcome:'+uid,uid,itemTypeId:'xcoin',delta:reward,why:'reward',reason:'Arrived',balanceAfter:balance.xcoin+reward,refType:'admin',refId:'welcome',otherUid:'nxtu',publishedAt:at}] : current.ledger,
      posts:[...current.posts,{id:'new-at:'+uid,type:'auto',authorUid:uid,body:'',publishedAt:at,groupId:null,
        reactionCounts:{high_five:0,heart:0,check:0},edited:false,replyCount:0,photos:0,linkPreview:null,
        auto:{kind:'new_member',refId:uid,headline:`${viewer.displayName} joined X-Team`,detail:[roleTitle,cityName,houseName && `House ${houseName}`].filter(Boolean).join(' · '),
          buttonText:'Say hi',countLine:'Be the first to welcome them',card:{colour:progress.answers.cardColour,photo:progress.answers.photo,house:houseName,role:[roleTitle,cityName].filter(Boolean).join(' · '),
            blurb:[helps.length ? `Helps with ${listWords(helps).toLowerCase()}.` : '',into.length ? `Into ${listWords(into).toLowerCase()}.` : '',wizardFirst ? `Wizard: ${wizardFirst}.` : ''].filter(Boolean).join(' ')}}}]})
  }
  const exportMyData = () => {
    const payload = { profile, choices:profileChoices[uid], preferences, delivery:deliveryOverrides[uid],
      posts:allPosts(world,social).filter(post => post.authorUid===uid), ledger:ledgerFor(social,viewer,uid),
      privateDetails:ownPrivateDetails(world,social,viewer), consent:welcomeRecords[uid]?.answers.noticeAt }
    const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}))
    const link=document.createElement('a');link.href=url;link.download='nxtu-my-data.json';link.click()
    setTimeout(() => URL.revokeObjectURL(url),1000)
  }
  const year = profile ? Math.floor(memberMonths(profile.xteamerSince,openedAt)/12) : 0
  const today = new Date(openedAt).toISOString().slice(0,10)
  const isAnniversary = profile && year > 0 && year <= 9 && anniversaryDate(profile.xteamerSince,year).toISOString().startsWith(today)
  const anniversaryOpen = screen === 'home' && !activeSpace && !profilePage && !ordersOpen && isAnniversary && seenAnniversary[uid] !== today
  const finishAnniversary = (share: boolean) => {
    setSeenAnniversary(rows => ({...rows,[uid]:today}))
    if (share) shareAchievement(`${viewer.displayName} celebrates ${year} ${year === 1 ? 'year' : 'years'} as a member.`)
  }
  const fullWelcome = screen === 'welcome' && !ordersOpen && !profilePage
  const staffWorkspace = ['admin','recruitCandidates','recruitReferrals'].includes(screen) && !ordersOpen && !profilePage
  const pageContent = <>
    {detailStack.map((detail, index) => detail.kind === 'profile' ? <div key={`${index}-${detail.uid}`} hidden={index !== profileIndex}><Profile sourceScroll={detail.sourceScroll}
      data={data} world={world} state={social} person={data.people.find(person => person.uid === detail.uid)!} viewer={viewer} opener={detail.opener}
      choices={profileChoices[detail.uid] ?? {}} clients={clients} onUpdate={patch => {
        if (detail.uid === uid) setProfileChoices(rows => ({ ...rows, [uid]: { ...rows[uid], ...patch } }))
      }}
      onAskClient={name => { if (detail.uid !== uid) return
        const id = crypto.randomUUID()
        setClients(rows => [...rows, { id, name: name.trim(), allowed: false, askedBy: uid }])
        setProfileChoices(rows => ({...rows,[uid]:{...rows[uid],clientId:id,showClient:true}}))
        setToast('Asked · waiting for an admin')
      }}
      onShow={revealDetail} onClose={() => returnTo('/people')} onLedger={openLedger} onOrders={openOrders}
      onAchievements={() => navigate('achievements')} onPost={detailPost} onNotice={setToast} onSearch={(text, opener) => beginSearch(text, 'All', opener)}
      onThank={(toUid, opener) => { navigate(screen); openFreshComposer(opener, {initialThanksUid:toUid}) }} /></div> : null)}
    <div hidden={profilePage}>
          {activeSpace && <Space key={`${activeSpace.id}-${uid}-${resetKey}`} id={activeSpace.id} data={data} world={world} state={social} viewer={viewer} held={balance.xcoin} onSave={saveDetails} onLedger={openLedger} onOrders={openOrders} onSpend={(itemId, requestId) => {
            const result = requestSpaceSpend(world, socialRef.current, { viewer, spaceId: activeSpace.id, itemId, requestId, confirmed: true })
            if (!result.ok) return { ok: false, message: result.error.message }
            commit(result.state); return { ok: true, data: result.data }
          }} />}
          <div hidden={!!activeSpace}>
          {screen === 'admin' && isAdmin(world,viewer) && <AdminFrame section={adminSection} counts={{
              reports:reports.filter(report => !report.decision).length,
              clients:clients.filter(client => client.askedBy).length,
              spaces:submissionsFor(world,social).filter(submission => !social.reviews[submission.id]).length,
            }} onSection={openAdminSection} onBack={() => navigate('home')}>
            {adminSection === 'reports' && <Reports {...{reports,people:data.people}} onDecide={decideReport} onMessage={() => setToast('Slack messaging is simulated.')}/>}
            {adminSection === 'people' && <AdminPeople viewer={viewer} people={data.people} profiles={data.profiles} world={world} state={social}
              onShow={revealDetail} onLedger={openLedger} onRoles={changeRole}
              onHouse={(personUid,house,reason) => { if (isAdmin(world,viewer) && reason.trim()) {setHouseOverrides(rows => ({...rows,[personUid]:house}));auditRelease('house_changed',personUid,reason)} }}
              onDisable={(personUid,value) => {if (isAdmin(world,viewer) && uid!==personUid) {setStaffOverrides(rows => ({...rows,[personUid]:{...rows[personUid],status:value?'disabled':'active'}}));auditRelease('access_changed',personUid,value?'Disabled':'Restored')} }}/>}
            {adminSection === 'clients' && <AdminClients clients={clients} people={data.people} onSave={saveClient}
              profilesShown={id => Object.values(profileChoices).filter(choice => choice.clientId===id && choice.showClient && clients.some(row => row.id===id && row.allowed)).length}
              onAdd={name => {if (isAdmin(world,viewer) && name && !clients.some(row => row.name.toLowerCase()===name.toLowerCase())) {setClients(rows => [...rows,{id:crypto.randomUUID(),name,allowed:false}]);auditRelease('client_added',name)}}}/>}
            {adminSection === 'onboarding' && <WelcomeEditor version={welcomeVersion} history={welcomeHistory}
              onPublish={(steps,reward,content) => {if (isAdmin(world,viewer)) {setWelcomeHistory(rows => [...rows,{id:welcomeVersion.id+1,steps,reward,content}]);auditRelease('welcome_published',String(welcomeVersion.id+1));setToast('Onboarding changes published.')}}}
              onPreview={(source:WelcomeCase,steps,reward,content) => {setWelcomePreview({version:{...welcomeVersion,steps,reward,content},case:source,completed:[],answers:{},wizardUid:'demo-rafa'});goTo('/welcome',{returnable:true})}}/>}
            {adminSection === 'achievements' && <Achievements viewer={viewer} profile={profile} world={world} state={social} attendance={attendance} onShare={shareAchievement} onCreate={addAchievement} onGrant={grantAchievement}/>}
            {(['items','banners','spaces'] as const).some(key => key===adminSection) && <Admin embedded key={adminSection} world={world} state={social} viewer={viewer}
              tab={(adminSection==='banners'?'Banners':adminSection==='spaces'?'Space Submissions':'Items') as AdminTab} onTab={() => {}}
              onAction={adminAction} onAddSpace={sendSpace} initialBannerId={adminBannerId} onClearBanner={() => setAdminBannerId(null)}/>}
          </AdminFrame>}
          {screen === 'settings' && <ReleaseSettings onBack={() => returnTo('/feed')} appearance={appearance} preferences={preferences} delivery={deliveryOverrides[uid] ?? {}}
            shareAnniversary={!!shareAnniversary[uid]} onAppearance={setAppearance} onPreference={changePreference} onExport={exportMyData}
            onDelivery={(key,value) => setDeliveryOverrides(rows => ({...rows,[uid]:{...rows[uid],[key]:value}}))}
            onShare={value => setShareAnniversary(rows => ({...rows,[uid]:value}))}/>}
          {screen === 'welcome' && <Onboarding key={uid + ':' + (welcomePreview?.case ?? 'live')} viewer={viewer} profile={profile} progress={progress}
            wizard={data.people.find(person => person.uid===progress.wizardUid)} wizardProfile={data.profiles.find(person => person.uid===progress.wizardUid)} preview={!!welcomePreview} headStart={headStarts[hiredLinks[uid]]}
            privateRows={Object.entries(ownPrivateDetails(world,social,viewer) ?? {}).filter(([key]) => ['street','location','phone','taxId','personalEmail'].includes(key)).map(([key,value]) => [
              {street:'Address',location:'City and country',phone:'Phone',taxId:'Tax ID',personalEmail:'Personal email'}[key] ?? key,value || 'Not saved'])}
            onChange={updateWelcome} onFinish={finishWelcome}
            shipping={importedShipping(social,uid,viewer.displayName)} onSaveShipping={saveDetails} onSavePersonalEmail={value => {
              const result = savePersonalEmail(world, socialRef.current, viewer, value)
              if (!result.ok) return result.error.message
              commit(result.state)
              return null
            }} hello={greetings[uid]}
            onBook={booking => updateWelcome({...progress,booking})}
            onFeed={() => {if (welcomePreview) {setWelcomePreview(null);returnTo('/admin/onboarding')} else navigate('home')}}/>}
          {screen === 'wizard' && <WizardNewcomers actor={viewer} people={data.people} records={welcomeRecords} greetings={greetings}
            onHello={(personUid,value) => {if (canSeeNewcomer(viewer,welcomeRecords[personUid]?.wizardUid)) setGreetings(rows => ({...rows,[personUid]:value}))}}
            onProfile={openProfile}/>}
          {screen === 'achievements' && <Achievements viewer={viewer} profile={profile} world={world} state={social} attendance={attendance}
            onBack={() => returnTo('/spaces')} onShare={shareAchievement} onCreate={addAchievement} onGrant={grantAchievement} />}
          {(screen === 'items' || screen === 'itemLedger') && itemOwner && <YourItems key={itemOwner.uid} world={world} state={social} viewer={viewer} owner={itemOwner}
            tab={screen === 'items' ? 'items' : 'ledger'} onTab={tab => goTo((tab === 'items' ? '/items' : '/items/ledger') + (location.search ?? ''), { replace: true })}
            onBack={() => returnTo('/feed')} onOrders={openOrders} onVault={opener => enterSpace('vault', opener)} onPost={detailPost} />}
          {screen === 'refer' && <Refer state={recruiting} viewer={viewer} onSend={refer} onBack={() => returnTo('/spaces')}/>}
          {(screen === 'recruitCandidates' || screen === 'recruitReferrals') && <Recruiting state={recruiting} viewer={viewer} people={data.people} onBack={() => navigate('home')}
            screen={screen === 'recruitCandidates' ? 'candidates' : 'referrals'} onScreen={value => navigate(value === 'candidates' ? 'recruitCandidates' : 'recruitReferrals')}
            onAdd={addRecruitingCandidate} onUpdate={changeCandidate} onReferral={changeReferral} onLink={path => goTo(path.slice(appPath('',base).length))} demoLink={candidateUid => {
              const link = recruiting.links.find(link => link.uid === candidateUid && !link.used && link.expiresAt > Date.now())
              return link ? appPath('/candidate?link=' + encodeURIComponent(link.token),base) : undefined
            }} />}
          {screen === 'basecamp' && <Basecamp viewer={viewer} people={data.people} profiles={data.profiles} firstSteps={showFirstSteps ? firstSteps : null} onFirstStep={firstStep}
            wizard={newcomerWizard} wizardProfile={newcomerWizardProfile} wizardBooked={!!savedWelcome?.booking} onBookWizard={opener => setFeedBooking(opener)}
            onMessageWizard={() => setToast('Message on Slack is simulated in this prototype. Nothing was sent.')}
            crew={crew} inCrew={inCrew} onJoinCrew={() => { changePreference('buddyVolunteer', true); setToast('You joined the Welcome Crew. Newcomers can find you in Basecamp.') }}
            asks={crewAsks} onAsk={sendCrewAsk} onTake={takeCrewAsk} onNotice={setToast} onBack={() => returnTo('/feed')} />}
          {screen === 'fit' && <YourFit viewer={viewer} profile={profile} people={data.people} profiles={data.profiles} clients={clients} crewUids={crew.map(member => member.uid)}
            interested={interestedRoles[uid] ?? []} onInterested={id => {
              const on = (interestedRoles[uid] ?? []).includes(id)
              setInterestedRoles(rows => ({ ...rows, [uid]: on ? (rows[uid] ?? []).filter(row => row !== id) : [...(rows[uid] ?? []), id] }))
              setToast(on ? 'Recruiting won’t count you for this role.' : 'Recruiting knows you’re interested (simulated). They’ll reach out before anything goes to the client.')
            }}
            onAddSkill={skill => {
              const current = profile?.helpsWith ?? []
              if (current.length >= 12) { setToast('Your card holds up to 12 skills. Edit Helps with on your profile.'); return }
              setProfileChoices(rows => ({ ...rows, [uid]: { ...rows[uid], helpsWith: [...current, skill] } })); setToast(`${skill} added to Helps with on your card.`)
            }}
            onLearn={(skill, opener) => { enterSpace('standin-0', opener); setToast(`X-Academy: courses for ${skill} (demo).`) }}
            onHelper={(person, opener) => openProfile(person, opener)} onBack={() => returnTo('/feed')} />}
          {screen === 'groups' && <GroupsDirectory groups={data.groups} viewer={viewer} onOpen={openGroup} onAction={groupAction} onStart={opener=>setGroupForm({opener})} onBack={()=>navigate('hub')} />}
          {screen === 'group' && activeGroup && <GroupDetail key={`${groupId}-${uid}`} group={activeGroup} viewer={viewer} people={data.people} onBack={()=>navigate('groups')} onAction={(action,target)=>groupAction(activeGroup,action,target)} onEdit={opener=>setGroupForm({id:activeGroup.id,opener})} onNotice={setToast} onCompose={opener=>openFreshComposer(opener, {initialGroupId:activeGroup.id})} events={<EventList {...eventProps} groupCreate={{group:activeGroup,onCreate:addEvent}} events={accessibleEvents.filter(e=>e.groupId===activeGroup.id)} />}>
            <ul className="flex flex-col gap-4" aria-label="Group feed">{groupFeed.map(post=><li key={post.id}><PostCard profiles={data.profiles} itemIcons={Object.fromEntries(data.itemTypes.map(i=>[i.id,i.icon]))} post={post} viewer={viewer} people={data.people} groups={data.groups} balance={balance} canes={canes} itemNames={itemNames} mine={mineFor(post.id)} counts={countsFor(post)} pollVotes={pollVotesFor(post.id)} vote={votes[uid]?.[post.id]??null} social={postSocial(world,social,post,viewer,countsFor(post))} onReaction={toggleReaction} onVote={votePost} onHide={hidePost} onNotice={setToast} onOpenThread={openThread} onSayThanks={openSheet('thanks')} onTakeChallenge={openSheet('challenge')} onAutoAction={autoAction} onRemove={()=>groupAction(activeGroup,'remove_post',post.id)} /></li>)}</ul>{!groupFeed.length&&<p className="rounded-2xl border border-line bg-card p-5 text-sm text-muted">No posts yet. Start the conversation.</p>}
          </GroupDetail>}
          {screen === 'search' && <Search overlay={searchOverlay} onNotice={setToast} data={data} query={query} kind={searchKind} results={searchResults} recent={recent[uid] ?? []} onDismissRecent={term => setRecent(previous => ({...previous, [uid]: (previous[uid] ?? []).filter(value => value !== term)}))} onQuery={value => { setQuery(value); if (!value.trim() && searchOverlay) setSearchKind('All') }} onKind={setSearchKind} onOpen={openResult} onBack={backSearch} />}
          <div hidden={screen !== 'home'}><Home active={screen === 'home' && !activeSpace && !profilePage && !ordersOpen} key={resetKey} data={data} viewer={viewer} balance={balance} canes={canes} itemNames={itemNames} hidden={hidden[uid] ?? []} votes={votes[uid] ?? {}}
            incomingShown={incomingShown} newcomerOpen={newcomerOpen} scrollRef={scrollRef} pollVotesFor={pollVotesFor} mineFor={mineFor} countsFor={countsFor}
            world={world} social={social} onOpenThread={(postId, opener) => openThread(postId, opener)} onSayThanks={openSheet('thanks')} onTakeChallenge={openSheet('challenge')} onAutoAction={autoAction}
            onReaction={toggleReaction}
            onVote={votePost}
            onHide={postId => setHidden(previous => ({ ...previous, [uid]: [...(previous[uid] ?? []), postId] }))}
            onShowIncoming={showIncoming} onToggleNewcomer={() => setNewcomerOpen(open => !open)} onWelcome={openWelcome}
            firstSteps={showFirstSteps ? firstSteps : null} onFirstStep={firstStep} onBasecamp={() => navigate('basecamp')}
            banners={feedBanners} postedTick={postedTick} bannerEditor={inlineBannerId && isAdministrator(viewer) && feedBanners.some(b=>b.id===inlineBannerId) ? <BannerForm inline key={inlineBannerId} banner={feedBanners.find(b=>b.id===inlineBannerId)!} create={false} opener={null} world={world} state={social} onClose={()=>setInlineBannerId(null)} onSave={banner=>{const error=adminAction({kind:'save_banner',banner,create:false},crypto.randomUUID());if(!error)setInlineBannerId(null);return error}}/> : null} onCompose={opener => { setSheet(null); openFreshComposer(opener) }} /></div>
          <div hidden={screen !== 'hub'}><Hub active={screen === 'hub' && !activeSpace} key={`${uid}-${resetKey}`} data={data} viewer={viewer} state={social} onSpace={enterSpace} onPeople={() => beginSearch('', 'People')} onGroups={() => navigate('groups')} onAchievements={() => navigate('achievements')} onRefer={() => navigate('refer')} onNotice={setToast} onSubmit={sendSpace} favoriteIds={myFavoriteIds} onToggleFavorite={toggleFavoriteSpace} /></div>
          </div>
        </div>
  </>

  return <EmojiLibraryProvider key={resetKey} isAdmin={isAdministrator(viewer)}><ReportNavigation.Provider value={postReport}><RewardNavigation.Provider value={isAdministrator(viewer)?(postId,opener)=>{setSheet({kind:'reward',postId,opener})}:null}><AdminNavigation.Provider value={isAdministrator(viewer) ? id=>{if(id){setInlineBannerId(id)}else{setInlineBannerId(null);openAdminSection('banners');setAdminBannerId(null)}} : null}><BannerNavigation.Provider value={(banner,opener)=>{
    const t=banner.target ?? (banner.eventId ? {kind:'event',value:banner.eventId} : banner.postId ? {kind:'post',value:banner.postId} : null)
    if(t?.kind==='event'){navigate('calendar');setSelectedEventId(t.value)}
    else if(t?.kind==='post')openThread(t.value,opener)
    else if(t?.kind==='space')enterSpace(t.value,opener)
    else if(t?.kind==='link')setToast(`Opens ${t.value} (simulated). No external page loaded.`)
  }}><EventNavigation.Provider value={id=>{navigate('calendar');setSelectedEventId(id)}}><GroupNavigation.Provider value={openGroup}><ProfileNavigation.Provider value={(personUid, opener) => openProfile(personUid, opener)}><BannerLikes.Provider value={{
    uid, likes: bannerLikes,
    toggle: id => setBannerLikes(previous => ({ ...previous, [id]: toggleKey(previous[id] ?? [], uid) })),
  }}><div className="preview-workspace"><div className={`app-viewport ${previewView==='mobile'?'phone-frame':''}`}><div ref={shellRef} className="app-shell flex flex-col bg-page text-ink" data-ui data-search-overlay={screen === 'search' && searchOverlay && !profilePage && !ordersOpen}>
    <a href="#main" onClick={event => { event.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-action focus:px-3 focus:py-2 focus:text-on-action">Skip to content</a>
    <div ref={headerRef} className="shell-header-slot" hidden={fullWelcome || (!!activeSpace && barsOff)}><TopBar onSignOut={() => switchPersona('Public Visitor')} onWelcome={openWelcome} draftCount={draftsFor(social,uid).length} onDrafts={opener=>setScheduledOpen({opener,tab:'drafts'})} onVault={opener => enterSpace('vault', opener)} onOrders={openOrders} query={query} onSearch={text => beginSearch(text, screen === 'search' ? searchKind : 'All', undefined, true)} onSettings={openSettings} unreadCount={unreadCount} onProfile={opener => openProfile(uid, opener)} onLedger={openItems} person={viewer} items={items} screen={ordersOpen ? 'orders' : screen} panel={panel} onPanel={setPanel} onNavigate={navigate} onToggleUtility={toggleUtility}
      scheduledCount={scheduledFor(social, uid).length} onScheduled={opener => setScheduledOpen({ opener })} /></div>
    {offline && <ReleaseState kind="error" detail="No connection. Showing what you last saw." onAction={() => {setOffline(!navigator.onLine);if (import.meta.env.DEV) {setLoadingSource(true);setRetrySource(value => value+1)}}}/>}
    {activeSpace && !ordersOpen && <div ref={spaceChromeRef} className="space-chrome-slot">
      <div className={`space-bar ${barsOff ? 'space-bar-compact' : ''}`}>
        <button type="button" onClick={leaveSpace} aria-label={`Back from ${data.spaces.find(space => space.id === activeSpace.id)?.name}`} className="space-back">‹ {data.spaces.find(space => space.id === activeSpace.id)?.name}</button>
        <button type="button" aria-label={barsOff ? 'Show NXTU bars' : 'Hide NXTU bars'} onClick={() => { setBarsOff(value => !value); setBarsNotice(barsOff) }} className="space-bars-toggle">{barsOff ? 'X · Bars on' : 'Bars off'}</button>
      </div>
      {barsNotice && !barsOff && <p role="status" className="space-bars-notice">Bars are back. Tap Bars off to hide them, or ‹ to leave.</p>}
    </div>}
    <div className="shell-content flex min-h-0 flex-1">
    <div ref={scrollRef} data-scroll-screen={location.key} className="app-scroll min-h-0 min-w-0 flex-1 overflow-y-auto">
      <div className={`app-layout mx-auto flex w-full max-w-[1280px] gap-6 px-4 py-4 lg:px-6 lg:py-5 ${fullWelcome?'welcome-layout':staffWorkspace?'staff-layout':''} ${profilePage&&!ordersOpen?'story-layout':screen==='calendar'&&!activeSpace&&!ordersOpen?'calendar-layout':screen==='home'&&!activeSpace&&!ordersOpen?'feed-layout':''}`}>
        {(ordersOpen || (!activeSpace && !staffWorkspace && !fullWelcome)) && <SideNav detailActive={profilePage || !!ordersOpen}
          peopleActive={!ordersOpen && (route.kind === 'profile' || (screen === 'search' && !searchOverlay && searchKind === 'People'))}
          onPeople={opener => beginSearch('', 'People', opener)} screen={screen} onNavigate={navigate}
          favorites={myFavoriteSpaces.map(space => ({ id: space.id, label: spaceLabel(space), live: isLiveSpace(space.id) }))} activeSpaceId={activeSpace?.id ?? null} onSpace={enterSpace} />}
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none">
          {loadingSource && <ReleaseState kind="loading" label="Loading NXTU"/>}
          {ordersOpen && <OrdersPage key={uid} data={data} world={world} state={social} viewer={viewer}
            opener={openers.current.get(location.key) ?? null} onClose={() => returnTo('/feed')} onSave={saveDetails}
            editShipping={new URLSearchParams(location.search).get('edit') === 'shipping'}
            onSaveEmail={value => {
              const result = savePersonalEmail(world, socialRef.current, viewer, value)
              if (!result.ok) return result.error.message
              commit(result.state)
              return null
            }} />}
          <Activity mode={ordersOpen || suspendedPage || loadingSource ? 'hidden' : 'visible'}>{suspendedPage?.content ?? pageContent}</Activity>
          <Activity mode={ordersOpen ? 'hidden' : 'visible'}>
            {screen === 'calendar' && !profilePage && !activeSpace && <CalendarView scheduled={scheduledFor(social,uid)} onScheduled={()=>setScheduledOpen({opener:document.activeElement as HTMLElement})} key={`${uid}-${selectedEventId??'calendar'}`} initialEventId={selectedEventId} {...eventProps} preferences={preferences} onPreference={value=>changePreference('allEventsToGoogle',value)} onCreate={addEvent} />}
          </Activity>
          <div hidden={screen !== 'inbox' || !!activeSpace || profilePage || ordersOpen}><Inbox onFeed={() => navigate('home')} viewerUid={uid} key={`${uid}-${resetKey}`} balances={balance} eventCounts={eventCounts} eventGoing={going} rows={inboxRows} done={social.inboxDone[uid] ?? []} read={social.inboxRead[uid] ?? []} people={data.people} itemNames={itemNames} onRead={ids => commit(markInboxRead(socialRef.current, uid, ids))} onLedger={openLedger} onOpen={openInboxItem} onReply={replyInbox} onRespond={(row,wantsGoing) => { if (row.eventId && !!going[row.eventId] !== wantsGoing) toggleEvent(row.eventId); commit(markInboxDone(socialRef.current,uid,[row.id])) }} /></div>
        </main>
        {feedEvents.length > 0 && <aside aria-label="Up next" hidden={!!(activeSpace || thread || profilePage || ordersOpen || screen !== 'home')} className="feed-rail sticky top-0 shrink-0 self-start">{showFirstSteps && newcomerWizard && <WizardBox wizard={newcomerWizard} profile={newcomerWizardProfile} booked={!!savedWelcome?.booking}
          onBook={opener => setFeedBooking(opener)} onMessage={() => {setToast('Message on Slack is simulated in this prototype. Nothing was sent.')}}/>}<UpNext timeZone={zone} events={feedEvents} going={going} eventCounts={eventCounts} onToggle={toggleEvent} onOpenCalendar={() => navigate('calendar')} />
          <YourSpaces spaces={myFavoriteSpaces} onSpace={enterSpace} onUnstar={toggleFavoriteSpace} onSeeAll={() => navigate('hub')} /></aside>}
      </div>
    </div>
    <Activity mode={ordersOpen || suspendedPage ? 'hidden' : 'visible'}>{suspendedPage ? suspendedPage.thread : threadContent}</Activity>
    </div>
    {sheet && sheetPost && sheet.kind === 'thanks' && <ThanksSheet viewer={viewer} post={sheetPost} people={data.people} held={balance.xcoin} returnFocus={sheet.opener} onClose={() => setSheet(null)} onSend={sendThanks} />}
    {sheet && sheetPost && sheet.kind === 'reward' && isAdministrator(viewer) && <RewardSheet post={sheetPost} items={data.itemTypes} opener={sheet.opener} onClose={()=>setSheet(null)} onSave={adminAction}/>}
    {sheet && sheetPost && sheet.kind === 'challenge' && <ChallengeSheet itemIcons={Object.fromEntries(data.itemTypes.map(i=>[i.id,i.icon]))} viewer={viewer} canSubmit={canSubmitChallenge(world,social,sheetPost,uid)} replies={visibleReplies(world,social,sheetPost,viewer)} onDiscuss={replyId=>openThread(sheetPost.id,sheet.opener,'',replyId)} post={sheetPost} people={data.people} itemNames={itemNames} returnFocus={sheet.opener} onClose={() => setSheet(null)} onSend={sendChallenge} />}
    {groupForm && <GroupForm group={data.groups.find(g=>g.id===groupForm.id)} tags={[...new Set(data.profiles.flatMap(p=>p.into))]} opener={groupForm.opener} onClose={()=>setGroupForm(null)} onSave={saveGroupDraft} />}
    {composer && <Composer draft={composer.draft} onDraftChange={composer.rememberDraft} onSaveDraft={composer.draftId ? input=>{const result=saveUnpublished(world,socialRef.current,viewer,composer.draftId!,input,true);if(!result.ok)return result.error;commit(result.state);setComposer(null);setScheduledOpen({opener:composer.opener,tab:'drafts'});setToast('Saved to drafts.');return null} : undefined} initialPost={composer.editingId ? social.scheduled.find(item=>item.post.id===composer.editingId)?.post : social.drafts.find(post=>post.id===composer.draftId)} initialSchedule={social.scheduled.find(item=>item.post.id===composer.editingId)?.scheduledFor} editingScheduled={!!composer.editingId} initialGroupId={composer.initialGroupId} initialThanksUid={composer.initialThanksUid} viewer={viewer} people={data.people} profiles={data.profiles} groups={data.groups} items={data.itemTypes.map(item => ({ id: item.id, name: item.name }))} held={balance.xcoin}
      returnFocus={composer.opener} onClose={() => setComposer(null)} onSend={sendPost} />}
    {scheduledOpen && <ScheduledSheet initialTab={scheduledOpen.tab} drafts={draftsFor(social,uid)} onEdit={(postId,draft)=>{setScheduledOpen(null);setComposer({opener:scheduledOpen.opener,...(draft?{draftId:postId}:{editingId:postId})})}}
      onSaveDraft={postId=>{const result=scheduledToDraft(socialRef.current,{uid,postId});if(!result.ok)return result.error;commit(result.state);setToast('Saved to drafts.');return null}}
      onReschedule={(postId,scheduledFor)=>{const result=reschedulePost(socialRef.current,{uid,postId,scheduledFor});if(!result.ok)return result.error;commit(result.state);setToast('Post rescheduled.');return null}}
      items={scheduledFor(social, uid)} people={data.people} returnFocus={scheduledOpen.opener} onClose={() => setScheduledOpen(null)} onPostNow={postScheduledNow} onDelete={cancelScheduledPost} />}

    {reporting && <Sheet title="Report post" returnFocus={reporting.opener} onClose={() => setReporting(null)}>
      <form className="release-form" onSubmit={e => {e.preventDefault();saveReport(String(new FormData(e.currentTarget).get('reason')).trim())}}>
        <p>Only admins see the report. Your name stays out of the review.</p>
        <label>What happened?<textarea className="release-field" name="reason" required maxLength={200}/></label>
        <button type="submit" className="tactile-purple">Send report</button>
      </form>
    </Sheet>}
    {anniversaryOpen && <ReleaseReward title={`${year} ${year === 1 ? 'year' : 'years'}, ${viewer.displayName.split(' ')[0]}.`}
      description={shareAnniversary[uid] ? 'Your anniversary will be shared to the feed.' : 'Thanks for every one of these years. Keep moving forward.'}
      image={`pin-anniversary-year-${year}`} onContinue={() => finishAnniversary(!!shareAnniversary[uid])}
      share={shareAnniversary[uid] ? undefined : {label:'Share it with everyone',onShare:() => finishAnniversary(true)}}/>}
    {standin?.id === 'standin-1' && <SantaShippingSheet key={uid} world={world} state={social} viewer={viewer} opener={standin.opener} onClose={leaveSpace}
      onSave={details => {
        const result = saveSantaShipping(world,socialRef.current,viewer,details)
        if (!result.ok) return result.error.message
        commit(result.state)
        return null
      }} />}
    {standin && standin.id !== 'standin-1' && <Sheet title={standin.name} returnFocus={standin.opener} onClose={leaveSpace}><p className="text-sm leading-6">{data.spaces.find(s=>s.name===standin.name)?.fictionalSubmission ? `${standin.name} is an approved fictional preview. No app is connected and no data access is granted.` : `${standin.name} is a real X-Team Space. It isn’t part of this prototype.`}</p></Sheet>}
    {feedBooking && newcomerWizard && <WizardBooking wizard={newcomerWizard} wizardProfile={newcomerWizardProfile} viewer={viewer} viewerZone={profile?.timeZone} opener={feedBooking}
      onClose={() => setFeedBooking(null)} onBook={at => {setFeedBooking(null);updateWelcome({...progress,booking:at});setToast(`Call booked with ${newcomerWizard.displayName.split(' ')[0]}. It’s in both calendars.`)}}/>}
    {thanksMoment&&<ThanksMoment name={thanksMoment} onClose={()=>setThanksMoment(null)}/>}
    {screen==='home' && !activeSpace && !profilePage && !ordersOpen && !detailStack.length && <MobileComposeKey onCompose={opener => openFreshComposer(opener)} />}
    {toast && <Toast key={toastState.id} message={toast} />}
    <div ref={bottomRef} className="shell-bottom-slot" hidden={fullWelcome || (!!activeSpace && barsOff) || (screen === 'search' && searchOverlay && !profilePage && !ordersOpen)}><BottomNav unreadCount={unreadCount} screen={ordersOpen ? 'orders' : screen === 'basecamp' ? 'home' : screen === 'fit' || screen === 'achievements' || screen === 'refer' || screen === 'groups' || screen === 'group' || (screen === 'search' && !searchOverlay) ? 'hub' : screen} onNavigate={next => next === 'inbox' ? toggleUtility(next) : navigate(next)} /></div>
  </div></div>
    {devBar}
  </div></BannerLikes.Provider></ProfileNavigation.Provider></GroupNavigation.Provider></EventNavigation.Provider></BannerNavigation.Provider></AdminNavigation.Provider></RewardNavigation.Provider></ReportNavigation.Provider></EmojiLibraryProvider>
}
