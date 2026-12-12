import ReleaseImage from './ReleaseImage'
import { publicAssetUrl } from '../services/publicAssetUrl'
import type { SVGProps } from 'react'
type IconProps = SVGProps<SVGSVGElement> & { size?: number }
const base = (size: number | undefined) => ({ width: size ?? 20, height: size ?? 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const })
export const ArrowUpIcon = ({ size, ...rest }: IconProps) =>
  <svg {...base(size)} {...rest}><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
export const ClockIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>
export const HighFiveIcon = ({ size = 20, className = '' }: { size?: number; className?: string }) => <img src={publicAssetUrl('/art/fives-original.png')} alt="" aria-hidden="true" width={size} height={size} className={`fives-art ${className}`} style={{width:size,height:size,objectFit:'contain'}}/>

export const CoinIcon = ({ size = 20, className = '', animated = false }: { size?: number; className?: string; animated?: boolean }) =>
  <ReleaseImage name="item-x-coin" alt="" width={size} height={size} className={`xcoin-art ${className}`}
    animatedSrc={animated ? '/art/xcoin-original.gif' : undefined}/>

export const CaneIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><path d="M8 21V9a4 4 0 1 1 8 0" strokeWidth={3.2} /><path d="M8 18v-2M8 13v-2M10 6.5l1.2-1M14.5 5.5l1 1.3" stroke="#fff" strokeWidth={1.6} /></svg>
export const ArenaIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 12h6M12 9v6" /></svg>
export const CalendarIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
export const SearchIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
export const PlusIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} strokeWidth={2.6} {...rest}><path d="M12 5v14M5 12h14" /></svg>
export const HomeIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><path d="M4 11l8-6.5L20 11v8.5H4z" /><path d="M10 19.5V14h4v5.5" /></svg>
export const HubIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><path d="m7 7 10 10M7 17 17 7"/><circle cx="5.5" cy="5.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
export const InboxIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><path d="M4 13l2.5-7.5h11L20 13v5.5H4z" /><path d="M4 13h4.5l1 2.5h5l1-2.5H20" /></svg>
export const DotsIcon = ({ size, vertical, ...rest }: IconProps & { vertical?: boolean }) => <svg {...base(size)} strokeWidth={3.2} {...rest}>{vertical ? <path d="M12 5.5v.01M12 12v.01M12 18.5v.01" /> : <path d="M4 12h.01M12 12h.01M20 12h.01" />}</svg>
export const SmileyIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><circle cx="12" cy="12" r="9" /><path d="M8.5 14c1 1.5 2.1 2.2 3.5 2.2s2.5-.7 3.5-2.2M9 9.5v.01M15 9.5v.01" /></svg>
export const LockIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>
export const ReplyIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><path d="M4 5.5h16v10H12l-4.5 4v-4H4z" /></svg>
export const CheckIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} strokeWidth={3} {...rest}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
export const ChevronIcon = ({ size, up, ...rest }: IconProps & { up?: boolean }) => <svg {...base(size)} {...rest}><path d={up ? 'M6 14.5l6-6 6 6' : 'M6 9.5l6 6 6-6'} /></svg>
export const CloseIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} strokeWidth={2.6} {...rest}><path d="M6 6l12 12M18 6L6 18" /></svg>
export const PhotoIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><rect x="3.5" y="5" width="17" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4" /></svg>
export const AtIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><circle cx="12" cy="12" r="3.5" /><path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.4 6.8" /></svg>
export const KeyboardIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><rect x="3" y="6.5" width="18" height="11" rx="2" /><path d="M7 10.5v.01M10.5 10.5v.01M14 10.5v.01M17.5 10.5v.01M8 14h8" /></svg>

export const HeartIcon = ({ size, ...rest }: IconProps) => <svg {...base(size)} {...rest}><path d="M20.5 5.5a5 5 0 0 0-7 0L12 7l-1.5-1.5a5 5 0 0 0-7 7L12 21l8.5-8.5a5 5 0 0 0 0-7Z" /></svg>
export const StarIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/></svg>
export const PinIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="m9 3 7 7-2 2 1 4h-3l-4-4m0 0-4 8 8-4M8 12l-4-1 4-4Z"/></svg>
export const SlackIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="M9 3v6M3 9h3m6 0h6m3 0v3m-6 0v6m0 3h3M3 15h6m0 3v3"/></svg>

export const PersonIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><circle cx="12" cy="7" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>
export const PeopleIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><circle cx="9" cy="8" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5"/></svg>
export const FlagIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="M5 21V4c5-4 9 4 14 0v10c-5 4-9-4-14 0"/></svg>
export const TargetIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/></svg>
export const TentIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="M3 20 12 4l9 16H3ZM12 20l-3.5-7M12 20l3.5-7"/></svg>
export const LinkIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/></svg>

export const PollIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest} fill="currentColor" stroke="none"><rect x="3" y="9" width="4" height="12" rx="1"/><rect x="10" y="3" width="4" height="18" rx="1"/><rect x="17" y="14" width="4" height="7" rx="1"/></svg>

export const TrophyIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="M8 3h8v7a4 4 0 0 1-8 0ZM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 14v6m-4 1h8"/></svg>

export const EditIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="m15 4 5 5M4 20l5-1 12-12a2 2 0 0 0-5-5L4 14Z"/></svg>
export const TrashIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>
export const GiftIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="M4 10h16v11H4zM2 6h20v4H2zM12 6v15"/><path d="M12 6C6 7 5 4 7 2c2-1 5 1 5 4Zm0 0c6 1 7-2 5-4-2-1-5 1-5 4Z"/></svg>

/** Pink diamond frame and yellow four-point star from the requested Challenge treatment. */
export const ChallengeIcon = ({size=20,...rest}:IconProps) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}><path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" stroke="#F27BAA" strokeWidth="2" strokeLinejoin="round"/><path d="m12 5 2.1 4.9L19 12l-4.9 2.1L12 19l-2.1-4.9L5 12l4.9-2.1Z" fill="#F6CB3D"/></svg>
export const CameraIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="m8 6 1.5-2h5L16 6h4a1 1 0 0 1 1 1v12H3V7a1 1 0 0 1 1-1Z"/><circle cx="12" cy="12.5" r="3.5"/></svg>

export const BoxIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/></svg>
export const SettingsIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>
export const AdminIcon = ({ size, ...rest }: IconProps) =>
  <svg {...base(size)} {...rest}><path d="M12 3 4 6v5c0 4.6 3.3 8.3 8 10 4.7-1.7 8-5.4 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>
export const SignOutIcon = ({size,...rest}:IconProps) => <svg {...base(size)} {...rest}><path d="M14 4h6v16h-6M14 12H3m4-4-4 4 4 4"/></svg>

export function HandshakeIcon({ size = 20 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 12 4-6 4 1 3-1 4 2 3 5-4 3-3 3-7-4zM7 6l-4 6m8-5-2 4 2 1 3-2 4 5"/>
  </svg>
}
