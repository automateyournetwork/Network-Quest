# Spec001a · The player’s library

**Published December 3, 2026 with Spec001.** [Live field guide](https://automateyournetwork.com/arcade/play/network-quest/manual/) · [Production checks](../../docs/evidence/spec001/release.md)

The December 3, 2026 owner request adds two independently readable companions to Spec001. The book welcomes readers of all ages into the Underworld. The FAQ lets a player find an exact solution, including optional work and recovery. The owner reviewed both locally before authorizing the combined release. T169 and T170 record publication and live verification. [Episode contract](../../SPEC.md) · [Release decision](../../docs/evidence/spec001/release-readiness.md)

| Requirement | Player experience | Source and acceptance |
| --- | --- | --- |
| GUIDE-01 | Open a bound, illustrated manual from the game menu or a direct link. Turn pages, jump through Contents, bookmark a chapter, or select continuous reading. | The browser reader uses semantic HTML and a Three.js leaf. Verify keyboard navigation, browser history, reduced motion, narrow reflow and operation without WebGL. |
| GUIDE-02 | Read a gentle introduction, a verb and keyboard reference, methods for testing an idea, a packet journey, people and companions, optional diversions, one-slot saving and a glossary. | Follow Spec001’s teaching profiles, UI labels and declared evidence limits. Keep worked answers in the separate FAQ. |
| GUIDE-03 | Read the illustrated route map and select a room to see its Blender architecture, props and cast, locate its landmarks and check its exits. Markers can be hidden to view the art. | Derive connectivity from world.walkEdges. Render each furnished room through its registered Blender camera and align its authored scene anchors to the result. Compare all twelve rooms, every landmark and every door with the game records. |
| GUIDE-04 | Open or download a freestanding, searchable ASCII FAQ. Follow the main path or alternate routes, find side quests, minigames, characters, allies, packet activities and endings. | Serve plain text. Verify printable ASCII, line width, jump codes and edition coverage against content and executable journey fixtures. |
| GUIDE-05 | Receive guides matched to the installed episode and keep playing in the same tab. | Relative URLs travel with the configured game base. Menu links open a separate tab. The release package verifies the guide exports alongside the game. |
| GUIDE-06 | Open Guides during play or use Game from an open notebook. Pop out the active room, the manual cover or the spoiler FAQ, then return to the same adventure. | Shareable atlas addresses contain the room code. Verify keyboard return, browser history, the room’s FAQ lookup and an unsaved Echo Cavern notebook entry across pop-outs. |
| GUIDE-07 | Print Titan’s foldout with the illustrated route map on the front and a blank repair ticket on the reverse. | Rebuild from the twelve room plates and the registered passages. Check both pages at landscape US Letter size and the five evidence prompts. |
| GUIDE-08 | Inspect the twisted-pair cutaway, connector inspection dock and directional antenna on the manual’s inspection bench. | Show the shipped models with pointer and keyboard rotation on request, an illustrated still and revealable field question for each instrument. Preserve the lesson in print and without WebGL. |

GUIDE-01 and GUIDE-05 extend access to NQ-01, NQ-10–12. GUIDE-02–04 document the player-visible behaviors in NQ-01–08 and NQ-13. The image and room plates follow the source obligations in NQ-09. They trace interview decisions 01, 02, 05–11, 13, 20–22 and 24 through C1–C4, C6, C9–C15. The guides read public content and introduce no changes to scores, rooms, saves, accounts or migration versions. They carry their own edition attribution and art provenance.

Copyright 2026 John Capobianco. SPDX-License-Identifier: CC-BY-4.0.

## Edition maintenance

The [reader](../../src/manual/reader.ts) composes the title spread, ordered [chapters](../../src/manual/chapters.ts), [atlas](../../src/manual/atlas.ts) and colophon. Page IDs are bookmark targets. Retain them when revising copy. New rooms need a schematic position, short label and original note in the atlas. Authored scene anchors, room names, exits, art, cast and optional-activity locations come from the episode records.

To refresh room art, run the command in the [Blender export script](../../assets-src/spec001a/render-atlas.py). It opens the editable scenes in background Blender, adds the Arrival Lift’s separately shipped cast and scenery, checks camera registration and writes both sizes to `public/guides/rooms/`. The [plate manifest](../../assets-src/spec001a/room-plates.json) records input and export hashes. The atlas art test detects changes requiring a new render.

Keep the [plain-text edition](../../public/guides/network-quest-faq.txt) independently usable. When an objective, tool, room, side activity or ending changes, follow its controls in the game, revise its FAQ section and update the edition/date in the book and FAQ. Add future volumes alongside this one at their episode’s release. A future-realm gate in an earlier edition remains a boundary until that episode is playable.

Retain room addresses such as `manual/#atlas/R04` when revising the atlas. Keep the room lookup text in the game’s [guide links](../../src/ui/guide-links.ts) aligned with the FAQ headings. Regenerate the [foldout](../../assets-src/spec001a/render-field-sheet.py) after changing room art or passages. Regenerate the [bench plates](../../assets-src/spec001a/render-bench.mjs) after changing the registered model or the bench camera and check the [source and export hashes](../../assets-src/spec001a/bench-plates.json).

The 1980s boxed-manual reference informed the illustrated title spread, introduction, instructions and troubleshooting structure. All prose and art in this edition are original project material. The new image has a [generation and export record](../../assets-src/spec001a/frontispiece.json). The remaining plates and portraits retain their game credits. [Reference scan](https://www.sierragamers.com/wp-content/uploads/2019/12/Kings_Quest_1_Manual_1_IBM_Version.pdf)

## Local review evidence · December 3, 2026

The local build served the game, `manual/` and `guides/network-quest-faq.txt` together under `/arcade/network_quest/`. The editable Vite server also opened the atlas directly at its chapter bookmark. The [registered browser checks](../../tests/e2e/player-guides.spec.ts) exercise the separate game-menu links, raw text, chapter navigation, room plates, narrow viewports, keyboard controls and continuous reading.

| Check | Observed result |
| --- | --- |
| Browser and text access | Guide and game-title cases passed in isolated Chromium and Firefox. The WebGL2 leaf rendered and retired in Chromium. Reduced motion and blocked WebGL preserved reading and navigation. An isolated native macOS WKWebView at 390 px also loaded the title art, all room plates, Contents, opening letter and FAQ. |
| Maps and layouts | All 12 rooms, 14 corridors, 136 landmarks and 28 directional exits checked. Following the owner’s report of missing models, the overview and room detail use 12 full Blender camera renders and 12 thumbnails. All twelve detailed illustrations decode at 1280 × 720 in the WebGL-disabled browser checks. The atlas fit 320 px and 390 px viewports. |
| Accessibility | Automated WCAG A/AA scans reported zero violations on the title spread, opening letter, atlas and character register in Chromium. |
| Walkthrough | 566 lines of printable ASCII with LF line endings, 77 columns maximum and 23 indexed sections. Cross-checked optional activities and recruit instructions against the authored records and existing browser fixtures. All three ending journeys passed in muted Firefox through the local game controls, including the temporary fiber ending’s save and return. |
| Build and later bundling | The pinned production build and content checks passed. All 475 distributable paths matched the updated package allowlist. The FAQ, frontispiece and all 24 room images matched their source exports byte for byte. |

The full domain run and a focused rerun covered 4,421 passing executable tests. The rerun supplied the documented PHP binary and updated the current-document hashes after comparing the three affected contracts with their reviewed revision `aa0fc2c`. The differences were the December 3 preproduction status and the new guide references. The independent gameplay fixtures retain their original hashes. The asset inventory audit also passed.

### In-game library and field supplements

In isolated, muted Chromium and Firefox, a guest wrote an unsaved note in the Echo Cavern, opened Guides by keyboard and followed the R04 bookmark. The PDF served both printable pages, and the downloaded 568-line ASCII edition matched its source. Returning to the game restored keyboard focus to the opener. The notebook retained the room and exact note through the guide pop-outs, including opening Game from the notebook. The journey observed zero save writes. [Browser rehearsal](../../tests/e2e/in-game-guides.spec.ts)

The front of the foldout maps all twelve rooms and fourteen passages. The reverse carries a five-question repair ticket. Its checked-in generator reproduced the file byte for byte. The three instrument plates trace back to the shipped GLBs and editable Blender models. Local browser checks exercised rotation, keyboard reset, the still-image fallback, the room entries and browser history. The clean production build contained 481 distributable paths. Every guide file matched the checkout byte for byte. [Guide checks](../../tests/e2e/player-guides.spec.ts) · [Art provenance checks](../../tests/content/atlas-art.test.ts)

The [combined release archive](https://github.com/automateyournetwork/Network-Quest/releases/tag/spec001-1.0.0) and the [production verification record](../../docs/evidence/spec001/release.md) identify the published edition.
