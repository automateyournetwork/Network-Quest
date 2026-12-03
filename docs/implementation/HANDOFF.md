# Network Quest implementation handoff

The owner authorized continuous Spec001 implementation, private staging and scoped reviewed GitHub work. The owner withdrew permission for public website release on November 29. All production routes, site assets, detail pages and arcade listings are held. Spec 001a and a later explicit release instruction must precede public activation. The owner identified `/arcade/network_quest/` as the intended future path. Existing protected staging keeps its current route. Preserve each original loop assignment and the 200-loop cap.

## Resume procedure

1. Read AGENTS.md, the constitution, SPEC.md/PLAN.md and the implementation skill.
   Prerequisite/checklist setup already passed (requirements16/16, remediation
   complete); repeat only when its inputs change.
2. Read [state.json](state.json), the current feature documents/task schedule and
   relevant recent loop notes. State is authoritative for counters and ownership.
   Use one fresh worker (`fork_turns: none`) per task iteration. Coordinator review
   is not another loop. Independent tasks may overlap only on verified inputs and
   disjoint files; explicit local scheduling exceptions are in tasks.md.
3. Keep genuine failures and partial attempts. Check a task only after verified
   completion. Source preparation and task counts never pass an aggregate gate.
4. Continue independent work while external capabilities remain unresolved. The
   blanket stop from loop014 was superseded by the owner's direction; see
   [execution-direction.md](execution-direction.md). Do not repeat unchanged
   external probes or ask for already-confirmed credentials/registration details.
5. Root owns tracking, staging, review, commits and pushes. Optional automatic Git
   hooks remain disabled. Workers do not change counters, publish or spawn workers.
6. Keep automated playback silent at the output layer. Use a muted test browser or a no-audio VM and preserve the owner's guest tab and foreground. Audio controls and captions can still be tested through the running application.

## Current position — 2026-12-03

**Spec001 is closed and tested for preproduction.** The owner can clear this run and start Spec 001a. All 168 preproduction tasks are accepted. T057 verified both real providers. T058 closed the world and save gate. T163 joined the owner’s November 29 review with the technical evidence. T168 verified the package, recovery evidence, rollback plan and protected staging. G0 through G6 passed in 188 of the 200 allowed logical loops. T169 and T170 are held until after Spec 001a and a later explicit public release instruction. [Task checklist](../../specs/001-physical-layer-underworld/tasks.md) · [Gate decisions](../evidence/spec001/gates.md) · [Release readiness](../evidence/spec001/release-readiness.md)

Both providers completed fresh deletion-purpose authentication. Each deletion returned a game confirmation and produced a distinct completed operation receipt. After the Google deletion the original GitHub Workshop save survived byte for byte at revision 4. After the GitHub deletion the protected store contained zero game accounts, identities and slots. Both deletion markers and their receipts remained. [Provider evidence](../evidence/spec001/real-providers.md#execution-record)

The extended provider matrix records 23 observed passes, two cross-device restores accepted by the owner as unverified assumptions, and three supplemental observations still unverified. The latter are explicit GitHub consent refusal and the uninterrupted post-expiry return for each provider. Both real window cancellations and both expired Saves met the product criteria. The original notebooks survived cancellation and expiry, the game offered sign-in, and fresh sign-ins restored the original slots. [Acceptance matrix](../evidence/spec001/acceptance-matrix.md#one-slot-regression)

The coordinator sent the requested readiness notice to the owner on December 3 after verifying all 168 preproduction tasks.

<!-- current public checkpoint -->
Latest reviewed GitHub checkpoint: `28909067980bd0465544e6cc0700950f3a99c025`. All 168 preproduction tasks and gates G0 through G6 passed. Both native staging game deletions have distinct, independently verified receipts. The owner received the readiness notice for Spec 001a. Public activation and G7 remain held.
<!-- end current public checkpoint -->

### December 2 and 3 test history

The owner signed into GitHub in the second test browser. At 10:44 Toronto time it restored the original Workshop slot, inspection kit and Photon clue. An independent read of staging verified both original accounts, both saved payloads at revision 4 and four acknowledged writes per account. The first December 2 idle trials then lost both original game windows before Save. Both providers returned fresh sign-in confirmations in a second pair of windows. Those windows also disappeared before a new interval could start. The dedicated browsers then reached both official sign-in forms. Google asked for an identifier and GitHub showed a password field. At 11:07 Toronto time both trials were waiting for an interactive sign-in, with neither two-hour interval running. On the isolated Mac test desktop, Safari opened the protected game and followed its Save button to the official Google Accounts sign-in screen. The coordinator sent the owner the local desktop launcher. The original game remains open for the return. Neither new two-hour interval had started at this handoff.

On December 3 the owner completed Google sign-in on the test desktop. The previous day’s callback reached staging at 09:12 Toronto time and returned HTTP 400. Loop 186 started a fresh request from the original game, and Google returned without asking the owner to sign in again. At 09:15 the game loaded the original revision-4 Arrival Lift save and verified its notebook entry, empty inventory and absence of the Photon clue. The worker reopened the unsaved edit with autosave off and started the two-hour interval at 09:18 Toronto time. Its first eligible Save is at 11:18:14. A separate Safari Private Browsing window opened for GitHub. At 09:20 the coordinator handed the owner the official GitHub sign-in screen.

At 09:39 Toronto time the regular Mac session was locked. Loop 186 retained the previously authenticated GitHub test profile for the final game-account operation. The coordinator asked the owner to unlock the Mac.

The optional interval stopped before Save. After the normal Mac unlock, the game restored the original GitHub Workshop slot and confirmed its deletion at 16:29:45 UTC.

### Earlier checkpoints from November 29 and 30

At 20:01 Toronto time on November 29, both two-hour quiet intervals had elapsed. Each local monitor continued to identify its original window and tab. The Mac was locked, so both one-shot checks were waiting for a normal unlock before pressing Save. The owner was notified. At 23:35 Toronto time, the Google monitor missed one reading and recognized the original window and tab eight seconds later. Both monitors were again waiting for unlock. [Provider evidence](../evidence/spec001/real-providers.md#execution-record)

On November 30 the Mac unlocked. The coordinator and loop 186 verified the original in-memory documents. Both games asked for sign-in after Save, at 10:49 Toronto time for Google and 10:50 for GitHub. The retained guest notes survived. The original games have not yet confirmed a fresh provider session. At 10:52 a separate read-only host check verified both original accounts, revision-4 slots and all eight save receipts. Neither expired Save committed a new revision. The HTTPS access log showed that both save reads passed the staging HTTP Basic gate. Three following session reads returned 401 without a Basic-authenticated user. No provider start or callback reached the protected route in that window. At 10:58 a separate, correctly gated guest session read returned 200 JSON. Loop 186 is restoring the staging gate in the original browser profiles before continuing normal sign-in and save recovery.

**188 loops started; 164/170 tasks accepted; no production activation.** Twelve loops remain available. Seventeen tasks closed on November 29 under their original assignments. These cover the eight audio production tasks, integrated media, technical and beginner reviews, refinement findings, provider-registration and hosting audits, the G0 feasibility decision, recovery policy and protected staging. The owner accepted all human reviews, including the whole episode. T163 still requires its upstream technical gates. [Owner decision](../evidence/spec001/owner-disposition-2026-11-29.md) · [Current checklist](../../specs/001-physical-layer-underworld/tasks.md)

All 4,411 executable domain cases passed at two workers. The complete run also passed all 198 registered browser cases and 926 PHP tests with 19,918 assertions. The independent G2 run passed 548 client tests, 207 PHP tests and 41 native Firefox cases, including all three endings. All 32 current browser and viewport cells passed full twelve-room journeys on the same client, including Safari 26 and 27 in separate no-audio Mac guests. [Current browser evidence](../evidence/spec001/browser-matrix.md) · [World and save assessment](loops/187-T058.md)

The earlier verb-target rehearsal archive is 67,775,959 bytes, SHA-256 `3f51ddf808da4b02311ce311c1a6e4f59c82ff5df3ad025415f7dbe033c8616b`. Its 39,163 payload checksums, 42 first-party service and contract files, 20 locked dependencies and 2,067 sources verified. The game passed 92 local HTTPS checks and direct travel in muted Chromium. T169 and T170 have no assigned loop. Both require Spec 001a and fresh explicit release direction from the owner. [Release and rollback handoff](../evidence/spec001/release-readiness.md) · [Host staging](../evidence/spec001/staging.md)

The protected host verified all 39,163 payload checksums in the earlier rehearsal. The current package and retention evidence appear below. The remaining host checks cover real single-device provider journeys and their saved slots. [Host](../evidence/spec001/host.md) · [Real provider session](../evidence/spec001/real-providers.md) · [Release readiness](../evidence/spec001/release-readiness.md)

November 29 GoDaddy recovery verified a 15-second scheduled recovery point and 8.88-second restore through an authenticated read using independent Mac-held test keys and archives. The original crontab was restored and verified. The stage verified a Secure, HttpOnly, no-store guest session and separate synthetic saved slots. T165 subsequently accepted the retention policy. The native provider and transport checks are in progress. [Hosted recovery](../evidence/spec001/host-recovery.md) · [Provider console checks](../evidence/spec001/provider-preflight.md)

The protected GoDaddy game passed 83 HTTP checks, an ordinary browser trip from the Arrival Lift to the Workshop, and rollback with both acknowledged saves intact. A separate 20-session sample made 152 requests and acknowledged all 24 mixed-workload saves at 463.44 ms p95. The website handoff adds one game detail and changes one catalog page. Production remains unlisted. [Hosted game](../evidence/spec001/staging.md) · [Release handoff](../evidence/spec001/release-readiness.md)

T004 passed under its original assignment after separate real production and staging registrations were verified for both providers. Both Web clients and both GitHub apps have their exact callbacks, with the expected least-privilege controls. Protected staging now uses both genuine registrations. The first four of 28 provider checks passed before account selection. Closing sign-in and blocking the popup preserved the guest for both providers. The explicit separate-tab fallback also reached each signed-out provider after a per-site browser change. The owner has designated the Mac identities for the remaining actual single-device save, isolation and reauthentication checks. The cross-device restore outcome for each provider is owner-assumed. [Registration evidence](../evidence/spec001/provider-preflight.md#t004-accepted-on-november-29) · [Provider matrix](../evidence/spec001/real-providers.md)

G0 and G1 passed after the authenticated hosting dashboard verified the current one-day backup plan and actual account resource limits, and a read-only job inventory confirmed the existing website backup uses public paths. The original guest and packet slice already passed all local criteria. G2 awaits the remaining single-device provider and account checks. [Current gates](../evidence/spec001/gates.md) · [Host observations](../evidence/spec001/host.md)

T165 passed at its original loop 180. Seven operator tests and a two-machine hosted drill verified the original 24-hour case deadline, expiry, deletion replay and cleanup. The release and backup policy are in public source `869423f1a57ff4c8c7c13c7dcb7b8c16c00a31c4`. Two independent builds reproduced the 67,784,478-byte archive, SHA-256 `435c0fea635986fac0de0ce90bd2e769e5b7d5be9f7be4e9967f96aaf4dfd892`. All 39,164 payload checksums, 38,708 private service files and 424 media files verified. The updated client passed all 198 registered browser cases, including the eleven account Settings cases. [Recovery](../evidence/spec001/host-recovery-policy.json) · [Package](../evidence/spec001/recovery-policy-package.json)

The November 29 owner decision accepts the two cross-device restore outcomes as unverified assumptions and suspends all live website work. The provider ledger tracks observed results separately from these two assumptions. T169 and the public-only parts of T170 stay held through Spec 001a and require fresh release direction. [Owner direction](../evidence/spec001/owner-direction-preproduction-2026-11-29.md)

The revised protected stage accepted a fresh guest and kept an existing guest interactive across the atomic exchange. Both release archives passed every checksum on the private host. The configured stage uses the reviewed retention policy and preserved its session, game database and external deletion ledger. The production site, live assets and arcade listing remained untouched. [Staging evidence](../evidence/spec001/staging.md)

At 23:36 Toronto time on November 29, 106.12 hours had elapsed since kickoff. Active time was approximately 40.22 hours after merging overlapping intervals. The run recorded 3,405,414,948 tokens including cached input. [Usage snapshot](state.json)

The owner designated the existing Mac Google and GitHub identities for the protected single-device run. The real-provider staging database held zero accounts and zero slots at 16:40:47 UTC before the operator's first sign-in. Only new disposable game data from this run may be overwritten or deleted. The operator uses the normal browser controls. Worker 186 records UI outcomes and worker 184 corroborates first-party persistence without copying sessions. The private readiness target is 168 of 168 preproduction tasks. T169 and the public-only T170 work stay held.

Both designated providers returned a grant to the registered protected callback. The original query parser rejected the issuer field before either exchange. An independent hosted check found that the production HTTP handler also rejected its protocol settings before sending a request. The 16:53:11 UTC checkpoint still held zero accounts and slots for both. Loop 188 corrected both defects and passed 941 service tests. The protected stage then authenticated Google and saved the expected Arrival Lift adventure at revision 1. The first receipt and read-only slot check match the run’s empty baseline. [Provider record](../evidence/spec001/real-providers.md)

Google’s first Continue exposed a host-compressed revision tag. The game API now preserves the tag across normal encodings, conditional writes and preference updates. The 863e570 protected package passed all 39,164 checksums on the host. The two designated providers saved distinct revision-1 adventures. Fresh authenticated title tabs restored both adventures. Both providers passed real stale-write conflicts and reviewed replacement. Both original adventures now have distinct, corroborated revision-4 slots. Both switches in the regular profile and both dirty logout/return journeys passed. Full browser-quit and the remaining account checks are in progress. [Staging verification](../evidence/spec001/staging.md) · [Candidate packages](../evidence/spec001/provider-correction-package.json)

T167 passed its own same-host staging and provider/save smoke criteria. Both real providers saved and restored separate adventures. The original rollback and final protected-only rehearsal preserved the neighboring site controls. The public arcade index grew by 44 bytes between sampled windows for an unverified reason. Its bytes stayed identical through the final rehearsal, including all 31 arcade links and 33 first-party asset references. Network Quest remained unlisted. Four preproduction tasks remain: T057, T058, T163 and T168. T169 and the public T170 checks stay held. [Staging decision](../evidence/spec001/staging.md)

The GitHub Workshop session began its idle interval at 17:49:47.951 UTC with a deliberate local edit and autosave off. At 19:49:58 UTC the scheduled check ran. The original browser control could not identify the pinned game tab, and the runner stopped before pressing Save. Both operators confirmed that the Mac was locked and Chrome was running with no accessible windows. After unlock the same Chrome process still exposed no windows. Its recovery stopped at 20:43:04 UTC before any Save. Worker 186 opened a new ordinary Chrome window, signed in with the designated GitHub account and confirmed revision 4, the Workshop, H-kit, the inspection kit and Photon evidence. The new session retained an unsaved local edit and autosave was off. Its idle interval began at 20:55:34.545832 UTC and ended at 22:55:46 UTC. The Mac was unlocked and the pinned tab could not be found. The game received no Save. In a new task window the operator restored GitHub’s original revision-4 Workshop, inspected the note, kit and Photon clue, and verified autosave off. With the window minimized, the controls still showed the intended unsaved note and GitHub identity. This third interval began at 23:00:52 UTC and reaches its first Save at 01:01:04.578014 UTC on November 30. The original window and tab have a local monitor. [Provider ledger](../evidence/spec001/real-providers.md)

Ordinary Safari authenticated Google, restored the original revision-4 Arrival Lift game and held an unsaved note with autosave off. The 20:12:19 UTC check stopped before pressing Save. The Mac was locked and two process checks found no Safari main process. After unlock, Safari was still absent. A new ordinary Safari process opened the game as Guest. The same Google account signed in and title Continue restored the original revision-4 note, empty inventory and empty evidence list. The 20:49 UTC read-only host record corroborated both original accounts and all four receipts for each. The Google full-browser return passed. The Google result was the sixteenth observed pass. A fresh Google idle interval began at 20:48:49.599499 UTC, with a deliberately unsaved note and confirmed autosave off. At 22:49:02 UTC the scheduled check stopped before Save. The Mac was unlocked and the original Safari process was running. Safari and System Events each reported zero windows. In dedicated Chrome, loop 186 restored the original Google slot and verified the unsaved note and Save control in the minimized window. This third interval began at 22:53:41 UTC. Its first Save is due at 00:53:53.585915 UTC on November 30. A local monitor checks its exact window and tab every 30 seconds. [Real provider evidence](../evidence/spec001/real-providers.md)

The operator authenticated GitHub in a separate test browser. After a full quit and verified process exit, the relaunched game opened as Guest. A repeated blocked-popup fallback returned to the same retained Workshop document with the unsaved H-fallback note, kit and Photon evidence. Title Continue then loaded the existing H-kit slot at revision 4. The two runs issued no save writes. Both the GitHub separate-tab return and the full-browser return passed. In a separate ordinary test profile, the game restored Google’s Arrival Lift after logging out from GitHub, then restored GitHub’s Workshop after logging out from Google. Each slot had its own note and inventory at revision 4. Google’s real blocked-popup fallback then returned to its original browser document. Canceling the slot review preserved the unsaved G-fallback note and empty inventory and evidence. The dedicated profile’s popup setting returned to its original default. Twenty-one of 28 provider observations passed, two are owner-assumed and five remain. These are Google and GitHub idle recovery, purpose-specific deletion for each game account, and GitHub refusal. The owner has been asked once whether an existing identity without a prior staging grant is available for the refusal-only test. [Provider observations](../evidence/spec001/real-providers.md)

The owner requested a direct notice in the original conversation when the run can be cleared. Send **Ready for Spec 001a** after T057, T058, T163 and T168 pass, all 168 preproduction tasks are checked, and staging has no remaining preproduction work. Record delivery in the state ledger. Until then, report any indispensable owner action. The public release and its smoke checks remain held for later direction.

### Earlier implementation checkpoints

All twelve rooms passed their local technical checks and reached the remote at `59768bf788f9c8609b8687235ca21a2b7942f871`. The coordinator repeated eight ordinary Firefox journeys covering every room, including the three Rift endings. The combined run passed 4,350 executable tests across 117 suites. The inventory covers 396 primary records, two alternate renditions and 471 observed uses. The media audit subsequently observed all fifteen conditional uses. [Twelve-room verification](../evidence/spec001/final-rooms/twelve-room-join.json)

The verified browser, clean-build and episode evidence reached GitHub at `08b2381fb77ee87cbde64c714dcc8e5a9df23312`. The independent Firefox episode suite reached all three endings and migrated the prior balcony save. The coordinator repeated all four native cases and independently verified the 32 browser receipts against the 442-file distribution. The wider regression run subsequently exposed a room 3 Chromium touch issue. Review also found that room 6 needed a clearer distinction between the measured optical path and the proposed remedy. [Browser matrix](../evidence/spec001/browser-matrix.md) · [Independent build](../evidence/spec001/independent-build.md) · [Integrated episode](../evidence/spec001/US8.md)

T159 completed the local integrated regression. All 197 registered browser cases have successful executions across the 196-case full-sweep result and focused reruns. All 4,390 executable domain checks, 911 PHP checks and 33 supplemental native service checks passed. Release-mode media verification retains six findings; 109 active recordings await human listening. [All AC and SAVE rows](../evidence/spec001/acceptance-matrix.md) · [Whole-episode owner review](../evidence/spec001/owner-review.md)

The complete corrected client reproduced from public Git. All 32 browser and viewport cells then passed. A Firefox 161 first-room timeout at 768 × 900 was recorded with both successful repeats. [Browser receipts](../evidence/spec001/browser-matrix/refinements/release-summary.json)

Nine isolated recovery and rollback drills passed. The prior public application read the acknowledged save and committed the next revision against the same database. The coordinator independently ran 92 combined recovery, application, schema and access tests with 3,604 passing assertions. The local disaster recovery measurements are recorded by fixture size. Longest actual backup retention, independent ledger continuity and real-host recovery still require evidence. The 20-session service run exposed an intermittent migration-table read conflict. The bounded read-only retry passed three consecutive 260-request trials. [Recovery drills](../evidence/spec001/recovery-drill.md) · [Operational instructions](../operations.md) · [Load trials](../evidence/spec001/regression/service-trials.json)

The room 3 picker and the two diagnostic refinements now pass on the same 442-file client. Two builds matched the revised SHA-256 `354fd20c49a2bceff3b0da7f2b864de9b68e9e6d46a203e87897c1d596a4e831`. The coordinator independently verified all three endings, the legacy save and both independent repair routes. The revised Chromium and Firefox picker tests also passed. Broader regression, human review and host acceptance continue. [Revised build and retests](../evidence/spec001/refinements.md)

The joined candidate reached GitHub at `ae8472469b5f7d98e939ccb5471b03893630993a`. All 442 production files matched an independent build. The portable test runtime passed 910 PHP tests and 19,175 assertions, all 4,390 domain cases passed, and all 203 dependency notices matched. The contributor index pins 2,067 files and 2,024,142,069 bytes at the immutable integrated media revision. T157 finished the fresh anonymous checkout, verified every indexed source and reproduced all 442 production files. [Contributor instructions](../../README.md) · [Source retrieval](../source-retrieval.md)

The release candidate now passes the three previously failing local performance checks. All 12 title activations reached the Arrival Lift, eight real Echo Cavern walks exceeded 119 position updates per second and all 780 requests across three 20-session service trials validated. Credits cover the 398 media renditions and runtime dependencies. The native browser matrix completed 32 full guest runs across eight browser distributions and four viewport sizes. Real-provider, listening and human release checks remain open. [Performance retest](../evidence/spec001/performance.md) · [Credits verification](loops/173-T156.md)

The accessibility and performance checkpoint reached GitHub at `ec8c33becbcb52ba6560fcf10cbbf3b50663dbe1`. All twelve rooms and three endings passed 73 automated accessibility audits, with 105 uncertain contrast readings checked against rendered pixels. The independent build matched the browser matrix across all 440 public files. The domain rerun passed 4,390 executable cases. T155 owns three measured regressions involving simultaneous saves, active Echo Cavern walking and the New Adventure button moving during a pointer press. [Whole-episode access](../evidence/spec001/US5.md) · [Performance evidence](../evidence/spec001/performance.md)

The November 28 resumption recovered the same three interrupted workers. T148 passed all eighteen Firefox settings and focus cases, T149 verified the complete Clockworks and Iron Threshold toolbars across desktop, touch and true full-page zoom, and T150 passed ten recovery cases. The held room download now exposes recovery within twelve seconds. The three tasks closed under their original loop numbers. [Settings](loops/165-T148.md) · [Responsive layout](loops/166-T149.md) · [Recovery](loops/167-T150.md)

Settings, responsive controls and media recovery reached GitHub at `96aebe4701944f02b27f06434d529ddf1a4fb746`. Independent verification passed 4,389 executable domain cases across 121 suites, retained 360 earlier TODOs, and passed six native settings/layout and ten native recovery checks on the frozen sources.

The integrated media audit verified all visual quantities. It counted 25 character models, 150 props including 103 interactive or evidence props, 36 scene layers, 25 portraits and 24 illustrations. All 120 active audio renditions have observed uses. Eight voices and three effects have applicable human approval. Listening on speakers and headphones for the other 109 recordings and their mixes is still required for AC10 and G5. [Media audit](../evidence/spec001/media-audit.md) · [Owner review packet](../evidence/spec001/media-audit/review.html)

The integrated media checkpoint reached GitHub at `33db08b7ba26cdcbcac5460229f8cf484c7db5e8`. All 699 reviewed paths matched the independently tested tree. Content checks, the production build and 4,381 executable tests across 120 suites passed, with 360 earlier TODOs recorded. The audit covered 69 operated props and all fifteen conditional uses. G5 remains partial pending listening.

Normal Continue and Restore can now read the hypothetical 0.9.1 slot, explain either moved position and retain the original bytes until an eligible save. The signed-in tests exercised both manual and opted-in automatic revision 7 to 8 writes. The independent seven-journey Firefox suite passed AC13 and SAVE11 against a disposable local account service. It checked complete restored adventures, interrupted reads, opaque newer records and a two-tab conflict through receipt replay. [Compatibility evidence](../evidence/spec001/migrations.md)

The independent save and keyboard checkpoint reached GitHub at `c04af0838288c723ed98be3987d350ad2933894d`. The pinned domain suite passed 4,387 cases across 121 suites, with 360 earlier TODOs. Five new keyboard journeys passed in a second checkout. The 13-case accessibility and recovery suite passed eleven cases, including all three guest endings. A held room download and the Firefox full-page accessibility audit remain open for T150 and T152. [Keyboard evidence](loops/164-T147.md) · [Recovery baseline](loops/162-T146.md)

The one-slot migration fixtures now preserve two independently specified prior adventures across safe relocation, retained histories and later conditional saving. The seven new fixture checks, 22 original migration cases and eight PHP comparisons passed. [Migration fixtures](loops/159-T142.md)

Source retrieval and the prior-save fixtures reached the remote at `eff5a5586dd49ca001d7242efa769349030714ab`. The public twelve-room source pin supplied all 2,063 indexed files, including 929 distinct declared sources, for an exact total of 2,022,916,002 bytes. A second verifier checked every digest, 179 Blender files and 110 native Audacity projects. [Public retrieval evidence](../evidence/spec001/source-retrieval.md)

The first six finished rooms reached the remote at `4d9ec809330fd804badff4796de0df7e1f402e82`. [Six-room checkpoint](../evidence/spec001/final-rooms/first-six-join.json)

The room-mode checkpoint reached the remote at `3646ad9c3294b2994469ad7f8bbd6c9ecdc181b8`. The [independent room-mode check](../evidence/spec001/presentation/modes-join.json) verified the Copper Warrens in Firefox and Chromium and the Echo Cavern over local HTTPS. All 4,340 executable domain tests passed.

The [canonical media inventory](../evidence/spec001/media-consolidation/verification.json) reached the remote at `a3bcedd3102a38fd84c0ab89b37681a51926fd03`. It reconciles 380 allocated identities and R01 architecture, preserves two alternate renditions and every previous live use, and checks 1,323 distinct source/export paths. The full domain suite passed 4,339 executable tests and retains 360 TODOs.

All sixty voice lines reached the remote branch at `cc8aeca36e9038772b19de896b1a0f642c3d1f30` with verified native projects, masters, browser exports and captions. Fifty-two new takes await owner listening. The consolidated [listening index](../evidence/spec001/audio-production/listening.md) includes all eight production packets.

Twelve room ambience beds, forty effects and their [listening packets](../evidence/spec001/audio-production/listening.md)
reached GitHub at `05537c5c476fc0964c24b7373ea6264f4a3a796c`. The
[streaming inventory check](../evidence/spec001/audio-production/inventory-scale.json)
verified 1.68 GB of unique sources and exports using 247 MB peak memory. The
full domain run passed 4,337 executable tests with four workers and retained 360 TODOs.
All 24 instructional illustrations and the two earned quest rewards reached the remote
feature branch at `232325c58d7358dc92af9d0cf9149dc575e4d383`. The final local HTTPS
journey used normal controls and retained all rewards through Retry, E03 Continue and one-slot restore.
Eight full music cues and their listening packets reached the remote feature branch at
`321d1d5879e83442db3485112acf9c4a854c0b1f`. Actual human speaker and headphone
review remains open for T124/T125. The compendium checkpoint for all 25 discovered
portraits was `462129824acd676afb9e1cfae35fbe9a1857aff0`.
The guest journey decoded and checked each portrait’s caption. The domain rerun passed
4,330 executable tests with four workers, with 360 existing TODOs. The first full run
hit the five-second inventory test timeout under contention. All 36 room layers are in
`125c509af128e7865dd396a71ae64e6c7ec08479`, following the
150-prop checkpoint `c358e126` and the character checkpoint `a5eb891`. The
Photon checkpoint was `284394d` and the T106 layout freeze was `d7dc4a1`. The preceding checkpoint `e6362f6b27ef3daa0166468d2e56733fa08c9aa6`
(accepted T105 and isolated T106 preparation) was
pushed/remoteverified:74reviewedpaths/3430847bytes, exactstage/blob/private/authored
whitespacePASS and22rawfindingspreserved. T104 is accepted for local gameplay. Both normal-config native
journeys passed3.1min;32canonical files/255published inputs/4test overlays matched.
Final all-seven packet49owned/254published/120assertion refs matched. Exact140
original inputs stay unchanged:129mapped/6timingN/A/4T105rows/1media-animationpartial.
Historical canonical files are archived exactly; current tests use unique ignored
reports and actual current source/build. See US7.md and companion root review.

All five Astra reviews are root-reviewed/promoted where applicable. Q05 current
476tests/11suites/check/buildPASS; generated policy semantics unchanged. Earlier
broadclient4246distinct accounted andfullPHP909/19167 remain scoped historical
checks, not reruns after every bounded UI/diagnostic delta.

Fresh123/T105 passed three independent copper/fiber/radio native routes on8b66902
plus test overlays: copper100mE01/fiber9dBE01/radio20dBE02, no recruits/active allies,
each8required objectives/8rooms (union12), one-slot exact reload. Original42physical/
52route reconciliation plus four no-recruit T092 rows is accepted:98mappedrows,
704fieldgroups/71references verified,4native/21scoped/73adapted,not98literalpasses.
734focused/30overlappingaffected/check/buildPASS; productionunchanged. Same122
completed the canonical layout freeze:13final files/16original artifacts matched;
root independently confirmed identical numerical/semantic room data, exactrosters
and380single-owner allocations. T106 is accepted; no produced or accepted media is inferred.

The coordinator and loops 124–126 stopped at 17:46 UTC when the previous
workspace exhausted its credits. On the owner's request a new coordinator
resumed all three assignments in the shared checkout. All three replacement
workers were observed running by 20:41 UTC. They retain the original loop IDs.

Loops 124/T107, 125/T108 and 126/T109 are accepted. The three batches
produced 23 distinct native characters and 54 animated clips. See the
[joined review](../evidence/spec001/character-production/resumed-wave/review.md)
for the Blender and browser results, full inventory comparison, and open room
placement findings. The retained [Photon inspection gesture](../evidence/spec001/character-production/photon-inspection/review.md)
also passed native/browser comparison. Final placement and media quota acceptance
follow in the finished rooms. Preserve owner previews 63366 and 54594.

Loop 127/T110: Verified the ten retained Arrival Lift records and ten new Workshop models in Blender and Firefox. [Verification](loops/127-T110.md).

Loop 129/T112: Verified twenty optical props, including the profile-specific receiver limits and budget labels. T137 owns the room-camera clearance findings. [Verification](loops/129-T112.md).

Loop 128/T111: Verified twenty copper and serial diagnostic props in source and browser views, including the corrected patch panel and maintenance lettering. T136 owns their final mounts. [Verification](loops/128-T111.md).

The R01–R06 prop checkpoint reached GitHub at `a1c766c`. Its [coordinator review](../evidence/spec001/prop-production/join-t110-t112/review.md) covers the exact rosters, fifty new models, and ten retained R01 props.

Loop 130/T113: Verified twenty radio and observatory props, including the antenna elements and separate signal, noise and SNR markings. T138 owns final room placement. [Verification](loops/130-T113.md).

Loop 131/T114: Verified twenty Market and Clockworks props. T139 owns the observed cage, counter and timing wheel occlusion with characters present. [Verification](loops/131-T114.md).

Loop 132/T115: Verified twenty Rift and Threshold props and the corrected metre plaques. Staging with residents identifies occluded portions for T140. [Verification](loops/132-T115.md).

Loop 133/T116: Verified thirty shared tools and fixtures and their trial mounts. Eight small props need accessible close inspection when integrated. [Verification](loops/133-T116.md).

GitHub checkpoint `c358e12` contains native production and export evidence for the full 150-prop roster. [Full production review](../evidence/spec001/prop-production/join-t113-t116/review.md).

Loop 134/T117: Verified twelve room layers for R01–R04, including the retained R01 records and actual OpenAI originals for the three new environments. [Verification](loops/134-T117.md).

Loop 135/T118: Verified twelve registered image layers for R05–R08, original generator bytes, alpha clearance and camera evidence. T137 owns the R06 filter-door/exit conflict. [Verification](loops/135-T118.md).

Loop 136/T119: All twelve R09–R12 layers passed the source, alpha, camera and registered cast reviews. [Verification](loops/136-T119.md).

Loop 137/T120: Thirteen CH01–CH13 portrait bindings were reached and decoded in their own discovered compendium entries. [Verification](loops/137-T120.md).

Loop 138/T121: All twelve CH14–CH25 discoveries decoded their own portrait, and the paired Twins retained accessible text when loading failed. [Verification](loops/138-T121.md).

Loop 141/T124: Four full cues have native masters, verified loops and transitions. Awaiting actual ordinary-speaker and headphone listening to the sealed T124 packet. [Verification](loops/141-T124.md).

Loop 142/T125: Four additional native cues and the one-shot epilogue passed browser verification. Awaiting human listening on both device types. [Verification](loops/142-T125.md).

Loop 139/T122: Twelve illustrated guides passed their in-context Firefox checks, including the earned serial strip and accessible decode failure. [Verification](loops/139-T122.md).

Loop 140/T123: Twelve distinct instructional images passed fourteen native placements, with the power-audit ledger reused in the Workshop. [Verification](loops/140-T123.md).

Loop 108/T096: The earned R04 serial illustration now opens after correct delivery; practice, incorrect input and withdrawal leave the reward hidden. [Verification](loops/108-T096.md).

Loop 110/T097: The earned 3 W-shortfall ledger now appears on the Workshop wall, with its text equivalent, without granting required progress. [Verification](loops/110-T097.md).

The final reward joins for loops 108 and 110 are recorded in the [all-seven journey and Workshop review](../evidence/spec001/image-production/illustration-join/rewards.md).

Loop 143/T126: Twelve distinct two-track ambience beds passed native, browser and inventory checks. Owner speaker and headphone listening remains open. [Verification](loops/143-T126.md).

Loop 144/T127: Twenty verified effects and the spoken comparison are ready. The eighteen new effects need actual listening; the two unchanged audition approvals are preserved. [Verification](loops/144-T127.md).

Loop 145/T128: All twenty effects and room contexts passed browser and source checks. Nineteen new solo recordings and the mixes await hearing on both output types. [Verification](loops/145-T128.md).

Loop 147/T130: Twenty exact lines passed caption, native and browser checks. Eighteen new lines await listening on speakers and headphones; 025 and 035 retain their recorded approvals. [Verification](loops/147-T130.md).

Loop 146/T129: All twenty scripts have verified native sources, exports and browser playback. Seventeen new takes await two-output owner listening. [Verification](loops/146-T129.md).

Loop 148/T131: All twenty Photon and Hermit lines passed native and browser verification. Seventeen new recordings await two-output human review. [Verification](loops/148-T131.md).

Loop 149/T132: All 380 allocated media identities and the R01 architecture are reconciled. Every historical live use and both alternate renditions are preserved. Inventory and 4,339 full domain tests passed. [Verification](loops/149-T132.md).

Loop 151/T134: The normal Echo Cavern guest room played all three Blender-derived character atlases. Its 98 source frames, four sheets, three layer registrations and all sixteen interaction coordinates were verified. Final native room staging remains T136. [Verification](loops/151-T134.md).

Loop 150/T133: Registered hybrid scenes passed normal Copper Warrens guest play in Chromium and Firefox, including all 21 bindings, touch and keyboard selection, low detail and recovery. The alternate Photon Gardens probe is reserved for T137 final integration. [Verification](loops/150-T133.md).

Loop 152/T135: Arrival Lift and Workshop passed scoped native composition and normal guest checks. All six destinations work at either viewport, all 15 registered markers agree within 0.296 pixels, 14 signed-in/guest regressions pass, and 15 conditional uses remain open for release. [Verification](loops/152-T135.md).

Loop 153/T136: Copper Warrens and Echo Cavern have reopened native compositions. The ordinary guest tour exercised all nine recruits, ten contextual cues and the actual unlocked Rift exit. All 56 registered room bindings and 152 scoped tests passed. [Verification](loops/153-T136.md).

Loop 154/T137: Photon Gardens and Prism Vault passed normal guest verification, incorporating 39 registered visual exports, 21 contextual cues, all 14 eligible party placements, real context loss recovery and the conditional Rift exit. No conditional registration was left unobserved in this room pair. [Verification](loops/154-T137.md).

Loop 155/T138: The Skywell and Storm Observatory passed native source review and an independent normal guest repeat. All 61 exact uses and 17 travelling companion placements were observed, with seven playable cues and zero inventory issues. [Verification](loops/155-T138.md).

Loop 157/T140: Three independent ordinary guest routes exercised the Rift, the Threshold and the three earned murals. All 25 contextual recordings, 17 room/party uses, the five exits and three local synthetic-account recovery cases have passing evidence. [Verification](loops/157-T140.md).

Loop 156/T139: Shell Market and Clockworks passed the combined twelve-room guest repeat. Eleven close-ups retained keyboard focus and released their canvases, and all twenty contextual cues and fifteen party placements were observed. [Verification](loops/156-T139.md).

Loop 159/T142: Two independently specified prior saves, four typed renames and two safe relocations passed 29 focused tests and eight PHP comparisons. Future-door and newer opaque cases preserve the one-slot contract. [Verification](loops/159-T142.md).

Loop 160/T145: A clean anonymous checkout retrieved and hashed 2,063 public source and supporting files, including 179 Blender files and 110 Audacity projects. Nineteen targeted CLI cases passed. [Verification](loops/160-T145.md).

Loop 161/T143: Normal Continue and Restore migrated historical saves in memory, explained either relocation, and preserved original slot bytes until a later eligible revision 7 to 8 save. All 21 Firefox cases, 485 affected unit cases and 909 PHP tests passed. [Verification](loops/161-T143.md).

Loop 158/T141: AC08 and AC09 pass the twelve-room audit. All 120 active sounds have genuine uses, 11 have applicable human listening evidence, and 109 plus their integrated mixes await owner listening on speakers and headphones. The previous answers and audition hashes are preserved. [Verification](loops/158-T141.md).

Loop 163/T144: Independent SAVE11 and AC13 checks passed on two historical positions, a closed future door, two opaque newer saves, interrupted reads and a two-tab save conflict. Seven native Firefox journeys and 254 focused cases passed. [Verification](loops/163-T144.md).

Loop 164/T147: Five normal Firefox keyboard journeys and six historical checks passed. Scene, Inventory and Dialogue restore the focused opener, migration returns to its room heading, and recovery preserves note entry. [Verification](loops/164-T147.md).

Loop 162/T146: Thirteen executable accessibility and recovery cases ran. Eleven passed, including all three guest endings and Continue. The stalled request and Firefox audit crash remain assigned to T150 and T152. [Verification](loops/162-T146.md).

Loop 166/T149: All twelve commands stayed visible at the Clockworks and Iron Threshold. Eight native Firefox cases passed across desktop, narrow touch and true 200% browser zoom. The doubled-text Clockworks stage rose from 106 to 310 pixels. [Verification](loops/166-T149.md).

Loop 165/T148: All six live sound and reading controls passed guest-memory and signed-in conditional persistence checks, including stale edits and account changes. Eighteen Firefox journeys, 211 unit cases and 45 PHP tests passed. [Verification](loops/165-T148.md).

Loop 167/T150: Ten native recovery journeys passed. Stalled media offers retry after twelve seconds, late replacements preserve the room and notes, and corrupt illustrations and portraits reload on deliberate reopen. [Verification](loops/167-T150.md).

Loop 168/T151: Five genuine Chromium tab-switch cases and 91 focused unit tests passed. Hidden frames, deferred inputs, captions, packet progress and per-channel audio now respect the native visibility state. [Verification](loops/168-T151.md).

Loop 171/T154: Measured all twelve rooms, two viewports, twelve startup attempts, released resources and twenty-session service behavior. Geometry and texture budgets passed. Three reproduced regressions are assigned to T155. [Verification](loops/171-T154.md).

Loop 169/T152: All 22 registered accessibility, recovery and visibility cases passed. Across 73 full-page audits and 105 painted contrast checks the final candidate had no reported violations. Genuine macOS accessibility actions verified note entry and focus. [Verification](loops/169-T152.md).

Loop 173/T156: All 398 media renditions and 424 public media files have verified credits, including runtime dependencies and source notices. Five native title and in-game credits checks passed and an independent build matched all 442 files. [Verification](loops/173-T156.md).

Loop 172/T155: The verified 442-file normal build passed twelve first-click loads, smooth Echo Cavern movement, resource disposal and 780 out of 780 simultaneous-service checks. A repeated six-fixture pressure control and the full PHP suite passed. [Verification](loops/172-T155.md).

Loop 175/T158: Four finished-episode journeys passed across all twelve rooms and three endings, including a complete prior-save migration. Real ambience playback, 64 exports, public source hashes, companions and all seven optional activities were checked. Human listening and release recovery remain open. [Verification](loops/175-T158.md).

Loop 174/T157: A clean anonymous checkout reproduced all 442 production files. All 2,067 source files downloaded and matched their immutable Git objects, including 179 Blender and 110 native Audacity projects. The full local suites passed. [Verification](loops/174-T157.md).

Loop 170/T153: Eight genuine browser distributions completed all twelve rooms at all four viewport sizes. All 32 journeys passed against the public 442-file candidate, including Safari 27.2 and 26.6.1 on macOS. [Verification](loops/170-T153.md).

Loop 178/T161: First-run guest entry and 442 candidate hashes verified. Awaiting the actual beginner playthrough with timing, reasoning, help and outcome. [Verification](loops/178-T161.md).

Loop 177/T160: Ran and documented three guest journeys, identified two diagnostic labeling issues, and supplied the reviewer packet. Awaiting dated independent human technical findings. [Verification](loops/177-T160.md).

Loop 179/T162: Repaired and retested the optical-path and equipment-card attribution, two distinct failure explanations, and the objective goal label. Rejoin on further integrated or human findings. [Verification](loops/179-T162.md).

Loop 180/T165: Implemented and tested encrypted backups, expiry, isolated restore and rollback. Awaiting actual longest host retention, independently recoverable deletion ledger, scheduled backup freshness and measured host recovery. [Verification](loops/180-T165.md).

Loop 181/T166: Nine isolated recovery drills passed, including a prior public service reading and writing the same single save through a code rollback. The coordinator reran the integrated PHP checks: 92 tests and 3,604 assertions passed. [Verification](loops/181-T166.md).

Loop 183/T163: The verified 442-file guest game, owner decision sheet and room and listening materials are available. Awaiting a whole-episode decision plus prerequisite review evidence. [Verification](loops/183-T163.md).

Loop 176/T159: Ran all 21 AC and 13 SAVE matrix rows within the local regression scope. All 197 native cases have passing executions across runs, 4,390 domain and 911 PHP cases passed, and 780 consecutive post-fix service requests succeeded. [Verification](loops/176-T159.md).

Loop 182/T164: The 67,773,282-byte game-only archive reproduced three times. All 39,163 internal checksums passed, and extracted game, migrations and isolated HTTP service worked. [Verification](loops/182-T164.md).

Loop 184/T167: The corrected rehearsal passed 92 local HTTPS checks. Same-host staging and real Google and GitHub save cycles await their prerequisites. [Verification](loops/184-T167.md).

Loop 185/T168: The reviewed rehearsal and rollback decision are recorded. Publication awaits the outstanding host, provider and human evidence and current candidate. [Verification](loops/185-T168.md).

Loop 186/T057: Prepared both real two-device provider runs. The 28 observations await controlled identities, devices, test registrations and a configured HTTPS service. [Verification](loops/186-T057.md).

Loop 187/T058: All twelve rooms, fourteen connections, three endings and isolated one-slot cases passed. G2 still needs G0/G1 and 28 real-provider observations. [Verification](loops/187-T058.md).

Loop 179/T162: The owner found the new indicators much better. Direct label activation, all twelve rooms and mobile geometry passed. Rejoin on technical, beginner or further owner findings. [Verification](loops/179-T162.md).

Loop 184/T167: The revised package passed 92 local HTTPS checks and direct named travel in muted Chromium. Same-host staging and actual provider saves await external evidence. [Verification](loops/184-T167.md).

Loop 185/T168: The revised artifact, all 39,163 checksums and the rollback handoff are verified. Pre-publication acceptance remains open. [Verification](loops/185-T168.md).

<!-- current production assignments -->
All preproduction assignments are closed. Loop 186 recorded both native deletions. Loop 184 independently verified their receipts and the resulting staging store.
<!-- end current production assignments -->

Loop 128 corrected the PR024 and PR030 distance plaques to 85 m and 95/100 m during the Rift art review. The coordinator inspected the revised Firefox captures, verified the full updated seal and reran the fragment audit. [Correction and changed paths](../evidence/spec001/prop-production/T111/metre-correction.json).

For prop production read
`assets-src/rooms/scene-layouts.json`, `assets-src/production-allocation.json`,
the art contract and the exact prop roster. The new coordinator task is named
**Network Quest · Spec001 implementation loops**. The private prop-worker brief
is `.local/resumed-prop-worker-brief.md`. T110 reuses the ten shipped R01 prop
identities. Put raw technical JSON outside the typed asset evidence directory.

T096/T097 actual reward pictures, portraits/finishedmedia, providers, humanreviews
and release gates remain open. Continue the original playful, witty, lightly dark
Networking/OSI Sierra adventure within the approved286frame. Never claim scaffold
completion or turn scoped test counts into human/episode acceptance.

## History and evidence preservation

All previous handoff text is preserved byte for byte in
[HANDOFF-through-loop123.md](HANDOFF-through-loop123.md). Its historical statuses
are not current ownership. Read the relevant loop/evidence notes for an active
task; state.json and this current handoff control counters and assignments.
Archive SHA-256: `e204db2c78aae1110eb07dd98b6e1e42b3e64f025974e961deaf3fd08defa822`.

The MG03 original worker receipt overwrite is explicitly documented in
`docs/evidence/spec001/optional/MG03/root-checks/receipt-preservation-incident.md`.
That original report is unrecoverable. Later runs remain separately identified.
The current regression writer is opt-in; never run the historical writer against
its sealed output. T104 similarly archives old canonical test bytes exactly and
uses unique ignored run directories. Do not overwrite sealed evidence by default.

## Interfaces and contracts to preserve

- Canonical authored effects and reducer receipts own progress. UI and renderers
  dispatch immutable intent through the shared captured action bus. Never recapture
  stale views against newer state. Store compareAndSet swaps state only; controller
  subscribers finish before the final application render observer.
- T027 inspection prepares canonical effects, evaluates the resulting actual
  candidate world/version, and commits that exact observation atomically. Never
  relabel a measurement from an older world as current. O01 means valid inspection,
  not successful repair. Packet viewing cannot repair/award progress.
- Invalidate packet/dialogue/notebook and bus captures on new run, restore or
  account changes. Dialogue and packet activities own matching unsafe locks.
  Captured old callbacks must not release a new activity/account's lock.
- Canceled logout changes nothing. Confirmed logout clears memory/title without
  implicit saving. Retry/E03 Continue rewinds preparation/inventory but retains
  clues, notes and hint history, advances attempt generation and stales readings.
- Preserve all independent fixtures and original expected answers. Execution ledgers
  distinguish literal assertions, reviewed adaptations and unresolved evidence.
- Save authentication/bounds precede account-scoped receipt lookup. Resolve a
  retained receipt before current semantic policy/stale revisions; recheck both
  authorization and receipt inside the final transaction before returning any
  provisional error. A revision8 acknowledgement may coexist with current slot9.
- T037 APIs: explicit private canonical path/all document roots to Database::open;
  connection() is trusted internal PDO; immediate(callback) owns short transactions;
  migrate() is explicit, never automatic on GET/open. See loop042 for schema and
  service obligations, generated metadata-only acknowledgement_json and limits.
- Deletion receipts are operation-specific256-bit tokens. Read-only status requires
  exact Origin and the narrow receipt; guest session status never proves deletion.
  Unknown/expired remains unconfirmed; a late status cannot clear a later account.
  Recovery ledger/receipt hashes stay outside database rollback sets.

## Toolchain and verification

Use command-scoped PATH `.runtime/node-v26.13.1-darwin-arm64/bin`, PHP
`/opt/homebrew/opt/php@8.4/bin/php` and Composer `.runtime/composer-2.11.3.phar`.
Actual commands are in package.json; implement planned commands before invoking
them. Locked dependencies and the approved media pipelines already exist.

Use owned ephemeral Firefox/TLS/PHP resources with disposable NSS trust and strict
certificate validation. Reserve normal Playwright preview4173 with root. Preserve
owner previews63366/process80711 and54594/process77659, and Safari window7338.
Every new browser spec must be explicitly assigned; retain the unassigned guard.
Keep normal test output in unique ignored `.local/test-results` directories, then
copy only reviewed sanitized evidence into docs. Freeze actual inputs for concurrent
work and disclose later source deltas; do not infer a commit from a private path.

Firefox159/revision1572's earlier R12 nested-accessibility reflection issue remains
for T152; later diagnostic1575 did not change the pinned supported version. Native
Safari, complete accessibility, human pacing and final performance remain separate.
Use scoped meaningful tests, then required joined checks. Do not repeatedly broaden
testing after a pass without a changed input, failure or unresolved concern.

Never stage raw T089 traces under `US6/t089/{02-native-initial,04-affected-rerun,
06-remaining-five,08-full-matrix}` or historical presentation server.ndjson logs.
Root stages exact reviewed paths and verifies blobs/private literals/headers/keys.
Preserve raw evidence whitespace; check authored source separately.

## External evidence

The hosting and registration audits passed on November 29. The provider acceptance decision is recorded under [Current position](#current-position--2026-12-03). The earlier observations below preserve the audit history. [Host assessment](../evidence/spec001/host.md) · [Registration assessment](../evidence/spec001/provider-preflight.md) · [Current provider results](../evidence/spec001/real-providers.md#execution-record)

### Earlier hosting, provider and media audits

**Hosting:** loops016/019 supersede historical noshell attempts. Actual agent/key
SSH with pinned verification and web/CLI PHP8.4.28/PDO SQLite3.54.1 passed. Private
permissions, two-process locking/rollback/interruption, consistent snapshot,
outbound provider TLS and actual cron passed. All temporary helpers/data/cron
were removed; cleanup and original crontab/modes independently verified. See
host-probes.md. The November 29 cache established available bytes and inodes. Actual longest provider/
manual-copy backup retention and fresh adjusted package limits remain open.
Historical header attempts in hosting-header-admission.md include5 uploaded
helpers removed with SFTPabsence/parent-metadata checks, a challenge page and2SSH
timeouts. The 2026-11-26 18:13–18:18UTC recheck supersedes that connectivity block:
normal arcade200, strict pinned SSH/SFTP, all7 old probes absent, and14 remaining
HTTP/2 singleton observations completed. Its sixth helper was removed and absence
verified. NativeH1 admission constraints and unverifiedHTTP/3 remain recorded;
the old failures are retained. Backup coverage/retention and package limits remain
the outstanding hosting inputs, not SSH activation.
The existing pending owner question asks only the Backups plan/oldest displayed
date under GoDaddy My Products → Web Hosting → Manage → Backups. No credentials,
SSH activation, restoration or purchase is needed. Do not resend that question.

**Providers:** dedicated production Google/GitHub registrations, exact callbacks
and private pair readiness are confirmed. Callback paths are the game api/v1
`auth/google/callback` and `auth/github/callback` under the production target below.
No real login/token exchange has passed. Existing pending question covers only
Google Web/External/basic-identity Data Access and GitHub wildcard/device-flow/
token-expiry controls. Separate development/test registrations are due before real
provider testing, not this credential-free local implementation. Do not confuse
GitHub CLI authentication with OAuth app administration.

**Media:** T005 accepted after T063/T065 supplied stronger genuine Blender/native
Audacity4 roundtrips and owner-approved Kokoro/ACE/effect auditions on both Mac
speakers and earbuds. Historical smoke files/attempts stay unchanged; no listening
to the older two smoke clips is claimed. No further unchanged audition question is
needed. The owner accepted the complete episode, room art, full sound library and integrated mixes on November 29.

## Publication and release

The owner withdrew permission for public website release on November 29. All production routes, site assets, detail pages and arcade listings are held. Spec 001a and a later explicit release instruction must precede public activation. The owner identified `/arcade/network_quest/` as the intended future path. Existing protected staging keeps its current route. Scoped reviewed GitHub pushes remain authorized. The prior hyphenated paths occur in the private rehearsal and historical evidence.

Read ignored `.local/operator-records/README.md` for existing private website and
operator resource pointers. Production OAuth is external private data: parse it,
never source/print it or load it into local tests/browser bundles. Use existing
SSH agent/key and strict pinned host verification. Inspect historical release
scripts before adapting; never execute an old manifest. Future deployment needs
scoped checksums, affected-file/consistent-DB backups, private game DB/secrets,
staging/migrations, tested rollback and actual live providers/save/isolation/game/
assets/navigation checks. Preserve other games, analytics, ownership, certificates
and unrelated Apache/content. Remove probes and record private rollback location.
No external messages or later episodes are authorized by this work.
