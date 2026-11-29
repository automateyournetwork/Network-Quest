# Play the Underworld · owner review

**Whole-episode review accepted by the owner on November 29, 2026.** The guest candidate presented for T163 runs from the Arrival Lift to the Iron Threshold. Its public client revision is `15abb7bed50b80807215cd2f2e046e49fe9a9dd5`. The owner’s explicit decision closes the human review of the episode. The earlier host and provider gates still govern aggregate G6 acceptance. [Owner’s exact instruction and scope](owner-disposition-2026-11-29.md) · [Public candidate](https://github.com/automateyournetwork/Network-Quest/tree/15abb7bed50b80807215cd2f2e046e49fe9a9dd5)

## Play

1. Open the guest preview and choose **New Adventure**. Keep this tab open during your run. Reloading or closing it clears guest progress.
2. In **The Arrival Lift**, choose **Look** and inspect the highlighted power and link indications. The **Scene** menu also lists these targets. **Talk** to Photon, then **Use → Inspect physical path**. **Walk** to the Titan’s Workshop.
3. Talk to the Titan and look at the known-good endpoints and the physical path under test. In the **Notebook**, write a hypothesis, choose **Pin hypothesis** and close the notebook. Choose **Continue as guest**. Pick the copper, fiber or radio investigation. **Scene** lists objects and exits. **Diagnostics** lets you take and submit readings.
4. Follow the investigation through the Rift. At the Iron Threshold, compare the repaired link and the endpoint test before classifying the result. The epilogue explains the consequence of the chosen repair.

To reopen this exact candidate on another machine, use Node 26.13.1 with npm 11.20.0 and run the following in a new directory. Open the printed address at `/arcade/play/network-quest/`. [Runtime and preview setup](../../../README.md#build-and-play-from-a-public-checkout)

```sh
git init Network-Quest-owner-review
cd Network-Quest-owner-review
git fetch --depth=1 https://github.com/automateyournetwork/Network-Quest.git 15abb7bed50b80807215cd2f2e046e49fe9a9dd5
git checkout --detach FETCH_HEAD
npm ci
npm run build
npm run preview:client
```

The 442-file distribution has SHA-256 `a6b70a1d5e7496950ef728f5bf4ead62083ecc7a2dbc737e3234e121cd0fca38`. The file ledger identifies the exact bytes behind the reviewed game. [Distribution ledger](refinements/verb-targets-production.json)

## Look and listen

The room packet opens from the checkout in a browser. Its selector shows each room at full size with its sound cues. In play, selecting Walk, Look, Talk or Use marks the available targets in the scene. [Twelve room frames and sound cues](media-audit/review.html) · [All twelve frames at a glance](media-audit/twelve-rooms.jpg)

The eight listening packets include full cues, repeat boundaries and spoken comparisons. In the game, **Sound and reading** replays a cue against the room bed. The November 29 approval covers the eight music cues, twelve room beds, 37 effects and 52 voices that had been awaiting a decision, plus their in-game mixes. The owner gave a collection-wide decision for these **109 of 120 active sounds**. [Listening index and eight playable packets](audio-production/listening.md) · [Owner disposition](owner-disposition-2026-11-29.md)

John’s November 26 listening approval covers twelve sealed audition files on Mac speakers and earbuds. Eight voices and three effects still use those bytes. The twelfth audition was a 20-second title excerpt. The game now uses a 72.4-second title cue. John also accepted the revised Arrival Lift screen after the controls moved inside the adventure frame. Both decisions stand. [Recorded listening](audio-auditions.md) · [Corrected Arrival Lift approval](presentation/owner-frame-approval-2026-11-26.md)

## First-run feedback, November 28

In the Arrival Lift, pressing **W** or selecting **Walk** left the owner unsure where to click or whether to use the arrow keys. The owner reached the Workshop by opening **Scene** and selecting its exit. They requested visible targets directly on the scene when selecting **Walk**, **Look**, **Talk** or **Use**. After playing the revised game, the owner said the indicators were “MUCH better” and asked the team to continue to 100%. [Refinement record](refinements.md)

## Whole-episode decision, November 29

John Capobianco accepted all human reviews and directed work to continue through completion. This records the owner’s satisfaction with Spec001. The November 28 account above is the available first-person gameplay detail. The November 29 decision adds no particular route, ending, browser or session duration. The technical and beginner records identify what can be attributed to each source. [Owner disposition](owner-disposition-2026-11-29.md) · [Technical review](technical-review.md) · [Beginner record](beginner-playthrough.md)

The contributor and browser checks cover playable routes, endings, local one-slot saves, media and access. Host limits, recovery controls and provider registrations passed. Single-device sign-in, save/return, account isolation and reauthentication remain outstanding. The owner accepted cross-device restoration as an unverified assumption. T163’s aggregate G6 decision awaits that technical evidence. [Acceptance matrix](acceptance-matrix.md) · [Gate decisions](gates.md)

Copyright 2026 John Capobianco. SPDX-License-Identifier: CC-BY-4.0.
