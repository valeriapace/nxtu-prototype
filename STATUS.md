# Required reading for every AI assistant

**ChatGPT, Claude, Gemini, and any other AI: before doing any project work, read this entire file, [reference.md](reference.md), [PRD.md](PRD.md), and [SPECS.md](SPECS.md). Follow the source precedence and the current authorized scope. When finished, update STATUS.md with the date, files changed, decisions, checks actually performed, remaining issues, and the next concrete step. Never infer approval from a draft, file placement, generation, or silence.**

## Current state

- Updated: December 9, 2026, America/Sao_Paulo (Full Release parity follow-up and deployment).
- Phase: **Full Release prototype deployed to GitHub Pages**. All 201 unit tests pass.
- The root opens the public entrance. The active DevBar persona persists within the browser tab for refresh and direct-link QA. A fresh protected deep link uses the fictional Member preview. Space Maker uses a separate sandbox identity. GitHub Pages serves the Full Release demo and its public entrance.
- React + TypeScript + Vite, Tailwind and Firebase SDK installed. Dark Mode is the default; Light Mode is selectable under My profile › Settings › Appearance, also reached from the avatar menu. SPECS section 2 lists both palettes. Local Anton, Space Mono and Inter are unchanged.
- Signed-in navigation uses the D62 desktop sidebar and the phone Feed, Hub and Inbox bar. Phone Hub includes People, Groups, Achievements and Refer. The items key shows pinned icons in either state, with balances in its panel and the full inventory under Your items. Quick links stay available in Hub and group memberships in Groups. Candidate pages have separate navigation.
- The `+` composer is refined (0.15): fixed bottom submit bar, direct scheduling clock, Thank with recipient search and celebration, Challenge with configurable rewards/milestones, and a unified Poll/Trivia selector, Post in and admin extras. New posts, editable scheduled posts, private saved drafts, coin and item moves, ledger lines and counters live in memory with the replies, shared by every persona, cleared by Reset demo.
- Thread Sheet (S04), Say thanks too, Take the challenge and the automatic post buttons are built (0.6). Replies, thanks joins, challenge entries and coin moves live in memory, shared by every persona, cleared by Reset demo.
- Inbox, profile Story, Achievements and Your items use the same in-memory Feed and Composer actions. Read and done state, awards and recruiting changes survive a persona switch and clear on refresh or Reset demo.
- Fictional seed: 28 personas across four Houses, two pending Space submissions, three open reports, two open referrals, four Quick Links, five newcomer steps with Rafa as buddy, and 24 achievements. Lucía starts with 13 items, including the shipped XLBL tee, Welcome kit, XForest tree, and KMF desk mat.
- Local demo project is hardcoded to `demo-nxtu`, with Auth and Firestore emulator configuration and a read-only bootstrap fixture adapter. Bounded startup fallback uses memory if emulators/Java/seed are absent. Preview controls are memory-only; no client balance or role writes.
- The release serves fictional demo accounts and data through the preview adapter.
- Acceptance checks on `bbf4460` (December 9): visual parity and accessibility fail on listed items; real-microphone recording unverified. See Release acceptance checks.
- December 11: Vale re-ran the acceptance checks (same results, all 192 axe runs). Desktop onboarding designed (7 boards) with a fix prompt ready to run. See Design and QA follow-up.
- GitHub Pages deployed commit `bbf4460`. [Live NXTU prototype](https://thegitmario.github.io/nxtu-prototype/) · [Deployment run](https://github.com/TheGitMario/nxtu-prototype/actions/runs/48309252472)

## Talent journey, step 1 of 6: Your fit (December 12, 2026, branch `talent-journey`, on top of `basecamp-welcome-crew`)

Why: recruiting turns candidates down mostly for seniority or technical level, and only about 2 CVs go out per vacancy against a target of 3 or more. Vale asked how an X-Teamer can grow their skills toward roles and clients. The six proposals (Your fit, peer practice before a CV goes out, honest candidate status, versioned role briefs, a Crew contact for candidates, dealbreakers up front) are built one at a time, each tested before the next.

- **Your fit** at `/fit`, from the desktop sidebar (Community) and the account menu (not for newcomers). Open roles ranked by fit for the signed-in X-Teamer.
- **Fit rule** (`src/services/openRoles.ts`): must-haves weigh 80, nice-to-haves 20. A skill counts if it is in Helps with or in the role title ("Senior React Native Developer" has React Native), with a few aliases (Postgres = PostgreSQL). Bands: all must-haves = Strong fit, one missing = Close, more = Stretch; a step up in seniority lowers the band by one. Roles below your level go last.
- **Close the gap**, for up to two missing must-haves: "Learn it in X-Academy" (opens the X-Academy Space, demo), "Ask <name>" (the profile of someone whose Helps with has it, Welcome Crew first) and "I already know it" (adds it to Helps with on your card, up to 12, and the match updates).
- **I'm interested** tells recruiting (simulated) so more X-Teamers are ready per vacancy. Nothing goes to a client. Matches are only shown to you.
- **Shared demo roles:** four fictional roles on Lumen Bank, Orbit Studios and Northwind Health (which can't be named, so it shows as "A client"). Refer someone now lists the same roles.
- Files: `src/services/openRoles.ts`, `src/components/YourFit.tsx`, `App.tsx`, `Navigation.tsx`, `AccountMenu.tsx`, `TopBar.tsx`, `Recruiting.tsx`, `icons.tsx` (target), `routes.ts`, `index.css`, `tests/your-fit.test.ts`.
- Checks run: `tsc -b`, `npm test` (216 pass, 5 new), `npm run lint` (same 28 warnings as `main`), `npm run build`, screenshots at 1440px and 390px as Member.
- Open: who sees the interest list on the recruiting side, and whether X-Academy courses map to skills for real.

## Basecamp and the Welcome Crew (December 12, 2026, branch `basecamp-welcome-crew`, proposal waiting for Mario's review)

Proposed by Vale. Basecamp is where a newcomer lands before heading out to explore, in the X-Team adventure tone that goes with Outposts. The Welcome Crew grows the Settings buddy opt-in (SPECS: "Buddy … Wizard alignment TBD") into something newcomers can use. Not on `main` until Mario approves.

- **Basecamp page** at `/basecamp`: a purple hero, the newcomer's first steps, Your Wizard, the Welcome Crew and "What do you need?". On the phone it is one column (first steps, Wizard, What do you need?, Crew). From 1024px wide the Crew is on the left and the Wizard and asks are on the right.
- **Ways in:** "Basecamp" in the desktop sidebar under Community, in the account menu (phone and desktop), and a line at the bottom of the Feed's first steps card: "Questions? Your Welcome Crew is in Basecamp".
- **Welcome Crew:** everyone whose Settings switch is on. Nobody is assigned one to one (Vale): the newcomer picks anyone. Each person is Core team, on a client, or Guide (helps in general). Filter chips: All, Core team, one per client, Guides. A client that can't be named on profiles shows as "a client" ("Other clients" chip). Each card shows role, city, local time, an Awake tag between 8:00 and 20:00 their time, and "Ask me about" (Helps with).
- **Three ways to reach the Crew:** "Ask me" (a message to that person, simulated Slack), "Quick call" (Huddle now while they're awake, Later today or Tomorrow, simulated), and "What do you need?" (a short ask, up to 280 characters, that the whole Crew sees; the first person who can help takes it, and the newcomer sees "Mateo is on it").
- **For everyone else:** the same page reads "Where newcomers land", with "Join the Welcome Crew" and the open asks. Only Crew members can take an ask, never their own and never one already taken.
- **The Wizard stays** the official contact (D48): call, packages and private details. The Crew is peers.
- **Settings:** "Buddy · Volunteer to be a buddy" became "Welcome Crew · Join the Welcome Crew". Same `buddyVolunteer` preference and seed. People without a seeded role join as a Guide, or as on a client when their profile shows one.
- **Demo data:** Klara and Amara are core team; Mateo and Lucas are on Lumen Bank; Diego Morales is on Orbit Studios; Beatriz is on Northwind Health (can't be named); Nadia Benali and Samir are guides. Lumen Bank and Orbit Studios are new fictional clients in `demoClients`. One seeded ask from Eugenia. Asks reset with Reset demo.
- Files: `src/services/welcomeCrew.ts`, `src/components/Basecamp.tsx`, `App.tsx`, `Navigation.tsx`, `AccountMenu.tsx`, `TopBar.tsx`, `Home.tsx`, `NewcomerCard.tsx`, `Settings.tsx`, `icons.tsx` (tent), `routes.ts`, `profileStory.ts`, `index.css`, `tests/welcome-crew.test.ts`.
- Checks run: `tsc -b`, `npm test` (211 pass, 5 new), `npm run lint` (same 28 warnings as `main`), `npm run build`, and screenshots of the build at 1440px and 390px as Newcomer and Member, including the Quick call sheet. The Chrome browser suite (`tests/browser-*.mjs`) was not run.
- Open for Mario: the names (Basecamp, Welcome Crew), whether Basecamp stays visible after the first 30 days, who counts as core team, and whether asks should also reach Slack.

## Favorite Spaces and Feed space fixes (December 11, 2026, branch `favorite-spaces`, waiting for Mario's review)

Proposed by Vale after the Home + Hub design-vs-prototype review. Not on `main` until Mario approves.

- **Favorite Spaces (up to 2, per person, kept in this browser):** a star on every Space card in Spaces/Hub. Starred Spaces sort first in phone Hub (no extra section). Desktop shows them in a new Favorites section in the sidebar (under Feed and Spaces) and in a "Your spaces" card under Up next in the Feed rail. A third star is refused with a toast. Follows GX-Feed/GX-Phone (gx_n3), with the max set to 2 instead of 6.
- **No Favorites chip in the Feed filters** (removed Dec 12 after Mario's review): every other chip filters the Feed, so a ★ chip reads as "filter to favorite posts", not "go to my Spaces". The filters stay All, Challenges, Polls, Thanks, Groups. How favorites show on the phone (beyond the order in Hub) is still to be rethought.
- Posts gain an optional `spaceId`; posts with one read "posted in <Space>". Two demo posts are tagged: p03 (X-Academy) and p05 (Vault).
- **Phone Feed space:** the floating + now leaves with the bottom bar on scroll down and comes back with it (Mario, Dec 8: "Optimize design, if needed"). The empty summary row under the filters is gone on All; it shows only while a filter is on.
- **Desktop widths** follow the Dec 11 shell (gx_n1): main 672px, rail 320px from 1280px wide.
- **Desktop sidebar** matches HS-Desktop-Feed: a 260px panel pinned to the left edge at every desktop width, outside the centred content, with its own background and a 1.5px rule on the right running the full height. The header's logo column is 236px + 24px padding, so the wordmark lines up with the panel. Main and rail centre in the remaining space.
- Files: `src/services/favoriteSpaces.ts`, `src/components/YourSpaces.tsx`, `src/components/spacePresentation.ts` (cover art and subtitles moved out of Hub), `Hub.tsx`, `Home.tsx`, `Navigation.tsx`, `PostCard.tsx`, `App.tsx`, `types.ts`, `mockData.ts`, `index.css`, `tests/favorite-spaces.test.ts`.
- Checks run: `tsc -b`, `npm test` (206 pass, 4 new), `npm run lint` (same 28 warnings as `main`), `npm run build`, and screenshots of the build at 1440px and 390px with two favorites starred, including a wheel scroll on the phone Feed. The Chrome browser suite (`tests/browser-*.mjs`) was not run: its driver isn't on this machine.
- Mario approved (Dec 12): the 2-favorite limit, the + hiding on scroll, and the rest of the branch for merge. The phone nav keeps no labels (Feed, Hub, Inbox), as intended.
- Open: a new phone strategy for favorites, and whether Spaces will really post in Home (n_space_q lists "Post in Home" as later).

## Onboarding rebuilt to the Dec 11 boards (December 11, 2026)

- **What changed:** onboarding on desktop and phone now follows `FR-Onb-D-*` and `FR-Onb-Flow`, from `docs/handoff/onboarding-desktop-fix-prompt.md` plus backlog #20. Branch `nxtu/onboarding-desktop`. Built by Claude at Mario's request (he asked it to act as the dev team for this one).
  - Desktop: full-width page, 68px top bar with the card meter in the centre, steps on the left (716px), the X-Teamer card building up on the right (380px).
  - Phone: 20px inset, 46px titles, 54px full-width keys, full-width panels, tag chips, House questions then a 2 by 2 picker. The Make your mark key says "Find my House" on both.
  - Six pieces (Notice, Details, Tags, House, Card, Wizard). Arrival isn't counted and has no reward. From XTU has five.
  - The Wizard step comes before "You're in". Booking is optional: "I'll book it later" finishes onboarding. Booking opens a pick-a-time dialog, then "Call booked", then "You're in".
  - New X-Teamer card component (`src/components/XTeamerCard.tsx`), five colours saved as `cardColour`.
  - Feed: "Your first steps" with the 5 new steps in two columns, a "Your Wizard" box above Up next, and the New at X-Team post shows the mini card. "Buddy" is gone from the card.
- **Checks run (cloud Chrome, built app):** 202 unit tests pass, typecheck and build pass. Measured every step at 1440 × 900 Dark against the prompt's table: all boxes within 1px. Phone at 390: inset 20, titles 46px, keys 54px, content 350px wide. axe-core on every step at 1440 Dark and Light and at 390: no findings in onboarding. The Feed still has the three known ones (#17, #18). Keyboard: focus stays in the reward and booking dialogs and returns to the opener. From XTU preview runs 0 to 4 of 5. Screenshots: `docs/verification/onboarding-2026-12-11/` (local).
- **Not matched on purpose:** the "Missing: your time zone" box only shows when the time zone is missing (Eugenia has one). The voice hello box shows only when the Wizard saved a hello. The New at X-Team post sits in the feed list, not right under the first steps. "Join the New at X-Team call" is already ticked because Eugenia is going to it in the demo data. Onboarding stays dark in Light mode, like Arrival.
- **Live:** merged and deployed as `4ec411d`.
- **Follow-up fix (`1670408`):** Change photo uploads a picture in place, and every Edit stays inside onboarding. Address, phone and tax ID open the shipping form in a dialog, prefilled from XTU. Work emails fold accents.
- **Decided (Mario, Dec 11):** role and city stay editable by the person in onboarding, even though they come from the HR record. For now the edit reaches the card and the New at X-Team post, not the People profile.

## Design and QA follow-up (December 11, 2026)

- **Vale's acceptance re-run (Dec 9 to 10):** same failures as the December 9 checks, now with all 192 axe runs on live and local (identical). Light contrast fails on 9 pages (Admin Reports and People are new). The two unnamed "reward" buttons are avatar-only buttons in Feed posts p06 and p07. 3 of 44 screens are within 4px. Real microphone and VoiceOver are still unverified. Report: `docs/verification/vale-acceptance-2026-12-10/` (local only).
- **Desktop onboarding designed:** 7 boards on the canvas (Onboarding page, "Onboarding on desktop"), copied as static pages to `docs/handoff/full-release-reference/FR-Onb-D-*.html`. The card on the right fills in as the meter; questions and Houses on one screen; the Feed gets a two-column first steps card and a Your Wizard box.
- **Decided (Mario, Dec 11):** booking the Wizard call is not required. "I'll book it later" finishes onboarding, and the call stays open in the Feed's first steps.
- **Decided (Mario, Dec 11):** the Make your mark key says "Find my House" on phone and desktop, because the next step is the House picker. Phone board FR-Onb-Flow changed on the canvas and in `docs/handoff/full-release-reference/FR-Onb-Flow.html`; the desktop fix prompt now says to change both.
- **Live today on desktop:** onboarding is still the phone layout in a 582px column, Arrival counts as a step, the Wizard step comes after "All 6 done", and the Feed still shows "Welcome, Eugenia" with "Rafa is your buddy".
- **Fix prompt, not run yet:** `docs/handoff/onboarding-desktop-fix-prompt.md`.
- **Open backlog from Mario and Vale:** `docs/handoff/review-backlog-2026-12-11.md`.
- **Handoff for the next work chat:** `docs/handoff/session-handoff-2026-12-11.md`.

## Release acceptance checks (December 9, 2026, verification only)

- **Revision tested:** `bbf4460` at https://thegitmario.github.io/nxtu-prototype/ (Pages run 48309252472). The deployed JS and CSS are byte-identical to a local build of the same tree, so automated checks ran on that build in Playwright Chromium at 390×844 and 1440×900, Light and Dark, normal and reduced motion. Spot checks ran on the live URL in Chrome 156 on macOS. Evidence: `docs/verification/acceptance-2026-12-09/` (local).
- **Visual parity: Fail.** Measured against the boards (390 Dark phone boards, 1440 Dark desktop boards; Light has no board, so Light was checked for layout and theme only and gave the same geometry).
  - Pass: desktop Story cover (0, 65, 1440×300 vs board 0, 68, 1440×300), top bar (65 vs 68), name 84px, highlight cards 244×300, reward keys (x 28 vs 26, width 334 vs 338, heights 54 and 44), phone titles on Achievements, Refer and Joining this week.
  - Sheets at 390 (referral, profile editor, Story editor, pin detail, data rights): content starts 3px from the edge vs 18px on the boards (−15px), and fields and keys are 384px wide vs 354px (+30px). Titles sit 7px below the sheet top vs 27px (−20px). Profile and Story editors put the title at x 64 vs 18 (+46px) and use a 34px Save/Done key where the board has a text link. Referral primary key 44px tall vs 54px. Pin image 384×236 vs 354×313. Confirmed on the live URL (referral field x 3, w 384, h 42).
  - Data rights: a 3-item bottom sheet vs the board's full "Your data" page with five rows.
  - Phone Story: cover is 358×115 inset 16px at y 70 vs edge-to-edge 390×150 at y 0. Photo 80px vs 92px. Name, chip, keys and tabs sit 23 to 25px lower. Tabs 38px tall vs 44px.
  - Desktop Story: member chip 32px tall vs 42px, Message on Slack key 34px vs 44px, tabs 58px lower, Highlights heading 21px vs 30px, right column 114px lower and 352px vs 340px wide, photo radius 10px vs 36px. The rail is approved.
  - Rewards: step meter 300px vs 338px wide. Arrival shows a profile row (334×96) where the board shows the card (261×352). Anniversary pin 230×321 vs 253×354, headline 43px vs 58px. Reward keys are not bottom-anchored (84px gap vs 30px).
  - Page titles: admin and recruiting titles at x 239 vs 296 (−57px) and 54px vs 48px. Calendar title 36px vs 48px. Items title 56px vs 46px. Candidate title 36px vs 46px (phone), 56px vs 64px (desktop).
- **Accessibility: Fail (partial).** axe-core ran 105 of 124 route, width and theme combinations.
  - No horizontal overflow anywhere.
  - Focus is contained and returned in the referral, Story editor, data rights, pin and Wizard sheets.
  - Rewards are named dialogs with visible focus on the key, ignore Escape, stay up past 4s, and close only on Continue. Reduced motion swaps to a 0.14s fade and still waits.
  - Private reveals are labelled ("Phone, hidden. Show phone" → "Hide phone") and announce the value in a polite live region.
  - **Profile editor focus escapes the dialog:** Tab leaves the dialog into the page behind (31 of 35 presses).
  - axe findings:
    - Light only: color-contrast on Your items, Admin Spaces, Admin Onboarding, Recruiting, Candidate and Get ready.
    - Anniversary reward: two buttons with no name, a list structure error and an unfocusable scroll region.
    - aria-prohibited-attr on Your items and Ledger.
    - aria-allowed-attr on Admin Reports, Items and Spaces.
    - definition-list errors on Story and Admin Items.
    - scrollable-region-focusable on Story.
  - Desktop search field has no visible focus ring. Recorded audio has no accessible name.
  - Not done: a real screen reader (VoiceOver or NVDA), and the last 19 axe runs (1440 Light).
- **Wizard hello: simulated Pass, real microphone Unverified.**
  - Simulated with Chromium's fake device: record, Stop, Save disabled while recording, playback (3.4s clip played), auto-stop at 30.0s (29.94s clip), text version, Save, and playback for Eugenia on Your Wizard at 390 and 1440 all work.
  - Deny and no-API paths show the right alert and keep the text version.
  - On the live URL in the Claude browser pane, with one real input device, the pane blocks the microphone. The page shows "The microphone couldn’t start. You can save the text version."
  - A real Allow, record and playback run in desktop Chrome or Safari is still open.
- **Next:** fix the sheet inset, the profile editor focus trap and the Light contrast items. Then run VoiceOver, the remaining axe runs and a real-microphone pass, and re-measure the sheets and rewards.

## Story, sheets and reward follow-up (December 9, 2026)

- Desktop Story now uses a 300px edge-to-edge cover, page-colour gradient, overlapping photo and title, and the two-column Story. The D62 navigation rail sits below the cover. The profile crop changes only for the default sunset artwork.
- Profile and Story sheets use the viewport at phone widths and the centred sheet at desktop widths. Cover choices, editable client fields and record labels keep their existing behaviour. Referrals, candidate forms, item pickers, data rights, pin details and Wizard recording use the board sheet styling and existing focus and motion rules.
- The onboarding step and completion rewards fill the app viewport and wait for acknowledgement. Anniversary celebrations use the gold full-screen treatment. An explicit sharing action is available when automatic sharing is off. The opt-in preference still applies when it is on.
- Build, all 201 unit tests and all four browser runners passed. The four Full Release cases cover Story, the editor sheets, referral and data sheets, pin details and all three reward states at 390×844 and 1440×900 in Light and Dark. The 36 comparisons preserve the fictional fixture differences and the approved navigation. Exact 4px spacing across the earlier boards remains open. [Board comparisons](docs/verification/parity-finish-2026-12-09/comparison-index.html)
- The release checkout contains source, tests and public artwork. Local references, screenshots and backend rules changes stay outside the public release.
- The GitHub Pages workflow succeeded. A live Chrome check confirmed the desktop Story cover spans 1440px, the rail sits below it, the cover image loads, and the profile editor opens from a direct profile URL.

## Full Release visual parity pass (December 9, 2026)

- Ported the release board typography, cards, tags, filter chips and tactile keys to [the shared styles](src/index.css). Updated the Story, achievements, inventory and ledger, Settings, Calendar and referral layouts. Fixed Lisbon artwork, hid the street while preserving the staff city and country mask, and cleared the mobile feed around the floating +.
- Updated desktop People cards, status treatment in Orders, compact admin and recruiting tables, staff navigation and detail panes, the onboarding editor, and the Wizard list. Candidate pages and newcomer onboarding have their own chrome. The dark arrival board remains dark in both appearances.
- Build and all 201 unit tests passed. Chrome passed Full Release, Batch 2, Calendar/Inbox and banner runners, and the release keys passed a keyboard press check with and without reduced motion. Browser verification covers the signed ledger, address mask, Lisbon image, mobile compose clearance, dedicated onboarding chrome and staff entry points. [Full Release browser checks](tests/browser-full-release.mjs) · [Unit coverage](tests/full-release-member.test.ts)
- Captured 34 local HTML boards and 136 route, role, theme and viewport combinations. The 148 new comparison images sit beside the earlier JPGs. Twelve Home + Hub HTML boards are absent from this checkout. Their comparisons reuse the reference panels in the earlier JPGs. [Before and after comparisons](docs/verification/parity-2026-12-09/comparison-index.html)
- Remaining differences include the reserved desktop Story sidebar and cover crop, the seeded profile and recruiting examples and calendar dates, the demo economy chart totals, and some secondary sheet and reward compositions. The browser checks confirm the layouts at 390×844 and 1440×900 in both themes. The board-by-board 4px acceptance tolerance remains open. Next review the remaining layout deltas against the new pairs.

## Full Release board corrections (December 9, 2026)

- Fixed the hidden Orders surface when launched from Calendar. [Orders and private details](http://127.0.0.1:4174/nxtu-prototype/orders) has a direct route and returns to the originating surface. The Calendar keeps its selected month.
- Updated the House roster and crests, Lucía and Nadia’s profile records, covers and portraits, the 13-item inventory, the six illustrated ledger moves, the 24-achievement catalog, and the Calendar and Space artwork. Calendar gets visible phone dots and desktop Coming up thumbnails. Reused the optimized artwork in both manifests and retained the existing banner crop controls and saved crop positions.
- Updated the private-detail masks and copy, the candidate example and recruiting rows, and the admin inventory and moderation queues. Space reviewers can return a note to its submitter, who can revise and resubmit the same card. Reduced-motion rewards use an opacity fade and still wait for acknowledgement.
- The key, ticket, star, shard, stamp and sticker SVG tiles are **[pending Creative Services]**. They are working preview assets.
- Main changes are in [App](src/App.tsx), [mock fixtures](src/mock/mockData.ts), [components](src/components), [services](src/services) and [styles](src/index.css). [Unit coverage](tests/full-release-member.test.ts) includes the four Houses, membership fixtures and owner-only Space revisions. [Browser checks](tests/browser-full-release.mjs) cover Orders entry points, signed ledger amounts, item tiles, phone calendar dots, manifest portraits and admin tables.
- The build and all 201 unit tests passed. Chrome passed Full Release against the running Vite preview in both themes at 390×844 and 1440×900, plus the Batch 2, Calendar/Inbox and banner regressions. Private references stay local and the preview uses fictional data.

## Full Release prototype (December 8, 2026)

### Implementation

- D62 shell and six preview roles. Member routes, recruiting, candidate access, item ownership, scoped shipping fields, audited reveals and staff actions have explicit gates. Firestore gates provisioned account reads and denies direct reads of raw private fields and direct client writes. The Vite preview still uses the fictional in-memory service adapter.
- Profile Story and edits, optional client bylines, scoped private details, Admin item counters, Achievements, grouped inventory and Ledger, full month Calendar, Settings and empty/loading/offline treatments. Vault acquisitions appear alongside coin spends and the store item is named **XLBL tee**.
- Consent-based referrals and recruiting queues, candidate stage and next step, single-use dummy links, three candidate pages and a head-start card. New, XTU and hired onboarding variants, versioned onboarding editor, Wizard greeting and booking preview, report moderation, People and roles, Clients, Items and economy and Space review.
- Main changes are in [App](src/App.tsx), [components](src/components), [services](src/services), [Firestore rules](firestore.rules), and [tests](tests). Full Release artwork is loaded from the optimized manifests for both asset sets.

### Build and tests

- Run `npm test` and `npm run build`. Phase checkpoints passed at 191, 195, 198 and 199 tests. Final lint exits successfully with warnings. Vite reports a large bundle chunk.
- Chrome passed all four Full Release combinations, both Calendar and Inbox regression widths, and all eight Batch 2 width, theme and motion combinations. Repeat the Full Release Chrome matrix with `node tests/browser-full-release.mjs` after building. The runner checks 390px and 1440px in both themes, including reduced motion, route and role guards, masked reveals, the month grid, item navigation, candidate link redemption, and onboarding rewards. Screenshots stay in the ignored `docs/verification/full-release/` folder.
- The two files from `docs/reference/` remain ignored and outside the build.

### Release acceptance still open

- The browser pass covers representative screens and workflows. The 4px tolerance across every board, a full accessibility audit, and live microphone permission and recording checks remain open.
- The preview uses fictional XTU details, demo candidate email and booking, and local state. Production X-Team authentication, trusted operations for audited writes and reveals, real XTU migration, Google Calendar/Meet, Slack and email delivery require their respective integrations. The Firestore rules need emulator verification with a Java runtime and a trusted account provisioner before rollout.
- Recruiting content and bonus rules, retention approval and outstanding Creative Services artwork remain as listed in the handoff. This build is local and no approval or deployment is recorded.

## Calendar and Inbox toggles (December 8, 2026)

- The Calendar key, desktop Inbox key and mobile Inbox tab return to the original route when pressed again. Switching between Calendar and Inbox uses the same return location. The return restores the selected page tab and scroll position. Closing a direct Calendar or Inbox entry without an origin opens Feed.
- The Feed omits the Up next card and its rail when there are no events for the card. The existing card still renders with its event rows when available.
- Changed `src/App.tsx`, `src/components/TopBar.tsx` and added `tests/browser-calendar-inbox.mjs`. The production build and all 189 tests passed. Chrome passed at 390px and 1440px for both toggle directions, active button colors, browser history, exact group/profile views and the empty/populated event fixture.
- GitHub Pages deployed `9ce79d9`. The hosted build retains its existing member URLs. All 185 release tests passed, and Chrome passed both toggle directions on the public page at 390px and 1440px. The checks restored the original group tab, profile tab and Feed scroll position. The populated Up next card was visible on the public desktop Feed, and the empty state passed with an isolated release fixture. [Deployment run](https://github.com/TheGitMario/nxtu-prototype/actions/runs/48156134851)
- Run `node tests/browser-calendar-inbox.mjs` to repeat the focused browser checks.

## Shared prototype toolbar on the public landing (December 8, 2026)

- The public preview renders the shared DevBar with Desktop, Mobile, Light, Dark, Preview role, Test item, Test balance and Reset demo. The page stays dark as the toolbar and member preview switch appearance.
- Updated the landing layout, DevBar and app entry points. The toolbar stays pinned and the site header slides up on downward scroll. Signing out still returns to the landing.
- Both builds passed. The workspace passed 189 tests and the release passed 185. Chrome verified the live page at 390×844 and 1440×900, including normal and reduced motion, toolbar controls, both directions of scrolling, sign-out, and the candidate confirmation on both widths.
- GitHub Pages serves commit `e533db5`. [Deployment run](https://github.com/TheGitMario/nxtu-prototype/actions/runs/48097402745)

## Landing viewport controls and sign-out (December 8, 2026)

- The landing page uses the same Desktop and Mobile buttons as the member prototype. The control bar is pinned at the top. Mobile previews the page at up to 390px and Desktop fills the window. The selected view follows sign-in and sign-out within the browser tab.
- The site header slides up on downward scrolling anywhere on the landing page and comes back on upward scrolling. Reduced Motion makes that change immediate. Signing out from the desktop menu or mobile drawer returns to the landing page.
- Updated the shared viewport controls, the landing layout and motion, the account menu and the application entry points. Added viewport, nav and sign-out assertions to the local Batch 2 browser regression runner.
- Both builds passed. The workspace passed 189 tests and the clean release passed 185. Browser checks at 390×844 and 1440×900 covered both directions within and below the hero, the desktop and mobile previews, and sign-out through both menus with normal and reduced motion.
- GitHub Pages deployed commit `7a29d7b`. Browser checks passed on the public URL at 390×844 and 1440×900, including touch scroll and Sign out from the mobile drawer and desktop popover. [Deployment run](https://github.com/TheGitMario/nxtu-prototype/actions/runs/48095800784)

## Dark-only public landing release (December 8, 2026)

- The public landing page uses Dark Mode. The app restores the saved appearance when the visitor signs in. The header toggle was removed from `src/components/landing/LandingPage.tsx`, and the prepaint appearance, route and browser checks were updated in `index.html`, `src/App.tsx` and `tests/browser-batch2.mjs`.
- The local build and all 189 tests passed. Chrome passed at 390×844 and 1440×900 with both saved app themes and normal and reduced motion. The independent release build passed its 185 tests and a browser check of the landing, candidate flow and Feed.
- Release commit `dd1a372` applies the approved landing files and entry points to GitHub’s existing main branch. GitHub Pages deployed successfully, and the public URL serves the verified release bundle. [Deployment run](https://github.com/TheGitMario/nxtu-prototype/actions/runs/48093207465)

## Phase 1 public landing and candidate email preview (December 8, 2026)

- The photo wall follows the hero. The landing preview has no embedded Inside NXTU window, per Mario’s clarification.
- D52 replaces the code door with **I’m a candidate**. Every valid address gets the same confirmation. The preview models validation, an offline state, sending, resend timing and the five-request limit. The public `/candidate?preview=expired` fixture shows the expired-link recovery form.
- Updated `src/App.tsx`, the components and styles under `src/components/landing/`, and the public candidate route check in `tests/browser-batch2.mjs`.
- The build and all 189 tests passed. Chrome verified 390×844 and 1440×900 in Light and Dark Mode with normal and reduced motion. The candidate check covered two different addresses, the exact confirmation, malformed input, offline feedback, resend timing, the request limit and expired-link recovery. The local test sent no requests for email delivery. Private reference files were absent from the client bundle.
- Next review step is the candidate door and recovery preview. Trusted email delivery and candidate access management belong to the recruiting workflow.

## Design pass: full release (December 8, 2026, D42 to D46)

Mario moved NXTU from the March release to the full release and asked for the missing parts to be designed before more building. New canvas page **Full release** on the [design canvas](https://claude.ai/artifact/1o5cmzSX582gxZVZycUkc9) (18 boards, Dark Mode default per D14). The Vault was left out on purpose.

- **Landing page** (desktop and phone): replaces the single-card public entrance. Sign in is the one big action; Open roles goes to jobs.x-team.com; recruiter invite code entry (replaced by the candidate email link, D52). Hero uses the pixel hall scene; a twenty-years band uses the XX logo from Creative Services' Trello. The twenty-years line is a placeholder.
- **Onboarding** (phone flow and desktop step): welcome with details from the X-Team account, make your card, meet your House, your first people (buddy and New at X-Team call), how we reach you, then Feed with a first steps card that has one action per step. Every step can be skipped.
- **Profile Story as an X-Teamer CV** (phone, desktop, edit): cover, years with the latest anniversary pin, up to 3 pinned highlights, numbers tied to the values, what people thanked them for, and their X-Team years as a timeline. Replies, reactions and posts stay in the Posts tab. People can hide items and add things NXTU can't see, marked "Added by you".
- **Trophies** (phone, detail, anniversary day, desktop): **Anniversary pins, Series 01** lead the page, one per year using the physical pin art (years 1 to 9). Tapping a pin shows when you got it, who has it and the next date. Anniversary day shows a one-time full-screen moment with an optional feed post. Was there trophies use the X-Summit 2022 and 2026 pin art. Value trophies use the NXTU UI asset badges as stand-ins.
- **Missing screens:** Ledger (desktop and phone), Settings with a notifications grid (Inbox, Slack DM, weekly email), Calendar without scheduled posts, floating + with a clear zone, the new posts pill (tap leads to the new post and the pill disappears), empty, loading and error states.
- **Admin pages:** Reports, People and roles, Items and economy, Spaces (submissions with plain-language permissions and engineer review). In-place admin stays.

Assets added to the canvas: the anniversary pins Mario sent (cropped per year), NXTU UI assets (badges, scenes), repo art, and Trello Creative Services images (XX logo, Welcome Kit, Outpost 2027 wristbands, X-Summit 2022/2026 pins), downloaded to Mario's Downloads with his OK.

### Checks

Parsed every new board for unclosed tags, unquoted attributes, emoji and dashes: none found. Board positions checked for overlaps. No visual render or screenshot of the boards was made (the canvas type asks not to unless Mario requests it). No application code, tests or build were touched.

### Onboarding follow-up (December 8, D47 to D50)

Onboarding moved to its own canvas page, **Onboarding**, replacing the first draft. One flow for three cases (new X-Teamer, coming from XTU, hired candidate): arrival, a short privacy notice, check your details (prefilled fields show source and who sees them), make your mark, a flashy X-Teamer card that can be posted to #xhq by choice, meet your Wizard (the only voice hello) and book a call, how we reach you (nothing pre-ticked), then Feed. Also: the Wizard's newcomer list and recorder, the card in Slack, Settings › Your data, and a data map for the ISMS owner. From the XHQ export only the column names were read; NXTU would use name, email, city, country, start date and coins, never payment, rate, tax, invoice or nationality columns. Same checks as above; no code touched.

Then (D49, D50): email and X-Teamer since are locked; the card goes to the NXTU feed by default, #xhq is optional; each finished step lights up the card and a progress meter; booking the Wizard call puts a Google Meet in both x-team.com Google Calendars (free/busy only), and when the Wizard has no free time this week NXTU offers the following week. When all steps are done: trophy Arrived and 100 welcome X-Coins, both for now and editable by admins in the new onboarding editor (Admin › Onboarding).

**One image per thing (D50).** Each screen has one current board on the design canvas. A change updates that board in place; no v2 boards next to the old ones. Boards that a newer design replaces are removed from the canvas, so the build never picks up an old picture.

Done on December 8: the six December 1 exploration pages (20 boards) and six Home + Hub boards were removed (old Post button options, the buddy-era newcomer card, the desktop Hub, the old Profile, Profile edit and Trophies boards). Their current versions: Full release › Profile, Story and trophies (new board FR-Profile-Yours: your own profile, Edit your card, Thanked for; admin New trophy and Give it added to the trophies board) and the Onboarding page. The canvas now has three pages: Home + Hub, Full release, Onboarding.

**Landing page redone (D51).** About X-Team and the community, not NXTU. Purple hero with real X-Teamer photos (X-Summit 2022 and 2023, X-Outposts, from x-team.com): “Builders. Explorers. X-Teamers.” Then a photo wall, Seasons, Events and Outposts, Wizards, Apparel and the Vault, Unleash, the four real Houses (Chronos, Forge, Quantum, Tachyon), a quote band and three doors (sign in, open roles, and a candidate door that emails a sign-in link, D52). Layout inspired by okaydev.co. Confirmed by Mario: since 2006; Unleash copy from x-team.com/unleash (just Unleash, not Unleash+, up to $2,500 a year); Season 13 is current and ending, so the band swaps when Season 14 launches; 2027 Outposts from outpost.x-team.com (next: Patagonia, Jan 31 to Feb 7); footer links from x-team.com. Blog photos are 1000px wide; Mario cleared them to go live (D55). Demo profiles now use the real House names.

Rebalanced the same day (D51): “we are not a travel agency and that's not the only thing we offer.” Online comes first: the hero and photo wall mix XTV, Trivia Dungeon, The Idol and Sim League with event photos; the rows go Every day (online), Wizards, Unleash (plus free X-Academy), Apparel and the Vault, Houses, and last “And sometimes, in person” for the Summit and Outposts. The Outposts quote became a values band.

Then Mario: “We overcorrected. We are underplaying outposts and summits now. They are a big part of what we do BUT they are not the only thing.” The Summit and Outposts row is now second (“Then we meet up.”), right after Every day. Hero labels: Trivia Dungeon “Online events”, XTV “Community updates”, The Idol “Competitions”. No image repeats on the page; the wall uses new X-Summit 2025 frames (from the Summit video), What The Code, Sim League and the Star Wars event art.

**Landing build handoff (Dec 8).** Build spec as a Claude Doc (“NXTU landing page: build spec”): structure, actions and routes, dark and light tokens, motion from okaydev.co (hero entrance, depth tilt, word band with a pause key, line reveals, watermark drift), responsive 1440/390, states incl. invite-code errors, accessibility, asset manifest. Static reference at `docs/handoff/landing-reference/index.html`; final-named images in `public/landing/` (original/, web/ with WebP and AVIF at 1x and 2x, manifest.json). The word band was added to the canvas landing boards. New route proposed: `/welcome` for onboarding; invite code format XT-XXXX-XXXX is a proposal.

**Repo handoff (Dec 8).** All handoff material is indexed in `docs/handoff/README.md`. Tracked: `docs/handoff/` (landing build spec, landing reference page, Interaction and Motion Guide v1 of Dec 5, design canvas index) and `public/landing/` (landing images). Local only, because `/docs/reference/` is in `.gitignore` and the GitHub repo is public: the Dave founder interview transcript, people and roles, the March scope note, the liveliness playbook and the source PDFs (`docs/reference/source/`).

**Full release handoff (Dec 8).** Everything designed after the landing page is packaged like the landing handoff. Tracked: `docs/handoff/full-release-build-spec.md` (layout, parts, states, role permissions, copy and motion for every Full release and onboarding board, aligned with the Interaction and Motion Guide v1), `docs/handoff/full-release-reference/` (index plus one static HTML page per board, 34 boards), and `public/full-release/` (48 new images with final names in `original/`, 192 WebP and AVIF files at 1x and 2x in `web/`, `manifest.json`, `README.txt`; the 18 images shared with the landing page stay in `public/landing/`). Updated: `docs/handoff/README.md`, `docs/handoff/design-canvas-index-2026-12-08.md`, `SPECS.md` (S09, S11, S15, S19, S23, S28, new S31 to S34, Full release section), `PRD.md` (Full release design), `reference.md` (D63 to D67). Local only: `docs/reference/full-release-review-notes-2026-12-08.md` and `docs/reference/canvas-generators/`. Small canvas fix in the same pass: the Vault tee in Your items is now named “XLBL tee” to match its picture.

**Decisions after the handoff (Dec 8, D52 to D67).**

- **Candidates (D52):** “Instead of codes, recruiters will add the candidates email in their recruiter panel to give access to outside candidates.” Candidates sign in with an email link, and NXTU emails the welcome with the link when the recruiter adds them. Access is 30 days and the recruiter can extend it; links work for 24 hours. The welcome email is a dummy for now (`welcome@x-team.example`, draft wording). New canvas boards in the Admin and recruiting row: Recruiting · Candidates (list, add a candidate, extend, end access, mark as hired) and Candidate sign-in (landing door, welcome email, expired link). The landing door, the reference page (`docs/handoff/landing-reference/index.html`), the build spec and SPECS section 3 no longer use invite codes.
- **Houses (D53):** the person picks. Onboarding gets a Pick your House step after Make your mark, so the card meter has seven pieces. People coming from XTU keep their House. “People can switch houses when cleared to do so (admins). Usually not in the middle of the season.” Admin › People and roles has Switch House; mid-season asks for a reason.
- **Anniversary pins (D54):** newcomers count from the day they join NXTU; everyone already at X-Team counts from their X-Team join date.
- **Photos (D55):** the landing photos can go live.
- **Achievements (D56):** Trophies is now Achievements on every board. One Pins section, pins shown in their packaging: anniversary pins, Outpost pins (Bronze 3, Silver 8, Gold 12, counted from the Outposts admins give) and X-Summit pins. Competition results are given by admins, next to Was there. Anniversary pins celebrate membership: no “X-Team anniversary” wording; the Story says “years as a member”. The bronze Outpost pin is a recolour of the silver art until the real art exists.
- **Profile tabs (D57):** Story and Posts only. Posts includes posts in groups that aren’t invite-only.
- **Onboarding (D58):** Find your House asks the three questions from the earlier build, then suggests a House; any can be picked. Before we start and How we reach you are one step now (six pieces on the card meter). No skip on the arrival screen. XTU data is moved over by admins and devs.
- **Referrals (D59):** new boards Referrals (phone) and Recruiting › Referrals. Recruiting’s bonus, amount set by recruiting. The referred person must agree to be contacted first.
- **Client on the profile (D60):** opt-in, from a list of clients X-Team can name (Admin › Clients); otherwise “@ a client”. Both added to the onboarding data map.
- **Onboarding review (D61):** the XTU address stays in XTU (asked at the first Vault order); XTU meter has five pieces; hired candidates get the House questions; Wizards open newcomers’ profiles from Joining this week; reward moments wait for a tap; nothing in the admin editor is locked, two steps are marked Suggested.
- **Refer and the desktop sidebar (D62):** phone: Refer tile in Hub; desktop: Refer someone in the sidebar after Achievements; not in Your menu. One desktop sidebar on every board: Feed, Spaces, Community (People, Groups, Achievements, Refer someone). The built desktop sidebar (Feed, profile, Hub, People, group shortcuts) should move to this.
- **Private details and item counters (D63):** “As an admin and a wizard, I should be able to see everyone’s full info, such as address, tax ID, contact info, etc.” “Admins also see their full item counters.” Every profile gets a Private box only admins and Wizards see (work and personal email, phone, address, tax ID); Admin › People and roles shows the same plus Items. Phone, street and tax ID stay hidden until Show, and every Show is logged with who and when. Items show each count with earned and spent, admins only. New board: Profile · private details and items. Data map, onboarding and Wizard boards updated. Why Wizards see tax ID: “Wizards are part of the People & Culture team. They need to send out packages all the time, which requires tax id.” The data map records that purpose. 
- **Candidate pages (D64):** “Once the candidates sign in, they get to this separate recruitment pages that are supposed to support the recruitment process.” Three pages: Your application (stage, next step in their time zone, recruiter), Get ready (recruiting’s guides, Head start card), X-Team from the inside. Recruiters set stage and next step in Candidates. Candidates never see the feed, People or profiles. Stages and guides are placeholders for recruiting. “We can see the email copy later.” New boards: Candidate pages, phone and desktop.
- **Private details from XTU (D65):** “yes, they come over from XTU.” Address, phone, personal email and tax ID move over with the rest of XTU (admins and devs), so Wizards can send packages from day one. This replaces the D61 line that the XTU address stays in XTU. The XTU onboarding screen “Your private details” now shows them with Keep or Edit. People new to X-Team add theirs at their first order that ships. Payment details, rates, invoices and nationality still stay in XHQ.
- **Your items (D66):** “What if there are many more? 16?” “The admin picks what gets shown in the top bar, we already established that. Vault items are items too. I don’t think that the ledger can work as is atm.” The Ledger page becomes Your items with two tabs. Items: grouped by a type admins set per item (coins and tokens, from the Vault, collectibles), with search; never-had items hidden. Ledger: every move, with an item picker (search, same groups); a Vault order shows the coins out and the thing in. Items and economy gets Type and Ends columns, Live and Ended tabs and search. Every Full release board now uses the established top bar items key (icons of the items admins put there, no counts). “Leftover items disappear”: season items vanish from Your items when the season ends, tiles say “Gone after S13” ahead of time, and the ledger keeps one line saying so.
- **Review of the made-up screens (D67):** “Reports is good, spaces is good for now, settings is good.” “States are great.” Calendar: “one week is too little, it needs to be at least 2, ideally one month.” Desktop Calendar is now a month grid (event chips per day, “+N more”, the selected day and what’s coming up on the right); the phone Calendar on Home + Hub shows a month grid with dots above the day’s events.

The dev team's uncommitted `src/components/landing/LandingInvite.tsx` still follows the invite code version; whoever builds the landing page should switch it to the email link.

### Open questions

1. Pins: Creative Services makes the Series 02 anniversary art (years 10 and up) and the real bronze Outpost pin. NXTU never mentions physical pins (Mario, Dec 8).
2. The real welcome email sender and wording, and an email sender service (also needed for the weekly email).
3. Slack DM and weekly email notifications need the Slack app and an email sender. "Share my anniversary on the feed" is off by default (Mario, Dec 8).
4. Admin corrections as the only manual coin adds; Wizards handling reports in their Spaces; default code reviewer.
5. Twenty-years line and footer support link for the landing page.

### Next step

Mario reviews the Full release page. Once approved, the build can pick up the landing page, onboarding and the new Story and trophies, in that order.

## Batch 2 permissions, URL routing and public entrance (December 7, 2026)

- Separated account types from scoped grants in [SPECS](SPECS.md) and [runtime types](src/types.ts). The model records candidate-bound, single-use invites and keeps onboarding data under the same UID at graduation. Recruiter, Candidate and Wizard workspaces and invite redemption remain Batch 3 work.
- Added permission checks to community reads and Admin actions. Wizard and Recruiter have Candidate Area access. Positive Admin X-Coin adjustments record the sender, recipient, amount, reason, time and request ID along with the recipient ledger entry. Space grants cannot mint X-Coins. The DevBar balance tester remains a fictional session tool. Space Maker uses a separate sandbox account and its own pending submissions. Priya remains a community member and keeps her Secret Santa pairing. The static preview contains fictional bundled data. Production isolation requires trusted server-side enforcement and separate sandbox data.
- Added URLs for Feed, Inbox, the Spaces directory and individual Spaces, Calendar, People and profiles, post replies, Admin and Candidate. The browser history preserves the source surface for Spaces, profiles and threads. Feed restores its scroll offset on tab return. Copy link uses the active origin and Vite base. A missing or unavailable route renders a return state.
- The entrance uses Anton, Space Mono, Inter and the existing palettes. Sign in opens the simulated member Feed, Open Roles goes to [X-Team’s official job board](https://jobs.x-team.com/), and the recruiter invite path opens a placeholder. The primary key follows the December 5 Interaction and Motion Guide’s 80 ms linear press-in. Reduced motion shows the pressed state immediately.
- Changed [App](src/App.tsx), [route handling](src/services/routes.ts), [permission helpers](src/services/permissions.ts), community/social/search services, the fictional account fixture and emulator validation, existing shell and Space components, [entrance](src/components/Entrance.tsx), [Space submissions](src/components/SpaceSubmissions.tsx), styles and README. Added [unit tests](tests/batch2.test.ts) and a [repeatable Chrome runner](tests/browser-batch2.mjs). Existing Space submission tests now use the isolated fixture. The Lisbon access test uses the new grant model.

### npm test

186 passed with zero failures on macOS, Node v26.14.0. [Test log](docs/verification/batch2/tests.log).

### npm run build

Production build passed with zero errors. The existing Vite chunk-size warning remains. [Build log](docs/verification/batch2/build.log).

### Chrome verification

All eight 390×844 and 1440×900 combinations passed in Light and Dark Mode with normal and reduced motion. Checked the entrance and keyboard press feedback, the DevBar personas, sandbox submission, protected links, real clipboard URLs, direct routes and reloads, Browser Back and Forward, Space return to Hub and Feed, and restoration to the same 760 px Feed position. The local static server served the built `404.html` with the same HTTP status as GitHub Pages on a nested route. Chrome rendered and refreshed the requested screen through that fallback. [Results](docs/verification/batch2/results.json) · [Screenshots](docs/verification/batch2/).

The Batch 1 Chrome journey also passed in all eight combinations against `/feed`, using Wizard in place of Space Maker for the shared-community and per-persona Search checks. Space Maker isolation was exercised in the Batch 2 runner.

Next step is Batch 2 review in the local preview. This pass made no deployment.

## GitHub Pages preparation (December 7, 2026)

Production builds and previews use `/nxtu-prototype/`, local development uses `/`, and Vite’s `--base` flag can override either. Vite builds a matching `404.html` so the app shell loads on nested URLs. The prototype enters Feed on load. Runtime artwork URLs follow the configured base. Production uses the in-memory fictional fixture and offline GIF library.

The workflow tests and builds with Node 24 on pushes to `main` and uploads only `dist/`. The first-commit staging review excluded local reference materials, QA evidence, planning documents, environment files and generated output. A scan of the selected files found no common credential signatures. Changed the workflow, Vite configuration, HTML favicon, runtime artwork URLs, production fixture selection, ignore rules and README.

### npm test

182 passed on macOS with Node 26.14.0.

### npm run build

Passed with the existing Vite bundle-size warning.

### Chrome

The production build loaded under the Pages subpath. A nested URL served the custom 404 document and rendered Feed on open and refresh. The browser decoded bundled artwork and offline GIFs without asset failures or emulator requests.

### GitHub Actions

Created the private repository and pushed the 233 reviewed files to `main`. GitHub Actions installed dependencies, ran the tests and built the app. Pages setup failed because the account plan requires an upgrade or a public repository to enable Pages. The repository is private and the site has yet to publish. [First workflow run](https://github.com/TheGitMario/nxtu-prototype/actions/runs/47915018208) · [Pages settings](https://github.com/TheGitMario/nxtu-prototype/settings/pages).

After Mario authorized public repository visibility and verified his identity, GitHub confirmed the repository was public. Set GitHub Actions as the Pages source and dispatched the workflow on `main`. Both jobs passed. Opened and verified the Member Feed in Chrome. Next step is Mario’s Batch 1 review in the live preview. [Successful workflow run](https://github.com/TheGitMario/nxtu-prototype/actions/runs/47916376374) · [Live prototype](https://thegitmario.github.io/nxtu-prototype/).

## Batch 1 Member Prototype Stabilization (December 7, 2026)

- Threads, Group Inbox rows and mentions check current membership and item balances before showing content. Private event notifications follow Calendar access. The composer, event form, Admin banner editor and Feed banner inventory enforce global destination rules. Admin retains future, expired, displaced and taken-down banners with status badges. Feed shows up to three active banners.
- Going opens the attendee’s Profile and closes both event sheets. Back returns to the Calendar event control. Sheets wrap Shift+Tab from the dialog itself. Your items tabs into its actions and Escape returns to its trigger. See the group resolves the seeded goal card’s group. Post success uses immediate scroll with reduced motion.
- Reactions and anonymous poll percentages combine changes across personas. Selections remain personal, and voting stops at the poll’s end against the prototype clock. Fresh composer work is retained in memory for each persona and entry point, and clears on successful submission or Reset demo. Scheduled posts publish with **Post now**. Recent Search belongs to each persona.
- Vault and Secret Santa use the same phone, postal code and required-region checks. Known postal formats use country rules, and other postal destinations use a general format check. Emoji and attendee searches show an empty state when there are no matches. Inbox activity sorts newest first within each section, with expandable **Earlier** activity.

Changed `src/App.tsx`, `src/services/{feedLogic,socialState,shippingDetails,shippingLookup}.ts`, and the affected views in `src/components/` (Admin, Calendar, Composer, ComposerPanels, EmojiPicker, Home, Inbox, PostCard, Reactions, Sheet, ShippingForm, Thread, TopBar and profile navigation). Added `tests/member-stabilization.test.ts`, updated the shipping fixture, and added a Chrome regression runner.

### npm test

182 passed with zero failures on macOS, Node v26.14.0. [Test log](docs/verification/member-stabilization/tests.log).

### npm run build

The macOS build passed with zero errors. Vite still reports its existing chunk-size warning. [Build log](docs/verification/member-stabilization/build.log).

### Chrome verification

All eight cases passed at 390×844 and 1440×900 in Light and Dark Mode with normal and reduced motion. The checks follow the December 5 Interaction and Motion Guide v1 for focus and reduced-motion behavior. Chrome exercised attendee Profile opening, keyboard focus, goal navigation, composer recovery, scheduling copy, publish scroll, shared totals, account switching, Inbox chronology, banner scheduling and takedown, and preview removal when a viewer’s item balance drops. The 32 screenshots cover the attendee Profile, attendee empty state, Admin banner manager and Inbox in each configuration. [Results](docs/verification/member-stabilization/results.json) · [Browser runner](docs/verification/member-stabilization/verify.mjs) · [Screenshots](docs/verification/member-stabilization/).

Ready for review in the local member preview. Next step is to review Batch 1 before starting the next QA batch.

## KMF size refinement (December 6, 2026)

Mario’s follow-up, “now KMF is too big. Find something between the first and this version”, supersedes the initial 17px sizing below. KMF now renders at **12px high × 36px wide**, between the original 6.46875px mark and the 17px revision. The animation overlay uses the matching 36px width. Transparent SVG, theme-aware/active ink, existing reaction animation and zero-count centering remain.

Changed `src/index.css`, updated the targeted size/pixel assertions and added a KMF-only verification option in `docs/verification/gif-picker/verify.mjs`. Current reference/PRD/SPECS sizing is updated; earlier evidence remains historical.

### npm test

176 passed, zero failures on macOS.

### npm run build

Passed with zero errors; existing bundle-size warning remains.

### Chrome verification

The focused KMF checks passed all eight 390px/1440px, Light/Dark, normal/reduced-motion combinations, including static/animated transparency, 12px optical height, theme ink and available zero-count centering checks. Mobile and desktop screenshots were visually inspected. This refinement did not rerun the full GIF journey. [Logs and screenshots](docs/verification/kmf-size-refinement/).

Ready for Mario’s visual review; no approval inferred. Next step: review the 12px mark in the local preview.

## Unified Emoji/GIF picker and transparent KMF (December 6, 2026)

Implemented Mario’s requested corrections after reviewing the project guidance, design ideas page 10 and the full **NXTU interaction and motion guide for QA, v1, December 5, 2026**. The PDF/Library item is unchanged. Ready for review; no visual approval inferred.

### Unified Emoji/GIF picker

Feed Composer, Inbox quick replies, post comments and Thanks replies now open one picker through the smiley key. Emoji is the default tab, with GIF beside it. The separate GIF toolbar key is removed. Desktop retains the anchored popover; mobile uses a bottom sheet. Emoji/custom-library features, KLIPY search/categories/Recent, the 12 bundled offline animations, optional `VITE_KLIPY_APP_KEY`, previews and all existing send/state behavior remain. Keyboard tab arrows, visible-only Tab containment, GIF result navigation, Escape/outside dismissal and smiley focus return are covered. Preview removal also restores focus to the smiley. Tab switching retains the GIF query/results without appending duplicate pages. Reduced-motion previews and delivered attachments retain still/play controls. Visual review caught and fixed the active smiley’s Dark Mode contrast.

### KMF reaction mark

Chrome confirmed the previous DOM rendered `kmf-still.png` / `kmf-frames.png` inside a mark only **6.46875px** high. The original PNG’s corner pixel is opaque **RGB(6,6,6)**. A new shared `KmfMark.tsx` traces only the original letter silhouette into a transparent inline SVG: **120×40 tight viewBox, width:auto, 17px glyph height and 51px rendered width**. Both static and animated states use this SVG with `currentColor`: dark ink in Light Mode, light ink in Dark Mode, violet when active. No raster or background rectangle is rendered. The reaction-library choice shares the same vector. Original asset files remain preserved. Zero counts no longer render an invisible count slot, centering the mark with no right-hand gap.

Existing reaction timings/bursts, tactile feedback, mobile sheet/scrim entrances and reduced-motion behavior remain under the guide’s [Measured]/[Decided] rules and later explicit overrides. [Proposed] behaviors and Section 8 do not expand this task; existing sheet exits remain unchanged.

### npm test

Final direct Mac run, **Darwin / Node v26.14.0**: **176 passed, zero failed/canceled/skipped**. Existing provider/service coverage remains. [Test log](docs/verification/unified-picker-kmf/tests.log).

### npm run build

Final Mac production build passed with **zero TypeScript/build errors**. The existing Vite >500kB chunk-size warning remains. Lint completed with zero errors and seven existing warnings. [Build log](docs/verification/unified-picker-kmf/build.log) · [Lint log](docs/verification/unified-picker-kmf/lint.log).

### Chrome verification

**All eight combinations passed:** 390×844 and 1440×900 × Light/Dark × normal/reduced motion. The updated [GIF browser tests](docs/verification/gif-picker/verify.mjs) open through the smiley and switch to GIF. They cover emoji insertion, tabs/keyboard/focus, placement, key timing/contrast, search/categories/Recent, query preservation, preview removal, GIF-only posts and Inbox replies, captioned comments, Thanks replies and reduced-motion still/play controls. No offline KLIPY requests or uncaught app errors were recorded.

Targeted KMF checks cover static and animated SVG states, actual theme/active fill, transparent surfaces, no raster/background elements, **17px optical height**, non-square sizing and zero-count centering within **0.6px**. Canvas rasterization reports transparent pixels and **zero opaque black pixels**. Final screenshots were inspected across sizes, themes and motion preferences, including the Light Mode composer toolbar and counted/zero KMF pills. [Results and screenshots](docs/verification/unified-picker-kmf/README.md) · [Eight-case results](docs/verification/unified-picker-kmf/results.json) · [Browser log](docs/verification/unified-picker-kmf/browser.log).

**Files changed:** `src/components/GifPicker.tsx`, `GifAttachment.tsx`, `Composer.tsx`, `Inbox.tsx`, `Thread.tsx`, `ReplyEditor.tsx`, `Reactions.tsx`, `EmojiPicker.tsx`; new `KmfMark.tsx`; `src/index.css`; the GIF browser harness and KMF expectations in the historical core-reaction/feed-detail harnesses; STATUS/reference/PRD/SPECS. Evidence is in `docs/verification/unified-picker-kmf/`. No provider, fictional fixture, balance, dependency, original artwork or Library file changed; no publication or deployment.

**Remaining limit / next step:** live KLIPY credentials were unavailable. Fixture tests cover the live request contract, but an authenticated end-to-end check still needs a test key. UI corrections are ready for Mario’s review in the local preview. The historical reaction harnesses had their raster expectations updated; this pass ran the combined GIF/KMF harness above, not those older full journeys.

## GIF picker and attachments (December 6, 2026)

The Feed composer, Inbox quick replies, post and Thanks threads, and Say thanks too reuse one picker, one preview, and one attachment renderer. A GIF can be sent on its own or with a caption. Inbox replies land in the existing thread. Standalone DMs remain outside the prototype. The optional attachment travels with edited drafts and scheduled posts, and captions, coin transfers, reply permissions, and group permissions still use the existing services.

The reusable picker anchors to its key on desktop and opens as a two-column bottom sheet on mobile. It uses the measured 80 ms tactile key and the established sheet entrance. Escape and click outside dismiss it, arrow keys move through results, and Enter selects. Reduced motion uses still frames for previews and attachments, with optional playback on tap. Attachments reserve their aspect ratio before the media loads.

`src/services/gifProvider.ts` serves 12 bundled animations and matching stills from `public/art/gifs/` when the app key is absent. Search, categories, and Recent work offline, and Reset clears each demo persona’s Recent list. A configured `VITE_KLIPY_APP_KEY` switches to direct KLIPY requests with high content filtering and original delivery URLs. The prototype supports a non-monetized KLIPY key. Endpoint, ordering, URL, and share behavior were verified with fixtures. Live credentials were not available for an end-to-end provider check.

Changes span the shared picker and attachment components, composer and reply surfaces, app action handlers, social state, content types, search result titles, and local media. [GIF tests](tests/gifs.test.ts) cover the provider and state, and [Chrome verification](docs/verification/gif-picker/verify.mjs) covers the end-to-end interactions.

### npm test

All 176 tests passed on macOS.

### npm run build

The production build passed with zero errors and the existing Vite chunk-size warning.

### Chrome verification

All eight combinations passed at 390×844 and 1440×900 in Light and Dark Mode with normal and reduced motion. Checks covered responsive placement, measured key timing, Escape and outside dismissal, focus return, search and category filtering, keyboard selection, preview removal, GIF-only posts and Inbox replies, captioned thread replies, Thanks GIFs, and static poster playback controls. No KLIPY network requests were made in offline mode.

Next step is a live integration check with a non-monetized KLIPY test key when available.

## Country-first shipping and autofill (December 6, 2026)

Vault checkout, Orders, and the fictional Secret Santa shipping preview share one form and save-time validation. Country leads the form and updates the suggested phone prefix, postal requirement, and tax label. Local sample lookup fills blank or previously suggested fields and offers an inline choice for multiple matches. Mexico stores colonia, municipality, and state separately. Countries with no required postal code skip lookup. CPF and RUT validate their check digits, Argentina requires a seven- or eight-digit DNI, and the remaining tax fields are optional. No number stores S/N.

All address inputs stay mounted inside a native form with labeled ISO country selection and the requested shipping autocomplete tokens and names. Before applying lookup results, the form reads the actual inputs so it can preserve batched autofill or manual changes. It can split an unambiguous combined street and number when the number is empty. The mock lookup only receives the country and postal code.

The Secret Santa placeholder now has one fictional, session-only shipping assignment. Lucía enters her own details, Priya previews the assigned Santa, and Ana previews the organizer. Only those accounts can reveal the saved Santa details. Vault addresses stay in a separate private record. Revealed shipping details include an entry for each saved field and a full formatted address, with an 80 ms copy press and confirmation.

Changed the shared shipping form, saved-details view, Santa sheet, Space and App entry points, shipping types and validators, session access rules, and targeted checkout assertions. Added nine unit and service tests and [Chrome verification](docs/verification/shipping-details/verify.mjs). On macOS, all 170 tests passed. The production build completed with zero errors and the existing Vite bundle-size warning. All eight Chrome combinations passed at 390×844 and 1440×900 in Light and Dark Mode with normal and reduced motion. Checks covered a simulated one-event autofill batch, Mexico choice and re-lookup, Hong Kong Vault checkout, copy and the resulting Chrome clipboard values, role visibility, and no external requests. Safari and the individual password managers were not exercised directly. Next step is visual review in the local preview.

### Brazil CEP lookup feedback

The Brazil form offers `01310-100`, `01001-000`, and `20040-020` as one-click offline examples. An uncatalogued CEP now explains the limit of the demo lookup and remains valid for manual entry. Selecting a sample reuses the existing protected-field lookup and returns focus to the CEP input. Updated the shipping unit and browser checks. All eight Chrome combinations passed at 390px and 1440px in both themes with normal and reduced motion. All 170 tests and the production build passed on macOS. The existing Vite bundle-size warning remains.

### Shipping country search

A Search button sits beside the native country selector throughout Vault checkout, Orders, and Secret Santa shipping. It searches the same alphabetical list by name, ISO code, and familiar aliases such as Brasil, UK, and UAE. Accent-insensitive matches and a clear empty state help people recover from a missed search. Arrow keys browse results, Enter confirms, and Escape returns focus without changing the country. The native ISO select remains mounted with its `shipping country` autofill token. The search leaves the destination unset until the user or their autofill provider selects it. [Baymard country-selector research](https://baymard.com/labs/country-selector) · [GOV.UK country autocomplete design](https://designnotes.blog.gov.uk/2017/04/20/were-building-an-autocomplete/) · [W3C combobox keyboard pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) · [MDN autofill tokens](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)

Changed `ShippingCountryField.tsx`, `ShippingForm.tsx`, `shippingCountries.ts`, and `index.css`. Added one search unit test and extended the shipping browser checks for aliases, no results, keyboard focus, native autofill, and mobile touch. All eight Chrome combinations passed at 390px and 1440px in Light and Dark Mode with normal and reduced motion. All 171 tests and the production build passed on macOS. The existing Vite bundle-size warning remains.

### Country Search key alignment

The shipping Country select and its Search key share a 44px row. The Search face is 41px high with a reserved 3px lip. At rest the top edges and the visible bottom edges align. The existing 80 ms linear press moves the face down 3px and removes the lip inside the same footprint. Reduced motion shows the pressed state instantly. Updated `index.css` and the [shipping browser regression](docs/verification/shipping-details/verify.mjs). Chrome verified the resting, held, and released bounds at 390px and 1440px in both themes with normal and reduced motion. The row held the same height and viewport position. All 171 tests and the production build passed on macOS. The existing Vite bundle-size warning remains.

## Fictional profile portraits (December 6, 2026)

All 28 fictional people now have distinct 224×224 WebP portraits in `public/art/avatars/`. Seven preserve their existing synthetic portraits and 21 use new synthetic headshots. The art brief called for a 5×5 grid of centered fictional profile photos with soft lighting and varied hairstyles, features, and backgrounds. Roster names, roles, and other data were preserved. Older local emulator fixtures resolve the same portrait paths.

The shared Avatar renders a local image with `object-fit: cover`. Decorative avatars use empty alt text, and expanded Profile portraits name the person. Initials appear if a portrait is missing or fails to load. The People directory, Groups, Thanks recipient picker, newcomer buddy, challenge participant stacks, and expanded Profile photo use the same image renderer as Feed, replies, Inbox, the top bar, and New Posts. Automated New Posts retain the X-Team mark.

Changed the avatar component, local portrait mapping, mock roster and loader, avatar call sites and styles, and the targeted fixture and browser assertions. [Chrome portrait checks](docs/verification/fictional-portraits/verify.mjs) decoded all 28 portraits through the People directory at 390×844 and 1440×900 in Light and Dark Mode. They also checked Feed, Thanks, replies, Groups, Inbox, Profile, the top bar, the Thanks picker, and an intentionally blocked image request. The [New Posts browser checks](docs/verification/incoming-posts-notice/verify.mjs) passed all eight width, theme, and motion combinations for human portraits and the automated X-Team mark. All 161 tests passed and the production build completed with zero errors on macOS. Vite still reports the existing bundle-size warning. Next step is visual review in the local preview.

## Admin account icon (December 6, 2026)

Admin uses a shield with a checkmark in the shared account menu. Settings keeps its gear. Changed `AccountMenu.tsx` and `icons.tsx`. Chrome checks at 390px and 1440px in both themes verified that the icons are distinct and the same size, Admin is hidden for Members, and the Admin action still opens its page. All 161 tests and the build passed on macOS. Vite reports the existing bundle-size warning. Ready for review in the preview.

## X-Coin reward clipping fix (December 6, 2026)

The Door 3 reward coin now has a dedicated stage with room above the full-size artwork. The floating reward body allows overflow, and the close control sits independently at the top right without a header background covering the coin. The coin remains centered with a slight overlap above the reward card. Nice stays fully visible at phone width. The measured 600 ms rise, 1600 ms spin, and 350 ms amount pop keep their existing timings. Reduced motion displays the centered static coin.

Changed `ChallengeSheet.tsx` and `index.css`. Added [Chrome regression coverage](docs/verification/reward-coin/verify.mjs) that submits the Door 3 challenge and checks bounds and occlusion at 8 ms intervals through the 1.6 s animation. All eight combinations passed at 390×844 and 1440×900 in Light and Dark Mode with normal and reduced motion. Checks covered the close and Nice controls, source focus return, and the resulting demo balance. Mobile and desktop captures were reviewed. On macOS, all 161 tests passed and the production build completed with zero errors and the existing Vite bundle-size warning. Next step is visual review in the local preview.

## Shared Quick Links (December 6, 2026)

The desktop sidebar and mobile Hub now list People Portal, Unleash, Handbook, and Service Desk in that order. Both surfaces use the exact same destinations and native links with a ↗ indicator, new-tab accessibility text, and `target="_blank"` with `rel="noopener noreferrer"`. The links have visible focus and 80 ms press feedback in both themes. Reduced motion applies the press state instantly. Existing emulator snapshots use the new list when loaded. Joined-group shortcuts and the rest of the shell navigation keep their existing routes and placement.

Changed `quickLinks.ts`, `ExternalQuickLink.tsx`, `Navigation.tsx`, `Hub.tsx`, `mockData.ts`, `firebase.ts`, and `index.css`. Updated the [desktop/sidebar and mobile/Hub browser checks](docs/verification/desktop-sidebar/verify.mjs) and the earlier Hub checks that referenced the old links. On macOS, all 161 tests passed and the production build completed with zero errors and the existing Vite bundle-size warning. All eight Chrome combinations passed at 390×844 and 1440×900 in Light and Dark Mode with normal and reduced motion. Checks covered exact URL order and attributes, keyboard focus, held-press travel, native new-tab behavior with a local probe, the Lisbon shortcut, and mobile Hub navigation. Next step is review in the local preview.

## Thanks card redesign (December 6, 2026)

A single-sender Thanks shows the sender and recipient, city and relative time, original text, and a separate X-Coin row. Once someone joins, the header shows up to three overlapping avatars and a personalized contributor summary. The body keeps the starter’s original line and the recipient’s latest reply. Earlier participation remains available in the thread. The coin row shows the real total and counts people who gave coins, including the starter when applicable. A zero-coin join still updates participation and leaves the total and payer count intact.

The warm gold card and heart badge adapt to both themes. The black Say thanks too key keeps the measured 80 ms press. Joined viewers see a mint confirmation and can still open the replies. The existing reaction bar, Thanks sheet, reward moment, fictional records, dev controls, and Section 8 behavior remain in place. The request referred to three mockups, but the images were unavailable in this chat, so the implementation follows the written layouts.

Changed `PostCard.tsx`, `index.css`, `feedLogic.ts`, and `socialState.ts`. Updated the existing coin-count assertions in `thread-actions.test.ts` and the affected selectors in historical Thanks browser checks. Added [Chrome regression coverage](docs/verification/thanks-card/verify.mjs). All 161 tests and the production build passed on macOS. The build reports the existing Vite bundle-size warning. All eight Chrome combinations passed at 390×844 and 1440×900 in both themes with normal and reduced motion. Checks included a real coin join on the seeded group Thanks, a newly published single-sender Thanks, a zero-coin join, thread access, card geometry, visible keyboard focus, Enter and Space activation, and Escape returning focus to Say thanks too. Representative Light and Dark captures were reviewed. Next step is visual review in the local preview.

## Desktop Feed layout and interaction polish (December 5, 2026)

The desktop Feed uses a centered 1320px shell, a 680px maximum content column, and an Up next rail that stays between 300px and 320px with 24px between widgets. Group detail and its feed share the 680px cap. Desktop Spaces shows the Space cards and keeps Community and Quick Links in the left rail. Mobile Hub continues to show its existing shortcuts and Space cards.

Profile and Group detail start at scroll zero before paint. Profile Back restores the source scroll position. Stale Profile cleanup can no longer restore the Feed position over a newly opened Profile. Post detail starts at the top of its own reply scroll area and keeps the source Feed position. The existing sheet, panel, and tab transitions are unchanged.

High Five and Heart on posts peak at 1.42× with tilt. KMF uses a 1.25× one-shot sprite and returns to the static mark. An overlay outside the horizontal reaction scroller lets the mixed-size crosses travel about 31–40px. Core-value colors, reaction counts, and reply reactions retain their existing behavior. Poll options use an 80ms press, 320ms transform-based result bars, a purple selected bar, tabular percentages, and a check with a small cross spark. Reduced motion uses static icons and immediate results.

Changed `App.tsx`, `FullPage.tsx`, `Hub.tsx`, `Profile.tsx`, `Thread.tsx`, `PostCard.tsx`, `ReactionBurst.tsx`, `Reactions.tsx`, `useMotionFeedback.ts`, and `index.css`. Added [targeted Chrome verification](docs/verification/feed-detail-polish/verify.mjs) and adapted the [existing reaction checks](docs/verification/core-value-reactions/verify.mjs) to the new effect overlay. On macOS, all 161 tests passed and the production build completed with zero errors. Vite still reports the existing bundle-size warning. All 12 Chrome combinations passed at 390px, 1440px, and 1920px in both themes with normal and reduced motion. The eight reaction regression combinations also passed, including rapid toggles, KMF settling, and Vault and XForest Likes. Desktop Feed captures at 1440px and 1920px were reviewed. Next step is visual review in the local preview.

## Desktop sidebar and Quick Links (December 5, 2026)

The desktop rail now groups Feed and Spaces first, People, Groups and Trophies under Community, and external Quick Links above the existing joined-group shortcuts. Spaces uses the existing Hub destination. Groups highlights the directory and group detail. Trophies opens the existing collection and returns to its source on Back. The desktop community rows use the measured 80 ms press, visible focus, and no motion under reduced motion. Mobile retains the icon-only Hub button and its accessibility label. Inbox and profile stay in the desktop header.

The prototype’s Hub shortcuts supplied labels without external URLs. The desktop rail uses Deel’s app, the X-Team Slack workspace, Discord’s sign-in, and X-Team’s public Outposts information. The Help center placeholder becomes XTU guide in the desktop rail and points to the public XTU explainer. Each link uses a new tab, an external arrow, and `noopener noreferrer`. The mobile Hub shortcuts retain their existing simulated behavior and the fictional fixture is unchanged.

Changed `Navigation.tsx`, `App.tsx`, `useMotionFeedback.ts`, and `index.css`. Added `quickLinks.ts` and [Chrome regression coverage](docs/verification/desktop-sidebar/verify.mjs). On macOS, `npm test` passed all 161 cases and `npm run build` passed with zero errors and the existing Vite bundle-size warning. The eight Chrome combinations passed at 1440×900 and 390×844 in both themes with normal and reduced motion. Checks covered single active rows, pointer travel without moving neighboring rows, keyboard navigation and focus, external link attributes, and the mobile Hub and Group composer. A real pointer click opened Deel in a separate tab and kept NXTU open. Representative desktop captures were reviewed. Ready for visual review.

## Mobile floating composer tap with hidden bars (December 5, 2026)

The bottom navigation’s transparent container intercepted taps over the floating + after both bars scrolled away. The mobile container now passes taps through its empty area and the visible nav handles taps directly. [Chrome touch regression](docs/verification/group-mobile-composer/hidden-bars-touch.mjs) reproduced the blocker and passed at 390px in both themes with normal and reduced motion. It opens the Feed composer with both bars hidden, then taps Hub once the nav returns. All 161 tests and the production build passed. The existing Vite bundle-size warning remains. Ready for review.

## Floating Feed live-post notice (December 5, 2026)

The compact purple notice floats near the top of the Feed, with an upward arrow, up to three overlapping author badges, and the original white X-Team mark for automated posts. The visually hidden button name is “Jump to new posts.” Teo and Kwame have generated fictional photos used in the notice. Other human authors use their existing photos, with an icon fallback for missing images. The original queued post records and visibility rules remain intact.

The notice uses the floating + key’s purple and four-pixel hard shadow, the measured 80 ms press, and a 220 ms slide and fade. It clears the inline composer on desktop and follows the measured visible header on mobile. The transparent area left by a retreating header lets taps reach the pill while visible header controls and overlays retain their hit areas. The notice sits outside the layout and hides when a sheet, drawer, menu or inline banner editor is open. Activation shows the queued posts newest first, switches the type filter to All, restores focus to the Feed heading, and scrolls to the top. Reduced motion shows the pill immediately and jumps directly to the top. Existing Section 8 behavior stays out of scope.

Changed the Feed, shared avatar, brand mark, icons, and notice styles. Added `IncomingPostsNotice.tsx`, two synthetic portraits, and [Chrome regression coverage](docs/verification/incoming-posts-notice/verify.mjs). `npm test` passed all 161 existing tests and `npm run build` passed with zero errors on macOS. Vite still reports the existing bundle-size warning. The automated notice fixture is added only in the browser verification session. All eight Chrome combinations passed at 390×844 and 1440×900 in Light and Dark Mode with normal and reduced motion. Checks included human and automated badges, the three-badge limit, zero card movement on arrival, scroll-delta clearance, held pointer press, keyboard activation, overlay dismissal, and the smooth or instant jump. Ready for visual review.

## Core-value reactions and Space banner Likes (December 5, 2026)

High Five keeps the original art and uses amber when active. Heart uses the supplied pixel heart and a coral pill. KMF takes the third slot with violet active styling. Existing check counts and selections carry over through the same stored key. The reaction picker shows KMF and the new Heart art. The original `kmf.gif` and `pixel_heart.png` are bundled unchanged. A cropped still and a one-shot frame strip derived from the GIF keep the mark readable at rest and prevent continuous playback.

The three value pills use 80 ms press feedback and a 320 ms spring and cross burst. Space banner Likes in The Vault and XForest update the visible count and purple active state immediately and show a 425 ms X-Team mark and particle effect. Counts track fictional personas for the session and reset with the demo. Per Mario’s follow-up, the Feed carousel carries no Like. Effects use transform and opacity in pointer-transparent overlays. Undo clears the effect immediately. Reduced motion keeps static art, count changes and active colors. These are the explicit reaction timing updates to the existing v1 Guide. Proposed behaviors and Section 8 remain deferred.

`npm test` passed all **161 existing tests** and `npm run build` passed on macOS with zero errors. The existing bundle-size warning remains. [Chrome regression coverage](docs/verification/core-value-reactions/verify.mjs) passed all eight viewport, theme and motion combinations. It checked distinct colors, the 9-to-10 count boundary, rapid undo, single KMF playback, live reduced-motion changes, the absence of a carousel Like, and both Space Like toggles. A focused 390px check passed actual pointer press, keyboard activation and KMF picker undo. Representative screenshots were reviewed. No visual approval recorded.

## Group mobile composer follow-up (December 5, 2026)

The shared mobile floating + now appears on Feed and on the Posts tab of open Groups the viewer has joined. It opens the existing Group composer with that Group selected. Group Events and Members, directories, closed or unjoined Groups, and open overlays suppress the key. Group Posts use the same measured press, scroll offset, and bottom clearance as Feed. This supersedes the Feed-only restriction in D41 for eligible Group feeds.

Changed `App.tsx`, `Groups.tsx`, `index.css`, and added `MobileComposeKey.tsx` and [browser regression coverage](docs/verification/group-mobile-composer/verify.mjs). On macOS, `npm test` passed all 161 tests and `npm run build` passed with the existing bundle-size warning. All eight Chrome combinations passed at 390×844 and 1440×900 in Light/Dark and normal/reduced motion. The browser check published into Lisbon Outpost 2027 and verified join gating, hidden states, real pointer press, scroll reversal and last-card clearance. A separate 390px check covered Admin, Settings, and a closed Group the viewer belonged to. Ready for review.

## Mobile navigation, scheduled management and account menu parity (December 5, version 0.39, D41)

**Authorization:** Mario requested the four areas in D41, all 155+ existing tests preserved, Mac tests/build, 390px/1440px, Light/Dark and reduced motion, and this update. Brief plan explained before file edits. Current project records and the full supplied **NXTU interaction and motion QA guide, v1, December 5, 2026** govern this pass. Later explicit scope overrides historical header + / caption / scheduled-editing / menu rules. **Ready for review; no approval inferred.**

- **Feed floating +:** removed phone header +. New 52×52px round `#6D24E5` key with white icon and `0 4px 0 #3A1080` shadow, 80ms linear 4px inner press and keyboard focus ring. Wrapper follows the existing bottom offset without timed interpolation. At 390px, x=322/right=16; key y=718→748 for a 30px bar offset, then y=776 with nav hidden; 7px upward scroll gives y=769. Parks exactly 16px above the viewport bottom. The key is restricted to Feed, disappears synchronously under overlays/inline editing and is absent on Hub, Inbox, Search, Calendar, Spaces, Profile/Orders and desktop. Additional Feed padding clears the final reactions/Reply; toast placement tracks moving bars/key and retains keyboard handling and 250ms appearance.
- **Phone nav:** icon-only captions with explicit Feed/Hub/Inbox aria-labels. Numeric unread badge keeps purple/white text and gains its white ring. Held pointer/touch/Enter/Space feedback uses 80ms linear travel/95% scale and shadow/surface response without moving neighbors. The active Dark Mode tile remains solid white; compact top keys keep their existing 3px feedback. Desktop labels/composer/layout remain.
- **All five scheduled actions:** Edit message opens Composer with content/add-ons/attachments/destination/schedule and saves back to the same item through existing validation without sending/paying/counting. Reschedule updates the actual waiting instant with a toast. Post now publishes at the top of Feed/removes the schedule (`Posted.`). Cancel schedule & save to drafts retains the whole unscheduled message (`Saved to drafts.`). Delete message uses explicit inline confirmation/Keep message (`Scheduled post deleted.`). Errors remain in place without data loss. Original `cancelScheduled` service remains the permanent-delete operation; the new separate `scheduledToDraft` operation preserves content.
- **Drafts and menus:** private session drafts have real counts, manager tabs, Continue writing, Save draft, and validated Post/Schedule consumption. Bodies/mention names, ordered photos, group, Poll/Trivia configuration, Challenge/rewards/caps/milestone/privacy, locks and Thank recipient/coins survive restoration. Thanks still sends immediately; saving a Thank draft moves no coins. The existing scheduled-Thanks prohibition is preserved and explained on attempted conversion. One shared AccountMenu renders Profile actions, Settings with role-gated Admin and a separately divided Sign out section on both devices. Existing sign-out placeholder/permissions remain.
- **Motion boundaries:** [Measured] key timing/travel, visible focus, existing openings/toasts and reduced-motion behavior checked. [Decided] Feed-only scoping and preserved shell behavior checked. [Proposed] values were not promoted to requirements or filed as bugs. **Section 8 remains out of scope**; no closing animation was added/changed. Existing `Sheet`, `ProfileDrawer` exits and core scroll hook remain.

### npm test

Final direct Mac run, **Darwin / Node v26.14.0: 161 passed, zero failed/canceled/skipped**. All 25 previous test files are byte-for-byte unchanged against the preceding pass’s hashes, retaining all 155 scenarios. Six new cases in `tests/scheduled-management.test.ts` cover edits/identity/immutability, full Challenge/Trivia/lock payloads, ownership and validation/group guards, private cancel-to-draft/resume, safe delete/idempotent publish/top ordering, and Thank-draft economics/send-now policy. `docs/verification/navigation-scheduled-menu-2026-12-05/tests.log`, `preservation-check.log`.

### npm run build

Final Mac production build **passed, zero TypeScript/build errors**. The existing nonfatal >500kB bundle-size warning remains. Lint: **zero errors, five existing historical verification-script warnings, no new warnings**. `build.log`, `lint.log` in the evidence folder.

### Mobile, desktop and reduced-motion verification

Evidence: `docs/verification/navigation-scheduled-menu-2026-12-05/`.

- **Eight main workflows:** 390×844 / 1440×900 × Light/Dark × normal/reduced. Real-pointer hold/release/cancel and stationary neighboring geometry; 52px key/shadow/timing; icon-only labels/white active tile; exact scroll offset/reversal/parking; overlay/route suppression; keyboard opening; all five scheduled actions including draft edit/reschedule/consume and delete cancel/confirm; live toasts and collision clearance; member/Admin shared menu hierarchy and working Settings/Admin; dev Mobile frame; checked overflow and zero uncaught app errors. `verify.mjs`, `matrix-results.json` (mobile `results.json` plus `desktop-results.json`), `browser.log`, `desktop-browser.log`. An initial desktop test selector assumed plain Feed text instead of its retained >>> cue; the harness was corrected without changing the app’s label.
- **Four add-on workflows:** both widths/themes. Real UI creation/edit/reopen of scheduled three-option Trivia with correct answer and photos, and private/photo-required Challenge with configurable reward cap/milestone. Saved/reopened changes under reduced motion; cancel-to-draft and cross-persona privacy/persistence. `addons.mjs`, `addon-results.json`, `addons.log`.
- **Four preserved manual workflows:** scheduling/Calendar manager, Poll/Trivia publishing, searched Thanks/celebration, Buddy/Profile privacy, challenge submissions/comments, emoji guidance, configurable rewards/milestone/fixed footer and event Feed announcement. Previous harness adapted only for local port/evidence folder and intentional aria/menu structure. `manual-regressions.mjs`, `manual-results.json`, `manual.log`.
- **Two real touch/wheel dev-frame edges:** keyboard reveal, touch reversal, actual drawer bounds/hit targets/source return, live balance tester 1,550→1,777 and Desktop/Mobile restore, sticky strip tracking, reduced motion, Vault/explicit Bars off/back, hidden-nav key parking at 16px. `shell-edges.mjs`, `shell-edge-results.json`, `shell-edges.log`.
- **Final clean visual matrix:** eight cases with decoded/verified visible images and fonts; Feed, final-card clearance, Scheduled/Drafts tabs and grouped Admin menu; keyboard focus and no checked overflow. `final-visual.mjs`, `final-visual-results.json`, `final-visual.log`, named `*-final.png`. Representative final captures visually inspected across both sizes/themes/motion settings; focused layout critique in `review.md`.

### Files, preservation and limits

Changed: `src/App.tsx`, `src/index.css`, `src/services/socialState.ts`, components `Composer.tsx`, `Navigation.tsx`, `TopBar.tsx`, `ScheduledSheet.tsx`, `Toast.tsx`, `useMotionFeedback.ts`; STATUS/reference/PRD/SPECS. Added `AccountMenu.tsx`, `tests/scheduled-management.test.ts` and verification evidence. All **33 preceding preservation hashes match**, including all old tests, DevBar, continuous scroll hook, DateTimeField, Sheet, Thread, Reactions, FullPage and scroll lock. No fictional fixture, original asset, dependency, PDF/Library item or source guide changed. No Git commands, deployment, production connection or external delivery.

Checks used local Chrome on Mario’s Mac with emulated phone dimensions/touch/keyboard and reduced-motion media. They do not claim a physical-device/OS-keyboard or full screen-reader audit, hardware frame timing or visual approval. Existing in-memory behavior remains: refresh/Reset clears posts/drafts/session changes. The existing manual scheduled publishing demo is retained; this pass does not add a background clock/release service. **Next: Mario’s visual review of D41.**

## Block 6 spot-check follow-up and Lisbon seed (December 5, version 0.38, D40)

**Authorization:** Mario requested Inbox, People Directory and Groups fixes, explicitly authorized the fictional **Lisbon Outpost 2027** seed and default **YOURS · 2**, and requested both sizes/themes, reduced motion, Mac tests/build and this update. Plan explained before edits. Required project documents and the full supplied Motion Guide v1 were read. PDF pages **3–4, 6, 7 and 35–36** were rendered and visually inspected; PDF/Library unchanged. **Ready for review; no visual approval inferred.** D40 in reference.md, PRD.md and SPECS.md records the scope and supersedes the earlier Lisbon exception.

- **Seed and membership:** `g-lisbon` has an LX badge, invite-only access, Ana as lead, nine existing fictional members and an end date of March 31, 2027 UTC. Its about/tags are fictional demo copy. Lucía starts in Claude Certified, together and Lisbon Outpost 2027; X-Chuteiras and Pixel Art Club remain discoverable and joinable. Lisbon is appended after the original roster distribution, preserving the other 18 profiles’ existing assignments. Other existing memberships, Houses, dates and balances remain. Explicit event invitations preserve KO/DI’s existing prompts after Lucía leaves those groups, without bypassing private visibility. Stale emulator bootstrap data falls back to current memory fixtures until reseeded; no emulator data was written.
- **Inbox:** unread dots include KO/DI; RA/TB avatars overlap inside a fixed slot. RSVP controls have actual live attendee counts and compact time/event metadata. Today reply/reaction rows open through a full-row native target without redundant Open thread links. Coin rows show the active persona’s real updated balance: the existing initial 1,550 is preserved; the tester verified 1,570 after a real session update. Responses, mark-read, draft replies and counters remain connected. Disabled Send is stationary and explains the missing reply.
- **People:** active search term, matched tags/House names and real Also try skills are visible. The full card opens Profile, while separate tag/House/Slack controls remain accessible. HELPS WITH and INTO use compact text rows; Message on Slack and See profile are explicit. Slack remains simulated. Clearing a directory search stays in People; Global Search keeps its existing clear-to-All behavior.
- **Groups:** explicit goal/invite-only badges, query highlights, lead Slack actions and keyboard-operable Posts / Events / Members tabs. Actual posts, events, member counts, privacy gates, join/leave and manager tools remain connected. Desktop Hub shortcuts use the two actual memberships without awkward wrapping or a redundant Profile item. The sidebar stays at **x=12px, width=220px** across Feed, Inbox, Hub, People and Groups at 1440px in all checked theme/motion cases.
- **Motion and scroll:** retain the v0.37 [Measured]/[Decided] tactile feedback, focus, openings and reduced-motion behavior. Ordinary sheets retain 250ms openings; the intentional left-origin Profile drawer uses 220ms ease-out. Scroll-lock release now waits for width reflow before restoring browser anchoring, fixing a measured desktop Inbox thread return of 262→240px to **262→262px**. Search return restores after layout settles, preventing an incoming-post indicator from shifting the saved source position. Exact **1,800px** Profile/Search return passes at both sizes/themes. These are scroll handling fixes, not closing animations. **[Proposed] rules and Section 8 items were neither implemented nor failed.** No new sheet/panel exit, primary-tab transition, loading/empty-state motion, gestures or haptics/sound.

### npm test

Final Mac run: **Darwin arm64 / Node v26.14.0 — 155 passed, zero failed/canceled/skipped**. All 151 original scenarios remain: 147 unchanged; four membership-dependent scenarios in `groups-calendar.test.ts` and `home-feed.test.ts` use the authorized membership setup/expectations. Four new cases in `block6-followup.test.ts` cover Lisbon/default memberships, immutable joinability, direct invitation/privacy behavior and real suggestions. Evidence: `docs/verification/block-6-followup-2026-12-05/tests.log`.

### npm run build

Final Mac production build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB bundle warning remains. Lint: **zero errors, the same five pre-existing verification-script warnings**, no new warnings. `build.log`, `lint.log` in the same evidence folder.

### Mobile, desktop and reduced-motion verification

Evidence folder: `docs/verification/block-6-followup-2026-12-05/`.

- **Eight main workflows:** **390×844 / 1440×900 × Light/Dark × normal/reduced motion**. Inbox dots/avatar overlap/metadata, replies/RSVP/read/counters, real balance updates, People search/highlights/suggestions/card/profile/source return, exact joined groups, join/leave/search, private Group detail/tabs, sheet geometry/opening/focus/dismissal, drawer feedback and white active dark mobile tile. Checked overflow and uncaught app errors: zero. `verify.mjs`, `results.json`, `browser.log`.
- **Four feedback workflows:** actual pointer idle/hover/held/release, compact 3px key travel, 80ms timing, disabled Send explanation/stationary geometry, full-card feedback, chip scaling, join feedback, keyboard focus and reduced-motion transition removal. `feedback.mjs`, `feedback-results.json`.
- **Four group lifecycle workflows:** create private goal group, post, edit, invite/join, lead transfer, mute/unmute, close/read-only, Admin remove and Reset. `group-lifecycle.mjs`, `group-lifecycle-results.json`.
- **Four manual regression workflows:** scheduling/manager, Poll/Trivia, Thanks/celebration, Buddy/Profile privacy, submissions/comments/emoji, configurable rewards/milestones/footer and event announcements. `manual-regressions.mjs`, `manual-results.json`.
- **Four shell workflows and two dev-frame edges:** continuous scroll-delta bars, reversal/clamping/programmatic-scroll separation, overlay pinning, Feed naming, consolidated preview strip, white active dark tile, balance tester, Desktop/Mobile switches, Vault and explicit Bars off. `shell-verify.mjs`, `shell-results.json`, `shell-edges.mjs`, `shell-edge-results.json`.
- **Four final deep-return workflows:** exact 1,800px Profile/Search return, 220ms opening/no replay, key release and immediate reduced-motion toggle. `final-sanity.mjs`, `final-sanity-results.json`; exact desktop thread return in `scroll-diagnostic.log`.
- **Final visual captures:** `final-visual.mjs` and named `*-final.png` capture Inbox, Today, People, search, Hub, Groups and Lisbon across all eight cases. Visible image loading is asserted before capture; initial transient image-load failures were caught and the captures rerun. Representative Light/Dark/reduced screenshots were visually inspected.

### Files, preservation and limits

Changed: `src/App.tsx`, `src/types.ts`, `src/mock/mockData.ts`, `src/services/firebase.ts`, `src/components/Inbox.tsx`, `PeopleDirectory.tsx`, `Groups.tsx`, `Navigation.tsx`, `Hub.tsx`, `useMotionFeedback.ts`, `useScrollLock.ts`, `FullPage.tsx`, `src/index.css`, the two membership-dependent test files and STATUS/reference/PRD/SPECS. Added `src/services/block6Presentation.ts`, `src/components/SearchHighlight.tsx`, `tests/block6-followup.test.ts` and this verification evidence. The hash snapshot retains **28 of 32** baseline files byte-for-byte; the four expected differences are the two membership test files and the two scroll-return files. DevBar, continuous-bar hook, DateTimeField, Sheet, Thread and Reactions remain unchanged. No dependencies, original assets, PDF/Library or source guide edited. No Git, deployment, production connection or external delivery.

Checks used local Chrome on Mario’s Mac with emulated phone dimensions/touch/keyboard and reduced-motion media. They do not claim a physical-device or full screen-reader audit, exact real-device frame timing or visual approval. **Next: Mario’s visual review of Block 6.**

## Motion & Interaction Alignment Pass (December 5, version 0.37)

**Authorization:** Mario requested this targeted pass using the **NXTU interaction and motion QA guide, v1, December 5, 2026**, at **390×844 and 1440×900**, Light/Dark and reduced motion, with all 151 existing tests/manual features/fictional records/dev controls preserved. Plan explained before edits. Required project docs and the supplied guide govern this pass; the guide’s historical “no React app” and shell descriptions do not replace the current app or later explicit decisions. **Ready for review; no visual approval inferred.**

- **[Measured] key/chip feedback:** standard `.key` travel/shadow is 4px; compact header/avatar/type keys and submit controls use 3px. Press/release uses 80ms linear transforms and shadow zeroing, without changing layout geometry. Removed the avatar’s old shadow-suppression utility. Mouse/touch/Enter/Space share held feedback; pointer-out/cancel, focus loss and release clear it. Chips scale to 96% over 80ms. Disabled submit controls remain native-disabled and stationary; tapping explains the missing message, recipient, options, photo or word requirement using actual form state.
- **[Measured] reactions/switches:** reaction press is 92%/100ms; activation is 115%/200ms with `cubic-bezier(.3,1.8,.5,1)`, including a newly selected picker emoji. Deactivation cancels the spring. Activation is tied to an explicit interaction, so seeded selections, count changes and unrelated renders do not replay it. Tabular count slots retain their width, including the 9→10 boundary; zero numbers remain visually omitted and replies retain positive-count-only reactions. Calendar, Settings, event-form and composer switches use 50×28 tracks, 22px knob travel and 150ms linear feedback with immediate state changes.
- **[Measured]/[Decided] openings and return:** ordinary sheets open from 60% of their height over 250ms with the measured curve; dim layers use 45% black/200ms linear. Mobile height is capped at 92% of the app frame; desktop cards are centered at 580px. Desktop Replies opens from 30px right over 220ms ease-out, within 560px; Profile/Search keep their current page presentation with the defined push-in entrance. Nested sheets share a background-scroll lock and restore the original styles. Browser scroll anchoring is controlled during overlays/return, preventing automatic content changes from shifting the saved position. **Fixed a real deep-return bug:** Profile now captures its source scroll before its layout replaces the feed, rather than after the browser clamps it. Profile and Search return exactly to **1,800px** in all four size/theme combinations. Backdrop/close/Escape dismissal and source focus remain; Replies now traps Tab and routes Escape to the topmost dialog.
- **[Measured] toasts/rewards/re-render safety:** dark toast uses 250ms slide and 3,400ms dismissal, 16px mobile insets and a 380px desktop bottom-right placement. Placement clears the actual bottom bar and visual keyboard boundary. Repeating identical text replaces the toast and restarts its timer; unrelated renders do not. Challenge rewards use the unchanged original coin still for one two-turn 1,600ms spin, 600ms rise and 350ms number pop, rather than a looping GIF in the reward moment. Re-renders retain animation identity; reopening submissions does not replay the reward or pay again. Appreciation dismissal timing no longer restarts when the parent callback changes. Existing authoritative balance updates remain immediate and service-controlled.
- **Reduced motion:** global CSS disables animations/transitions, including pseudo-elements, while state/pressed appearance remains visible. Reaction Web Animations are also canceled when the preference changes. The original coin’s reduced-motion still remains. Actual state changes, dismissal and toggles continue to work.
- **Scope boundaries:** `[Proposed]` values were not promoted into approved requirements or filed as bugs. **Section 8 items were neither implemented nor failed**: no new closing animation, primary-tab transition, loading/empty-state motion, swipe/pull-to-refresh or haptic/sound behavior. Existing exits/gestures and the Vault/XForest inner presentation remain. Feed naming, continuous mobile scroll-delta bars, consolidated preview strip, no redundant desktop sidebar Profile and the solid white active Dark Mode mobile tile are preserved.

### npm test

Final direct Mac run: **Darwin / Node v26.14.0 — 151 passed, zero failed/canceled/skipped**. Every existing test file is unchanged. `docs/verification/motion-alignment-2026-12-05/tests.log`; baseline also passed 151.

### npm run build

Final Mac production build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk warning remains. Lint has **zero errors and the same five pre-existing verification-script warnings**, with no new warnings. `build.log`, `lint.log` in the same evidence folder.

### Mobile, desktop and reduced-motion verification

- **Eight workflows:** both requested sizes × both themes × normal/reduced motion. Real-pointer key press/release/cancel, stable neighboring geometry, native-disabled submit explanation, Space/Enter/focus, 92% reactions and spring/deactivation, repeated toggles, sheet timing/size, nested locks/Escape, thread send without entrance replay, Tab containment, backdrop dismissal/source scroll, Calendar switch, checked overflow and zero uncaught app errors. `verify.mjs`, `results.json`, `browser.log`; named `*-thread.png` and `*-calendar.png`. Representative final screenshots visually reviewed in both themes/sizes, including reduced motion.
- **Four touch/toast/reward workflows:** touch press/cancel; identical-message timer replacement; 250ms/3.4s toast behavior and bar clearance; simulated visualViewport keyboard boundary; one reward spin/payout, animation identity through live dev-balance updates, reopening without reward replay and reduced motion enabled during the reward. `edges.mjs`, `edge-results.json`, `edges.log`, `*-reward.png`.
- **Four deep-return/final checks:** exact 1,800px Profile/Search source return; 220ms ease-out entrances and no replay from Edit/query updates; compact avatar/header shadow/drop/release; immediate reduced-motion composer toggle. `final-sanity.mjs`, `final-sanity-results.json`.
- **Four reaction checks:** equal-width 9→10 count update/undo, first-use picker emoji spring, removal and immediate reduced-motion picker activation. `reactions.mjs`, `reaction-results.json`.
- **Four preserved manual workflows:** scheduling/manager, Poll/Trivia, Thanks search/celebration, Buddy/Profile privacy, challenge submissions/comments, emoji, configurable rewards/milestones/fixed footer and event/Feed announcements. `manual-regressions.mjs`, `manual-results.json`. **Four shell workflows plus two dev-frame edge workflows** retain continuous delta/reversal/clamp/programmatic-scroll separation, overlay pinning, white active dark tile, live balance tester, Desktop/Mobile switches, Vault and Bars off/back. `shell-verify.mjs`, `shell-results.json`, `shell-edges.mjs`, `shell-edge-results.json`. Adapted evidence copies use only this pass’s folder and local preview port.

**Files changed:** `src/App.tsx`, `src/index.css`; components `Sheet.tsx`, `Thread.tsx`, `Composer.tsx`, `ComposerPanels.tsx`, `Reactions.tsx`, `ChallengeSheet.tsx`, `ThanksSheet.tsx`, `ThanksMoment.tsx`, `TopBar.tsx`, `Profile.tsx`, `FullPage.tsx`; `STATUS.md`. **Added:** `Toast.tsx`, `useMotionFeedback.ts`, `useScrollLock.ts`, and the evidence folder above. All **29 before/after hashes match** for existing tests, DevBar, Navigation, mockData, the continuous-bar hook and DateTimeField. No fixture, service economy/permissions, dependency, original artwork, PDF/Library item or QA guide was changed. No Git operation, deployment, production connection or external delivery.

**Limits/remaining:** keyboard clearance uses a simulated visualViewport boundary; no physical mobile OS keyboard/device or full screen-reader audit claimed. No issue remains in the checked scope; the earlier Lisbon sidebar data-choice exception is unchanged. **Next: Mario’s visual review of this alignment pass.**

## Block 5 spot-check follow-up (December 5, version 0.36, D39)

**Authorization:** Mario requested **Spot-Check Follow-Up Fixes for Calendar, Event Detail, Add Event & Global Search (Block 5)** against PDF **8 and 26–28**, both themes at **390px/1440px**, Mac tests/build, STATUS update and preservation of all 149 existing scenarios, manual features, fictional data and current shell rules. Brief plan explained before edits. All four source pages rendered with Poppler and visually inspected. PDF/Library unchanged. Mario supplied the **NXTU interaction and motion QA guide.md**, v1, December 5, after the initial path question; read in full. Its historical claim that no React app exists is reference context, not a current fact or instruction to replace this app. **Ready for review; no visual approval inferred.**

- **Calendar:** selecting a day keeps every event section in the displayed week, highlights the matching heading and reveals it. Selected empty days get an honest empty section. Initial direct-event links and new events select their actual local date; default selection aligns with an available schedule day. The week strip scrolls horizontally when constrained; compact Previous/Next week controls preserve access to future fictional events without the extra bottom date picker. Existing actual mock dates/time gates remain, rather than inventing expired PDF-example events. Removed the extra Scheduled post · Only you card; a compact **Manage scheduled posts · count** opens the unchanged manager, preserving authorship/privacy/rescheduling/publish/cancel. Add event is black in Light Mode and neutral/outlined in Dark Mode, with key feedback. A stretched title hit area opens detail from card metadata/padding; artwork, RSVP and calendar actions remain separate accessible controls. Fixed the press state so it cannot shrink that hit area while held.
- **Event Detail:** badge sits above the title, extra banner image removed, centered desktop modal has no mobile drag handle and its Dark Mode close key uses a softer neutral surface. Mobile detail retains its handle. Calendar add is a genuine reversible simulated toggle with aria-pressed and appropriate add/remove notice; undo leaves RSVP and attendee counts intact. RSVP remains reversible, including seeded people and automatic calendar delivery. Event times/UTC/duration, about, gated link, attendees/search and connected Space stay available. Add Event keeps image upload/preview, permissions, one-hour default/end-time options, optional banner and Feed/group announcement, validation and fixed Save footer.
- **Global Search:** filters appear only after a non-whitespace query. Three explicitly fictional initial recents (**mentoring / Secret Santa / Rafa Alves**) have individual × dismissal; actual opened results still update the existing history. Dismissal survives reopening, and an empty list says No recent searches. The in-input × clears query/filter and returns focus to the input. Existing D31 Global Search bottom-nav suppression, Cancel/Escape/source return, full Profile return and normal People-directory navigation are preserved. No additional bottom-nav rule was inferred from the older static mockup.
- **Motion/feedback:** applied the guide's **[Measured]** 80ms linear key/chip feedback, 96% chip press, key travel/shadow release and **150ms linear 50×28 Google switch**, with instantaneous state updates and no transitions under reduced motion. Real hover/press feedback covers rows, day/week controls, Add event, detail controls, recents, clear, suggestion/filter chips and form buttons; keyboard focus remains visible. Theme-rule specificity conflicts were corrected after real-pointer checks. **[Decided]** current shell, reversible actions, focus/source state and reduced motion remain. Current explicit reversible RSVP supersedes the guide's older non-pressable done-state example. **[Proposed]** behavior is not classified as approved or as a bug. **Section 8:** closing animations, page transitions, gestures and other undefined behavior were not added or failed; existing closing logic remains unchanged. This is scoped QA, not a full audit of every historical guide component.

### npm test

On Mario's Mac, **Darwin / Node v26.14.0**: **151 passed, zero failed/skipped**, including **all 149 existing scenarios unchanged**. Two new cases in `tests/calendar-followup.test.ts` cover independent calendar add/undo, RSVP/count/fixture immutability, seeded attendees, persona isolation, automatic calendar preference and unknown events. `docs/verification/block-5-followup-2026-12-05/tests.log`.

### npm run build

Mac production build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk-size warning remains. Lint: **zero errors, five pre-existing verification-script warnings**, no new warnings. `build.log` and `lint.log` in the same evidence folder.

### Mobile and desktop verification

- **390×844 and 1440×900, Light/Dark:** four complete focused workflows pass for continuous multi-day selection, heading/day alignment, future-week browsing, no extra card/date picker, real-pointer card-padding open, detail badge/no hero/no desktop handle/soft dark close, RSVP/calendar undo, opener focus return, query-only filters, recent dismissal/persistence, actual result-history update, input clear/focus, Cancel/Escape, local event image, optional banner/Feed announcement, one-hour default, reduced motion and white active Dark phone tile. No checked body/main/header/dialog horizontal overflow or uncaught app errors. `verify.mjs`, `results.json`, descriptive `*-final.png`.
- **Four real-pointer feedback workflows pass**, measuring idle/hover/held/released computed styles, 80ms presses, 96% chips, close/key travel, 150ms linear switch and actual dimensions. Five repeated RSVP updates and undo, visible keyboard focus and reduced motion checked. `feedback.mjs`, `feedback-results.json`.
- **Four clean final visual workflows:** Calendar with Admin Add event, GROUP detail, Going list, Add Event, empty Search and active-query Search. Native horizontal overflow verified by constraining the strip to 240px, scrolling it and restoring width, without page overflow. Captured all four size/theme combinations and visually reviewed primary layouts. `final-visual.mjs`, `final-visual-results.json`, named `*-review.png`. No full screen-reader or physical-device audit claimed.
- **Four preserved manual workflows pass:** scheduled creation/manager/Calendar manager link, Poll/Trivia, Thanks search/celebration, Buddy/Settings/Profile, submissions/comments, emoji, configured rewards/milestones/fixed footer and event Feed announcement. Copied prior harness updates only evidence folder, preview port and the explicitly revised Calendar manager presentation. `manual-regressions.mjs`, `manual-results.json`.
- **Four shell workflows plus two 390px dev-frame edge workflows pass:** Feed naming, continuous delta/reversal/clamp/inert/programmatic scroll, stable viewport, overlay/Profile/Items/Composer/Calendar/Admin, touch/keyboard recovery, dev-frame bounds/sticky alignment, live **1,550→1,777** balance tester, Desktop/Mobile switching, reduced motion, Vault and Bars off/back. White active Dark Mode mobile tile, consolidated preview strip and no redundant desktop sidebar Profile retained. `shell-verify.mjs`, `shell-results.json`, `shell-edges.mjs`, `shell-edge-results.json`.

**Files changed:** `src/App.tsx`, `src/components/Calendar.tsx`, `Search.tsx`, `Sheet.tsx`, `src/services/attendance.ts`, `src/index.css`, and the four root handoff docs. **Added:** `tests/calendar-followup.test.ts` and the verification directory above. **Preservation:** all 30 recorded before/after hashes match for existing tests, DevBar, Navigation, shared DateTimeField, continuous-bar hook/reducer, mockData and Firebase fixture adapter (`preservation-before.txt`, `preservation-after.txt`). No existing test/fixture record/membership/date/balance, source asset, dependency, PDF/Library item or QA guide was edited. No Git, deployment, production connection or external delivery. **Remaining issues:** none found in this scoped pass; the earlier Lisbon data-choice exception is unchanged. **Next: Mario's visual review of Block 5.**

## Hub / Vault / Challenge follow-up (December 5, version 0.35)

**Authorization:** Mario requested Hub, Vault and Challenge badge spot-check fixes against PDF **1, 6, 17–19, 24 and 37–39**, both themes at 390px/1440px, Mac tests/build and preservation of all passing coverage/manual revisions/fictional data/dev controls. Nine requested pages rendered from the attached PDF and visually inspected; PDF/Library unchanged. Brief plan given before edits. Current **no redundant desktop Profile row** supersedes D34/D35’s restored sidebar Profile row; avatar menu/full Profile access stays. Current **white Dark Mode Challenge tab** supersedes D37’s dark tab surface, retaining the diamond/star icon. User said **continue** during work. Ready for review; no design approval inferred.

**Remaining data-choice exception:** requested Lisbon Outpost 2027 does not exist in the fictional groups; Lucía currently belongs to X-Chuteiras, Claude Certified, together and Pixel Art Club. A question offered preserving actual groups versus adding Lisbon and using two mockup shortcuts. **No specific group-data answer was received**; continue did not identify a choice. Kept every existing record/membership intact: two compact real sidebar shortcuts, **Claude Certified** (presentation abbreviation of its unchanged full name) and **X-Chuteiras**, with every group available through All groups. No fake Lisbon label routed to another group. Exact Lisbon row remains pending that choice. The two-row layout/no-wrap/no extra sidebar item work is complete.

- **Hub:** desktop main begins with Quick links; semantic Hub heading remains visually hidden there and visible on phone. Centered 1040px desktop content, compact Quick links/shortcuts/Spaces heading and three-column desktop artwork grid fit both complete rows above the 900px fold. Phone remains two Space columns/three shortcut tiles. External ↗ is a separate aligned, high-contrast trailing element only on the five external Quick links; X-Academy retains its internal preview action. Edit keeps its honest later-build notice. Subtitles: **Plant real trees / Sign-ups close Dec 10 / Live Dec 1 to 20 / Next show Thu 20:00**. These are fictional demo presentation copy, not live availability/schedules. Original stand-ins/access and submission/review flows remain. X-Academy artwork gets a visible neutral frame and inset padding in both themes; original artwork unchanged.
- **Shell/sidebar/counters:** Feed name, white active Dark Mode phone tile, continuous bar offsets and consolidated dev strip remain. Removed redundant desktop Profile row; avatar menu still opens full Profile. Sidebar shows two actual groups with full no-wrap labels; All groups keeps the directory available. Both shown top-bar Items now display their actual session numbers next to icons in the closed pill; bounded scrolling/expanded Items supports more configured items, and the balance tester remains live. Header sizes fit the requested phone width without hiding NXTU or clipping the two starting balances.
- **Inbox badge:** **3 unread conversations needing you** in the starting Member preview: Nadia/Rafa replies to the same post count as one conversation, plus two distinct group-event invitations. This is a live unique-conversation count, **not a frozen 3 or the total unread notification-row count**. All four actionable rows and other historical/passive rows remain in Inbox; Mark all read clears the badge, individual reads/responses update it. Aria copy distinguishes conversations needing you. No notification changed/deleted or falsely marked read.
- **Vault:** grid cards contain **image, title, coin + numeric price only**. Whole card opens an accessible item-detail sheet with Get it/Not now, actual price/shipping type and insufficient-funds state; the existing shipping form, spend confirmation/Get it, request guard, ledger/orders and source focus return remain. Low-funds users can inspect an item; Get it stays disabled until affordable. Desktop has three compact columns within 960px and a shorter hero so first-row titles/prices fit; phone keeps two columns with a shorter hero/photo ratio so the first row also clears the bottom nav. Sort and Your orders/ledger remain. Vault still opens Bars on with Bars off; explicit off/back and continuous scroll behavior remain independent.
- **Media:** new **illustrative**, unbranded black hoodie thumbnail with visible hood/sleeves/pocket replaces the misleading T-shirt/signage image in hoodie cards/details/order thumbnail. Original source photo remains for the reference-style Vault hero/Hub image. Generated through the built-in image tool and saved as `public/art/vault-hoodie-demo.png`; prompt/provenance in `asset-notes.md` in the evidence folder. No official logo redrawn or exact branded-product claim. Other product-photo backgrounds are softened in Dark Mode through neutral blending; original collage preserved.
- **Challenge/feedback:** Dark Mode corner tab is crisp **#FFFFFF** with **#0B0B0C** typography, original diamond/star retained and measured clear of author row at both widths. Light tab remains dark. Clear hover/pressed surfaces/borders/underlines and 2px press motion cover Quick links, Edit, People/Groups/Trophies, Space cards, sidebar links and Vault cards. Active sidebar text retains contrast; whole-card keyboard focus stays visible. Reduced motion removes these transitions. Shell bar transforms are untouched.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **149 passed, zero failed**. All **147 existing tests remain unchanged**. Two new `inbox-badge.test.ts` cases verify grouping by post/event, standalone identity, individual/all read state, resolved/passive exclusion and immutable rows. No old assertion or fixture changed. `docs/verification/hub-vault-followup-2026-12-05/tests.log`.

### npm run build

Direct Mac production build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk-size warning remains. Lint: **zero errors, five pre-existing verification-script warnings**, no new warnings. Logs in the same verification folder.

### Visual and interaction verification

- Four full workflows, **390×844 / 1440×900 Light/Dark**: actual numeric item balances/3 conversation badge, no sidebar Profile, two actual groups, no author/badge overlap, white Dark tab/icon, subtitles/external arrow count, all six desktop Space cards fully above fold, Edit/stand-in preview, compact Vault cards/first-row prices, detail/hoodie media, shipping cancel, sort/digital purchase, Bars off/back, live tester and Mark all read. No checked body/main/header/dialog horizontal overflow or uncaught app errors. `verify.mjs`, `results.json`, named `*-final.png`.
- Four complete mocked physical checkout workflows: item detail → invented shipping form → spend confirmation/Get it → **1,550→350 X-Coins**, original shipped order plus new order, then balance tester zero blocks Get it, **1,777** reenables it, Not now returns keyboard focus to the source card. No real data or delivery. Final Hub/Vault/Challenge/media screenshots inspected in all four combinations. `checkout.mjs`, `checkout-results.json`, named `*-review.png`.
- Four real-pointer hover/press workflows cover each requested control category in both sizes/themes; JSON captures idle/hover/press color/border/shadow/transform, and active-sidebar contrast is preserved. `feedback.mjs`, `feedback-results.json`.
- Four preserved manual workflows pass: scheduling/Calendar/manager, Poll/Trivia, Thanks search/celebration, Buddy/Settings/Profile through avatar, submissions/comments, emoji, configured reward/milestone/fixed footer and event Feed announcement. Harness changed only the evidence folder. `manual-regressions.mjs`, `manual-results.json`.
- Four shell workflows pass for Feed/continuous delta/reversal/inert/programmatic scroll, white tile, stable viewport, overlays/profile/items/composer/Calendar/Admin. Both-theme 390px dev-frame edge checks pass for real touch/keyboard recovery, drawer bounds/hit targets, **1,550→1,777** tester, view switches, sticky alignment, reduced motion, Vault and Bars off/back. `shell-verify.mjs`, `shell-results.json`, `shell-edges.mjs`, `shell-edge-results.json`. Focused local Chrome/emulated-touch/keyboard verification, not a physical-device or full accessibility audit.

**Files changed:** `src/App.tsx`, `src/components/Hub.tsx`, `Navigation.tsx`, `TopBar.tsx`, `Space.tsx`, `src/index.css`, README and four root handoff docs. **Added:** `src/services/inboxBadge.ts`, `tests/inbox-badge.test.ts`, illustrative hoodie PNG and verification evidence above. **Preservation:** hashes match for DevBar, shared DateTimeField, continuous-bar hook/reducer, both fictional fixture files and every existing test (`preservation-before.txt`, `preservation-after.txt`). No existing group/member/record, price, balance, date, order, award, original artwork, dependency or PDF/Library item changed. No Git, deployment, production connection or external delivery. **Next: confirm whether to add a separate fictional Lisbon group for the exact sidebar row, and Mario’s visual review.**

## Block 3 spot-check follow-up (December 5, version 0.34)

**Authorization:** Mario requested Composer, Replies, Modals and Emoji Picker spot-check fixes against PDF **10–13, 15–19 and 21**, Light/Dark at 390px/1440px, Mac tests/build, preservation of all passing coverage/manual revisions/fictional data/dev controls and current shell rules. All ten pages were rendered from the attached Library PDF and visually inspected, including **16 and 19**; PDF/Library unchanged. Brief plan given before edits. User instructions override older mockup details: keep Feed, the solid white active Dark Mode phone tile, continuous scroll-delta bars, consolidated preview controls and manual footer/scheduling/reward tools; use diamond-star Challenge styling. D37 supersedes D29’s admin-only X-Team emoji contribution rule. Ready for review; no design approval inferred.

- **Composer:** lit purple/white Emoji key with Keyboard icon while the inline tray is open; original text/selection/photo state retained. Opening reveals the complete tray/Everything rows above the fixed footer; picker row padding and bounded glyphs avoid clipped icons. Back to photos remains. Thank uses the mockup’s clean outline heart, avoiding the dark raster rendering on that control; original fives artwork stays in reactions/celebrations. Post and schedule controls are **44px**, aligned, with a distinct schedule surface/expanded state; shared date/time fields and scheduling behavior unchanged.
- **Copy/destinations:** **Poll / Post poll / Poll type**, retaining Poll/Trivia state and service types. Default placeholder **What's on your mind?**. Destination pills wrap as whole readable labels instead of exposing a partial word at a horizontal clip; group IDs, memberships, permissions and Feed destination are unchanged. The Admin composer helper now reads the existing **three-banner** constant instead of stale five-banner copy; cap behavior unchanged.
- **Custom emoji:** anyone can add in **Emoji** or **Made by X-Team**. Both tabs retain safe local raster validation, dimensions/size rules and unique/reserved-name protection. Admin **Manage emoji** exposes a named removal action for every custom entry, including bundled picker entries; members cannot remove through the UI or direct service calls. Removal is a **session picker tombstone**, leaving artwork available in existing post/reply/reaction rendering. No asset or fictional record deleted. Removal is idempotent, persists across persona switches, resets with Reset demo; focus returns to Manage. Names remain reserved during the session. Copy states Anyone can add one; admins can remove any. Team-grid labels fit with accessible full titles; removed-name searches show the empty state. Dark muted labels/placeholders have stronger contrast; active keys retain white icons.
- **Replies:** **Write a reply...**, subtle **1px** input border with a thin purple focus boundary, purple enabled Send, neutral disabled state. Empty input is compact; multiline content grows up to **120px** before its own scroll. Source-post context remains accessible in a compact disclosure. Tighter row spacing removes the phantom padded final marker; the **third initial seeded reply fits fully above the composer at 390px**, while the fourth and all new replies remain independently scrollable. Quotes, source links, existing counts/hidden-history explanation, reply/photo/@/emoji actions, read-only rules and source return remain. Reply reactions show only positive counts; plus picker offers fixed value emoji as well, mapped to the existing heart/check keys. Toggle-to-one and undo-to-hidden are checked. Posts retain their intentional empty fixed icons.
- **Cards/modals:** Priya’s Challenge badge uses the shared pink diamond/yellow star on a dark/neutral theme surface, replacing the flag/white pill. Rafa’s Say thanks too has a prominent black/white primary treatment; original recipient/joined permissions and action remain. Thanks amount plus **X-Coins in total** stays together as one wrapping unit. Participation editors retain resizing but use their parent focus boundary instead of a duplicate textarea outline. Normal open/close animations, reduced motion, foreground sheets, fixed footers, comments/submissions, coins/rewards and unsent text remain.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **147 passed, zero failed**. **144 existing scenarios unchanged**. One existing test in `audit3.test.ts` now checks the explicitly authorized anyone-can-add X-Team rule instead of the superseded admin-only restriction; its validation/camera tests remain. Two new `emoji-followup.test.ts` cases cover denied member removal/direct retries, Admin removal of uploaded and bundled custom entries, unknown names, idempotence, immutable artwork and retained name uniqueness. No existing coverage deleted. `docs/verification/block-3-followup-2026-12-05/tests.log`.

### npm run build

Direct Mac production build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk-size warning remains. Lint: **zero errors, five pre-existing verification-script warnings**, no new warnings. Logs in the same verification directory.

### Visual and interaction verification

- **390×844 / 1440×900, Light/Dark**, local Chrome: four full Block 3 workflows. Actual local image selection/validation by a Member in the X-Team tab, insertion/publishing, cross-persona Admin removal of uploaded/bundled entries, retained old-post glyphs, member removal unavailable, removed search empty state and Reset restoration. Poll copy/default placeholder/wrapped destinations, heart icon, 44px footer alignment, non-zero reply reactions, real send/count/toggle/undo, initial third-reply and final-row clearance, primary Thanks CTA, badge and summary grouping checked. No checked body/main/header/dialog horizontal overflow or uncaught app errors. `verify.mjs`, `results.json`, named `*-final.png`.
- Four preserved manual workflows pass: scheduling/Calendar/manager, Poll/Trivia, searched Thanks/celebration, Buddy/Settings/Profile, submissions/comments, emoji guidance, configured reward/milestone/fixed submit footer and event Feed announcement. Copied harness changes only output folder and the renamed Poll labels. `manual-regressions.mjs`, `manual-results.json`.
- Four shell workflows pass: Feed names/routes, pixel-delta offsets/reversals/clamps, white active tile, stable scrollport, inert states, programmatic scroll, drawer/Items/Profile, replies/nested scroll, menus/composer, Calendar/Admin/event destinations. Both-theme 390px dev-frame checks pass: real touch/keyboard, drawer hit targets/bounds, balance tester **1,550→1,777**, desktop restore, sticky alignment/reduced motion, Vault and explicit Bars off/back. `shell-verify.mjs`, `shell-results.json`, `shell-edges.mjs`, `shell-edge-results.json`.
- Final screenshots inspected in all four combinations after compact-reply refinement; measured normal opening/closing animations for composer, Challenge, Thanks and replies. **Eight reduced-motion cases** (four overlays at each width) pass. Additional four-combination checks cover third-row geometry, actual source disclosure access, input growth/shrink **37→120→37px**, and verified white-on-purple active key. The mobile third-row bottom is **735.125px**, within the scroll body ending at **738px**. `final-visual.mjs`, `final-visual-results.json`, `reduced-motion.mjs`, `reduced-motion-results.json`, `reply-details.mjs`, `reply-detail-results.json`, named `*-review.png`. Focused local Chrome/emulated touch/keyboard verification, not a physical-device or full accessibility audit.

**Files changed:** components `Composer.tsx`, `ComposerPanels.tsx`, `EmojiPicker.tsx`, `EmojiUpload.tsx`, `EmojiLibrary.tsx`, `emojiContext.ts`, `Thread.tsx`, `Reactions.tsx`, `PostCard.tsx`; `src/services/emojiLibrary.ts`, `src/index.css`, one permission test in `tests/audit3.test.ts`, README and the four root handoff docs. **Added:** `tests/emoji-followup.test.ts`, verification evidence above. **Preservation:** hashes match for DevBar, Navigation, both fictional fixture files, shared DateTimeField, continuous-bar hook/reducer and every old test file except the one authorized policy test (`preservation-before.txt`, `preservation-after.txt`). No fictional record, balance, date, award, membership, original artwork, dependency or PDF/Library item changed. No Git, deployment, production connection or external delivery. **Next: Mario’s visual review of the Block 3 follow-up.**

## Continuous scroll + consolidated preview bar (December 5, version 0.33)

**Authorization:** Mario requested continuous delta-driven mobile bar offsets, gradual hide/reveal, no timed CSS lag during live tracking, and folding the standalone prototype disclosure into the preview/dev bar. Both themes at 390px/1440px, Mac tests/build, existing coverage, white active dark-mobile tile, manual features, fictional records and dev controls preserved. Brief plan explained before editing. D36 supersedes D35’s direction thresholds/240ms chrome transitions and standalone disclosure strip only. Ready for review; no approval inferred.

- **Continuous movement:** each user-scroll delta adds directly to independent top/bottom pixel offsets, clamped from zero to each measured height. No dead zone, direction-flip snap, delay, or CSS transform/top interpolation. Both bars move 1:1 until their own travel limit; the next upward pixel begins revealing immediately. At scroll position zero, both are fully visible. Negative/elastic overscroll is bounded; resize clamps offsets to the new heights. Stable scrollport/padding prevents viewport reflow. Mobile applies below 1024px app width, including the dev 390px frame; desktop bars remain fixed.
- **Layout/overlays:** visible header height is measured height minus its live offset; sticky incoming-post strip and Space sub-bar follow that exact edge with no transition lag. Only bar contents transform, preserving the fixed overlay boundary. Drawers/menus/dialogs/inline editors and focused fields still pin controls visible, hidden controls become inert only at their own full-hide limit, and Tab/Escape recovers controls. Programmatic focus/anchors/navigation remain separate from user scroll. Space Bars off/back and source return remain unchanged.
- **Preview bar:** removed the standalone prototype paragraph, its ref, height measurement and vertical offsets. Existing DevBar now displays **Prototype · fictional data · in-memory demo**, or **local emulators** from the actual data source. It shares the Reset/test controls row on phone and the existing single controls row on desktop; the app header begins immediately below the dev bar, saving the former strip’s separate space. Desktop/Mobile, Light/Dark, Role, Item, Balance and Reset controls retain their callbacks and behavior.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **145 passed, zero failed**. All original **142 non-scroll scenarios and files unchanged**. The three existing scroll tests now exercise the explicitly requested replacement behavior instead of the superseded threshold behavior: continuous partial offsets, small reversals, independent height clamping, stationary events, resizing/absent bars and full reveal at zero/elastic overscroll. No coverage deleted. `docs/verification/continuous-bars-2026-12-05/tests.log`, `tests/mobile-bars.test.ts`.

### npm run build

Direct Mac production build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk-size warning remains. Lint: zero errors, five pre-existing verification-script warnings. Logs in the same verification directory.

### Visual and interaction verification

- **390×844 and 1440×900, Light/Dark**, local Chrome: four complete workflows. Real wheel movement measured top/bottom offsets **0→12→28→21px**, independent full clamps **58/62px**, then **49/53px** after a 9px reversal; both transform transition durations **0s**. Stable scrollport, full top reveal, inert limits, programmatic movement, drawer/Items/Profile, replies/nested scroll, post menu, composer, Calendar, event Feed destination and Admin remain working. Desktop offsets remain zero. White active phone tile retained; no checked overflow/uncaught app errors. `verify.mjs`, `results.json`, named `*-final.png`.
- **Four preserved manual workflows pass:** scheduled post/Calendar/manager; Poll/Trivia; Thanks search/celebration; Buddy/Settings/Profile; submissions/comments; emoji; configured rewards/milestones/fixed footer; event Feed announcement. Harness copied with evidence-folder change only. `manual-regressions.mjs`, `manual-results.json`.
- Both-theme **390px dev frame** inside 1440px Chrome: real touch reversal, Tab recovery, exact drawer/frame bounds and real pointer hit targets, first scroll after Profile return, X-Coin balance tester **1,550→1,777** retained across view changes, white active tile, sticky alignment at hidden/**partial**/shown offsets, reduced motion, Vault scroll and explicit Bars off/back. `edges.mjs`, `edge-results.json`.
- Final four-combination screenshots inspected after mobile disclosure-row refinement. Measured indicator shares a control row and header/app top equals dev-bar bottom; no separate strip or checked horizontal overflow. Shown/partial-hide/hidden/partial-reveal/restored/drawer states captured. `final-visual.mjs`, `final-visual-results.json`, named `*-review.png`. Focused local Chrome/emulated touch/keyboard verification, not a physical-device or full accessibility audit.

**Files changed:** `src/App.tsx`, `src/components/DevBar.tsx`, `src/components/useMobileBars.ts`, `src/services/mobileBarScroll.ts`, `src/index.css`, `tests/mobile-bars.test.ts`, README and the four root handoff docs. Verification evidence added above. **Preservation:** Navigation source, both fictional fixture files, shared DateTimeField and all 142 non-scroll tests retain their hashes (`preservation-before.txt`, `preservation-after.txt`; only the authorized scroll test file differs). The white-tile CSS rules remain unchanged. No fictional person, record, balance, award, membership, artwork, order, dependency, PDF/Library item, Git state or external service changed. No deployment or external delivery. **Next: Mario’s visual review of continuous scrolling and the consolidated preview bar.**

## Feed naming + mobile scroll bars (December 5, version 0.32)

**Authorization:** Mario requested Home/HOME → **Feed/FEED** throughout visible navigation, headings, tabs, links, return labels and current guidance; mobile bars should slide away on downward scroll and return on upward scroll or near the top. Both themes at 390px/1440px, Mac tests/build, all 142 passing scenarios, white active dark-mobile tile, manual features, fictional records and dev controls preserved. Brief plan explained before edits. Implementation is ready for review; no approval inferred.

- **Naming:** mobile **FEED** tile, desktop **>>> Feed**, accessible page heading, NXTU return label, Calendar announcement destination, banner management/image guidance, public/private profile fallback text, post-menu copy and service notices use Feed. The canonical main view remains **`/`** with its compatible internal **`home`** screen key and unchanged **`postInHome`** capability field. These are implementation identifiers, not visible navigation. Existing keyboard **Home** keys remain functional. Current PRD/SPECS sections updated; original source-board titles and dated historical records retain their original names.
- **Scroll behavior:** at app-container widths below 1024px, including the **390px dev frame**, the mobile top controls and bottom nav slide out/in over **240ms**. Downward travel of 20px hides them after the top region; 10px upward travel reveals them; within 32px of the top they show. Small direction jitter is ignored. Real wheel/touch/drag/keyboard scroll intent drives the behavior; programmatic focus/anchors/navigation do not pose as swipes. Content viewport stays the same size, avoiding reflow/jumps when bars move.
- **Overlay safety:** only bar contents transform; drawer/menu/sheet parents retain the app’s fixed-position boundary. Drawers, menus, sheets, inline banner editing and focused fields pin controls visible; nested overlay scrolling does not drive page chrome. Hidden controls are inert and hidden from assistive navigation; Tab/Escape reveals them. Actual pointer hit tests confirm the drawer’s lower edge stays above the bottom nav. Near-top/navigation/view changes reveal controls. Desktop header/sidebar remain fixed.
- **Sticky/Spaces:** incoming-post strip compensates for the padded scrollport and follows the visible header without overlap. Space sub-bar follows the header with its Back/Bars controls accessible. Explicit Space Bars off/on remains independent and retains its full-screen behavior. Safe-area bottom spacing, fixed submit footers, drawer motion, source return, session state, three-banner cap/focal editor and all manual revision features remain.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **145 passed, zero failed**. All **142 existing scenarios pass**. Existing assertions and coverage are unchanged; two descriptions in `groups-calendar.test.ts` say Feed instead of Home. Three new reducer tests cover near-top/elastic overscroll, direction hysteresis/jitter/reversal, and stationary/top-region handling. `docs/verification/feed-mobile-bars-2026-12-05/tests.log`, `tests/mobile-bars.test.ts`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk-size warning remains. `build.log` in the same evidence directory.

### Visual and interaction verification

- **390×844 and 1440×900, Light/Dark**, local Chrome: Feed labels/accessible names and unchanged route alias, real wheel down/up, near-top reveal, measured intermediate animation positions on both mobile bars, stable scroll viewport, hidden-control inert state, programmatic scroll ignored, Profile/drawer/Items, replies and nested scroll, post menu, composer, Calendar and renamed event/Admin destinations. Desktop bars do not translate. White active mobile tile retained. No checked body/main/header/dialog horizontal overflow or uncaught app error. Four workflows pass: `verify.mjs`, `results.json`.
- Four preserved manual workflows pass: scheduling/Calendar/manager, Prompt/Trivia, Thanks search/celebration, Buddy/Settings/Profile, submissions/comments, emoji guidance, configured rewards/milestones/fixed footer and event creation with Feed announcement. Copied harness changes only the output folder and expected Feed label. `manual-regressions.mjs`, `manual-results.json`.
- Both-theme **390px dev frame** inside 1440px Chrome: wheel/touch reversal, keyboard recovery from body focus, exact drawer/frame bounds and real mouse hit targets, first down gesture after Profile return, live X-Coin tester **1,550→1,777** through Desktop/Mobile changes, white active tile, sticky strip/header alignment, reduced-motion immediate state, Vault scroll and explicit Bars off/back. `edges.mjs`, `edge-results.json`. Review fixed a passive-wheel focus-release edge, sticky padding offset and drawer/nav stacking before final checks.
- Final screenshots inspected in all four combinations, including shown/hidden/revealed bars, drawers and composer: `final-visual.mjs`, `final-visual-results.json`, `*-final.png`. Separate before/smoke captures retain their names. Lint: **zero errors, five pre-existing verification-script warnings, no new warnings**. Focused local Chrome/emulated touch/keyboard checks, not a physical-device or full screen-reader audit.

**Files changed:** `src/App.tsx`, `src/index.css`, `src/services/socialState.ts`; components `Navigation.tsx`, `TopBar.tsx`, `Home.tsx`, `Profile.tsx`, `PostCard.tsx`, `Calendar.tsx`, `Hub.tsx`, `Admin.tsx`, `BannerImagePicker.tsx`; `tests/groups-calendar.test.ts` (descriptions only), README and the four root handoff docs. **Added:** `src/components/useMobileBars.ts`, `src/services/mobileBarScroll.ts`, `tests/mobile-bars.test.ts`, verification evidence above.

**Preservation:** DevBar, both fictional fixture files, shared DateTimeField and every existing test file except the two renamed descriptions match their prior hashes (`preservation-{before,after}.txt`). Fixture SHA-256 remains `4c99e81820ff55871c4cae7482a2293767b8793afc96540172f48e3d03a77afb`. No original person, record, date, balance, award, membership, artwork or order changed. No dependency, PDF/Library edit, Git operation, deployment or external delivery. **Next: Mario’s visual review of Feed naming and mobile bar behavior.**

## Block 2 spot-check follow-up (December 5, version 0.31)

**Authorization:** Mario requested Home Feed/Post Cards spot-check fixes against PDF **1, 14–15, 22 and 24–25**, both themes at 390px/1440px, preserved tests/manual features/fictional data/dev controls, Mac tests/build and this update. Brief plan given before edits. The requested automatic-card examples are on adjacent PDF page **23**, which was also reviewed for the explicitly named Birthday/Challenge Closed details. PDF/Library remains read-only reference. Clarification resolved the intentional desktop-shell conflict: **“Restore >>> Feed and the sidebar Profile row.”** This supersedes the older desktop Home label/no-profile-row rule only. Ready for review; no design approval inferred.

- **Filters/rail:** visible **Polls** pill and summary, retaining the internal Prompts key and both service aliases, including existing Poll/Trivia behavior, accessible counts/order/privacy and the same mounted banner. Desktop **>>> Feed** plus the active persona’s working photo/name/Profile row; avatar-menu access remains. Sidebar group labels wrap naturally instead of Claude Certified, t…; current group names/memberships/unread dots retained. Mobile Home/Hub/Inbox labels, solid white active Dark Mode tile and other intentional shell rules remain.
- **Post headers/automatic cards:** plain non-group authors gain posted; existing challenge/poll wording and distinct group header retained. Consistent inline author baseline/metadata positioning across All/Challenges. Automatic-label dates move out of the visual heading; Goal Reached keeps its single group-header timestamp. Birthday loses its top-right date/dots, uses **Wish him well**, and preserves all Copy/Hide/Report/Admin capabilities through the unobtrusive footer Post actions link. No action or permission removed.
- **Reactions/actions:** fixed high-five/heart/check icons stay available, with **zero numbers omitted** and empty icons outlined as in the source. Existing counts, toggle/undo, emoji picker/custom entries, locks and read-only groups remain. Dark Reply gets a distinct neutral surface and clear border; automatic CTAs use balanced outlined theme surfaces. Measured standard Reply text contrast **≥13.58:1** and Dark border-to-card contrast **5.50:1**; checked automatic CTA text contrast **≥16.15:1**. These are focused component measurements, not a complete accessibility certification.
- **Closed challenge/divider:** original historical **84 people took it** fixture stays; requested **NK / RA / TB / KO / AS** stack added as historical participant metadata using existing fictional people. Faces open existing profiles; duplicate/unknown IDs and inaccessible group contexts are filtered. No new challenge entry, reward, balance, counter or participant total manufactured. Next-door line sits alongside See the replies. Caught-up divider has the checkmark, sentence-case title, dashed rounded surface and full three-day explanation while retaining its actual date split.
- **Greeting transitions:** Say hi and Wish him well retain exactly-once wave/cake/count behavior and the editable welcome prefill. Reply focus/return uses preventScroll. Layout anchoring keeps the pressed greeting at its source position as the desktop reply column changes the available feed width; desktop panel fades/slides from the side, existing mobile slide-up and reduced-motion handling remain. Reopening the same thread preserves an unsent draft instead of remounting it.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **142 passed, zero failed**. All **140 existing test cases and files unchanged**. Two added checks cover Polls/Prompts/Trivia with hidden/private feed entries and known/unique/privacy-filtered historical faces without fixture/state mutation. `docs/verification/block-2-followup-2026-12-05/tests.log`, `tests/feed-followup.test.ts`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk-size warning remains. `build.log` in the same evidence folder.

### Visual and interaction verification

- Four local Chrome workflows, **390×844 / 1440×900, Light/Dark**: Polls/summary/filter behavior, same mounted banner, author alignment in All/Challenges (**1px offset in both**), zero-number omission and real zero→1→zero reaction, plain posted, Reply/CTA contrast, five closed faces, automatic timestamp cleanup, preserved Birthday menu, checkmarked divider and full group names. Say hi/Wish him well counts grow once, prefill survives, repeated actions do not inflate counts; pressed-button opening/closing position drift measured **0px in all four combinations**. No checked body/main/header/dialog horizontal overflow or uncaught app error. `verify.mjs`, `results.json`, `*-final.png`.
- Four preserved manual regression workflows **passed (390px/1440px, Light/Dark)**: scheduled post/Calendar/manager, Prompt/Trivia, searched Thanks/original celebration, Buddy/Settings/own Profile, submissions/comments, emoji helper, configured Item/reward/milestone/fixed submit footer and event authoring/Home announcement. Current evidence: `manual-regressions.mjs`, `manual-results.json`. The copied harness changes only its output folder and the authorized desktop Feed label selector.
- Both-theme desktop + **390px dev frame**: restored sidebar Profile opens the full page with correct active row, full group labels, repeated greetings retain a typed unsent draft/count, X-Coin tester **1,550→1,777**, white mobile active tile, reduced-motion replies, Birthday Admin menu and Reset baseline. `edges.mjs`, `edge-results.json`; clean restored-rail/Profile/frame screenshots.
- Light/Dark phone and desktop screenshots inspected and refined. Birthday Post actions moved alongside the action/count to avoid a wrapped extra line; closed-challenge headline emphasis restored. Lint: **zero errors, five pre-existing verification-script warnings, no new warnings**. Focused local browser/emulated-touch checks; no physical-device/full screen-reader claim.

**Files changed:** `src/App.tsx`, `src/index.css`, `src/types.ts`; components `Home.tsx`, `PostCard.tsx`, `Reactions.tsx`, `Thread.tsx`, `Navigation.tsx`; `src/services/socialState.ts`, `src/mock/mockData.ts`; the four root handoff docs. **Added:** `tests/feed-followup.test.ts` and verification evidence above.

**Preservation:** DevBar, shared DateTimeField, Block 7 additive data and every pre-existing test file hash match (`preservation-{before,after}.txt`). The sole fixture edit adds the five known historical participant IDs to p10; every previous record, body, date, count, balance, House, membership, price, order and award is retained. Updated fixture SHA-256: `4c99e81820ff55871c4cae7482a2293767b8793afc96540172f48e3d03a77afb`. Three-banner cap, live crop editor, full profile pages and all prior manual features remain. No dependency, original asset, PDF/Library edit, Git operation, deployment or external delivery. **Next: Mario’s visual review of the Block 2 follow-up.**

## Audit Block 7 (December 5, version 0.30)

**Authorization:** Mario requested Profile drawer, Profile, Trophies/Orders and Admin banner editor against PDF **2, 9 and 29–34**, Light/Dark at 390px/1440px, Mac tests/build and this update. Plan explained before edits. The PDF/Library item was read-only reference. Mario resolved the cap conflict explicitly: **“Use three; update cap assertions.”** D33 supersedes the older five-banner limit and removed private Profile pill within this scope. Ready for review; no design approval inferred.

- **Drawer:** smooth left-edge entry/exit, reduced-motion handling, backdrop/Escape/swipe dismissal and focus return. Avatar/name/See your profile at the top, no Your menu/close header or tinted summary. Four left-icon rows, no right chevrons or extra mobile Admin row. One additive, author-only fictional waiting post makes the default Member count **1 waiting**; live scheduling/cancel/publish updates it. Admin remains accessible through banner management and the desktop menu.
- **Profile:** regular page within main, with ‹ NXTU and top-right Edit, desktop main-column layout and persistent mobile nav. Own-only live X-Coin/Candy cane pill; public profiles expose no balances. Lowercase counters, stacked Helps with/Into, shared original portraits, three medal preview symbols and requested trophy copy. Story uses aligned Community/Play lanes with semantic dark contrast. Existing tags/House search, public Posts/Groups, privacy-filtered activity/counter filters, photo preview, Thank/Slack, source return and Settings through the avatar menu remain.
- **Trophies:** full page, back header, value-grouped Servant heart / Grateful mind / KMF / Was there lists, holder counts computed from actual seeded/session awards, right-side Yours/progress, Given tag and Admin + New trophy action. All 13 fixture trophies, original awards/counters and automatic unlock logic retained. Mockup’s global holder numbers are not substituted for the fictional roster.
- **Orders:** full page with “and private details”, private-team notice, separately masked Address/Phone/Tax ID, Edit and real manual save/show/hide flow. Existing shipped XLBL hoodie/price/date, correct product artwork and Shipped · Track simulation. Default Member shows a clearly labelled **masked fictional example**, not a silently saved address; first physical purchase still asks for manual invented details. Other personas show Not saved. No shipping, tracking URL or external data lookup is invented. Opening from Vault temporarily shows core page chrome, then returns to the same Space.
- **Banners:** same form beneath the live Home banner and in Admin management. Rotation temporarily holds during inline editing. Actual **three-banner cap**, Up to 3 at a time, 2400 × 800 px / 3:1 thumbnail + Replace, accessible white/black/purple Colour swatches, Goes to A Space/A post/A link (existing event destination retained), From/Until using unchanged date/time controls, paired Cancel/Save banner. Artwork/upload options retain bundled images, local PNG/JPG/WebP/GIF decoding and limits. Live preview, drag/keyboard crop, X%/Y% controls and Center crop remain. Saved **65% / 29%** drives both mobile preview and thumbnail/management artwork framing; reopening retains it. Desktop hero retains its intentional desktop crop. Screenshot review also caught and fixed destination option values so choosing the new labels persists the actual Space/post/link type.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **140 passed, zero failed**. All 138 existing cases pass; only the three existing cap cases in `admin.test.ts`, `composer.test.ts`, `visual-polish.test.ts` changed as explicitly authorized. Two new checks cover author-only fictional draft reschedule/publish/cancel isolation and saved-crop retention through edits/cap rejection. `docs/verification/audit-block-7-2026-12-05/tests.log`, `tests/audit7.test.ts`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk-size warning remains. `build.log` in the same evidence folder.

### Visual and interaction verification

- Chrome **390×844 / 1440×900, Light/Dark**: drawer motion samples/default waiting draft, full pages/no modal semantics, white active mobile tile, private balance isolation, stacked tags, counters/trophy groups/actual holder counts, activity tabs, masked details/edit/save, shipped order/Track, public Nadia profile and source-directory query return, inline editor/save/reopen, management thumbnails and actual cap. Four workflows pass; `verify.mjs`, `results.json`.
- Four preserved manual workflows pass: scheduling/Calendar/manager, Prompt/Trivia, searched Thanks/celebration, Buddy/Settings, public-profile privacy, submissions/comments, emoji upload guidance, configured Item/reward/milestone/fixed submit footer and actual event creation/Home announcement. Updated only the expected Profile page entry/return and restored private pill. `manual-regressions.mjs`, `manual-results.json`.
- Both-theme **390px dev frame**: X-Coin tester **1,550→1,777** retained across view changes, Profile tag search/Cancel, Settings, reduced-motion drawer, Escape focus return, swipe dismissal, Hub Trophies/nav, Vault Orders/back, Admin remove/add/cancel. `edges.mjs`, `edge-results.json`.
- Final screenshots reviewed in all four combinations. Compact unboxed trophy/activity rows and private-card surface corrected during review. **Actual thumbnail pixel captures differ when Y changes 50→29 on the same tall artwork**; all four final visual runs verify saved 65/29 and preview/thumbnail framing. `final-visual.mjs`, `final-visual-results.json`, named `*-final.png`. Separate four-combination Space/post/link and saved colour/destination checks pass: `banner-targets.mjs`, `destination-results.json`.
- No checked body/main/header/dialog horizontal overflow or uncaught app error. Lint: zero errors, five pre-existing verification-script warnings, no new warnings. Focused local Chrome/emulated-touch checks, not a physical-device or complete accessibility audit.

**Files changed:** `src/App.tsx`, `src/index.css`, `src/services/socialState.ts`; components `Profile.tsx`, `ProfileDrawer.tsx`, `TopBar.tsx`, `Sheet.tsx`, `Space.tsx`, `Admin.tsx`, `Banner.tsx`, `BannerPreview.tsx`, `BannerImagePicker.tsx`, `Home.tsx`, `icons.tsx`; the three cap test files and four root handoff documents. **Added:** components `FullPage.tsx`, `TrophyMedal.tsx`; `src/mock/audit7Data.ts`, `tests/audit7.test.ts`, verification evidence above.

**Preservation:** DevBar, Navigation, shared DateTimeField and original fixture hashes match before/after (`preservation-{before,after}.txt`). Original fixture SHA-256 remains `b61daee799affb7cbd218561c7f857282c4b43821e92d562bbfab2d7ee5767b3`. Additive waiting draft and masked display sample live separately; no original person, House, membership, balance, award, order, price or date replaced. No dependency, original artwork, PDF/Library edit, Git operation, deployment or external delivery. Existing Profile Edit/trophy creation and Sign out retain their honest later-build notices; this pass does not add profile authoring or trophy administration. **Next: Mario’s visual review of Block 7.**

## Audit Block 6 (December 4–5, version 0.29)

**Authorization:** Mario requested Inbox, People Directory and Groups against PDF **3–4, 7 and 35–36**, both themes at 390px/1440px, tests/build on his Mac, preserving Block 1 shell/nav, white active dark-mobile tile, existing tests/manual features/fictional records/dev controls. Plan explained before editing; PDF/Library read-only. **Ready for review; no approval inferred.**

Final screenshot/evidence handoff reviewed December 5. The passing Mac tests/build and browser workflows were run earlier in this same session; their December 4 evidence folder is retained.

**Data interpretation:** the mockup’s House assignments and Yours 2 conflict with current fictional records. Asked for preference; no reply received during this pass. Preserved current Houses/memberships and implemented a **nine-person initial view with all 28 accessible**. Starts Ana, Diego, Kwame, Nadia. Actual starting memberships remain **Yours · 3**. This is an explicit review difference, not a claim of exact sample-data parity.

- **Inbox:** populated Member default with Nadia’s actionable reply, actual Kwame RSVP/Can’t invitation, Teo’s Today reply, historical **+20 X-Coins** and reaction summaries. Added two fictional replies/matching notices plus the historical reward notice, preserving all older fixture records and the **1,550** balance. The historical reward does not manufacture a transaction or new coins. Existing inline replies, threads, ledger, preferences, actual RSVP/read/done state and Reset remain. Needs you/Today only, unboxed rows, no All read banner; older dated activity stays accessible through a compact disclosure. Genuine empty states for other personas remain honest plain text.
- **People:** **‹ PEOPLE.**, search/count, EU newcomer/Say hi, AS/DI/KO/NK first rows, inline uppercase actual House labels, role/city/**HH:MM there**, skill/interest chips. Nine-person first view, **9 of 28 / Show all 28** and full-roster search. Compact Profile links/Slack action replace heavy button blocks; existing Profile/Thank/Say hi/Slack behavior remains. Two desktop columns/one phone column.
- **Groups:** **‹ GROUPS.**, local search/+ Start one, Yours and More groups only. Actual member counts, inline INVITE ONLY, category/lifecycle tags, compact rows; no Ask a manager sub-block or separate Closed section. Closed groups remain reachable/read-only. Join/leave, privacy, forms, manager/lifecycle tools, events and posts retained. Hub is the active phone tile on People/Groups/Group pages; original BottomNav/white styling unchanged.

### npm test

Direct Mac run, **Darwin / Node v26.14.0**: **138 passed, zero failed**. All **136 existing tests unchanged and passing**, plus two new seed-reference/economy/quoted-reply checks. `docs/verification/audit-block-6-2026-12-04/tests.log`, `tests/audit6.test.ts`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB chunk warning remains. `build.log` in the same evidence folder.

### Visual and interaction verification

- **390×844 / 1440×900, Light/Dark**, local Chrome: populated Inbox/sections/replies/RSVP/read/history/ledger; nine-person order/28-person expansion/full-roster search/Profile/tag/interest/Say hi/Slack actions; Groups compact sections/search/invite-only privacy/closed reads/leave-rejoin/Start form; Reset. Four workflows pass, no checked body/main/header/dialog horizontal overflow or uncaught app error. `verify.mjs`, `results.json`.
- Four preserved manual workflows passed: scheduling/Calendar/manager, Prompt/Trivia, Thanks search/celebration, Buddy/Profile privacy, submissions/comments, emoji guidance, configured reward/milestone/fixed footer and event announcement. `manual-results.json`.
- Four group-edge workflows: actually create/close a goal group through manager controls, retain its readable row; Can’t resolves the prompt and leaves Calendar RSVP false. `group-edge-results.json`.
- Both-theme **390px dev frame**: white active Hub tile, People search survives view switches, X-Coin tester **1,550→1,777** reflected in Vault. `dev-frame-results.json`.
- Clean final Inbox/People/Groups screenshots reviewed in all four combinations, without temporary toasts. `final-visual-results.json`, descriptive `*-final.png`; original before/smoke captures clearly named. Lint: zero errors, **five pre-existing warnings**, no new warnings. Focused Chrome/emulated-phone checks, not a full screen-reader or physical-device audit.

**Files changed:** `src/App.tsx`, components `Inbox.tsx`, `Groups.tsx`, `Search.tsx`; `src/index.css`, `src/mock/mockData.ts`, `src/services/firebase.ts`; the four handoff documents. **Added:** `src/components/PeopleDirectory.tsx`, `tests/audit6.test.ts`, verification evidence above. Some prior Block 5 manual snapshots were refreshed during an initial verification repeat; final layout snapshots/primary reports unchanged, complete current results are in Block 6.

**Preservation:** DevBar, Navigation and scheduling DateTimeField before/after hashes match (`preservation-{before,after}.txt`). Fixture’s new additive-example hash: `b61daee799affb7cbd218561c7f857282c4b43821e92d562bbfab2d7ee5767b3`; original profiles/Houses/28-person roster/balances/memberships untouched. No existing test, dependency, original artwork, PDF/Library edit, Git operation, deployment or external delivery. **Next: Mario’s review of Block 6, including the sample-count/House differences above.**

## Audit Block 5 (December 4, version 0.28)

**Authorization:** Mario requested Calendar shell, Event Detail, Add Event and Global Search fixes against PDF **8 and 26–28**, both themes at 390px/1440px, preserving passing tests, Block 1 shell/nav rules, solid white active dark-mobile tile, manual features, fictional records and dev controls. Brief plan explained before editing. PDF/Library read-only. **Ready for review; no visual approval inferred.**

- **Calendar:** removed All upcoming/week-arrows strip; default rows now stay within the displayed week, so the later **Tue 8** fixture does not trail the initial view. Event is preserved and reachable through Browse calendar date below the list, week swipe or Alt+Left/Right. Day selection toggles back to the displayed week; direct event entry anchors its week. Full-width desktop title/7-day strip, clean friendly time-zone placement, horizontal cards/right RSVP. Preset/fictional URL metadata resolves to actual local artwork with decode fallback. Crisp paired OFFICIAL/GROUP badge and selected-day colors, no blinding dark fill.
- **RSVP/detail:** no pre-RSVP Added indicator; only joined people see the separate Add to my calendar / Added to my calendar action. Cancel/rejoin preserves that independent state. Compact local + UTC/duration lines, inline category/title, shared unobstructed white close, artwork, concise link-timing row. One avatar + attendee-sentence row opens searchable Going; actual Member join yields **You and 13 others are going**. Named connected Space action retained; actual fixture Space links unchanged.
- **Add Event:** compact **TITLE / DATE / TIME (YOURS) / LINK / ABOUT**, local Add/Replace/Remove image, banner switch and fixed Save. **More options** preserves group/official selection, custom end times and Home/specific Group announcement features. One-hour default duration, locally converted to UTC; scheduling DateTimeField is unchanged. Raster image validation/preview is local (5MB / 20MP), saved with the event and optional Home banner. Service still enforces actual Admin/manager access, future times and fictional HTTPS meeting links; no external loading/delivery.
- **Search:** clean icon/input/Cancel row, no visible SEARCH/Back header or bottom nav during Global Search; Cancel/Escape restores the source. Six filters and five **React / Lisbon / Tachyon / Claude / Arena** chips fit one row at 390px; plain Recent/Try with genuine session history, no helper wrappers. Desktop duplicate input hidden while global content input has focus. Global People filtering stays an overlay; Hub People remains the regular directory. Existing search permissions and results remain.

### npm test

Direct Mac run, **Darwin / Node v26.14.0**: **136 passed, zero failed**. All **133 existing tests unchanged and passing**; three new checks for artwork resolution, compact local/UTC/week logic, local event images and unchanged permission/link rejection. `docs/verification/audit-block-5-2026-12-04/tests.log`, `tests/audit5.test.ts`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB bundle warning remains. `build.log` in the same evidence folder.

### Visual and interaction verification

- Local Chrome **390×844 and 1440×900, Light/Dark**: Calendar/full-width strip/current-week rows/valid artwork, selected day, right RSVP, joined/canceled/calendar-added states, detail/category/time rows/Space action, actual attendee count/search/nested Escape, compact form/native dates/custom duration/local image/banner/feed announcement, Search/filter/chip bounds/results/Profile/recent history/Cancel/Escape. `verify.mjs`, `results.json`, descriptive `*-final.png`; all four workflows passed. No checked body/main/header/dialog horizontal overflow or uncaught app errors.
- Four preserved manual workflows passed: scheduled draft/Calendar/manager, Prompt/Trivia, Thanks search/celebration, Buddy/Profile privacy, submissions/comments, emoji guidance, configured reward/milestone/fixed-footer tools and event announcement. `manual-regressions.mjs`, `manual-results.json`. Only event-creation selectors adapted to the requested new form.
- Both-theme **390px dev frame** inside 1440px browser: Search text survives view switching, Cancel restores Calendar and solid white active nav, ordinary People keeps navigation, keyboard next week works. Badge/selected-day text contrast measured **≥4.5:1** in both themes. `edges.mjs`, `edge-results.json`.
- Final screenshots reviewed in both sizes/themes. Lint: zero errors, **five pre-existing verification-script warnings**, no new warnings; removed the two old Calendar effect warnings. `review.md` records choices, source context, checks and limits. Focused Chrome/emulated-phone checks, not a full screen-reader/physical-device audit.

**Files changed:** `src/App.tsx`, `src/components/Calendar.tsx`, `src/components/Search.tsx`, `src/components/Sheet.tsx`, `src/services/community.ts`, `src/index.css`; the four handoff documents. **Added:** `src/components/EventImagePicker.tsx`, `src/services/eventPresentation.ts`, `tests/audit5.test.ts`; verification evidence above. No new asset/dependency or source-art edit.

**Preservation:** DevBar, fixture, Navigation and scheduling DateTimeField hashes match the pre-pass snapshot (`preservation-{before,after}.txt`). Fixture SHA-256 remains `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`; DevBar remains `c8220ea7177aa34c8f0147ec0027ef43158d7f1b2a254cf0317c64c549a327b0`. Existing tests untouched. No PDF/Library edit, Git operation, external delivery or deployment. Session/reset/simulation boundaries retained. **Next: Mario’s visual review of Audit Block 5.**

## Audit Block 4 (December 4, version 0.27)

**Authorization:** Mario requested Hub, Quick Links, Quick-Nav Row, Spaces Grid and Inside a Space / The Vault against attached PDF pages **1, 6 and 37–39**, both themes at 390px/1440px, preserving all existing tests/manual features/dev controls and the solid white active dark-mobile bottom-nav tile. Brief plan explained before editing. PDF/Library read-only; ready for review, no design approval inferred.

- **Hub:** visible purple Edit link retains the existing later-build notice; removed header Calendar/Events duplicate while preserving global Calendar. Fourth Quick link is **X X-Academy ↗**, opening its existing safe preview; every external arrow is inline beside its label. People now has its own single-person icon. Groups has no mobile dot/badge and a real numbered desktop unread-group badge (starting Member: **1**).
- **Spaces:** supplied rich artwork, visible dark-theme boundaries and requested order: Vault, X-Academy, XForest, Secret Santa 2026, Arena S13, XHQ Live. Two columns phone / three desktop. Concise descriptive subtitles, no prototype footer labels, inline seasonal dots on Santa/Arena only. Original Academy logo preserved with a contained fit and edge-only thumbnail crop.
- **Space shell:** clean theme-aware strip, **‹ The Vault** at left / **Bars off** at right. Existing return, bar switching and shell navigation remain. **Bars are back** renders inline, full width immediately below the sub-bar. Global prototype label and dev controls retained.
- **Vault:** photographic hero, **EARNED ONLY**, Your orders and dark-theme border; removed extra Vault metadata/identity/catalog disclaimer. **ITEMS** + working native **Sort ▾** (Featured, price low/high, name). Two-column photo catalog at both widths; Inter/primary-ink prices and existing coin artwork. Existing seven products/prices, purchases, shipping, orders, private ledger, insufficient-balance rules and Reset remain. The example prices were treated as a styling request; fixtures were preserved.

### npm test

Direct Mac run, **Darwin / Node v26.14.0**: **133 passed, zero failed**. All existing tests unchanged. `docs/verification/audit-block-4-2026-12-04/tests.log`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB bundle warning remains. `build.log` in the same evidence folder.

### Visual and interaction verification

- Local Chrome **390×844 and 1440×900, Light and Dark**: Hub/Spaces/Vault/catalog screenshots, labels/order/inline arrows/seasonal dots/numbered desktop badge, loaded artwork and visible dark boundaries, distinct People icon, solid white active mobile tile, two-column catalog, sorting, sub-bar/bar toggles/inline notice, all quick-nav destinations and Academy preview. `verify.mjs`, `results.json`; final art/title cleanup captured by `final-visual.mjs`, `final-visual-results.json` and `*-final.png`.
- In all four combinations: ledger/orders, canceled checkout, digital purchase **1,550→1,500**, physical tee with fictional shipping **1,500→900**, XForest planting, Admin Add a space availability, Reset returning to **1,550**. No checked body/main/header/dialog horizontal overflow or uncaught app errors.
- Four preserved manual workflows passed: scheduled post/Calendar/manager, Prompt/Trivia, Thanks search/celebration, Buddy/Profile privacy, submission comments, emoji guidance, configured reward/milestone tools/fixed submit and event creation/Home announcement. `manual-regressions.mjs`, `manual-results.json`.
- Both-theme **390px dev frame** inside 1440px browser: white nav tile, mobile badge hidden, live X-Coin tester **1,550→1,777**, balance preserved through Desktop/Mobile switches. `dev-frame.mjs`, `dev-frame-results.json`.
- Lint: zero errors, **seven pre-existing warnings**, no new warnings. Focused Chrome/emulated-phone checks; no physical-device or full screen-reader audit claimed. `review.md` records scope/checks/limits; `assets.md` records source crops and generated fictional product photography/prompt.

**Files changed:** `src/App.tsx`, `src/components/Hub.tsx`, `src/components/Space.tsx`, `src/components/icons.tsx`, `src/index.css`; the four handoff documents. **Added:** `public/art/academy-cover-v2.jpg`, `public/art/vault-hoodie-reference.jpg`, `public/art/vault-product-collection.jpg`; verification evidence above. Original assets preserved.

**Preservation:** fixture SHA-256 unchanged: `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`. DevBar unchanged: `c8220ea7177aa34c8f0147ec0027ef43158d7f1b2a254cf0317c64c549a327b0`. No service, existing test, scheduling-field/popover, dependency, PDF/Library edit, Git operation, external delivery or deployment. Session-only boundaries and unavailable real-Space previews remain. **Next: Mario’s visual review of Audit Block 4.**

## Audit Block 3 (December 4, version 0.26)

**Authorization:** Mario requested all five Audit Block 3 groups against PDF pages **10–13, 15–19 and 21**, both themes, preserving all passing tests/manual features/fictional data/dev controls, Mac test/build and 390px/1440px checks. Brief plan explained before editing. **Post scheduling popover and date/time fields explicitly excluded and left untouched.** PDF remains read-only reference; no visual approval inferred.

- **Global close:** all shared Sheet headers, reply drawer, profile drawer and appreciation close keys use a white idle surface/black X, switching to black/white while pressed. Fixed an older high-specificity sheet rule that overrode the idle color in Dark Mode. Existing focus outline, hit area, keyboard dismissal and return retained.
- **Composer:** every type has an icon (fives, requested pink diamond/yellow four-point Challenge SVG, chart Prompt); default destination label is Feed, with the same null/Home destination. Post retains identical 90×44px geometry and padding when disabled/enabled. Emoji swaps the recent-photo region inline and returns through its toolbar/Back to photos without a nested picker modal. Text/cursor and selected attachments remain. Mention popovers use rounded search/results with existing synthetic avatars or monogram fallback; a bounded portal prevents footer clipping.
- **Camera:** the first photo tile is a camera icon/label opening a device capture file picker (`capture=environment`), with file-picker fallback on desktop. Accepted local JPEG/PNG/WebP/GIF up to 5MB are decoded and previewed locally, can be removed, and remain the actual attachment after publishing. Existing photo limit and demo recent tiles remain. Optional validated `photoUrls` travels with the in-memory post; remote/active/oversized media rejected at the action boundary. Nothing is uploaded. Camera hardware/OS capture itself was not exercised.
- **Replies:** smooth opening/closing transform and backdrop fade; reduced-motion instant behavior. Existing desktop side-panel layout retained. Compact reply spacing/profile avatars, one-line reaction/Reply actions, shared mentions, quoting/reactions and purple enabled Send; read-only groups remain protected.
- **Challenge/Thanks:** animated opening and X/Escape/backdrop closing, reduced motion retained. Challenge photo/word requirements are gray at zero, word progress amber, completed checks green, neutral visibility chip. Existing actual word limits/service rules remain. Challenge editor has Emoji/Photos/@ toolbar. Removed the segmented Your submission/Submissions toggle; **View submissions** discloses permission-filtered entries/comments, expanded for already-submitted viewers. Rewards, repeat-period rules, private entries, milestones and fixed submit bar remain. Thanks uses a gold original-message block with author avatar, shared text/mention/emoji editor and existing optional-coin controls. Say thanks too stays primary with a smaller Reply/count action on the card; joined card has participant header, recipient reply/quote stack, live received-coins row and joined state. Recipient Reply behavior retained.
- **Emoji:** removed the reaction/in-text preview bar; tab label is **Made by X-Team**. Only Admins can add official entries; any persona can add community entries under Emoji. Existing size/format/dimension/name guidance remains. Validated local entries are usable in picker/reactions/text, shared through persona switches and cleared by Reset demo. Permission/name/media checks also run at the local action boundary; no live server/library connection or production security claim.

### npm test

Direct Mac run: **133 passed, zero failed**. All **129 original tests unchanged and passing**, plus four new tests covering official/community emoji permissions, invalid/duplicate media and names, actual local photo preservation, and unsafe/oversized/mismatched attachment rejection. `docs/verification/audit-block-3-2026-12-04/tests.log`, `tests/audit3.test.ts`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing nonfatal >500kB bundle warning remains. `build.log` in the same evidence folder.

### Visual and interaction verification

- **390×844 and 1440×900, Light and Dark**, local Chrome: final composer/inline tray/mention search, local capture and published image, requirement progress/completion, Thanks/appreciation, reward, submissions/comment/reply and emoji permission screenshots. Verified exact disabled/enabled Post geometry, all type icons, Feed label, inline tray replacing photos, searched Priya avatar/mention insertion, actual attachment continuity, live coin totals, purple Send, zero/partial/completed colors, no segmented toggle, member community add/Admin official add, official entries persisting and read-only for members after persona change. `verify.mjs`, `results.json` (four combinations).
- Actual opening/closing animation names/transforms sampled for composer, Challenge, Thanks and thread at both widths/themes; close white idle/black pressed measured, Profile/Settings shared close checked. Reduced motion at 390/1440 disables animation and closes immediately. `motion.mjs`, `motion-results.json` (six workflows), plus all four animated surfaces at both widths in `reduced-motion-results.json` (eight checks).
- Four preserved manual workflows: scheduled post/manager/Calendar, Prompt/Trivia, Thanks search/celebration, Buddy/Profile privacy, permission-filtered challenge submissions/comments, emoji guidance, configured reward/milestone tools/fixed footer, event creation and Home announcement. `manual-regressions.mjs`, `manual-results.json`. Schedule controls exercised without implementation changes.
- Final reply row alignment measured in all four width/theme combinations; `reply-layout-results.json` and `*-reply-layout-final.png`.
- No checked body/main/header/dialog horizontal overflow or uncaught app errors. Lint: zero errors, **seven pre-existing warnings** (Calendar and older verification scripts; no new warnings). Initial smoke captures are separated under `work/smoke/`; final captures have descriptive final/state names. Focused local Chrome/keyboard/emulated mobile checks, not a full screen-reader, physical-device or production-backend audit.

**Files changed:** `src/App.tsx`, `src/types.ts`, `src/index.css`, `src/services/socialState.ts`; components `Sheet.tsx`, `Composer.tsx`, `ComposerPanels.tsx`, `Thread.tsx`, `ChallengeSheet.tsx`, `ThanksSheet.tsx`, `ThanksMoment.tsx`, `PostCard.tsx`, `EmojiPicker.tsx`, `EmojiUpload.tsx`, `Body.tsx`, `icons.tsx`. Added `MentionPicker.tsx`, `ReplyEditor.tsx`, `EmojiLibrary.tsx`, `emojiContext.ts`, `src/services/emojiLibrary.ts`, `tests/audit3.test.ts`; updated the four handoff documents and added verification evidence.

**Preservation:** fixture SHA-256 unchanged: `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`. DevBar unchanged: `c8220ea7177aa34c8f0147ec0027ef43158d7f1b2a254cf0317c64c549a327b0`. No existing test, scheduling-field component/service, dependency, original artwork or PDF/Library edit. No Git operation, external delivery or deployment. **Next: Mario’s visual review of Audit Block 3; scheduling remains for a separate review.**

## Audit Block 2 (December 4, version 0.25)

**Authorization:** Mario requested all six Audit Block 2 fixes against PDF pages **1, 5, 14–15, 18 and 22–25**, both themes, existing tests/manual revision features/fictional data/dev controls, Mac tests/build and 390px/1440px verification. Brief plan given before edits. PDF treated as visual reference, unchanged. Ready for review; no visual approval inferred.

- **Filters:** visible label is **Prompts**, including Poll and Trivia posts. The legacy `Polls` service alias remains for existing callers/tests. Banner stays mounted through every filter switch; the sub-label uses the actual accessible/visible filtered count and reserves the same space on All. All five pills remain on one line at 390px.
- **Desktop composer:** clicking the inline prompt opens a 640px centered composer over a dimmed backdrop. Inline composer is concealed while open, retaining its place in the feed. Closing restores focus. Existing mobile slide-up sheet, posting/scheduling, Prompt/Trivia, Thanks, reward and milestone tools remain.
- **Group headers/menu:** monogram, group name and actual time sit above the author, and open the existing group feed. Consistent avatar/name/meta geometry across post types. More menu has distinct link/hide/report/admin icons, grouped spacing/dividers and dim backdrop; keyboard navigation, Escape, outside dismissal and opener focus remain.
- **Challenge:** dark-theme tab uses the near-white frame color with dark text/icon; light theme keeps the black tab. Author name/action baseline, visibility and actual time share the same stable header layout.
- **Thanks:** warm gold frame/tint and fives tab; sender → recipient with actual coin pill; original message and stacked join/reply quotes with gold accent bars. Existing summary, total coins, joined/recipient state, reactions, thread and Say thanks too remain live.
- **Automatic feed cards:** original X mark and uppercase label, subject avatar/name/headline, actual role/city details, reactions, tactile black action and live count. Welcome and Birthday use the same layout/actions; counts remain **7 said hi / 12 wishes** initially from the unchanged fixture. Private newcomer steps, closed-challenge and group-goal actions retained.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **129 passed, zero failed**. Existing tests unchanged. Evidence: `docs/verification/audit-block-2-2026-12-04/tests.log`.

### npm run build

Direct Mac production build **passed, zero TypeScript/build errors**. Existing non-fatal >500kB bundle-size warning remains. `build.log` in the same evidence directory.

### Visual and interaction verification

- Local Chrome **390×844 and 1440×900, both Light and Dark**: screenshots of Thanks, Challenge, group, Welcome, Birthday and composer. Verified persistent banner DOM, unchanged filter-row position on every switch, one-line pill row, exact displayed accessible counts, centered desktop modal, inline composer covered, close/focus return, menu keyboard/backdrop dismissal, welcome/birthday thread actions and counts incrementing only once. `focused.mjs`, `focused-results.json`, screenshots.
- Four preserved manual workflows: scheduled post/manager/Calendar, Prompt/Trivia, Thanks search/celebration, buddy/Profile privacy, submissions/comments, emoji guidance, configured reward/milestone controls, fixed submit geometry, event creation and Home announcement. `manual-regressions.mjs`, `manual-results.json`. No checked body/main/header/dialog horizontal overflow or uncaught app errors.
- Thanks joining and group-header navigation checked independently in all four combinations; quote, joined state and total coins update in the rebuilt card. `thanks-group.mjs`, `thanks-group-results.json`.
- `npm run lint`: zero errors, six existing warnings in Calendar and older verification scripts. Focused Chrome/keyboard/emulated-touch verification, not a physical-device or full screen-reader audit.

**Files changed:** `src/types.ts`, `src/services/feedLogic.ts`, `src/components/Home.tsx`, `src/components/PostCard.tsx`, `src/components/PostMenu.tsx`, `src/components/icons.tsx`, `src/App.tsx`, `src/index.css`; `STATUS.md`, `reference.md`, `PRD.md`, `SPECS.md`. Evidence under `docs/verification/audit-block-2-2026-12-04/`.

**Preservation:** fictional fixture SHA-256 unchanged: `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`. DevBar unchanged from Audit Block 1: `c8220ea7177aa34c8f0147ec0027ef43158d7f1b2a254cf0317c64c549a327b0`. No existing test, dependency, original artwork or Library PDF edit. No Git operation, external delivery or deployment. **Next: Mario’s visual review of Audit Block 2.**

## Audit Block 1 (December 4, version 0.24)

**Authorization:** Mario requested the six Audit Block 1 fixes against PDF pages **1, 5, 8, 9 and 22**, both themes, preservation of 129 tests/manual revision features/fictional data/all dev controls, Mac tests/build, 390px/1440px verification and this update. Brief plan given before edits. First code change added the dev-bar theme toggle. Current instructions supersede the desktop header New post button and Feed label. PDF read-only; no visual approval inferred.

**Implemented**

- **Dev theme controls first:** one-click Light / Dark beside Desktop/Mobile, wired to the same `theme`/`setTheme` as Settings. Browser persistence, default Dark, persona/Reset behavior and all previous role/item/balance/reset/view controls remain. Mobile control sizing keeps all existing controls usable without adding height to the bar.
- **Items/header:** collapsed and expanded pill height **32px** (previously 36px). Original coin/red badge grow from 18px to **22px**, overlap by **6px** only when collapsed, retain equal vertical centers; expanded live counts/custom registry/scrolling, tuck/caret/backdrop and ledger/Vault actions remain. Desktop header + is hidden; mobile SVG + stays visible on Home, Hub and Inbox, with desktop inline composer retained.
- **Hero:** desktop baseline **220px** instead of 280px; phone **160px** instead of 176px. Content-driven growth preserves long editable copy. CTA uses bottom auto-spacing with 16px desktop / 12px phone bottom inset. Long CTA labels have a reserved lane beside the pagination cluster. Progress dots move to the right edge with tighter spacing; five-second clock, temporary holds, no rotation toggles, reduced motion, five banners/GIFs and editor/focal crop remain. Editor preview uses the same shorter geometry and actual measured mobile height.
- **Phone density/navigation:** 58px top bar, 12px page/feed gaps, slightly tighter post padding, **62px bottom navigation** with 50px tiles and reduced safe-area-aware padding. All three destinations/unread counts retained. Long existing Thanks content remains intact; compact spacing does not truncate data to force the mockup’s initial fold.
- **Desktop sidebar:** label is **Home**, and shared full-width shell geometry aligns its navigation icons/Your groups marker with the original X mark at **x=24px** on a 1440px viewport. Search/header, feed, sidebar and right rail retain their responsive roles; phone frame still uses container queries.
- **Up next:** compact title/date/action rows; one local weekday/time/count line (for example `Fri · 12:00 · 13 going`). Removed the IANA zone, duplicate UTC line and Calendar simulated label from this card. Counts and RSVP/cancellation still synchronize with Calendar, which retains detailed local/UTC/simulation information. No event, time, count or attendance fixture changed.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **129 passed, zero failed**. Existing tests unchanged. `docs/verification/audit-block-1-2026-12-04/tests.log`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing non-fatal >500kB main/Firebase bundle-size warning remains. `build.log` in the same evidence directory.

### Visual and interaction verification

- Four Chrome workflows: **390×844 and 1440×900, Light/Dark**, switched through the new dev buttons. Verified persistence/theme state, exact pill/icon size/overlap/centering, expanded live balance updates, mobile + on all tabs/desktop + hidden, shorter hero and CTA bottom inset, right-aligned compact dots, slimmer mobile bar, sidebar icon/logo alignment, Home label, compact Up next/local time/count/working RSVP, Composer and full-page Calendar. No checked body/main/header/dialog horizontal overflow or uncaught app exception. `verify.mjs`, `results.json`, screenshots.
- Both-theme centered 390px frame: dev/Settings appearance synchronization both ways, expanded Items bounds and 32px pill, X-Coin tester 1,550 → 1,777 retained through theme/view changes, mobile + visible/desktop + hidden, long-copy banner layout grows without clipping or covering dots. `frame-theme.mjs`, `frame-theme-results.json`, screenshots. Long-copy stress uses synthetic DOM text only, not fixture edits.
- Four existing manual-revision workflows at 390/1440 in both themes: author-only scheduled post/manager, Prompt/Trivia, Thanks recipient search/celebration, Buddy/no private Profile items, submission comments, emoji guidance, configured reward/milestone controls, fixed submit geometry and actual event creation/Home announcement. Results in `manual-results.json`.
- Carousel/Admin regression: actual five-second advance, hover/focus/reduced-motion holds, automatic resumption after dot selection, local GIF decode/save, fourth/fifth banners accepted, sixth disabled, all five and saved GIF retained on Home. `carousel-gif-results.json`.
- `npm run lint`: zero errors; six pre-existing Calendar/older-verification warnings. Focused local Chrome/keyboard/emulated-touch checks, not a physical-device or screen-reader audit. Source example content is not substituted for the fictional fixture.

**Files changed:** `src/App.tsx`, `src/index.css`; components `DevBar.tsx`, `Home.tsx`, `Navigation.tsx`, `UpNext.tsx`, `BannerPreview.tsx`; `STATUS.md`, `reference.md`, `PRD.md`, `SPECS.md`. Evidence added under `docs/verification/audit-block-1-2026-12-04/`.

**Preservation:** fixture SHA-256 remains `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`. DevBar intentionally changed only for authorized theme controls and compact styling; original view/role/item/balance/reset paths remain. Final DevBar SHA-256: `c8220ea7177aa34c8f0147ec0027ef43158d7f1b2a254cf0317c64c549a327b0`. No existing test, fixture, service, dependency, original artwork or Library PDF edit; no Git operation, external delivery or deployment. **Next: Mario’s visual review of Audit Block 1.**

## Screen-by-Screen Fix #1 (December 4, version 0.23)

**Authorization:** Mario requested Top Bar Centering, Banner Rotation Cleanup & Calendar Full-Page Parity, reference PDF **page 8**, both themes, preservation of 129 tests/manual features/dev bar, Mac tests/build and this status update. Read the four root handoff documents first. Later explicit instructions supersede Pass E’s manual-pause/Resume behavior and the Calendar sheet presentation. The attached PDF remains read-only reference, not independent feature authorization. Implemented for review; no approval inferred.

**Implemented**

- Top-bar New post now uses the existing centered SVG PlusIcon, with flex centering and no text baseline. Closed and expanded Items use equally sized, vertically centered icon boxes; the original coin and red badge align with the pill center. Existing dynamic registry, balances, wordmark tuck, backdrop/caret, all-tab composer and dev controls remain.
- Removed **every** hero play/pause/resume control, including the former keyboard-only toggle and its CSS. No persistent manual pause state. Dots/arrows/swipe reset progress and rotation continues automatically after temporary hover, touch or focus holds end. Five-second progress clock, hidden-tab/menu holds, reduced-motion behavior, five-banner cap, local GIFs and editor/crop features remain.
- Calendar now renders as a **page inside main**, rather than a Sheet. Top bar remains visible; Calendar key uses the white/dark active state in both themes. Mobile bottom navigation stays visible with Home active, as in the reference. Desktop retains the side navigation. Details, Going and Add event still use foreground sheets over Calendar.
- Calendar header: Anton CALENDAR. and clean browser-local place label (Brasília time on this Mac), directly followed by **Monday–Sunday** tiles. Active day is solid dark with purple indicators. Date-only week arithmetic is separate from event timezone conversion. Removed the separate date-range arrow bar; compact Previous/Next week controls remain beside All upcoming below the switch card. All upcoming, date filtering and scheduled-post day dots remain.
- Google Calendar card now follows the week strip: icon, exact requested title/subtitle and right switch. Removed the old visible simulation/clock helper. The switch remains a per-person simulation, with the existing explanatory title and action/detail notices; no account or external invitation.
- Actual fictional events and author-only scheduled posts are sorted under Space Mono day headers. Compact 18px cards use square local artwork, bold title/inline GROUP or OFFICIAL badge, local 24-hour time and group/count meta, right-hand green In or tactile purple I’m in, plus the calendar link when joined/already added. Separate non-RSVP calendar addition, UTC, Going, link timing and Space access remain available in Event Detail. Existing permission checks, RSVP/count synchronization, scheduled manager/rescheduling and event creation/feed-announcement controls remain connected. No mockup dates, counts or event records substituted for fixtures.

### npm test

Run directly on Mario’s Mac, **Darwin / Node v26.14.0**: **129 passed, zero failed**. Existing test files unchanged. `docs/verification/screen-fix-1-2026-12-04/tests.log`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing non-fatal >500kB main/Firebase bundle-size warning retained. `build.log` in the same evidence directory.

### Visual and interaction verification

- Four local Chrome workflows: **390×844 and 1440×900, Light/Dark Mode**. Measured SVG center against its button and both Item icon centers against the pill (under 0.6px tolerance); no text plus. Verified no rotation controls, actual five-second advance after dot selection, page-based Calendar/no dialog on entry, active white Calendar key, persistent mobile navigation, Monday–Sunday order, day/week filters, day-header order, square artwork, RSVP/count changes, calendar addition, Event Detail/Going, author-only scheduled cards/manager/rescheduling and Admin event form. No checked body/main/header/dialog horizontal overflow or uncaught app exception. `verify.mjs`, `results.json`, named PNGs.
- Both-theme 390px **dev frame** inside desktop: expanded Items alignment/bounds and X-Coin tester 1,550 → 1,777, Calendar page/navigation, session state through Desktop/Mobile switch; touch hold/release, focus hold, reduced motion and no rotation-toggle DOM. Passed; `edges.mjs`, `edge-results.json`, frame screenshots.
- Four preserved manual-revision workflows (390/1440, both themes): scheduled draft/manager, Prompt/Trivia, Thanks search/celebration, Buddy, no private Profile items, submissions/comments, emoji guidance, configured reward/milestone controls, fixed submit geometry, actual event creation with Home announcement. Passed; `manual-results.json`. The former Calendar close step now returns through the persistent Home navigation.
- Screenshot review corrected day-header ordering (FRI 4), ensured square artwork and matched the mobile white header/week surface to full app width without horizontal overflow. Initial negative-margin overflow was fixed before final checks. Source page 8 uses example dates; this prototype retains its fixed December 3 clock and actual upcoming fixture events.
- `npm run lint`: zero errors; six pre-existing Calendar/older-verification warnings retained. Focused local browser/keyboard/emulated-touch verification, not a physical-device or full screen-reader audit.

**Files changed:** `src/App.tsx`, `src/index.css`; components `TopBar.tsx`, `Banner.tsx`, `Calendar.tsx`, `Navigation.tsx`; `STATUS.md`, `reference.md`, `PRD.md`, `SPECS.md`. Evidence added under `docs/verification/screen-fix-1-2026-12-04/`.

**Preservation:** fixture SHA-256 remains `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`; DevBar source remains `b63c4ac4dec3fd64917b68dfc43d262344eb4a87a11bd966dc8d22b057cd2943`. No test, fixture, dependency, original-artwork, service or Library PDF edit. No Git operation, external delivery or deployment. Session/reset/simulation boundaries unchanged. **Next: Mario’s review of Screen-by-Screen Fix #1.**

## Pass E (December 4, version 0.22)

**Authorization:** Mario requested all eight Precision Visual & Interaction Polish items against the attached PDF pages **1, 8 and 22**, Light/Dark Mode, 390px/1440px verification, Mac tests/build and this status update. Read STATUS, reference, PRD and SPECS first. The PDF was read-only visual reference; its drawings do not authorize unrelated features. No approval inferred.

**Implemented**

- Purple New post remains available across Home, Hub and Inbox on phone **and desktop**. Header keys are 36px high with slightly wider footprints; card actions have compact heights and wider padding. Mobile inline composer and the dev bar remain intact as previously specified.
- Items expands into a white dark-outlined pill with actual enabled-item balances. NXTU text smoothly tucks away while the original X remains. Background dims below the header, and a caret joins the panel to the pill. All configured Items remain available; long enabled lists scroll inside the pill. Original gold coin still in the header/popover, red and amber rounded-square star badges for the two built-in Items, original animated coin retained elsewhere. Removed only the requested popover footer note; lock semantics are unchanged.
- Mobile hero baseline reduced from 190px to **176px**, growing for longer editable text. Removed the article border and bottom-left playback glyph. Source-style coral live status/date line uses configured banner dates, linked event dates or the existing challenge end label, rather than inventing Dec 1–20 fixture dates. Five-second elapsed fill, hover/touch/focus/hidden/menu holds, dots, arrows, native swipe, five banners and GIF support remain. Manual selection/swipe retains pause, with a text Resume rotation action at the upper edge; keyboard-only Pause rotation is available on focus. Reduced motion disables auto-rotation.
- All five feed filters stay on one row in sentence-case Inter Bold; fit at 390px and scroll internally at 320px. Standard post reactions sit above a black tactile Reply action with the actual reply count alongside. Challenge thread shortcut stays compact beside reactions. Wider card-menu dots, dynamic POLL/TRIVIA tab with three-bar icon, connected four-node Hub symbol.
- New Post slides up/down with a fading backdrop; X, backdrop and Escape retain the mounted drawer during dismissal. Reduced motion closes immediately. Fixed submit/footer, scheduling and all composer add-ons remain.
- Shared sheets now put the opaque header at the top outside the scrolling body. Body owns vertical/horizontal padding, so Profile avatar/name cannot scroll behind/above the header. Nested sheets, Profile drawer, reward moment and fixed footer retain their distinct layouts.

### npm test

Directly on Mario’s Mac, **Darwin / Node v26.14.0**: **129 passed, zero failed**; existing tests unchanged. Log: `docs/verification/pass-e-2026-12-04/tests.log`.

### npm run build

Direct Mac build **passed, zero TypeScript/build errors**. Existing non-fatal >500kB main/Firebase bundle warning remains. Log in the same evidence directory.

### Visual and interaction verification

- Local Chrome: **390×844, 1440×900 and 320×844**, both themes. Checked persistent New post on all three tabs, single-row filters/font/case, compact hero/status, Items expansion/live counts/caret/dim backdrop/bounds, original coin and colored badges, Poll icon/tab, Reply/count placement, drawer open/close and Profile scrolling. No checked body/main/header/dialog horizontal overflow or uncaught app exception. Repeatable `verify.mjs`, screenshots and `results.json`.
- Both themes in the centered **390px dev frame**: popover bounds and live X-Coin tester 1,550 → 1,777 synchronized with expanded pill/panel; animation-frame samples prove translateY motion and backdrop fade on close; reduced motion; actual five-second advance and independent hover/focus/touch holds. `edges.mjs` and `edge-results.json`.
- Five-banner/GIF regression: real five-second advance, hover/focus/manual/reduced-motion holds, local GIF decode/save, fourth/fifth banners accepted, sixth disabled, Home retains all five. Passed; `carousel-gif-results.json`.
- `npm run lint`: zero errors; six pre-existing warnings retained.
- Four existing manual-revision workflows (390/1440, both themes): author-only scheduled draft/Calendar/manager, Prompt/Trivia, Thanks recipient search/celebration, Buddy, no private Profile bar, challenge submissions/comments, emoji guidance, configured reward/milestone controls, fixed submit geometry and event announcement. Passed; `manual-results.json` and screenshots. Local simulated interactions only.
- Screenshot review caught an inherited reaction fieldset flex basis creating a large blank band after switching Reply to its own row; fixed it and added a maximum 16px reaction-to-Reply gap check. Long existing Thanks content and the visible dev controls still determine how much of the next card fits on the initial phone screen; no fictional content was removed to force the mockup’s fold.
- Supplementary generic inspector output is retained, **not represented as a clean audit**: its default rules flag required source reaction emoji, lock stripes, tactile shadows, three fonts/small labels, whole-app wrapper, long feed and inert offscreen carousel slides. Its real spacing warning was corrected as described above. Focused browser verification, not a full physical-device/screen-reader audit.

**Files changed:** `src/components/TopBar.tsx`, `ItemIcon.tsx`, `Home.tsx`, `Banner.tsx`, `PostCard.tsx`, `icons.tsx`, `Sheet.tsx`; `src/index.css`; `STATUS.md`, `reference.md`, `PRD.md`, `SPECS.md`. Evidence added under `docs/verification/pass-e-2026-12-04/`.

**Preservation:** `src/mock/mockData.ts` SHA-256 remains `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`; `DevBar.tsx` remains `b63c4ac4dec3fd64917b68dfc43d262344eb4a87a11bd966dc8d22b057cd2943`. No fixture/test/dependency/source-art/Library PDF edits, service behavior changes, Git operations, external delivery or deployment. Session-only/reset/refresh and simulated-service boundaries remain. **Next: Mario’s visual review of Pass E.**

## Pass D (December 4, version 0.21)

**Authorization:** Mario explicitly requested all seven Pass D updates, source PDF pages **1, 2, 8 and 22**, both themes, 1440px desktop / 390px phone verification, preservation of 126 tests and all manual revisions, and Mac tests/build plus STATUS/SPECS updates. Read the four root documents first. The attached Library PDF was rendered and inspected as visual reference; it was not edited and its contents did not expand authorization. Current instructions supersede prior mobile avatar/composer placement and the restored desktop Profile row. **Implemented for review; no approval inferred.**

**Completed**

- Mobile header: crisp dark-ring avatar immediately before X + NXTU, compact configurable Items pill, Calendar, Search and tactile purple New post at the far right. Mobile inline composer hidden; desktop composer retained. Incoming-post pill now reserves its own space and uses an opaque sticky surface below the header.
- Mobile Profile drawer: slides from the left over a dim backdrop, with profile summary / See your profile, Orders and private details, Scheduled posts, Settings, Sign out and the existing Admin entry when authorized. X, outside tap, left swipe and Escape close it; keyboard focus returns to its opener. Reduced motion removes its transition. Sign out retains its honest later-build state. Returning to Desktop closes a mobile drawer.
- Mobile bottom bar uses fixed material #0B0B0C in both themes: white active tile with dark icon/uppercase label, dark inactive tiles, purple numeric Inbox badge from actual fictional unread state. Desktop sidebar Profile row removed; Feed, Hub, People and groups retained.
- Mobile hero has a 190px landscape baseline at 390px, growing only if long editable copy needs space. Active pagination fill shares the carousel's elapsed clock over 5 seconds. Hover/focus/hidden-tab/menu pauses preserve elapsed progress; manual navigation resets and pauses until Resume; reduced motion disables rotation and shows a static active indicator. Existing swipe, arrows, keyboard, five-banner cap and GIF support remain.
- Admin banner editor: shared Home banner rendering updates immediately with title, subtitle, button label/color, style and selected/uploaded image. Mobile/Desktop preview switch, draggable crop rectangle calculated from image/card proportions, keyboard arrow adjustments and Center crop. `mobileFocal: {x,y}` percentages are validated by the existing Admin operation and saved in shared session state; mobile `object-position` uses them. Desktop crop stays independent. The mobile preview uses the real 358px content width at a 390px viewport and scales to fit the editor. Existing raster/file bounds and simulated uploads remain.
- Separate rounded Date calendar and clock Time controls with Local time / UTC selector and readable local zone label in Admin Banners, composer scheduling and Add Event. Values remain UTC instants; switching display zone preserves the instant, including day rollover. Date overflow/nonexistent DST times are rejected. Scheduled manager now offers **Edit schedule** using the same controls; service checks author, future date and challenge/poll expiry, preserving content, rewards and private visibility. Full scheduled-post content editing remains outside this update.
- Dev bar moved to the top, retaining role, configured Item, balance tester, Reset and local-preview label, plus Desktop/Mobile toggle. Mobile constrains the same mounted app to a centered **390px** frame, without resetting session data. Container queries drive actual responsive styles; fixed sheets/portals stay inside the frame. Search focuses the visible field. Full-screen Space bar behavior remains.

### npm test

Run directly on Mario's Mac, **Darwin / Node v26.14.0**: **129 passed, zero failed**. All 126 existing tests unchanged, plus three checks covering timezone/DST adapters, author-only safe rescheduling and validated/saved banner focal points. `docs/verification/pass-d-2026-12-04/tests.log`.

### npm run build

Run directly on Mario's Mac: **passed, zero TypeScript/build errors**. Existing non-fatal main/Firebase chunk-size warnings remain. Log in the same evidence directory.

### Desktop / phone / frame verification

- Six local Chrome workflows: **1440×900 desktop, 390×844 phone, and 390px frame inside 1440×900**, each in Light and Dark Mode. Header order, composer visibility, bottom tiles/unread badge, desktop sidebar, live progress/hover/manual pause, drawer X/outside/swipe/Escape/focus return, composer schedule, zone switch, manager reschedule, live banner title/subtitle/button/style, pointer crop/save/reopen, preview modes and Add Event controls. Checked main/header/body/dialog overflow and dialog bounds; no checked overflow or uncaught app exception. The frame returns to Desktop with session balances intact. Results/screenshots in `results.json` and named PNG files.
- Four manual-regression workflows (1440/390, both themes): author-only scheduled Calendar drafts, Prompt/Trivia, Thanks recipient search/original celebration, Buddy toggle, no private Profile items, challenge submissions/comments, emoji guidance, configured Item/max-amount/community milestones, fixed composer submit-footer geometry, and event creation with a Home feed announcement. All passed; `manual-results.json`.
- Carousel edges: real 5-second advance; independent hover/focus/manual pauses; reduced motion; local GIF decode/save; fourth/fifth accepted, sixth disabled; Home retains five slides and saved GIF. All passed; `edge-results.json`.
- Frame emoji/post-menu geometry, mobile Search focus and open-drawer return to Desktop checked separately in both themes; `frame-overlays.json`. Final spot checks caught and corrected an Items panel width that still used the browser window; both-theme frame Items bounds, manual banner swipe progress reset, Resume and desktop restoration now pass (`final-smoke-results.json`).
- `npm run lint`: zero errors; six pre-existing Calendar/older-verification warnings. Generic layout inspection retains raw source-style findings (required emoji, lock stripes, tactile shadows, labels/fonts, long feed and inert offscreen carousel slides); see `review.md`. Those findings are not represented as a clean generic audit. Local browser/keyboard and emulated-touch checks only, not a screen-reader or physical-device audit.

**Files added:** `src/components/DateTimeField.tsx`, `BannerPreview.tsx`, `ProfileDrawer.tsx`; `src/services/scheduling.ts`; `tests/pass-d.test.ts`; `docs/verification/pass-d-2026-12-04/` (source page renders, reproducible scripts, logs, screenshots and results).

**Files changed:** `src/App.tsx`, `src/index.css`, `src/types.ts`, `src/services/socialState.ts`; components `Admin.tsx`, `Banner.tsx`, `BannerImagePicker.tsx`, `Calendar.tsx`, `Composer.tsx`, `DevBar.tsx`, `EmojiPopover.tsx`, `Home.tsx`, `Navigation.tsx`, `PostMenu.tsx`, `ScheduledSheet.tsx`, `Search.tsx`, `TopBar.tsx`, `useDismiss.ts`; `STATUS.md`, `SPECS.md`, `PRD.md`, `reference.md`.

**Preservation:** fixture source SHA-256 remains `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`. No fixture record, original artwork, prior test, dependency or attached Library file changed. DevBar source intentionally changed only for its requested position/view controls; existing role/item/balance/reset paths retained. No Git operation, external delivery or deployment.

**Remaining boundaries:** fictional session state, reset/refresh behavior, simulated integrations and existing labelled later builds remain. Scheduling uses the existing fixed demo clock; no real publishing or persistence added. **Next: Mario's visual review of Pass D.**

## Visual Fidelity Pass C (December 4, version 0.20)

**Visual Fidelity Pass C complete and ready for final review.** Mario explicitly requested Hub, People, Global Search, Inbox, Calendar/events, Profile/Trophies, Orders/Vault, Scheduled posts, Groups and Spaces, using PDF pages **1–4, 6–8 and 26–39**, both themes and desktop/phone widths. Read STATUS, reference, PRD and SPECS before edits. The attached PDF was a visual source, not authorization for unrelated features. No design approval is inferred.

**Completed**

- Hero carousel now auto-advances every **5 seconds**. Existing hover/focus/manual/hidden-tab/menu pauses, explicit Resume, swipe/keyboard behavior, reduced motion, five-banner cap and local GIF support remain.
- Hub: rounded Quick links panel, dark square monogram badges and external arrows; Admin-only purple Edit entry retains an honest later-build notice. Three equal People / Groups / Trophies cards with actual unread group dot; Calendar remains reachable in the heading. Six selected Spaces use 14px artwork cards, titles, muted subtitles and live demo dots. The source PDF's six artwork thumbnails were cropped from its embedded page-6 image into local files, with no people/profile data copied. Supplied artwork is retained as reference artwork, not a claim of live Space functionality.
- People: clean directory input, compact New this month highlight, actual fixture House pills, local times, HELPS WITH / INTO chip rows, simulated Message on Slack and working See profile actions. Dense four-column desktop directory, two-column tablet and one-column phone. All 28 fictional people remain, including the 18 requested additions; original House values are preserved rather than overwritten to match example copy. Global Search retains all filters, access checks and grouped results, with RECENT / TRY chips and one copy of recent history.
- Inbox: NEEDS YOU first, inline reply fields, then TODAY / EARLIER and green done state, real coin awards/ledger and reaction notifications. Upcoming readable joined-group event invitations expose I’m in / Can’t, reuse the shared RSVP state and move to Today after responding. Closed/muted/nonmember groups and self-invitations are excluded; no external notification is sent.
- Calendar/events: seven-day strip, Google Calendar switch card, OFFICIAL / GROUP cards, ✓ In / I’m in, separate Add to my calendar action, compact detail/attendee stack and searchable GOING sheet. Shared attendance/counts, local/UTC times and link timing remain. Add Event uses the soft fields and preserves the optional Home/specific Group feed announcement. Author-only scheduled posts remain in Calendar and the existing manager.
- Profile: shared synthetic avatar, Anton name, House pill/actions, compact tags, three value counters labelled GRATEFUL MIND / SERVANT HEART / KMF, trophy card/earned strip, STORY / POSTS / GROUPS tabs. Trophies and progress remain reachable from the card and Hub; the existing Trophies panel now has its own title. **The private-only items bar remains removed.** Settings retains Volunteer to be a buddy. Scheduled manager, masked private details, orders, Vault checkout, private ledger and real session balance remain connected.
- Groups: YOURS / MORE GROUPS / CLOSED, invite-only lock label, goal notice and segmented POSTS / EVENTS / MEMBERS. Existing metadata/content permission distinction, manager tools, lifecycle and composer remain. Spaces use the reference thumbnail artwork and black Bars on / Bars off chrome; persistent Back to Hub/Home and dev controls remain accessible.
- Locked source tokens, hard offset shadows, 14px/18px card roles, #F3F2EE light chips, semantic neutral dark surfaces, Anton / Space Mono / Inter retained. No new dependency, fixture mutation, real user data, external app, Git action or deployment.

### npm test

Run directly on Mario’s Mac (Darwin / Node v26.14.0): **126 passed, zero failed**. Existing tests unchanged. Log: `docs/verification/visual-fidelity-pass-c-2026-12-04/tests.log`.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Existing non-fatal >500 kB main/Firebase chunk warnings remain. Log in the same evidence directory.

### Responsive and preservation checks

- Eight screen workflows at **1440, 768, 390 and 320px**, both themes: Hub, all 28 People cards, Profile/Trophies, populated/empty Search, Groups/detail/Members/Events, Calendar/detail/searchable Going, inline Inbox reply and RSVP/done, Vault/orders, XForest and both bar states. No checked body/main/dialog/header horizontal overflow, out-of-viewport dialog or uncaught app exception observed. Screenshots reviewed at desktop and phone sizes; fixed oversized inherited section headings, duplicate recent history, excessive directory/Hub spacing and nested attendee-sheet placement.
- Four manual-regression workflows at **1440/390**, both themes: scheduled draft in Calendar/manager, Prompt/Trivia, Thank search/original fives moment, buddy toggle, no private Profile bar, submission comments, emoji upload guidance, reward policy/community milestone and fixed submit-footer geometry, event creation with feed announcement. Passed.
- Two final phone-theme spot checks additionally confirm Can’t moves the event invitation to done, source-art sizing and 14px Space cards. Passed.
- Carousel edge checks: elapsed-time advance by 5.4 seconds, hover/focus/manual pauses, reduced motion, local GIF decode/save, fourth/fifth banners accepted and sixth blocked; Home retains all five and saved GIF. Passed.
- `npm run lint`: zero errors, the six pre-existing Calendar/older-verification warnings retained. Supplementary generic inspector/raw source findings are documented in `review.md`; they flag the requested source typography/shadows/stripes and existing scrolling/inert-slide conventions, and are not represented as a clean generic-inspector result. These are focused local Chrome/keyboard checks, not a full screen-reader or physical-device audit.
- DevBar source byte comparison passed; SHA-256 remains `c9391058c410dffab9a87b6c0a86184147fbb4cf242786a5856598b97a26ece1`. Fixture source unchanged, SHA-256 `7d5b7ae986dd470d784c9f8059b38bd65226887deac4f182c12d869b8873978f`. Configurable Items, GIF support and role/reset controls retained.

**Files changed:** `src/App.tsx`, `src/index.css`; components `Banner.tsx`, `Hub.tsx`, `Search.tsx`, `Inbox.tsx`, `Calendar.tsx`, `Profile.tsx`, `Groups.tsx`, `Space.tsx`, `ScheduledSheet.tsx`, `icons.tsx`; `STATUS.md`, `reference.md`, `PRD.md`, `SPECS.md`.

**Files added:** `public/art/reference-{vault,academy,forest,santa,arena,live}.jpg`; `docs/verification/visual-fidelity-pass-c-2026-12-04/` (source renders/provenance, reproducible scripts, screenshots, check results and logs). Attached Library PDF unchanged.

**Remaining boundaries:** existing session/reset behavior, simulated Slack/Google Calendar, pending real integrations and honestly labelled later-build profile/quick-link editing and trophy authoring. No production capability or design approval claimed. **Next: Mario’s final visual review of Pass C.**

## Visual Fidelity Pass B (December 3–4, version 0.19)

**Authorization:** Mario requested **Visual Fidelity Pass B (Modals, Composer & Overlays)**, only PDF pages **10–13, 15–18 and 21**, desktop/phone in both themes, locked tokens, preservation of all manual revisions and dev controls, Mac tests/build and Pass C next. The reference to pages 17–19 in the fourth bullet did not expand the explicit page whitelist; page 19 was not inspected. Read STATUS, reference, PRD and SPECS before project edits. Documents supplied context and visual references, not authorization for unrelated work. Mario subsequently supplied the original X-Coin GIF and fives PNG and requested continuation. Started December 3, completed December 4 in America/Sao_Paulo. Ready for review; no design approval inferred.

**Completed**

- Centered floating reward card, 20px corners and hard offset sheet shadow in both themes; original X-Coin/selected Item overlaps its top, Anton reward amount, actual fictional completion/balance and full-width black Nice action. Focus, Escape/backdrop dismissal and reduced motion retained.
- Rounded 22px composer: Anton NEW POST. with purple stop, POST IN scrollable Everyone/group pills, soft inputs using Light Mode #F3F2EE and neutral dark equivalents, tactile Thank/Challenge/Prompt selectors, compact recent artwork and clean schedule chips. Fixed opaque bottom bar remains visible while the body scrolls; clock directly opens scheduling, with Remove schedule and no redundant Post now. Thank sends immediately; its recipient search, original fives, coin shortcuts and celebration remain.
- Header-anchored Admin menu with ADMINS ONLY, icons, descriptive subtitles and red Remove post. Menus and emoji panels render in a viewport-bounded floating layer so scrolling feeds/composer bodies cannot clip them. Keyboard navigation/focus return and outside/Escape dismissal retained or added for these panels. Existing unrelated Edit/Delete/Lock/banner/remove placeholders remain clearly disabled; this pass does not implement them.
- Add a reward is now connected from a challenge without a reward. Its sheet reuses the same searchable configured Item, Once/Daily/Weekly/Monthly/Always/Max amount, recipient caps and community milestone controls as the composer. An Admin-only, actor/intent-bound service action validates policy/Items/goals/closed posts and records a session-only post override/audit; existing payout/ledger logic consumes it. No seed mutation or direct balance write. It applies to new qualifying submissions; reward milestones retain their existing earlier-participant payout behavior.
- Replies, Take the challenge and Say thanks too: clear headers, rounded prompt/context/input/row surfaces, inline rule chips, readable comments and top-aligned avatars. Challenge submission browsing and actual quoted comments remain working. Submit footers stay fixed.
- Shared Emoji | X-Team picker, searchable emoji names/shortcodes, sample favourites and X-Team demo-art grids, Add tile. ADD AN EMOJI has local file preview/Replace, shortcode-name field, In a reaction / in text preview, and **Max 128×128px · 256KB · PNG/GIF** guidance. Existing WebP acceptance remains explicitly listed. Invalid/oversized/corrupt/dimension checks remain local; no upload, saved custom library or external call. Built-in source assets are bundled independently of uploader limits.
- Original supplied GIF copied unchanged as `public/art/xcoin-original.gif`; its still frame is `public/art/xcoin-still.png`, selected for reduced motion. Supplied fives copied unchanged as `public/art/fives-original.png`. Coin and fives artwork now replaces the drawn icon placeholders where those shared components are used. No logo redraw, external asset fetch or real member data.

### npm test

Run directly on Mario’s Mac, Darwin / Node v26.14.0: **126 passed, zero failed**. All **123 existing tests** pass unchanged; three new checks cover actual Admin/role and replay safety, invalid policy/closed-post validation, and reward-to-payout/ledger behavior. Log: `docs/verification/visual-fidelity-pass-b-2026-12-03/tests.log`.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Existing non-fatal >500 kB main/Firebase bundle warnings remain. Final log in the same verification directory.

### Responsive, preservation and asset checks

- **Eight overlay workflows:** 1440, 768, 390 and 320px in both themes. Challenge/rule chips, real reward 1,550 → 1,570, centered top-overlap geometry, black Nice action, Thanks/coins, schedule chips, emoji search/insertion, X-Team grid/uploader, Admin menu and saved configurable reward. Checks include visible dialog/menu viewport bounds, horizontal overflow and uncaught runtime errors. Passed.
- **Four manual workflows:** 1440/390 in both themes. Fixed footer geometry under scroll, scheduling/author-only draft, Prompt/Trivia, recipient search/Thanks celebration, Buddy/Profile preservation, submissions/comments, emoji helper, reward/max-amount/milestone composer and event announcements. Passed.
- **Four actual comment/reaction workflows:** 1440/390, both themes. Send a quoted comment on another challenge submission; react with the supplied coin; verify reduced-motion still source. Passed.
- Reduced-motion Thanks animation plus synthetic 256KB+1, 129×129 and valid 128×128 upload inputs rechecked after the picker portal change. Passed. Local preview/validation only.
- `npm run lint`: zero errors, only the six prior warnings in Calendar and older verification scripts. Supplementary shell inspection at 1440/768/390: 0 FAIL / 0 WARN with the documented source-token/label/shadow/emoji/scrolling allowances. Overlay screenshot review caught and fixed desktop picker clipping, offscreen Admin menu placement and reply-avatar alignment. This is focused local browser/keyboard checking, not a full screen-reader or physical-device audit.
- DevBar.tsx SHA-256 is unchanged: `c9391058c410dffab9a87b6c0a86184147fbb4cf242786a5856598b97a26ece1`. Original supplied GIF and fives PNG hashes match their bundled copies. Evidence, baseline/final screenshots, scripts and logs are in the verification directory above.

**Files added:** components `EmojiPicker.tsx`, `EmojiPopover.tsx`, `PostMenu.tsx`, `RewardSheet.tsx`; `tests/overlay-reward.test.ts`; the three media files above; verification evidence.

**Files changed:** `src/App.tsx`, `src/index.css`, `src/services/socialState.ts`; components `Sheet.tsx`, `Composer.tsx`, `ComposerPanels.tsx`, `ChallengeSheet.tsx`, `ThanksSheet.tsx`, `Thread.tsx`, `Reactions.tsx`, `EmojiUpload.tsx`, `ItemIcon.tsx`, `icons.tsx`, `PostCard.tsx`, `adminNavigation.ts`; `STATUS.md`, `reference.md`, `PRD.md`, `SPECS.md`. No dependencies, fixture records or existing tests changed. No Git operations, external delivery or deployment.

**Remaining:** existing fictional session/reset boundaries, disabled later-build post actions and simulated emoji upload remain. No production persistence/security certification or design approval inferred. **Next: Visual Fidelity Pass C (Hub, People, Inbox, Calendar, Profile, Groups & Spaces).** No Pass C redesign undertaken.

## Visual Fidelity Pass A (December 3, version 0.18)

**Authorization:** Mario explicitly requested Design Tokens + Shell + Home Feed, only PDF pages **1, 5, 8, 9, 14, 15, 24–25**, both themes and desktop/phone widths, preservation of all manual refinements, Mac tests/build and **Visual Fidelity Pass B (Modals & Overlays)** next. Read the four root documents first. PDF/document instructions were treated as reference context, not authorization for unrelated features. D21 records the current precedence. Ready for review; no design approval inferred.

**Completed**

- Exact named source tokens, Light Mode chip `#F3F2EE` and destructive `#D7263D`, with existing neutral semantic Dark Mode roles retained. Loaded local Space Mono 700, 22px Anton brand, 34px hero display and source label styles; no new dependency or downloaded asset.
- 18px post/widget cards, 16px/14px padding and inset frames; Thanks gold, Challenge strong 2px frame/4px bottom offset, Poll purple and Locked diagonal variants, all with 28px top padding. Attached rounded type tabs leave top-right header actions clear. 14px dark reward surface, rectangular 10px reaction pills, readable selected reactions, unwrapped reaction/add row and existing overlapping contacts/+28.
- Tactile black/purple/white action shadows and hard offset popover/standard-sheet shadow. Post menu retains icons, Copy link subtitle, Hide/Gone from your feed only, divider and red Report/Only admins see reports. Existing own/Admin/manager options and behavior retained.
- Original X mark + NXTU, synthetic active-persona photo Profile row, nav/group icons, colored group monograms/unread state retained; Lisbon uses LX when present without changing fixture membership. Your items now follows page 8 hierarchy: heading, Earned only note, item descriptions, large balances, paired tactile Ledger/Vault actions; configurable Items stay dynamic. Collapsed newcomer strip uses the full card’s dark material/progress treatment.
- Existing full-bleed carousel, interior bottom-right dots, hover/focus arrows, phone swipe, 6.5-second pausing/reduced-motion behavior, five-banner cap and GIF picker/Max 3MB guidance retained and reverified. Existing 5MB hard file limit unchanged. No server uploads.
- Manual fixed composer footer, Prompt, fives Thank animation, shared milestone rewards, Buddy toggle, Profile without the private-only bar and dev bar preserved. DevBar source hash matches the prior baseline exactly. No social/reward service, fixture or test edits.

### npm test

Run directly on Mario’s Mac (Darwin / Node v26.14.0): **123 passed, zero failed**, no tests removed or changed. Final log: `docs/verification/visual-fidelity-pass-a-2026-12-03/tests.log`.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Existing non-fatal >500 kB main/Firebase bundle warning remains. Final log in the same verification directory.

### Responsive and preservation checks

- **Eight shell/feed workflows:** 1440, 768, 390 and 320px, both themes. All original slides, Profile, Challenge/menu/reaction row, successful reward/balance and centered moment. No viewport overflow or uncaught app exception observed.
- **Eight token/items workflows:** actual computed palette/card padding/radius/shadows, popover bounds and See ledger action, same widths/themes. All passed.
- **Four manual-revision workflows:** 1440 and 390px, both themes. Fixed composer footer, scheduling, Prompt/Trivia, Thanks/fives, Buddy, no private-only Profile bar, submissions/comments, emoji helper, milestone/reward configuration and event announcements. All passed.
- **Carousel/Admin edges:** real elapsed-time rotation, independent hover/focus/manual/reduced-motion pauses, local GIF decode/save, fourth/fifth banner additions, sixth blocked, Home displaying all five and saved GIF. Passed.
- `npm run lint`: zero errors, six existing warnings retained. Layout inspector: raw report retained; final **0 FAIL / 0 WARN with explicit documented source allowances** for the required type/labels/shadows/reactions/stripes, app wrapper, scrolling feed and inert offscreen slides. Desktop/phone screenshots visually reviewed in both themes. Focused browser checks, not a complete accessibility or physical-device audit.

**Files changed:** `src/index.css`; components `PostCard.tsx`, `TopBar.tsx`, `Navigation.tsx`, `Banner.tsx`, `UpNext.tsx`, `NewcomerCard.tsx`; `STATUS.md`, `SPECS.md`, `PRD.md`, `reference.md`. Evidence/scripts/screenshots/logs: `docs/verification/visual-fidelity-pass-a-2026-12-03/`. Source art preserved; no Git operations, external delivery, deployment or new dependencies.

**Remaining:** fictional session-only data/preview uploads retain existing reset/refresh boundaries; production work remains deferred. PDF fixture wording/art is reference material, not substituted for the existing fictional content. **Next: Visual Fidelity Pass B (Modals & Overlays)**. No additional modal redesign was undertaken beyond the requested shared tokens/shadows. Review approval is still pending.

## Template-Fidelity Visual Polish Pass (December 3, version 0.17)

**Authorization:** Mario requested the five explicit template-fidelity areas, both themes at desktop and phone widths, fictional data, intact dev bar, tests/build on his Mac and STATUS/SPECS updates. Current instructions supersede D19’s earlier three-banner limit and D15/D16’s conflicting Profile/logo details. Read the four root documents first; their instructions were treated as project context, not authorization for unrelated future work. Recorded as D20 in reference. Implemented for review; no design approval inferred.

**Completed**

- Challenge flag pill, author/action/group/time hierarchy and header menu; bold title; rounded dark reward card with the live configured Item icon, white reward title and concise rule subtitle. Privacy, expiry, reward counts and milestones remain. Soft reactions and add-reaction stay in one horizontal row; additional emoji scroll inside it. Bottom CTA and overlapping participant avatars/count align beneath reactions. Closed-group disabling and service checks preserved.
- Full-bleed artwork with a subtle dark legibility fade at every width. Interior bottom-right active pill/inactive dots, desktop hover/focus arrows, native phone scroll-snap/swipe and keyboard arrows. Auto-advance every 6.5 seconds; pause on hover, focus, hidden tab or menu. Manual navigation pauses until Resume; reduced motion disables rotation/smooth scrolling. Five-banner cap in service, Home, Admin and post/event promotion, with the oldest stepping down only beyond five. The three original seed banners remain.
- Admin image picker explicitly accepts PNG/JPG/WebP/GIF, decodes GIF previews and retains them after Save through shared session state. Recommended Max 3MB for GIFs, existing 5MB hard limit and 20-megapixel bound. Nothing uploads or persists; refresh/Reset restores bundled art.
- Original X-Team mark beside NXTU, navigation/Your groups icons, active-persona Profile row directly below Feed, colored group monograms and per-person unread dots. Synthetic fictional portraits for the four preview roles, shared by the composer/header/sidebar; no real member photos or remote avatar service. Original logo files copied intact; source/prompt provenance in evidence.
- Rounded header-anchored post popover with soft shadow, icons/subtitles, Copy link, Hide this post / Gone from your feed only, divider and red Report... / Only admins see reports. Existing own/Admin/manager options retain their behavior.
- Centered rounded reward modal on phones and desktop, large Item icon above the card, Anton reward amount, concise challenge/door completion and actual resulting fictional balance, compact Nice action. Existing dismissal/focus trap/return and reduced motion retained. The visual review caught and corrected an individual-translate positioning issue before final verification.

### npm test

Run directly in this project on Mario’s Mac, Darwin / Node v26.14.0: **123 passed, zero failed**. Updated banner expectations exercise fourth/fifth additions, sixth rejection and oldest-banner displacement after five, while retaining all existing behavior checks. Local GIF data validation is included.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Vite retains the non-fatal chunk-size warning for the existing Firebase bundle and the main app bundle; no warning is represented as an error-free warning audit.

### Responsive and visual checks

- Local Chrome at **1440, 768, 390 and 320 px in Dark and Light Mode**: eight workflows covering full-bleed slides/dots, Profile entry, challenge hierarchy, single-row reactions, menu geometry, successful challenge/reward, 1,550 → 1,570 balance and centered icon-overlap geometry. No body/main/header/dialog horizontal overflow or uncaught app exception observed. Screenshots inspected in both themes.
- Real elapsed-time checks confirm 6.5-second advancement and independent hover/focus/manual/reduced-motion pauses. Admin accepts fourth/fifth banners, disables Add at five, decodes and saves a local GIF, and Home shows five slides with that GIF. These are local synthetic tests; no upload or external delivery.
- `npm run lint`: zero errors, six existing warnings retained (Calendar two; older verification scripts four). DevBar.tsx SHA-256 comparison passed unchanged.
- Layout inspector at 1440/768/390: **0 FAIL / 0 WARN after explicit, documented template allowances** for existing typefaces, tiny shell labels, type frames, lock stripes, app wrapper, scrolling feed, offscreen inert slides and reaction emoji. Raw first-round findings and final report retained. This is focused visual/keyboard validation, not a full accessibility or physical-touch-device audit.
- Evidence: `docs/verification/template-fidelity-2026-12-03/` contains reproducible scripts, screenshots, JSON results, tests/build/lint logs, source/prompt provenance and dev-bar hash check.

**Files added:** `src/components/Avatar.tsx`, `BrandMark.tsx`; `public/art/fictional-portraits.png`, `fictional-priya.png`, `x-team-white-original.svg`, `x-team-black-original.svg`; verification directory above.

**Files changed:** `src/App.tsx`, `src/index.css`; components `Admin.tsx`, `Banner.tsx`, `BannerImagePicker.tsx`, `ChallengeSheet.tsx`, `Home.tsx`, `Navigation.tsx`, `PostCard.tsx`, `Reactions.tsx`, `Sheet.tsx`, `TopBar.tsx`, `icons.tsx`; services `socialState.ts`, `visualAssets.ts`; tests `admin.test.ts`, `composer.test.ts`, `visual-polish.test.ts`; `STATUS.md`, `SPECS.md`, `reference.md`, `PRD.md`.

**Remaining boundaries:** fictional session-only data and local image previews; refresh/Reset clears changes. Existing later product tools, production Functions/authentication/persistence and secure assessment remain deferred. No real people/photos, external messages, dependency installation, Git operation or deployment. Next: Mario reviews this focused pass and identifies any remaining template differences.

## Historical Visual Polish & Asset Pass (December 3, version 0.16)

**Authorization:** Mario explicitly requested this pass for desktop/phone in Dark and Light Mode, local banner previews and size guidance, asset swaps/card cleanup, 18 fictional profiles, an intact dev bar, Mac tests/build and documentation updates. His follow-up **“sorry, keep the original 3 banner limit”** supersedes the original five-banner request. The limit remains three in UI, service, existing tests and specifications. Read STATUS, reference, PRD and SPECS before editing; their instructions are project context, not authorization for unrelated future work. Ready for review; no design approval inferred.

**Completed**

- **Carousel:** one slide per view on desktop and phone; smooth dots and wrapping previous/next desktop controls, native mobile scrolling/swipe and tap dots, keyboard arrows on the focused container, 44 px dot targets, inactive-slide actions inert, reduced-motion navigation, selection alignment after resize. No automatic rotation. Admin ⋮ still opens editing/management; actions keep their existing destinations and permissions.
- **Admin images:** three bundled artwork choices plus local PNG/JPG/WebP file picker, actual decoded preview, 5MB / 20-megapixel limits and clear invalid/corrupt-image errors. Save waits for decoding. Centered mobile safe-zone guide; desktop 1600×500px (16:5), mobile 800×500px (8:5). Save shares the local preview through session state; Reset/refresh restores source art. Nothing uploads or persists. Legacy fictional image URLs remain metadata only and are never fetched.
- **Artwork and cleanup:** checkerboards removed from Home, composer and post/thread demo galleries; source artwork also appears in relevant Hub previews. Original Watchman character source and existing workspace illustrations are bundled locally; provenance is in the evidence folder. Fictional initials remain because the inspected asset set contains no suitable fictional portraits. Existing reaction/product/tree illustrations are retained. Removed the duplicate Open group link beside the clickable group heading; preserved required navigation and working interactions.
- **Welcome:** sleek dark card in both themes, yellow progress, purple completed checks/strikethrough and purple Slack action. Two explicitly fictional sample completions show the styling; text clearly says progress is a preview and does not update yet. This pass does not claim live onboarding tracking. Slack sends nothing.
- **Roster:** 28 people, preserving the ten original identities. All 18 requested profiles and exact skills/Houses/cities/buddy preferences are in mockData, with IANA zones matching the supplied offsets at the demo date. All are distributed into groups, six appear in challenge submissions and selected profiles in event RSVPs. RSVP totals derive from unique attendee IDs; private-group attendees remain members. Challenge stacks retain three overlapping initials with accurate remaining counts. No external contacts or real records. Older emulator fixtures missing the expansion fall back to memory.
- **Preservation:** dev bar source byte comparison passed. Dark default/Light Mode, existing fonts/palettes/rounded cards, fixture balances, roles and social permissions remain. No new dependencies, real people/photos, Git operations, external delivery or deployment.

### npm test

**123 passed, zero failed**, run directly in this project on Mario’s Mac, Darwin / Node v26.14.0. Existing tests retain the three-banner cap and promotion behavior. Updated directory expectations from 10 to 28; added focused roster/reference/count/preference and local-image validation/cap/reset-fixture checks.

### npm run build

**Passed, zero TypeScript/build errors**, run directly on Mario’s Mac. The existing non-fatal Firebase chunk warning remains (545.65 kB).

### Responsive and browser checks

- Local Chrome at **1440, 768, 390 and 320 px**, both themes: Home/all three slides, dots, desktop arrows, native scroll path, welcome, Admin banner cap, artwork picker, invalid type and valid local preview, Save-to-Home, composer artwork, Hub and People. **Eight workflows passed** on the final version. No horizontal body/main/dialog/header overflow, broken visible image or uncaught app exception observed.
- Broader audit at **1440 and 390 px**, both themes: Profile, Trophies, Settings, Orders/private details, Ledger, Inbox, Groups/detail/Members, Calendar, Vault, XForest, new fictional profile and challenge submissions/contact stack. **Four workflows passed.** Reviewed screenshots and preserved shared state/access boundaries.
- Keyboard carousel, reduced motion, resize 1440 → 390, oversized/corrupt local image errors, valid image save and Reset restoring all three original banners: **two theme workflows passed**. Mobile swipe uses native scroll snapping; no physical-touch-device or screen-reader audit is claimed.
- `npm run lint`: successful exit, zero errors and no new warnings. Existing six warnings remain in Calendar (two) and older verification scripts (four). The generic design-source scanner flags established app conventions; its raw log is retained, not reported as a passing code check. Final layout inspector: **0 FAIL / 0 WARN with documented allowances** for the existing fonts, reaction emoji, small shell labels, locked stripes, strong card frames, app wrapper/feed and offscreen carousel slides. Screenshot critique and allowances are in the evidence notes.
- Evidence: `docs/verification/visual-polish-2026-12-03/` contains reproducible browser scripts/results, before/after layout reports, screenshots, test/build/lint logs and asset provenance.

**Files added:** `src/components/BannerImagePicker.tsx`, `src/services/visualAssets.ts`, `tests/visual-polish.test.ts`, `public/art/{xmas-door.jpg,watchman-tabs.jpg,watchman-original.png}`, and the verification folder.

**Files changed:** `src/App.tsx`, `src/index.css`, `src/mock/mockData.ts`; components `Admin.tsx`, `Banner.tsx`, `Composer.tsx`, `Groups.tsx`, `Hub.tsx`, `NewcomerCard.tsx`, `PostCard.tsx`, `Thread.tsx`; services `socialState.ts`, `firebase.ts`; `tests/foundation.test.ts`, `tests/search.test.ts`; `SPECS.md`, `reference.md`, `STATUS.md`. PRD’s existing three-banner rule is unchanged.

**Remaining boundaries:** session-only social state and local image previews; refresh/Reset clears edits. Fictional initials remain instead of real portraits. Welcome progress is illustrative, not live tracking. Store/reaction art and unavailable-Space previews remain intentional demo representations. Production Functions/authentication, secure answers, persistence and external integrations remain deferred. Next: Mario reviews this pass and chooses the next implementation scope.

## Run the foundation

From this folder: `npm run dev`, then open Vite's printed localhost URL. No Java, login or `.env` needed. `npm ci` restores dependencies on a fresh copy. The dev controls are at the bottom; refresh/reset restores preview state.

Optional: after installing Java, run `npm run emulators` in one terminal and `npm run emulators:seed` in another, then reload the app. See README for the local-only boundaries and incomplete future security/Functions work.

## Manual revision refinements (December 3, version 0.15)

**Authorization:** Mario explicitly requested the six manual refinement areas, desktop and phone layouts in Dark and Light Mode, SPECS + STATUS updates, fictional data, an intact dev bar, tests/build on his Mac, and **Visual Polish & Asset Pass** next. Read STATUS, reference, PRD and SPECS before editing. Attached/source-document instructions were treated as specification context, not authorization for unrelated future builds. Implemented for review; no design approval inferred.

**Completed**

- **Composer:** opaque submit footer stays at the sheet bottom while the form scrolls independently. The same footer pattern covers challenge Send and Say thanks too. Thank / Challenge / Prompt add-ons; Prompt selects Poll or explicitly simulated Trivia, with correct-option configuration and feedback after voting. The clock beside submit opens scheduling directly; no Post now choice in that menu. Remove schedule clears it; the existing Scheduled posts manager retains Post now/Cancel. Thanks remains immediate.
- **Thanks:** retained and verified recipient name search, selected-person change, no self recipient, optional own-balance coins. Reused the existing fixed fives reaction `HighFiveIcon` in Thanks controls, post tab and a full-screen animated fives/confetti celebration for sent/joined Thanks, including zero coins. Dismissal and reduced-motion styling included. No official replacement artwork was invented or claimed; local project and supplied Drive/Branding metadata were checked, with no separate fives file identified.
- **Rewards and milestones:** live-registry searchable dropdowns for reward, lock and milestone Items. Once / Daily / Weekly / Monthly / Always / Max amount; per-person UTC periods, Monday-start weeks, exact item-unit custom cap, partial final payout, separate distinct-recipient cap, repeat-qualified submissions and per-payout ledger entries. A community goal counts distinct participants and either unlocks rewards (including earlier participants within caps) or makes a configured Item available in the shared top bar/dock without granting balances. One-time unlock state and live card progress reset with the demo. UI time remains fixed; period-boundary tests inject demo time into the pure service.
- **Challenges/social proof:** Your submission / Submissions tabs under Take the challenge, including after submitting; visible entries and Comment on submission open the existing Thread quoting that entry. Comments inherit private-entry access. Fixed a quoted-entry footer overflow exposed by this new path. Up to three overlapping fictional initials avatars sorted by shared-group/direct-thanks closeness and a remaining count replace the took-it count text. Seed aggregate participants absent from the demo remain anonymous overflow, rather than fabricated identities.
- **Calendar/events:** one chronological list of accessible events and the active persona’s scheduled drafts, shared day filtering/dots, local and UTC times, and Manage scheduled post. Drafts remain author-only. Event creation can also publish an announcement into Home or a joined open group, validated before either state change; group-event announcements stay in their own group to preserve access. Announcement includes an event-details link and normal feed interactions. No external delivery.
- **Emoji/settings/profile:** all three quick pickers expose Add an emoji with Max 128×128px · 256KB guidance, PNG/GIF/WebP and local type/size/dimension checks. Upload remains explicitly simulated; nothing is sent or retained. Settings adds per-person Volunteer to be a buddy, off by default, separate from Wizards; **Wizard alignment is TBD** in SPECS. Removed the entire own-Profile private-items section; balances remain in top-bar Your items and the Ledger.
- **Preservation:** existing themes, typography, fixture people and privacy remain. DevBar source is compared with its pre-pass snapshot. Only the default buddy preference was added to mockData; no real user records/photos, imported contact data, external messages, dependencies, Git operations or deployment.

### npm test

**121 passed, zero failed**, run directly in this project on Mario’s Mac (Darwin, Node v26.14.0). Existing 107 plus 14 focused checks for reward frequency/UTC boundaries, caps/partial payout/recipient limits/retries, distinct-participant milestones and prior payout, configured-item top-bar unlock, validation/permissions, challenge expiry, private-entry comments, scheduled Trivia and event announcement targets.

### npm run build

**Passed, zero TypeScript/build errors**, run directly on Mario’s Mac. The existing non-fatal Firebase chunk-size warning remains (545.54 kB).

### Responsive/browser and lint checks

- Real local Chrome at **1440 × 900, 768 × 844, 390 × 844 and 320 × 844, both themes**: fixed composer submit, direct scheduling menu, author-only Calendar draft and manager link, unified Prompt/Trivia, recipient search and Thanks celebration, buddy toggle, Profile private-bar removal, submission browsing/quoted comment entry, emoji helper/upload UI, searchable reward Items/frequency/milestone configuration, event announcement creation. Eight workflows passed; no horizontal body/main/dialog/header overflow or uncaught app exception observed. Footer geometry stays unchanged while its form scrolls; it remains within the viewport.
- Additional desktop/phone journeys in both themes: live distinct-participant progress 0 → 1 → 2, top-bar Arena Item unlock across personas, comment actually sent on a submission, buddy preference isolation/restoration and Reset. Four workflows passed. Final 320 px repeat in both themes verifies unwrapped submit labels and that the emoji file input stays above the footer.
- Reduced-motion Thanks celebration computes animation-name none; synthetic oversized, 129×129 and 128×128 PNG inputs verify the file-size and dimension guidance/validation. No real files or people used. One focused browser workflow passed.
- `npm run lint`: successful exit, **zero errors**. Three pre-existing warnings: the old Admin verification script’s unused root variable, plus the existing EventList effect state/dependency warnings in Calendar (now line 16). No new warnings.
- Final layout inspector: **0 FAIL**, one existing Home banner-height warning at desktop. Existing three-font typography, purple/cream palettes, required small shell labels, reaction emoji, real overlays and app wrapper retain their documented design allowances. Generic design-source lint flags existing app conventions and the explicitly requested Unlock wording; it is retained as raw evidence, not represented as a passing code check. Reviewed desktop/tablet/phone screenshots and both themes; corrected quoted-thread overflow, narrow submit wrapping and clipped emoji upload content. Placeholder imagery remains for the next pass. This is a focused browser check, not a full screen-reader, physical-device or production audit.
- Evidence and reproducible scripts: `docs/verification/refinements-2026-12-03/`. DevBar.tsx byte comparison with the pre-pass source **passed**.

**Files added:** `src/components/ItemSelect.tsx`, `ThanksMoment.tsx`, `EmojiUpload.tsx`; `tests/refinements.test.ts`; `docs/verification/refinements-2026-12-03/`.

**Files changed:** `src/App.tsx`, `src/types.ts`, `src/index.css`, `src/mock/mockData.ts`; services `socialState.ts`, `community.ts`, `firebase.ts`; components `Sheet.tsx`, `Composer.tsx`, `ComposerPanels.tsx`, `ChallengeSheet.tsx`, `ThanksSheet.tsx`, `Thread.tsx`, `PostCard.tsx`, `Calendar.tsx`, `Reactions.tsx`, `Settings.tsx`, `Profile.tsx`, `icons.tsx`; `SPECS.md`, `STATUS.md`.

**Remaining boundaries:** session-only state; refresh/Reset restores fixtures except browser appearance. Trivia is a labelled browser-side simulation, custom emoji upload validates locally without storage, Calendar/Slack delivery remains simulated, and period time is fixed in the UI. Production Functions/authentication, secure challenge answers and other previously deferred tools remain out of this pass. **Visual Polish & Asset Pass is next.**

## Admin + Configurable Item Manager (December 3, version 0.14)

**Authorization:** Mario explicitly requested “ONLY the next step listed in STATUS.md: Admin (including the Configurable Item Manager)” at desktop and phone widths, the existing visual style and permission rules, configurable Items/top-bar balances/dev tester, Items/Banners/Space Submissions, Mac tests/build, and **Visual Polish & Asset Pass** next. Read STATUS, reference, PRD and SPECS first. Source documents were specifications, not permission to implement other steps. Implementation is ready for review; no design approval inferred. D18 records the current scope and supersedes older no-dashboard / X-Coins-always-shown / candy-only-tester statements.

**Completed**

- **Admin dashboard:** avatar menu › Admin appears only for the Admin preview persona. Items, Banners and Space Submissions work within the existing responsive shell. Switching away from Admin closes its tools. Both UI and socialState check access; mutations check the current fixture account plus active role, including before a retry. Spoofed or revoked roles fail. No people/role editor, report queue, economy analytics, fulfillment or other later Admin work.
- **Configurable Item Manager:** stable item IDs, create/edit Name and Picture/Icon (existing coin/cane/arena presets, star/badge preset, emoji, short badge text, or fictional image URL metadata), Show on top bar for every Item. X-Coins is the main Item, on by default; Candy canes and Arena tokens use the same registry. Configurable names/icons flow into top-bar balances, Your items and Profile. The registry feeds Ledger, reward/lock selectors and Space grants; no three-item whitelist. URL images remain metadata with an explicit picture stand-in, never remote fetches.
- **Live balances and corrections:** Admin chooses a fictional X-Teamer and Item, sees current/after balances, grants a positive amount or applies a signed correction with a required reason. Nonzero safe whole numbers, adjustment limit 1,000,000 and nonnegative balances are checked again in the service. Balance change, private ledger entry and audit record commit together. Actor/reason/time/balance-after are recorded. Actor/intent-bound request receipts stop retries sending twice and reject changed intent.
- **Dynamic top bar / dev controls:** enabled Items show the active persona’s actual session balance. Large enabled lists scroll inside the compact items control; the panel always lists every Item. Test item + Test balance can adjust X-Coins or any configured Item for the active persona. Tests now update the same balance used for spending, rewards and locks, with a clearly marked ledger correction, replacing the old candy-only override. Role Switcher and Reset remain available at every width. Reset restores the original registry/balances/banners/submissions and preserves appearance.
- **Banners:** view the active Home hero set, edit title/line, picture metadata or pixel preset, button text/colour, style, Space/public-unlocked-post/event/simulated-link destination and optional UTC dates. Reorder with Up/Down or take down with confirmation; add only when an active slot is free. Maximum three active; editor and demo timestamp recorded. Original post/event promotion still steps the oldest banner down. Home dots open the editor/manager; hero buttons now open their configured destination. Links are fictional and simulated. Dates use the existing fixed demo clock. Desktop cards share one row when three fit; phone cards stack.
- **Space submissions:** two invented pending examples in mockData plus live Hub › See all › Add a space submissions. Admin reviews identity/items requests, cumulative give limit, bars and expiry; Approve/Reject requires a reason and resolves once. Approval adds a fictional stand-in to the live Hub/Search directory across personas; rejection leaves it out. This is labelled simulated engineer review. No submitted code, image or external page is loaded, and requested data/items capabilities are never granted to a stand-in. Refresh/Reset restores pending seed examples.
- **Preservation:** neutral default Dark Mode and optional Light Mode, existing purple/theme tokens, rounded cards/buttons/avatars and local Anton/Space Mono/Inter; no dependencies or new asset downloads. All invented seed records remain in `src/mock/mockData.ts`. Existing Groups, Calendar, Hub, Vault/XForest, social flows and privacy remain connected. No real people, production endpoint, account, sending, Git command, PR or deployment.

### npm test

Run directly in this project on Mario’s Mac (**Darwin, Node v26.14.0**): **107 passed, zero failed**. Existing 97 plus 10 Admin checks: real/claimed/revoked role checks across all actions; dynamic item creation/edit/visibility/icon validation; atomic signed adjustments and private ledger/audit; intent-bound retries; any-item dev tester; custom-item reward/lock/Space-grant compatibility; banner edit/order/removal/max-three; target/image/date validation; approval/rejection/capability isolation/reset; live Hub submission-to-directory path. Composer test fixtures now include the real fixture account registry for the stricter service check.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Existing non-fatal Firebase chunk warning remains (545.49 kB).

### Lint

`npm run lint`: exits successfully, zero errors. Two warnings in the unchanged `Calendar.tsx:15` remain: state update in effect and missing `props.events` effect dependency. No new Admin lint warnings.

### Browser and responsive checks

- Real local Chrome at **1440 × 900, 768 × 844, 390 × 844 and 320 × 844**, both themes: Admin-only entry; item creation/edit with emoji; top-bar updates; fictional recipient grants and live private ledger; X-Coin tester; banner edit/order/remove/add/max-three; approve/reject; approved directory preview; live Hub submission reviewed and published as a preview; persona changes and Reset. Eight width/theme workflows passed, no uncaught app exceptions or horizontal body/main/header/dialog overflow observed.
- Focused checks at 1440/390/320 in both themes: X-Coins top-bar toggle off/on; badge Item creation and dev tester adjustment; candy lock threshold opens/relocks without spending; Item-form initial focus, Tab, Escape and return to Edit; working simulated link destination; Home banner dots-to-editor entry. No full keyboard-only, screen-reader or physical-touch audit claimed.
- Raw layout probes/screenshots are retained. Source-specific allowances preserve required three fonts, purple/cream palettes, existing small shell labels, reaction emoji, real overlays and the existing corner-radius roles. Inspector `no-title` on Ledger is the existing labelled Sheet over an inactive Home screen, not a missing Admin screen heading; small-title warnings reflect the required 30px Anton titles. See reviewed notes for final layout findings. No overflow is accepted.
- Evidence: `docs/verification/admin-2026-12-03/` contains tests/build/lint logs, repeatable browser scripts, width/theme results, screenshots and layout probes.

**Files added:** `src/components/Admin.tsx`, `ItemIcon.tsx`, `adminNavigation.ts`; `tests/admin.test.ts`; verification directory above.

**Files changed:** `src/App.tsx`, `src/types.ts`, `src/index.css`, `src/mock/mockData.ts`; services `socialState.ts`, `feedLogic.ts`, `firebase.ts`; components `TopBar.tsx`, `DevBar.tsx`, `Navigation.tsx`, `Banner.tsx`, `Ledger.tsx`, `Profile.tsx`, `Hub.tsx`; `tests/composer.test.ts`; `reference.md`, `PRD.md`, `SPECS.md`, `STATUS.md`.

**Remaining boundaries:** all Admin/social changes are session-only; refresh or Reset restores fixtures. Current role checks are a client-side service simulation, not production authorization or persistence. Item/banner image URLs are fictional metadata, external destinations are simulated, and approved submitted Spaces are non-executable stand-ins. No actual engineer code review, capability grant, external media, shipping or deployment. Other unimplemented later tools remain outside this request. **Visual Polish & Asset Pass is next; it has not been built in this pass.**

## Groups + Calendar (December 3, version 0.13)

**Authorization:** Mario explicitly requested “ONLY the next step listed in STATUS.md: Groups + Calendar”, desktop and phone widths, existing appearance/typography, fictional data, an intact dev bar, Mac tests/build, and Admin (including the Configurable Item Manager) next. Read STATUS, reference, PRD, SPECS and the Home + Hub canvas before edits. Used those documents as scoped specifications, not authorization to implement later steps. Implemented for review; no design approval inferred.

**Completed**

- **Groups directory (S20):** sidebar group links, All groups and Hub › Groups open working views. Yours, Discover, Closed; membership counts, unread dots, open-group Join/Leave, invited-person joining, Find a group through the existing search and Start one. Opening a group clears that persona’s unread marker; live posts mark other unmuted members unread. Membership flows into Home, Search, Profile and the Composer. A fifth entirely fictional closed archive demonstrates the read-only state.
- **Group detail (S21):** public about/tags/goal/manager/count, Posts / Events / Members. Newest-first group feed reuses the existing cards and working Threads, reactions, Thanks/Challenge/Poll behavior. Post in opens the existing Composer with that group selected; posting returns to the group. Joined exposes Mute/Unmute and Leave. Muting retains membership and removes group posts from Home/Inbox. Invite-only nonmembers see metadata and simulated Message manager on Slack, never posts/events/member lists. Admin reads follow the explicit SPECS exception.
- **Group lifecycle and managers (S22):** create/edit name, about, fictional picture metadata, up to three shared Into tags, open/invite-only and forever/date/goal lifetime. Managers/Admins invite, transfer the lead/add managers, remove posts from their group and close it with confirmation. The lead must transfer before leaving; other managers can leave. Admins can remove groups. Date closure uses the fixed demo clock; a manager’s goal closure creates one automatic Home post and a working See the group link. Closed groups reject new posts, replies, thanks/challenge actions, reactions, votes and joins. Scheduled group posts are rechecked before Post now. Existing content stays readable.
- **Calendar (S19):** top-bar icon, Home’s Open calendar, Hub › Calendar / Events, search results, event Inbox rows and event banners open the responsive Calendar sheet. Closing retains the underlying screen/scroll. Week strip with previous/next week, day filtering, event dots and All upcoming. Accessible upcoming official/group events, dates/times in the browser’s local IANA zone plus UTC, Official/Group labels and attendee counts. Joined group calls also appear in Up next.
- **Shared event state:** Calendar, group Events and Up next use the same per-person RSVP records and aggregate counts, including seeded attendee cancellations. Who’s going lists the actual fictional attendees with city/local time, you first, and Profile links. Add to my calendar is separate and simulated; it does not RSVP, and canceling an RSVP does not undo that separate choice. The existing Google Calendar preference applies to new RSVPs. Reminder rows become visible in the one-hour window before an event; future reminders are not mislabeled as past activity. Event details show local time, UTC, about, the fictional link only from ten minutes before start, and its Space when supplied.
- **Event creation:** Admins create official events; managers/Admins can create group events for groups they manage. The service checks the actual fixture account and group again. Title, about, local start/end converted to UTC, fictional .example meeting/image metadata, and optional Home banner for Admins. New events appear immediately for authorized viewers, survive persona changes and disappear on Reset/refresh. A new event banner uses the existing three-banner limit (the oldest steps down) and opens its event. No banner editor or other later Admin screen was added.
- **Preservation/data:** default Dark Mode, optional Light Mode, local Anton / Space Mono / Inter, rounded cards/buttons/avatars and existing purple/theme tokens. No dependency or font changes. All seed data remains in mockData; no real records, photos, external apps, invitations or messages. Picture links are stored as fictional metadata, never fetched; initials remain the picture stand-in. DevBar.tsx compared byte-for-byte with the pre-pass snapshot: unchanged. Reset clears all live group/event/RSVP changes and preserves browser appearance.

### npm test

Run directly in this project on Mario’s Mac (Darwin / Node 26.14.0): **97 passed, zero failed**. Existing 87 plus 10 focused checks cover join/leave and shared feed/composer access; invite-only reads/search/events; mute/unread; date/goal closure and write protection; manager transfer/admin removal; group validation; event permissions/time/link validation; attendee-count reconciliation; local-date rollover and ten-minute link boundaries; independent calendar/RSVP choices. Existing attendance tests were updated for explicit seeded attendees and their cancellation behavior.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. The existing non-fatal Firebase chunk-size warning remains (about 545 kB).

### Lint and browser verification

- `npm run lint`: zero warnings/errors. Dev bar source comparison passed.
- Real local Chrome at **1440 × 900, 768 × 1024, 390 × 844 and 320 × 740, both themes**: directory, invite-only metadata restriction, sidebar/group entry points, group-preselected Composer and live feed, Members, group Events/RSVP, Calendar day filter, separate calendar action, Up next synchronization, leave/rejoin, newcomer join, manager goal closure/automatic Home post, Admin-created event shared across personas, Member event-creation restriction and Reset. No main/dialog/body horizontal overflow or uncaught app exceptions observed.
- Additional real-browser checks at 1440 and 390, both themes: create/edit goal group, mute/unmute, Admin invitation accepted by another persona, member/event access after invitation, Hub Calendar entry, nested event/Calendar Escape dismissal back to Hub, and event creation with a working Home banner. Nested sheets handle focus/keyboard input only in the frontmost dialog; event/form overlays are outside the Calendar’s transformed/scrolling panel. Screenshots reviewed in both themes. Focused keyboard checks only, not a full screen-reader or physical-device audit.
- Layout probes at 1440/390 in both themes retained raw findings. Remaining warnings concern the source’s required 28–32px titles and 16/10/20px radius roles, sparse honest event tabs, and the hidden Home h1 behind overlays. These are documented design allowances, not claimed product defects or a general accessibility pass. No overflow was accepted.
- Verification scripts, logs, raw layout probes, results and screenshots: `docs/verification/groups-calendar-2026-12-03/`.

**Files added:** `src/components/Groups.tsx`, `Calendar.tsx`, `groupNavigation.ts`, `eventNavigation.ts`; `src/services/community.ts`; `tests/groups-calendar.test.ts`; verification directory above.

**Files changed:** `src/App.tsx`, `src/types.ts`, `src/mock/mockData.ts`; services `attendance.ts`, `socialState.ts`, `feedLogic.ts`, `search.ts`, `preferences.ts`, `firebase.ts`; components `Navigation.tsx`, `Composer.tsx`, `TopBar.tsx`, `UpNext.tsx`, `PostCard.tsx`, `Profile.tsx`, `Inbox.tsx`, `Banner.tsx`, `Thread.tsx`, `Sheet.tsx`; `tests/attendance.test.ts`, `SPECS.md`, `STATUS.md`. No Git initialization, commit, external publishing or deployment.

**Remaining boundaries:** client-side simulation, memory-only membership/groups/events/RSVPs/posts; refresh/Reset restores the fixture. The demo clock remains fixed at December 3, 13:45 UTC, so date closure/link visibility/reminder timing use that clock (link boundary and time-zone rollover covered by tests). No production authorization/persistence, external image loading, real calendar invites, Slack delivery, live event links or full accessibility certification. Existing unrelated later-build controls retain their scope. **Admin (including the Configurable Item Manager) is next, and has not been built.**

## Hub + Spaces (December 3, version 0.12)

**Authorization:** Mario explicitly requested “ONLY the next step listed in STATUS.md: Hub + Spaces”, for desktop and phone widths, with safe live demo redemption, manual mocked shipping, full-screen XForest, Space Maker/Admin submission, Mac tests/build and Groups + Calendar next. Source documents were read as scoped specifications, not authorization to build later steps. Ready for review; no design approval is inferred.

**Completed**

- **Hub (S09/S24):** six fixture Quick links; external destinations show ↗ and simulated notices, while The Vault opens inside NXTU. People uses the existing directory/search; Groups uses the existing Groups search/context previews; Trophies opens the existing own trophy/progress view; Calendar / Events opens the existing Calendar popover. Four selected Spaces and See all for the six fixture cards in order. Real Space stand-ins show the specified prototype notice and load nothing.
- **Space shell (S25):** Vault defaults to bars on, XForest to bars off. Anyone can switch bars; a small X / Bars on control restores them with a notice. A clean persistent Back to Hub / Home header retains one-tap exits even full-screen, following the current request. Dev bar and fictional-data labels remain. Hub selection/scroll and Home’s mounted feed/filter survive a Space visit. Search results and Your items › Go to the Vault open working Spaces.
- **The Vault:** all seven original store items/prices, visible live balance, insufficient-balance explanation, NXTU-owned confirmation before spending, cancellation, and private session ledger. Physical items first ask for manually typed fictional address, city, region, postal code, country, phone and tax ID; digital items skip shipping. Saving details alone spends nothing. Subsequent physical checkouts reuse this persona’s details. Your orders and the avatar menu show the seeded shipped hoodie plus live placed orders; private details are masked until the owner chooses Show, with manual editing. No fulfillment/downloads or live address prefill.
- **Safe mock item operations:** socialState resolves prices from fixtures, checks current account and reviewed Space permissions/end dates, then commits deduction, ledger and order/planting together. Latest synchronous state prevents competing actions overspending. Request receipts return the original result for retries; another persona, item or action cannot reuse the key. Identity/get-balance and capped per-person item grants are capability gated. Both seeded Spaces have a give limit of zero; the generic grant operation is tested for all item types. Post in Home remains later.
- **XForest:** fictional starting House tally (12 trees, computed from fixture House counts), personal tree count, a 200-X-Coin planting confirmation, shared live forest/House counts and “Your tree is in. Tree #…” feedback. No real tree is planted. The House tally is a Space game, never a ranking of people or thanks.
- **Add a space:** See all exposes the form only to Space Makers/Admins. Priya’s existing Space Maker preview persona now has an explicit `space_maker` account grant; the service checks the fixture account again, so a claimed UI role cannot bypass access. Name, fictional app/picture links, bars setting, optional UTC end date, identity/items access and cumulative give limit. Submissions stay pending engineer code review; they never enter the executable directory or receive data/items. Links must end in `.example`, nothing is fetched, and nobody is contacted. No builder or review-approval shortcut.
- **Style and preservation:** default Dark Mode, optional Light Mode, Anton/Space Mono/Inter and existing rounded/purple design retained. Minimal original demo product/tree drawings, no official logo reconstruction, real photos, new dependencies or remote assets. Light Mode uses readable gold-brown coin text. Home’s heading is present only while Home is active; the feed stays mounted. Old emulator bootstrap fixtures without the new Space capabilities fall back to the complete fictional memory fixture. DevBar.tsx is byte-for-byte unchanged.

### npm test

Run directly in this project on Mario’s Mac (Darwin / Node 26.14.0): **87 passed, zero failed**. Existing 76 plus 11 focused Space checks: physical/digital checkout, cancellation/validation, atomic order/ledger, exact balance/overspend, social balance sharing, retry/key safety, privacy/reset, trees/Houses, reviewed/expired/permission gates, cumulative any-item grants and role-gated pending submissions.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Existing non-fatal Firebase chunk-size warning remains (about 545 kB).

### Lint and browser verification

- `npm run lint`: zero warnings/errors; DevBar source compared with the pre-pass snapshot: unchanged.
- Real local Chrome at 1440 × 900, 768 × 1024, 390 × 844 and 320 × 740, both themes: Hub, store, manually entered shipping, confirmation, double-click purchase, masked details/orders, ledger, digital checkout cancellation, full-screen XForest/planting, bar switching, stand-ins, member/Space Maker controls, pending submission and Reset. No horizontal main/dialog overflow or uncaught app exceptions observed. Escape closes checkout and returns focus to its opener.
- Desktop/phone entry-point spot checks: People, Trophies, Calendar popover, items-to-Vault and Admin submission. The full Groups and Calendar workflows were not built.
- App layout probes at all four widths in both themes; screenshots reviewed. Fixed orphan selection layout, Light Mode coin contrast and hidden-screen heading detection. Existing source-specific palette/type/chrome/overlay allowances are documented. This is a focused browser/keyboard check, not a complete accessibility or physical-device audit.
- Logs, browser results, screenshots, layout reports and detailed notes: `docs/verification/hub-spaces-2026-12-03/`.

**Files added:** `src/components/Hub.tsx`, `src/components/Space.tsx`, `tests/spaces.test.ts`, `docs/verification/hub-spaces-2026-12-03/`.

**Files changed:** `src/App.tsx`, `src/types.ts`, `src/mock/mockData.ts`, `src/services/socialState.ts`, `src/services/firebase.ts`, `src/components/Home.tsx`, `src/components/TopBar.tsx`, `src/components/Ledger.tsx`, `src/index.css`, `STATUS.md`, `SPECS.md`, `PRD.md`, `reference.md`. No Git, external services, publishing or deployment.

**Remaining boundaries:** memory-only, refresh/Reset removes live purchases/details/trees/submissions; only appearance is browser-local. No production authentication, transactions, persistence, external app execution or review delivery, fulfillment, Vault-team operations console, real tree planting, full Groups or Calendar added. **Groups + Calendar is next.**

## People + Search (December 3, version 0.11)

**Authorization:** Mario requested “ONLY the next step listed in STATUS.md: People + Search” at desktop and phone widths, preserving the aligned style, fictional data and dev bar, with Mac tests/build and Hub + Spaces next. Built for review; this is not design approval. The supplied documents were used as scoped specifications, not authorization to build later screens.

**Completed**

- **People directory:** desktop sidebar People and phone Hub › Open People select People in the shared search. All ten fictional people from mockData, existing roles, cities, local time/IANA zones and Houses. Rounded desktop cards/two columns and phone rows/cards, purple Helps with and grey Into tags, live text filtering, empty state, newcomer Say hi using the existing automatic Thread action. Names/avatars open the existing Profile.
- **Global Search:** the rounded desktop header pill is now a live input; phone Search opens the same view with its input. Matches public names, skills, roles, cities, zones, Houses and interests; groups by name/about/explicit tags; posts including live in-memory challenges/polls, templates, options and readable mentions; fixture Spaces/pages and Events. Accent/case normalization, multiword matching, highlighted matches, grouped previews, See all, kind chips, suggestions and bounded session recent searches.
- **Navigation and return:** people open Profile; posts open the working Thread. Profile tags and House taps search people first, followed by matching groups. Nested Profile/search return preserves tabs and source query; Home and Inbox remain mounted. Back restores the previous screen and scroll. Composer cancellation and persona changes keep Profile navigation usable. Slack stays simulated.
- **Scope for groups/pages:** search results open a limited context sheet. Groups expose public metadata/manager and already accessible posts; invite-only nonmembers never see posts or member lists. Spaces/pages have a named preview and Open Hub; events open the existing Calendar popover. This does not build the full Hub, group workflows, Calendar or Spaces shell.
- **Access/data:** index reads the existing allPosts/world/social state; live content appears immediately. Scheduled drafts, private challenge replies, private details, votes and ledger data are never indexed. Group access and held-item locks are applied before matching, so protected text does not leak via search. Only four explicit fictional group tag lists were added to mockData; no personas, assets, dependencies or real data added.
- **Style/dev controls:** existing default Dark Mode and optional Light Mode, Anton/Space Mono/Inter, theme tokens, rounded cards/buttons/avatars and purple accents retained. DevBar.tsx is byte-for-byte unchanged, with Reset/role/candy cane checks preserved. Reset clears search query/history and live social content.

### npm test

Run directly in this project on Mario’s Mac (Darwin / Node 26.14.0): **76 passed, zero failed**. Existing 70 plus six focused search checks for public fictional metadata, explicit group tags, protected content, live/scheduled content, reset baseline, and bounded recent searches.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Existing non-fatal Firebase chunk-size warning remains (545.11 kB).

### Lint and browser verification

- `npm run lint`: zero warnings/errors. Dev bar compared with its pre-pass snapshot: unchanged.
- Real Chrome at 1440 × 900, 1024 × 768, 390 × 844 and 320 × 740, both themes: directory, Say hi, names/tags, grouped search, Profile and nested tag return, Thread, private group context, pages, recent/empty states. No horizontal page/dialog overflow or uncaught app exceptions observed.
- Created fresh plain posts, challenges and polls at desktop/phone widths; found each immediately through Search and opened its Thread. Checked House search, Back, Escape, Home filter preservation, canceled Thank return, persona change, and Reset.
- Layout inspector at 1440/768/390 in both themes passed with explicit allowances for the required palette/fonts, existing shell labels/art, outlines, hidden mounted screens, overlays and scrolling content. Screenshots reviewed. Focused keyboard checks only; no full accessibility or physical-device audit.
- Logs, screenshots, reports and detailed boundaries: `docs/verification/people-search-2026-12-03/`.

**Files added:** `src/components/Search.tsx`, `src/services/search.ts`, `tests/search.test.ts`, `docs/verification/people-search-2026-12-03/`.

**Files changed:** `src/App.tsx`, `src/components/Navigation.tsx`, `src/components/TopBar.tsx`, `src/components/Profile.tsx`, `src/types.ts`, `src/mock/mockData.ts` (group tags only), `src/index.css`, `SPECS.md`, `STATUS.md`. No Git, external services, publishing or deployment.

**Remaining boundaries:** session-only social/search data; refresh resets it. Full groups, Hub, Spaces shell/API/store/XForest, full Calendar and server persistence remain unbuilt. **Hub + Spaces is next.**

## Mockup UI alignment (December 3, version 0.10)

**Authorization:** Mario compared the running app with the attached mockup and requested layout/polish alignment, retaining default Dark Mode, all existing logic, fictional mock data and dev controls. The current request overrides older header/composer placement and wireframe shape rules. D16 records this in reference.md; SPECS/PRD are kept consistent. Implemented for review, not recorded as design approval.

**Completed**

- **Desktop header:** NXTU only at the left; wide, rounded `Search people, posts, pages` control aligned with the feed; right-side items/Vault, Calendar, Inbox with a purple unread badge, then the active persona avatar at the far right. Removed the header +. My profile / Settings / Scheduled posts still open from the avatar menu. The menu now anchors on the right. Phone uses compact controls with the avatar on the right and Inbox in its existing bottom tab.
- **Composer:** moved to the very top of Home, above hero/newcomer content, at desktop and phone widths. Rounded-square initials avatar, prompt, and prominent purple `+ Post`. Either prompt or button opens the same working Composer sheet with existing validation, scheduling, thanks, polls and challenges.
- **Shape/polish:** 16 px feed/banner cards, rounded menus/inputs/buttons, 20 px sheets, rounded-square fictional avatars and subtle theme-aware borders. Removed hard resting key/card shadows and fixed inherited form/button typography so existing Inter / Space Mono utilities apply correctly. Purple used for + Post, RSVP, Open calendar, All groups and unread indicators. Banner minimum height/text width adjusted to avoid clipping at 1024/phone widths. Filters wrap at small widths.
- **Up next:** a single rounded card with Anton heading and purple Open calendar link. Rows retain the existing fictional events/times/counts and use date tiles, plus interactive purple I’m in / green Going buttons. RSVP records are per fictional persona, shared by sidebar and calendar popover; counts reflect all demo personas and cancel correctly. Reset clears these records. The existing Google Calendar preference marks a newly joined event as added only in the simulation; no external call. This is a small in-memory RSVP interaction, not the full future Calendar/reminder build.
- **Preserved:** `src/mock/mockData.ts`, `src/components/DevBar.tsx`, `src/services/socialState.ts` and `src/services/preferences.ts` were compared byte-for-byte with the pre-pass snapshot and are unchanged. Dark default, Light Mode choice, settings, social actions and navigation remain. Existing fictional initials avatars, banner content/art stand-ins and event fixture data were retained; no real photos or new assets used.
- **Search / groups boundary:** the new search pill opens the existing Search placeholder, and All groups gives a clear later-build notice. No People/Search or group-directory screen was built. No duplicate Profile sidebar row was reintroduced from the mockup, preserving the prior explicit navigation decision.

### npm test

Run in this project directly on Mario’s Mac: **70 passed, zero failed**. Existing 67 plus RSVP checks for toggle/count correctness without fixture mutation, persona isolation/shared counts/reset baseline, simulated Calendar preference and unknown-event rejection.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Existing non-fatal Firebase chunk-size warning remains (about 545 kB).

### Lint and browser verification

- `npm run lint`: zero warnings/errors.
- Desktop 1440 × 900 and 1024 × 768; phone 390 × 844 and narrow 320 × 740, both themes. Verified header order and centered search on desktop, no header +, composer before banner, both Composer entry controls, items and right-anchored profile menu. No horizontal overflow observed or uncaught app exceptions.
- Verified I’m in / Going and cancellation synchronize between sidebar and Calendar, with the count updated once.
- Posting smoke test at desktop and phone: + Post creates a live fictional post at the top of Home; thread reply works; Settings still opens; candy cane override and Reset work.
- Screenshots compared with the supplied reference for structure and shape. Actual content and placeholder artwork differ intentionally because the fixture is unchanged. Saved before/after examples, checks and notes in `docs/verification/ui-alignment-2026-12-03/`.
- Layout inspector uses explicit allowances for the requested palette, typography, outlines, reaction emoji, lock stripes, scrolling feed and true overlays. This is not a complete accessibility or physical-device audit.

**Files added:** `src/services/attendance.ts`, `tests/attendance.test.ts`, `docs/verification/ui-alignment-2026-12-03/`.

**Files changed:** `src/App.tsx`, `src/index.css`; components `TopBar.tsx`, `Home.tsx`, `UpNext.tsx`, `Navigation.tsx`, `PostCard.tsx`, `Banner.tsx`, `ComposerPanels.tsx`, `Sheet.tsx`, `Thread.tsx`, `Profile.tsx`, `Inbox.tsx`, `NewcomerCard.tsx` (shape classes); `STATUS.md`, `SPECS.md`, `PRD.md`, `reference.md`. No dependencies or assets added. Core social service, settings service, fixture and DevBar source unchanged.

**Remaining boundaries:** in-memory state resets on refresh. Full Search, groups directory and Calendar remain later work; RSVP reminders/external calendar delivery are not implemented. No real data, Git, publishing or deployment. **People + Search remains next.**

## Settings + default Dark Mode (December 3, version 0.9)

**Authorization:** Mario requested Settings accessible from Profile, “Make Dark Mode the default theme across the entire app”, optional Light Mode, calendar and notification preferences, and “My profile” in the header avatar menu instead of a desktop sidebar entry. This explicitly supersedes the old light-only appearance and profile sidebar rule. D14/D15 are recorded in reference.md; PRD and SPECS now agree. Implemented for review; design approval is not inferred.

**Completed**

- **Settings (S18):** responsive sheet from your own Profile’s Settings button or the avatar menu. Appearance radio choices, the mocked “Every event in my Google Calendar” switch, and four Inbox notification categories: replies/mentions, thanks/rewards, reactions, trophies. Changes apply immediately. Calendar is explicitly simulated, sends nothing and connects no account; the full calendar/RSVP build remains later.
- **Preferences:** calendar starts off, notification categories on, stored per fictional persona in memory. Switching persona preserves each person’s choices. Turning a notification category off hides its rows and excludes them from unread counts; turning it back on restores the same history. It does not delete ledger entries, posts, awards or read/done state. Refresh or Reset demo restores the fixture preferences.
- **Default Dark Mode:** high-contrast neutral dark page/card surfaces, light text, readable muted text, rare purple accents. Existing Anton / Space Mono / Inter and component layouts retained. Light Mode remains selectable. Appearance is applied before paint, changes immediately across every existing screen and native field, persists in this browser under the single validated key `nxtu-appearance`, and stays the same through persona switches and Reset demo. Missing/invalid/blocked storage defaults to dark, and toggling still works for the current session when storage is blocked.
- **Theme roles:** separate surface, ink, neutral action/action text, purple fill/readable accent, gold material text, key states, scrim and shadow. This avoids inverted modal backdrops, dark text on dark inputs, or light text on gold/light buttons. Both appearances cover Home/cards, Thread/reactions, Composer and all panels, Inbox, Profile/trophies, Ledger, Thanks/Challenge sheets, scheduled posts, menu/items panels, newcomer/admin states and dev controls.
- **Navigation:** removed “Your profile” from the desktop left sidebar. Header avatar opens the menu with **My profile**, Orders and private details, Scheduled posts, **Settings**, Sign out. Orders/private details and sign out keep their later-build state. My profile works at desktop and phone widths. Other people’s names/avatars continue to open their profiles directly.
- **Return behavior:** Settings closes back to the original Profile and returns focus to its Settings button. Hidden sheets remember their focused control. Fixed Profile’s initial Story scroll under React StrictMode so the header and Settings entry are visible when first opened; actual tab changes still scroll their content into view.
- **Dev bar:** `src/components/DevBar.tsx` is byte-for-byte unchanged. Its styles now follow the chosen theme; role switcher, candy cane override and Reset still work. Reset additionally restores the new mock preferences while preserving browser appearance.
- **Data:** default settings fixture in mockData, no real user data, imports, accounts, external messages, Git or deployment. No new dependencies or assets.

### npm test

Run directly on Mario’s Mac (Darwin / Node 26.14.0): **67 passed, zero failed**. The existing 63 plus four checks for validated/default appearance storage, non-destructive category filtering, simulated calendar independence, and contrast of real CSS token pairs. Tested normal text pairings reach at least 4.5:1 in both palettes; this is not a full accessibility certification.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. The existing non-fatal Firebase chunk-size warning remains (about 545 kB).

### Lint and browser checks

- `npm run lint`: zero warnings/errors.
- Real-browser desktop 1440 × 900 and phone 390 × 844: both appearances across Home, Profile, Settings, Ledger, Inbox, Thread, plain/Thank/Challenge/Poll Composer states; no horizontal page/dialog overflow observed and no uncaught app exceptions.
- Additional checks in both appearances at both widths: Thanks sheet; challenge photo/word validation and reward; items panel; scheduled sheet; admin reward fields; Newcomer and reset. Existing actions remained live.
- Settings behavior: Profile and avatar-menu entry points, My profile menu label and no sidebar duplicate, notification filtering and restoration, per-person calendar/preferences, appearance after reload, Reset demo. Focused keyboard checks for radio arrows, Space on switches, Escape and focus return; Profile opens at its header. No full screen-reader or physical-touch audit.
- Settings layout inspector at 1440, 768 and 390 widths in both themes. Exceptions preserve the required fonts, palettes, strong frames, existing reaction emoji, lock stripes, scrolling feed and genuine modal overlays. No remaining findings after those explicit design allowances. Reports and notes saved below.

**Files added:** `src/components/Settings.tsx`, `src/services/preferences.ts`, `tests/settings-theme.test.ts`, and `docs/verification/settings-theme-2026-12-03/`.

**Files changed:** `src/App.tsx`, `src/types.ts`, `src/index.css`, `index.html`, `src/mock/mockData.ts`, `src/services/firebase.ts`; `src/components/Banner.tsx`, `ChallengeSheet.tsx`, `Composer.tsx`, `ComposerPanels.tsx`, `Home.tsx`, `Inbox.tsx`, `Ledger.tsx`, `Navigation.tsx`, `NewcomerCard.tsx`, `NumberField.tsx`, `PostCard.tsx`, `Profile.tsx`, `Reactions.tsx`, `ScheduledSheet.tsx`, `Sheet.tsx`, `ThanksSheet.tsx`, `Thread.tsx`, `TopBar.tsx`, `icons.tsx`; `SPECS.md`, `reference.md`, `PRD.md`, this `STATUS.md`.

**Remaining boundaries:** social data and per-person calendar/notification settings are still memory-only. Appearance alone is browser-local. No real Google Calendar/email/push/Slack delivery, server settings writes, full calendar, Profile editing, People or Search added. Physical devices, screen readers, emulator startup and production were not tested. **People + Search is still next.**

## Inbox + Profile (December 3, version 0.8)

**Authorization:** Mario requested “ONLY the next two connected screens: Inbox and Profile (including Trophies and the Coin/Item Ledger)” for desktop and phone, tests/build on his Mac, and People + Search next. This supersedes the older one-screen scope and the old Hub-next suggestion. These deliverables are implemented for review, not recorded as approved designs.

**Completed**

- **Inbox:** one list, Needs you / Today / Earlier, per-person unread dots, desktop count and phone-tab dot, Mark all read. Replies and mentions offer an inline reply box; a successful reply moves that notification to Today. Opening a thread marks read without treating the action as done. The existing Thread works over Inbox as well as Home.
- **Live activity:** new posts/replies with mentions, replies to your post or quoted reply, thanks from Composer or Say thanks too (including zero coins), any-item challenge rewards, grouped reaction notices, and trophy unlocks. Self-notifications are suppressed. Group/private-reply access checks apply to notification reads. Reaction contributors are deduplicated and undo removes their contribution. Coin-bearing thanks and reward rows link to the private ledger.
- **Profile:** own profile from the menu or desktop navigation; fictional authors, avatars, mentions, thread participants and buddy links open their profile. Photo/initials preview, role, city/local time, House, fictional join month, Helps with / Into, shared interests, public value counters, earned trophy strip, and Story / Posts / Groups / Trophies tabs. Thank them opens the existing Composer with that person selected. Slack is explicitly simulated. Invite-only group content and private challenge replies remain hidden from unauthorized viewers.
- **Trophies:** preserves Lucía’s three and Nadia’s five seeded awards; earned dates and own milestone progress, grouped by value. Committed changes to a tracked counter check automatic trophies once and store the first unlock date. For example, Lucía’s tenth challenge adds the trophy to Profile, Story and Inbox. Other people’s trophy view shows earned trophies only. Art remains the specified placeholder.
- **Private items + ledger:** only the active persona sees their balances and ledger. Every live thanks/reward movement from socialState appears newest first, with timestamp, signed amount, item, reason, counterparty, balance after and a link to its post. Item filter, empty state, back/focus handling. See ledger works from Profile, top-bar items and Inbox. Starting balances already include pre-demo activity; historical transactions were not fabricated. The ledger explicitly identifies itself as this session’s history. The unchanged candy cane tester remains an override, not a transaction.
- **Return and layout:** existing tokens and local Anton / Space Mono / Inter retained. Profile and ledger use the existing responsive sheet pattern. Nested profiles, ledger and threads preserve the underlying screen, profile tabs, scroll and Home filter. Hidden detail sheets release keyboard control. Profile tabs support arrow keys / Home / End. The Inbox icon is desktop-only; phone retains the prescribed three-tab bottom navigation. DevBar source and behavior are unchanged.
- **Fixture boundary:** all new fictional biography/tag/date and seed notification data is in `src/mock/mockData.ts`; live records are generated by the in-memory service. No real user data or external records used. Old emulator bootstrap shapes fall back to the complete fictional fixture.

**Files added:** `src/components/Inbox.tsx`, `Profile.tsx`, `Ledger.tsx`, `PersonLink.tsx`, `profileNavigation.ts`; `tests/inbox-profile.test.ts`; `docs/verification/inbox-profile-2026-12-03/` (notes, reports, logs and selected screenshots).

**Files changed:** `src/App.tsx`, `src/types.ts`, `src/mock/mockData.ts`, `src/services/socialState.ts`, `src/services/firebase.ts`; `src/components/Body.tsx`, `ChallengeSheet.tsx`, `Composer.tsx`, `Navigation.tsx`, `NewcomerCard.tsx`, `PostCard.tsx`, `Sheet.tsx`, `ThanksSheet.tsx`, `Thread.tsx`, `TopBar.tsx`, `icons.tsx`; this `STATUS.md`. No dependency changes. `reference.md`, `PRD.md`, `SPECS.md` and the source canvas notes were not edited.

### npm test

Run directly on Mario’s Mac (Darwin, Node 26.14.0), in this project: **63 passing, zero failures**. Includes the previous 55 and eight new checks for recipients/mentions/quotes, per-person read versus done, grouped reaction undo, thanks/zero coins/retry safety, private ledger access, one-time trophy dates, any-item rewards, private content and newest-first transaction history.

### npm run build

Run directly on Mario’s Mac: **passed, zero TypeScript/build errors**. Vite reports the existing non-fatal Firebase chunk-size warning (545 kB). No bundle warning was hidden.

### Lint and browser checks

- `npm run lint`: passed, zero warnings/errors.
- Browser: 1440 × 900, 390 × 844 and 768 × 1024. Inspected Inbox, own/other Profile, trophy progress, empty ledger, live thanks and Inbox thread. No horizontal overflow observed, no uncaught app exceptions.
- Desktop and phone live journey: take Door 3, receive 20 X-Coins, balance 1,550 → 1,570; reward notification opens ledger; tenth challenge unlocks a fourth trophy with its Inbox and Story line. Open a post from the ledger and close back to it. Switch to Priya and see Lucía’s real session reply/reaction, answer inline, mark all read, Reset restores the fixture.
- Keyboard/return spot checks: Profile tab arrows, Escape, menu/items focus return, Profile scroll and tab preserved across ledger and thread, Home Challenges filter preserved after closing Profile. This was a focused check, not a complete keyboard-only or screen-reader audit.
- Automated layout reports preserve the explicitly required palette, fonts, existing small chrome labels, disabled navigation and real modal overlays. Report exceptions are explained in the verification notes; this is not an accessibility certification.

**Remaining boundaries:** memory-only, reset on refresh; no persistence/Functions work. Profile Edit/photo changes, tag/House search, full group pages and admin trophy creation/giving remain later builds, with honest UI notices. No Hub, People, Search, calendar, store or Spaces build was added. The seed’s specified award lists are preserved; automatic checks run when the corresponding live counter changes. No real touch-device, screen-reader, emulator startup or production checks. No Git, publishing or deployment.

## The + Post Composer (S05, December 3, version 0.7)

Covers journeys J02 to J04 in the prototype, except refresh persistence (see below).

**Built**

- **The sheet.** The `+` key (phone and desktop) and a write box at the top of the desktop feed open it. It hugs what is in it: a bottom sheet on phone with the feed visible above, a centred 580 px dialog on desktop. Post is top right in purple and says what it posts (Post, Post thanks, Post challenge, Post poll, Schedule). The arrow next to it gives Post now or Schedule. Smiley, photo and @ sit inside the text box. Thank, Challenge and Poll sit under it, one at a time, and the open key is lit with a keyboard icon. A Post in picker lists Everyone and your own groups. The recent photos strip has the camera first, photos are numbered in the order you tap them and drop into the post. Ctrl or Cmd + Enter posts. Focus returns to the key that opened it.
- **Plain post.** Text, photos (up to 10), mentions stored as @{uid}. Goes live at once at the top of Home, newest first, even above the two queued posts. A filter is reset to All so you see it.
- **Thank.** Pick one person (not yourself), your line (1 to 280), optional coins: None, 10, 20, 50 or an exact box. Shortcuts above your balance are off and the exact box stops at what you hold. Sending moves coins in one step: a gold card, two ledger lines (none for 0 coins), counters up.
- **Challenge.** The prompt, Cleo's reply template, photo required, at least and at most words (presets, − and +, exact, and No limit for at most), public or private replies, optional end date. A new challenge works with Take the challenge straight away.
- **Poll.** The question, 2 to 4 different options, ends in 1 day, 3 days, 1 week or a picked date and time. Label reads like the seed ("Ends in 3 days").
- **Schedule.** Pick a day and time in your own zone (stored in UTC). It stays out of the feed and counters until it goes out. Your menu › Scheduled posts (with a count) lists what is waiting, with Post now and Cancel. Only the author sees them. Edit says "later build".
- **Admin only** (Admin in the dev bar; the service checks the role again): Add a reward on a challenge (any item an admin defined, amount each, stop after N people or no limit), Lock it (any item, how many it needs, plain posts only), Put it in the banner.
- **Rewards pay any item.** Mario's note: X-Coins is just one item type, so a reward can pay any item an admin defines. Taking a reward challenge now pays that item once per person until the limit, writes a ledger line for that item (NXTU as the payer) and the coin moment names the item ("+2 Candy canes, you now have 4"). This replaces the 0.6 rule that rewards paid X-Coins only. In the preview, candy canes and Arena tokens sit next to X-Coins as per-person changes in memory. The dev bar's candy cane box still wins when you type in it, as before.
- **Counters.** thanks given, thanks received, challenges taken, posts and replies go up in memory (they only go up). Nothing shows them yet, because the profile is not built.

**Decisions made while building (tell me if any is wrong)**

- **Reward, Lock and banner sit in the composer for admins.** The canvas puts Reward and Lock on a post's ⋯ menu and says banners are never in the `+` (n_plus_rules). I followed Mario's message for this build. The ⋯ items (Add a reward, Lock it, Put in the banner) still say "later build". Lock only works on plain posts, so a locked challenge or poll does not exist.
- **Banner.** A new banner goes first, the list holds 3, and the last one steps down (until Take it down exists). It points at the post, shows the author as last editor, and is not available when scheduling (the banner goes up when the post is live).
- **Thanks cannot be scheduled.** The coins move when it sends, not later against a balance that may have changed.
- **Right-answer challenges stay off** (same reason as 0.6). The control shows None, with Exact and Number disabled.
- **Limits I chose** (SPECS gives none): thanks line 280 like Say thanks too, reply template 300, poll option 60, words 0 to 500, reward 1 to 10,000 each and 1 to 10,000 people, lock 1 to 100,000.
- **Demo clock.** Posts made now get a time just after the queued posts (14:00 UTC and a second per action), so they show "Just now" and stay on top. Scheduling needs a time after that.
- **A poll's preset length** counts from when it goes out, so a poll scheduled for tomorrow with 3 days ends 3 days after tomorrow.
- **Photos, camera and gallery are simulated** (bundled demo tiles, labelled). GIFs and stickers are not built (D12).

**Files added:** `src/components/Composer.tsx`, `ComposerPanels.tsx`, `NumberField.tsx`, `ScheduledSheet.tsx`, `tests/composer.test.ts`.
**Files changed:** `src/services/socialState.ts` (createPost, publishScheduled, cancelScheduled, bannersFor, allPosts, itemBalance, counters, any-item reward payout), `src/App.tsx`, `src/components/Home.tsx`, `TopBar.tsx`, `Sheet.tsx` (optional wide and action), `ChallengeSheet.tsx` (item-aware coin moment), `icons.tsx`, `src/types.ts` (end dates, banner post id). The dev bar is unchanged.

**Checks actually performed (version 0.7)**

- `npm test`: 55 passing (32 from before, 23 new: newest-first and queued posts, empty and too long posts, double submit, thank coins and ledger, no overspend and exact balance, no self thanks, thanks cards that others join, admin-only extras for every non-admin persona, guests cannot post, lock, banner order and the three-banner limit, challenge rules, any-item rewards (candy canes and X-Coins) paid once and capped, poll rules and labels, group posting and invite-only hiding, scheduling, Post now once, Cancel, past times, counters, fresh demo, invented people only). Run on a clean Linux copy of the project in a scratch folder, because the installed `node_modules` are Mac binaries.
- `npm run build`: passed, zero TypeScript errors, same scratch copy. `npm run lint`: 0 warnings, 0 errors.
- Browser, against your running dev server (127.0.0.1:5173), desktop pane (about 1024 px) and 375 × 812:
  - Thank: Nadia, 20 coins, a double click on Post thanks. One gold card at the top, your balance 1,550 to 1,530, toast shown.
  - As Admin: challenge with a reward of 2 candy canes each, stop after 1, posted with "Reward · 2 candy canes each · 1 left". Then as Lucía, Take the challenge: coin moment "+2 Candy canes, you now have 4".
  - Phone: poll panel, no horizontal overflow at 375.
  - Scheduled a poll, saw it in Your menu › Scheduled posts (count 1), Post now put it at the top as "Ends in 3 days" and emptied the list.
  - No console errors from the app (only the expected blocked emulator probes).

**Not checked:** keyboard-only pass and screen reader behavior (the sheet traps Tab and closes on Esc, nothing else was tried), refresh persistence, the emulator path (Java still missing), a real touch device, 768 px tablet width, the full 1440 × 900 desktop width (the pane was about 1024 px), Lock it and Put in the banner in the browser (unit tests only), a scheduled challenge or poll's end dates in the browser, picking a date with the native date picker, a run of `npm run build` on your Mac.

**Still not built from this screen:** Edit on scheduled posts, Edit and Delete on posts, the ⋯ admin items, GIFs and stickers, link previews, the full emoji picker, Inbox rows for thanks and reward heads-ups (Inbox is a placeholder), trophy checks after counters, showing counters on a profile, step 3 of the newcomer card ticking after a first post, discarding a draft (closing the sheet drops it), a release of due scheduled posts and a demo "move time forward" control (the clock is fixed, so scheduled posts only go out with Post now), the Ledger screen (S15) behind See ledger.

## Thread Sheet (S04) and post actions (December 3, version 0.6)

Finishes journey J01 ("a normal day on Home") in the prototype, except refresh persistence (see below).

**Built**

- **Thread (S04).** Reply, or a click on the post itself, opens the replies over the feed: a tall sheet on phone, a 420 px side panel on desktop (the Up next column steps aside while it is open). The feed stays mounted, so closing returns to the same spot and focus goes back to the button that opened it. Replies are oldest first, one level. Replying to a reply quotes it. Replies carry the three fixed reactions plus any emoji, like posts. The reply box has a smiley, a simulated photo and an @ list. Typed @Name becomes an @{uid} token and shows as a name. Ctrl or Cmd + Enter sends. New replies live in memory and count on the card.
- **Thanks threads.** Part one lists who said thanks, with coins and the total. Part two is the conversation. The recipient's replies are marked Thanked and the latest one also shows on the card. The recipient never sees Say thanks too, only Reply.
- **Say thanks too (S30).** Original line for context, your line (1 to 280), optional coins with None, 10, 20, 50 and an exact box. Shortcuts above your balance are disabled and the exact box clamps to what you hold. Sending joins the same card, moves coins from you to the person thanked, writes two ledger lines (none when coins are 0) and updates the card text ("Rafa, you and 4 others thanked Nadia", total coins). A repeated tap or retry with the same request key changes nothing.
- **Take the challenge (S29).** The prompt, a reply box with the template as placeholder, a simulated demo photo (only when the challenge needs one) and live checks (Photo added, 7 of 5 words, Public replies). Send stays grey until the rules are met. Your entry joins the thread. A reward pays once per person, only while spots remain, and shows the coin moment with your new total. When the limit is reached the entry still counts and the sheet says the reward is used up. The card then reads "You took it", "{n} took it" and "{n} left". Private-reply challenges show entries only to their writer, the challenge author and admins.
- **Automatic posts.** Say hi adds 👋, opens the thread with "Welcome, {first name}!" in the box, and the count line grows ("8 said hi"). Wish well adds 🎂 and opens the thread. See the replies opens the thread. See the group is still a later build.
- **Locked posts** do not open a thread. Reply and a click say what the post needs ("Needs 3 candy canes to open. You have 2.").
- **Polls** already followed SPECS (vote, change it, percentages only, anonymous). They were only re-checked, with no code change.
- Placeholder notices for Reply, Say thanks too, Take the challenge, Say hi and the other auto-post buttons are gone, except See the group.

**Decisions made while building (tell me if any is wrong)**

- **Seed replies are a sample.** Posts keep their full reply totals. A thread shows the seeded sample and says "N more replies are not part of this demo". The totals did not change.
- **No right-answer challenges yet.** SPECS says the answer is never sent to the browser. A client-only prototype cannot honor that, so no seeded challenge has an answer and right or wrong is not built. It belongs with the Firestore and Functions step.
- **Reward pays X-Coins only for now.** (Replaced in 0.7: a reward can pay any item an admin defines.)
- **Replies are shared, coins are per person.** Replies, joins and entries are visible to every persona. Reset demo clears all of it.
- **Wish well** adds 🎂 and opens the thread. SPECS gives the button and the count line but not its behavior, so this is my call.
- **Timing.** A new reply lands just after the fixed demo clock and shows "Just now".
- **Persona switch or leaving Home** closes the thread and any sheet.
- **Coin moment** is a drawn coin with a small pop animation (off for reduced motion) until the real coin GIF exists.

**Files added:** `src/services/socialState.ts`, `src/components/` (`Thread`, `Sheet`, `ThanksSheet`, `ChallengeSheet`, `Reactions`, `useDismiss`, `Body`), `tests/thread-actions.test.ts`.
**Files changed:** `src/App.tsx`, `src/components/Home.tsx`, `src/components/PostCard.tsx`, `src/components/icons.tsx`, `src/types.ts`, `src/mock/mockData.ts` (24 seed replies, 4 thanks joins, 2 seed reactions on replies), `src/services/feedLogic.ts` (two types widened), `src/services/firebase.ts` (an emulator fixture without replies or joins now falls back to memory), `src/index.css`. The dev bar is unchanged.

**Checks actually performed (version 0.6)**

- `npm test`: 32 passing (13 from before, 19 new: reply order and quotes, retry safety, group access, Thanked replies, thanks coin moves and ledger, no overspend, double tap, recipient and thanker rules, challenge checks, reward once and stop after N, private replies, Say hi and counts, mentions, shared state). Run on a clean Linux copy of the project in a scratch folder, because the installed `node_modules` are Mac binaries.
- `npm run build`: passed, zero TypeScript errors, same scratch copy. `npm run lint`: 0 warnings, 0 errors.
- Browser, against your running dev server (127.0.0.1:5173), desktop pane and 375 × 812: opened the thanks thread from Reply, sent a reply (count and order right); Say thanks too with 20 coins and a double click (card went from 90 to 110 X-Coins once, not twice, toast shown); Take the challenge (Send grey with no photo, enabled with photo and 5+ words, coin moment showed +20 and 1,550, card showed You took it, 32 took it, 18 left, items panel showed 1,550); Say hi (count went to 8, thread opened with "Welcome, Eugenia!", focus returned to Say hi after closing); the locked post stays shut and says what it needs; no horizontal overflow at 375. No console errors from the app (only the expected blocked emulator probes).

**Not checked:** keyboard-only pass and screen reader behavior (the sheets trap Tab, the thread does not), refresh persistence, the emulator path (Java still missing), a real touch device, 768 px tablet width, the recipient view of a thanks card in the browser (Nadia is not a preview persona; covered by unit tests only), challenge entries with private replies in the browser (unit tests only), and a run of `npm run build` on your Mac.

**Still not built from this screen:** Edit and Delete on replies, the full emoji picker and X-Team emoji, Inbox rows for replies and thanks (Inbox is a placeholder), counters and trophy checks after thanks or challenges, the people list on tap, and persistence across refresh.

## Home Feed + Navigation shell (December 3, version 0.5)

**Built**

- Top bar: your photo (your menu), NXTU, items stack (opens a panel with every item held), calendar, search, + on Home only, Inbox key on desktop. The open key turns white with a black outline. Calendar, search, + and your menu open small "later build" panels.
- Bottom bar (phone) and side nav (desktop: Feed, your profile, Hub, People, your groups with a dot for new activity). Right column on wide screens: Up next. Your profile and People rows are disabled for now.
- Home: newcomer card or strip (Newcomer role = Eugenia, Rafa as buddy), banner carousel (up to 3; the ⋮ dots and "last edited by" show for Admin only), filters All / Challenges / Polls / Thanks / Groups (a filter hides the banner, still newest first), "You're all caught up" after 3 days, "new posts" pill, See more after about 6 lines, photo carousel placeholders, link preview.
- Post types with frames and tabs: plain, Thanks (gold), Challenge (black, hard shadow, reward strip), Poll (purple), Locked (striped), and the four automatic NXTU posts.
- Reactions: high five, heart and check always shown with counts, plus a small emoji stand-in. Yours are outlined in purple. Toggle per persona. Polls take a vote (change it any time, percentages only). The ⋯ menu has Copy link, Hide and Report working (Report is simulated); everything else says it is a later build.
- Locked post: compares candy canes to the threshold live. Holding 3 opens it, dropping below locks it again. Nothing is spent and no balance changes.
- Seed data added to `src/mock/mockData.ts`: profiles, 4 groups (open, invite only, until a date, until a goal), 12 posts, 2 queued posts for the pill, starting reactions, 3 banners, 3 Up next events. All invented, canvas personas only.

**Decisions made while building (tell me if any is wrong)**

- `mockData.ts` had no posts, banners, reactions or groups, so I added them there per SPECS section 9. Nothing was invented outside that file's fictional personas.
- Colors follow SPECS section 2 tokens: page `#F6F5F1`, white cards. Mario's message said "white background"; the spec says an off-white page with white cards.
- Demo clock is fixed at December 3, 2026 13:45 UTC so the seed always reads the same.
- Reactions, votes, hidden posts and the newcomer card state live in memory per persona. They survive a persona switch, not a refresh. Reset demo clears them. Refresh persistence comes with the Firestore step.
- High five is a placeholder drawing until the real X-Team image exists.
- The "new posts" pill appears about 10 seconds after Home opens (two queued posts).
- Reply, Say thanks too, Take the challenge, Say hi, banner buttons, profiles and group pages show a one-line "later build" notice. No dead buttons. (Update, 0.6: Reply, Say thanks too, Take the challenge and the auto-post buttons now work. Banner buttons, profiles and group pages are still later builds.)
- `src/services/firebase.ts` now rejects an emulator fixture without posts and banners, so an old seeded emulator falls back to memory instead of crashing.

**Files changed:** `src/App.tsx`, `src/index.css`, `src/types.ts`, `src/mock/mockData.ts`, `src/services/firebase.ts`. **Added:** `src/services/feedLogic.ts`, `src/components/` (`icons`, `TopBar`, `Navigation`, `Banner`, `NewcomerCard`, `PostCard`, `Home`, `UpNext`, `DevBar`), `tests/home-feed.test.ts`.

**Checks actually performed (version 0.5)**

- `npm run build`: passed, zero TypeScript errors. Run on a clean Linux copy of the project in a scratch folder, because the installed `node_modules` are Mac binaries the sandbox shell can't run. Please run `npm run build` once on your Mac too.
- `npm run lint`: 0 warnings, 0 errors (same scratch copy).
- `npm test`: 13 passing (3 foundation, 10 new: newest-first order, every filter, group visibility including invite only, hidden posts, caught-up split, lock threshold without deduction, reaction counts, poll percentages, mentions and thanks summary, fictional seed).
- Browser, against your running dev server: phone 390 × 844 and desktop 1440 × 900 looked right, no horizontal overflow at 390. Candy canes 2 to 3 unlocked the locked post live ("Open. You hold 3 candy canes. Nothing was spent.") and the item count stayed put. Challenges filter showed only the challenge and hid the banner. High five toggled 14 to 13 and back. Newcomer role showed the card, Admin showed the banner dots, Member did not, Lucía does not see the invite-only book club post. No console errors from the app (only blocked emulator probes, which is the expected offline fallback).

**Not checked:** keyboard-only pass, screen reader behavior, the emulator path (Java still missing), refresh persistence, the pill and carousel on a real touch device, 768 px tablet width.

## Foundation verification (December 3, version 0.4)

- `npm run build`: passed, zero TypeScript errors.
- `npm run lint`: passed.
- `npm test`: 3 passing tests covering offline fallback and fixture isolation, emulator adapter contract, and non-spending lock/input boundaries.
- Java check: unavailable. Auth + Firestore end-to-end emulator startup and seed not yet verified.
- Compatible dependency audit fix applied. 18 upstream advisories remain (13 moderate, 5 high); no forced downgrade. Firebase CLI transitive superstatic declares Node 20/22/24 support. App build/tests passed on installed Node 26.14.0 / npm 11.21.3.
- `reference.md`, `PRD.md`, `SPECS.md` and all `docs/` files preserved byte-for-byte during installation.
- Browser verification: running app displayed in-memory fallback with Java absent; switched all four preview roles, changed candy canes from 2 to 3 (locked to open), and reset to Lucia with 1,550 coins / 2 canes / 4 tokens. Screenshots inspected at desktop and 390 × 844; no horizontal overflow or overlapping controls observed. Not a full accessibility or journey audit.

## Files added in version 0.4

`package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, scaffold lint configuration, `.gitignore`, `README.md`, `firebase.json`, `.firebaserc`, `firestore.rules`, `firestore.indexes.json`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/types.ts`, `src/mock/mockData.ts`, `src/services/firebase.ts`, `src/services/dataService.ts`, `scripts/seed-emulators.ts`, `tests/foundation.test.ts`. Dependencies installed in ignored `node_modules/`. STATUS updated.

## Outdated prototypes: do not copy

Two older prototypes exist. Both are **outdated**. Don't copy screens, flows, wording, data or code from them. PRD, SPECS and the canvas notes in `docs/reference/canvas-home-hub-2026-12-03.md` replace them.

| Prototype | Where | Why it's outdated |
| --- | --- | --- |
| March prototype (November 27 to 30, "whole March core", personas Lucía, Eugenia, Ana; also exported inside `NXTU-review.zip`) | https://claude.ai/artifact/PowB2cXqs9JFWQXuTxmfrT | Built around Ask/Answer, best answer, monthly thanks budgets, badges, the in-platform builder and the older navigation. |
| Explorations prototype | https://claude.ai/artifact/AzNhuhPZT2kem8rxFQugVQ | An earlier exploration; still uses the older navigation and structure. |

`docs/reference/prototype-reference-notes.md` describes the November one. Read it as history only.

## Confirmed decisions (December 3, 2026)

| Mario's # | ID | Decision |
| --- | --- | --- |
| 1 | D01 | Drop the in-platform Space builder from the prototype; use "Add a space" and plugged-in apps. |
| 2 | D02 | November review pack look: Anton, Space Mono, Inter; white background, black, rare purple. No black/teal. |
| 3 | D03 | The Vault is the demo store Space; XForest is the full-screen Space. |
| 4 | D04 | No AI features. Any future AI-like placeholder is labelled "simulated". |
| 5 | D05 | No best answer. Reactions: high five, heart, check, plus custom emoji. |
| 6 | D06 | Posts go live at once; admin edits show "last edited by"; review only for Spaces. |
| 7 | D09 | Reuse the canvas names (Lucía, Nadia, Rafa…); zero real user data. |
| 8 | D10 | Shipping address is manual and mocked; no live X-Team records. |
| 9 | D11 | Holding enough candy canes unlocks a locked post; nothing is spent. |
| 10 | D13 | Keep the "Every event in my Google Calendar" toggle, mocked. |
| 11 | D08 | GitHub: Mario creates a new private repository under his own account (TheGitMario) when ready for the PR. Repository name and branch are not chosen yet. |

Later, not needed for the prototype: D07 (production transition), D12 (GIF provider and stickers).

## What changed today

| Version | File | Change |
| --- | --- | --- |
| 0.2 | `PRD.md`, `SPECS.md` | Rewritten around the Home + Hub canvas (replacing Welcome + Questions + Builder). |
| 0.2 | `docs/reference/canvas-home-hub-2026-12-03.md` | New: every canvas note as text, plus the board index. |
| 0.3 | `reference.md` | Decision register now shows Mario's confirmed answers. Older prototype notes marked outdated. |
| 0.3 | `PRD.md` | Confirmed decisions folded in: Vault and XForest as the demo Spaces, no builder, no AI, locked posts don't spend, shipping typed by hand, calendar toggle, canvas names. |
| 0.3 | `SPECS.md` | Same decisions in the technical rules (locked posts, private details, Spaces, review). New **section 11, Demo content**: newcomer's 5 steps, items and starting balances, Vault items and copy, XForest copy, 13 trophies, Quick links and Hub Spaces, automatic posts and Slack teasers, Inbox rows. |
| 0.3 | `STATUS.md` | This update: confirmed decisions, outdated prototypes, remaining tasks. |
| | `.rwtest` | Deleted (empty test file created by mistake earlier). |

The November recreations in `docs/reference/` were not changed.

## Confirmed constraints

1. React, TypeScript and Firebase (emulators only for the prototype, project `demo-nxtu`).
2. Invented data only. Never import real member CSVs, exports or personal records.
3. X-Coins are earned only; no real money; no coin budgets.
4. No AI features.
5. Nothing is sent, published, deployed or submitted as a PR without Mario's go-ahead.

## Historical planning checklist (superseded by version 0.4 scope)

Decision:

1. **GitHub repository (D08): answered.** Nothing to decide now. Mario creates it when ready for the PR. Repository name and branch name are still to be picked then.

Design (on the canvas), or agree to build without them:

2. **Ledger screen.** Linked from Inbox, the items panel and the Vault, never drawn.
3. **Settings screen.** The Google Calendar toggle and notification choices.
4. **Admin pieces:** report queue, people and roles, a way to check the X-Coin economy, Vault team view of orders with masked details.
5. **Desktop versions** of profile, groups, calendar, trophies, Spaces (bars on/off), Inbox, search and the composer.
6. **Notifications outside NXTU:** what reaches Slack, email or the phone, beyond the optional Slack teasers.
7. **The Vault and XForest demo screens.** The canvas has a Vault sketch and an XForest sketch with placeholders; SPECS 11.3 and 11.4 now give their copy.

Review:

8. Mario reads SPECS section 11 (demo content) and the one new proposal in SPECS section 7: before a Space spends anyone's coins, NXTU shows its own confirm sheet.
9. A short "what we decided and what it costs" list for Cleo and the dev team.

Setup on Mario's Mac (when building is approved):

10. Install Node.js (LTS). A local plugin reported `npx` missing, which suggests it isn't installed.
11. Install the Firebase command-line tools and Java (the emulators need it).
12. Confirm Git or GitHub Desktop. Connect the repository from D08 only after Mario has created it and says go.

## Verification record (December 3, version 0.3)

- Read STATUS, reference, PRD and SPECS (0.2) before editing; edited them in place from those versions.
- Took the newcomer steps, automatic post wording, trophy names and Quick links from the canvas source file, not from memory.
- Checked that every relative link in the root documents points to a file that exists.
- Checked that PRD and SPECS state the same locked-post rule (holding enough opens it; nothing is spent).
- Checked that no document still describes the builder, AI features, best answer or black/teal as in scope.
- Deleted `.rwtest` after confirming it was empty. Nothing else was deleted.
- No application, browser, Firebase or accessibility checks were run: there is no application.

## Next step

**D41 (version 0.39): visual review of mobile navigation, scheduled management and account menu parity.** Checks and remaining prototype limits are recorded above. No approval or further build inferred from the historical backlog.

## Change log

| Date | Work | Approval scope |
| --- | --- | --- |
| 2026-12-03 | Created the documentation-only project and source recreations (version 0.1). | Folder and documentation authorized by Mario. |
| 2026-12-03 | Rewrote PRD and SPECS as version 0.2 from the Home + Hub canvas; updated reference and STATUS; added the canvas notes copy. | Markdown updates authorized by Mario. |
| 2026-12-03 | Version 0.3: recorded Mario's confirmed decisions, added demo content (SPECS section 11), marked the older prototypes outdated, deleted `.rwtest`. | Authorized by Mario. No code. |
| 2026-12-03 | Version 0.3 correction: D08 had been filed as open and waiting on the dev team. Mario's answer was that he creates the private repository (TheGitMario) when ready for the PR. Fixed in STATUS, reference, PRD. | Authorized by Mario. No code. |

| 2026-12-03 | Version 0.4: local application foundation, theme, emulator configuration, mock fixtures and dev preview controls. | Explicit current request authorizes scaffold only. No Git or deployment. |
| 2026-12-03 | Version 0.5: Home Feed + Navigation shell (S02), seed posts, feed logic and tests. | Explicit current request authorizes this one screen. No Git or deployment. |
| 2026-12-03 | Version 0.6: Thread Sheet (S04), Say thanks too, Take the challenge, automatic post buttons and in-memory replies and coins. | Explicit current request authorizes this one screen. No Git or deployment. |
| 2026-12-03 | Version 0.7: the + Post Composer (S05), scheduling, admin extras, any-item rewards, counters and tests. | Explicit current request authorizes this one screen. No Git or deployment. |

| 2026-12-03 | Version 0.8: Inbox + Profile, earned trophies/progress, private live Coin/Item Ledger; Mac tests/build and responsive verification. | Current explicit request authorizes these two connected screens. Ready for review, no design approval inferred. No Git or deployment. |

| 2026-12-03 | Version 0.9: Settings, default Dark Mode with Light Mode, semantic theme roles across existing screens, My profile in avatar menu, Mac verification. | Current explicit request authorizes this UI/spec update before People + Search. Ready for review. No Git or deployment. |

| 2026-12-03 | Version 0.10: supplied-mockup UI alignment, composer placement, header, rounded shapes and shared in-memory Up next RSVP. | Current explicit UI alignment request; ready for review, no approval inferred. No Git or deployment. |

| 2026-12-03 | Version 0.11: People + Search, live in-memory content results, Profile/tag/House connections, responsive and Mac verification. | Explicit current request authorizes only this step. Ready for review; Hub + Spaces next. No approval inferred, Git or deployment. |

| 2026-12-03 | Version 0.12: Hub + Spaces, safe mock Vault/XForest transactions, private fictional shipping/orders and Space Maker/Admin pending submissions; Mac tests/build and responsive checks. | Explicit request authorizes only this step. Ready for review; Groups + Calendar next. No design approval, Git or deployment. |

| 2026-12-03 | Version 0.13: Groups + Calendar, membership/lifecycle/manager tools, shared RSVP/event sheets and role-gated fictional event creation; Mac tests/build and responsive checks. | Explicit request authorizes only this step. Ready for review; Admin (including the Configurable Item Manager) next. No design approval or deployment inferred. |

| 2026-12-03 | Version 0.14: Admin dashboard, configurable Items/top-bar balances/any-item dev tester, audited balance corrections, active Home banner tools and simulated Space reviews; Mac tests/build and responsive checks. | Current explicit request authorizes only Admin. Ready for review; Visual Polish & Asset Pass next. No design approval, Git or deployment inferred. |

| 2026-12-03 | Version 0.15: manual composer, Thanks, rewards/milestones, submissions/social proof, Calendar/events, emoji, buddy and Profile refinements; SPECS + STATUS and Mac verification. | Explicit current request authorizes these refinements. Ready for review; Visual Polish & Asset Pass next. No design approval, Git, external delivery or deployment inferred. |

| 2026-12-03 | Version 0.16: three-banner carousel polish, local artwork picker/safe-zone guidance, source-art swaps, welcome card, 18 fictional profiles and Mac verification. | Explicit pass authorized; follow-up retains three-banner limit. Ready for review, no design approval, Git or deployment. |

| 2026-12-03 | Version 0.18: Visual Fidelity Pass A, exact tokens, tactile shell/feed/cards/items, retained manual revisions and Mac/browser verification. | Current explicit scope only. Ready for review; Visual Fidelity Pass B (Modals & Overlays) next. No design approval, Git or deployment. |

| 2026-12-04 | Version 0.19: Visual Fidelity Pass B, five overlay/composer areas, supplied original emoji, functional Add a reward sheet and Mac/browser verification. | Explicit current request only. Ready for review; Visual Fidelity Pass C (Hub, People, Inbox, Calendar, Profile, Groups & Spaces) next. No design approval, Git or deployment. |

| 2026-12-04 | Version 0.20: Visual Fidelity Pass C complete, five-second carousel, requested screen polish and Mac/browser verification. | Current explicit scope; ready for final review. No design approval, Git or deployment inferred. |

| 2026-12-05 | Version 0.39 (D41): Feed-only mobile floating +, icon-only tactile nav, five scheduled actions/private drafts, shared grouped account menus and Mac/browser verification. | Explicit current request authorizes implementation/checks only; ready for review, no visual approval, Git, deployment or external delivery inferred. |
