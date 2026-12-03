---
arcade_version: 1

game:
  title: "Network Quest: The Underworld"
  slug: network-quest
  tagline: "The lift has power. The link is dark. Take Photon, your notebook and a testable idea."
  summary: "An original point-and-click adventure in the Physical Layer. Explore twelve rooms, meet the Titan’s crew, and restore a path through copper, fiber or radio. Bring measurements to the Iron Threshold, where a lasting repair, a working bypass and an honest shutdown each tell a different story."
  topics: [physical layer, copper, optical fiber, radio, troubleshooting, power budgets, packet journeys]
  category: network-fundamentals
  skill_level: beginner
  play_minutes: unknown
  levels: 1
  card_image: public/guides/rooms/R01.webp
  card_image_alt: "The Apprentice and Photon stand on the tiled Arrival Lift platform, surrounded by copper piping, two instruments and a brass arch."
  repo: https://github.com/automateyournetwork/Network-Quest
  repo_path: .
  license: "Apache-2.0 code and build scripts. CC BY 4.0 original writing and media to the extent the project controls those rights. Third-party terms are itemized in the credits."

creator:
  name: John Capobianco
  github: automateyournetwork
  location: unknown
  organization: unknown
  links: [https://automateyournetwork.com/]
  first_spec_project: unknown
  workshop: unknown
  consent_to_publish: true

build:
  started: "2026-11-24"
  finished: "2026-12-03 (Spec001 preproduction closeout)"
  wall_time: "190.606 hours from implementation kickoff to closeout. The run ledger estimates 54.805 active hours with concurrent intervals merged. Separate November 24 planning and later guide and publication work fall outside this window."
  spec_driven:
    framework: GitHub Spec Kit
    framework_version: "0.7.1.dev0"
    artifacts:
      - .specify/memory/constitution.md
      - SPEC.md
      - PLAN.md
      - specs/001-physical-layer-underworld/spec.md
      - specs/001-physical-layer-underworld/plan.md
      - specs/001-physical-layer-underworld/tasks.md
      - docs/implementation/state.json
      - docs/implementation/loops
      - docs/evidence/spec001/gates.md
      - specs/001a-player-guides/spec.md
    task_count: 170
    loops_or_phases: "188 numbered implementation assignments. 168 of 170 tasks were accepted at preproduction closeout. T169 and T170 cover public deployment and live verification."
  model: "gpt-6-astra and gpt-6.2-astra (recorded Spec001 sessions)"
  helper_models: ["OpenAI image generation for artwork", "Kokoro-82M for selected synthetic voices"]
  harness: OpenAI Codex
  harness_version: "0.172.0 (recorded Spec001 implementation sessions)"
  mcp_servers: ["OpenAI image generation tool for production artwork"]
  rag_and_sources:
    - "Thirteen references in content/spec001/sources.json, including ITU-T X.200, RFC 1122, Fluke Networks cable testing and vendor optical budgets."
    - "Authored fictional equipment profiles, independent test fixtures and room verification records."
  skills_and_plugins: ["Spec Kit for the episode", "Sites, image generation and PDF authoring for the player’s library"]
  other_tools: [Blender, Three.js, TypeScript, Vite, Vitest, Playwright, axe-core, Audacity, Kokoro, PHP, PHPUnit, SQLite, Git]
  human_prompts: unknown
  usage:
    input_tokens: 3618202289
    cached_input_tokens: 3574095872
    output_tokens: 10658683
    reasoning_output_tokens: 3025677
    total_tokens: 3628860972
    cost_note: "Independent Spec001 implementation recount. Cached input and reasoning output are subsets. The contemporaneous run ledger used a different snapshot method and recorded 3,627,729,289 total. No project billing amount was measured."
  ai_generated_assets:
    - "OpenAI-generated scenery, portraits and teaching illustrations retain their source and rights records."
    - "The Blender scenes and models, generated imagery, sprite work, original and model-assisted music, effects and local synthetic voices have separate production histories. The Spec001 manifest lists 396 primary media identities."
    - "The companion atlas renders the furnished scenes from their registered cameras. The manual has its own original generated frontispiece."

runtime:
  kind: browser-game-with-account-service
  stack: ["TypeScript, Vite and Three.js browser client", "PHP and SQLite account and one-slot save service"]
  start: "npm ci && npm run build && npm run preview:client"
  url_after_start: "http://127.0.0.1:4173/arcade/play/network-quest/"
  hosted_url: "https://automateyournetwork.com/arcade/play/network-quest/"
  static_root: dist
  requires_install: false
  requires_network: true
  requires_api_key: false
  uses_ai_at_runtime: false
  browsers: ["Preproduction journeys across eight installed browser builds at four viewports", "Safari 26 and 27, Firefox 160 and 161, Chrome retail and Chrome for Testing"]
  accessibility: "Four verbs with keyboard shortcuts, a text list of scene objects and exits, captions, text sizing to 200%, reduced motion and untimed choices. The guide has an HTML continuous-reading view, plus a separate plain-text walkthrough."
  save_state: "Guests keep progress in the current tab. Google and GitHub identities have separate account slots. Save at safe moments or opt in to autosave to the same slot."

verification:
  tests: "Documented Spec001 candidate runs include the runnable domain suite, registered browser cases, native browser/viewport journeys, PHP service tests, asset provenance checks, independent extraction and protected-host restore and rollback."
  tests_passing: "The recovery-policy client passed 4,420 runnable domain cases and 198 registered browser cases. The provider-correction service passed 941 tests and 20,046 assertions. Across eight browser builds and four viewports, 32 native journeys reached an ending and Continue."
  facts_sourced_from: "content/spec001/sources.json, docs/evidence/spec001/media-audit.md, browser-matrix.md, technical-review.md, release-readiness.md, and the dated run ledger in docs/implementation/state.json."
  known_limits:
    - "The design target is a 60–120 minute first story run. The human review record contains no measured beginner duration."
    - "The two provider-specific cross-device restores were owner-accepted assumptions at the preproduction closeout. Same-device journeys have separate execution evidence."
    - "Only the Physical Layer is playable in the first episode. The Iron City is a future-content boundary."
    - "Dollar cost, a human prompt count and human labor hours are unmeasured."
---

## In one paragraph

A firefly meets you on a lift beneath the Iron City. One lamp is lit and one is dark. Before you pick a tool, Photon wants to know what each lamp tells you. In the Titan’s workshop you name the two endpoints, pin an idea in your notebook and choose a path through copper, fiber or radio. Nine recruitable companions can work alongside you. Ordinary tools also work. At the Iron Threshold, the decisive moment is a second measurement and an endpoint test. You can report a permanent repair, document a temporary service or isolate the problem and leave a useful recovery plan. [Player’s library](https://automateyournetwork.com/arcade/play/network-quest/manual/)

## How it was built

John Capobianco’s original brief paired an adventure-game habit with an engineering one. You look closely at a room, come up with an idea, try something and watch what changes. A November 24 kickoff defined seven connected OSI realms. The team began with one complete episode in the Physical Layer, including the slow work of proving that clues, inventory, previous readings and the single save slot survive a change of plan. The constitution, specification and plan keep those promises visible through implementation. [Constitution](.specify/memory/constitution.md) · [Episode contract](SPEC.md) · [Build plan](PLAN.md)

Implementation began on November 25. Each numbered assignment left a record of the question, work and checks. Early on, hosting, identity and audio feasibility were still open. Local foundations could advance while the team gathered evidence for the dependent work. The December 3 preproduction checkpoint counts 188 assignments and 168 accepted tasks out of 170. The two release tasks follow preproduction. There are 190 Markdown files in the loop directory because two existing assignments have supplementary notes. [Loop records](docs/implementation/loops) · [Closeout ledger](docs/implementation/state.json)

The most revealing changes came after something appeared to work. In the Prism Vault, the result described a proposed remedy and left out the optical path actually tested. In the Shell Market, two different failures produced the same 23 W readout. The corrections identify the tested path and distinguish a compatibility failure from a failed port check. During John’s trip from the lift, choosing Walk left him hunting for the Workshop. The revised scene shows the targets for the selected verb. [Technical review](docs/evidence/spec001/technical-review.md) · [Owner observations](docs/evidence/spec001/owner-disposition-2026-11-29.md)

## The assets in the box

The game has 25 character models and 150 modeled props. Of those props, 103 support an interaction or provide evidence. Twelve rooms have 36 layers between them. The crew has 25 portraits, and the notebook, inventory and diagnostic benches share 24 illustrations. The auditor follows each counted asset through editable source, export, credit and placement. Sharing a tool between rooms gives the player continuity and still counts as one tool in the register. The release audit passed all eleven media categories and counted 396 primary asset identities. [Media audit](docs/evidence/spec001/media-audit.md) · [Source inventory](assets-src/manifest.json)

The soundtrack has eight music cues, twelve ambience beds, forty effects and sixty selected voice lines. The production record distinguishes compositions, synthesis, local Kokoro voices and later edits. The title’s original twenty-second audition remains in the archive. The playable title uses the full 72.4-second rendition. A player can read the narrator and characters with the audio muted. [Audio auditions](docs/evidence/spec001/audio-auditions.md) · [Media credits](https://automateyournetwork.com/arcade/play/network-quest/credits/media.html)

## Model usage and effort

From November 25 at 18:29:19 UTC to December 3 at 17:05:39 UTC, the Spec001 run ledger records **190.606 elapsed hours** and approximately **54.805 active hours** after merging overlapping worker and coordinator intervals. Those figures measure the recorded run. Human labor, overnight idle time attributable to a particular person and a dollar invoice cannot be derived from them. The November 24 planning work and the subsequent Spec001a player resources sit outside the interval. [Run ledger](docs/implementation/state.json)

| Recorded Codex usage in the implementation window | Tokens |
| --- | ---: |
| Input | 3,618,202,289 |
| Cached input, included above | 3,574,095,872 |
| Input outside the cache | 44,106,417 |
| Output | 10,658,683 |
| Reasoning output, included above | 3,025,677 |
| Input plus output | **3,628,860,972** |

The recount selected local Codex records whose working directory matched the game checkout. Within the implementation interval, 191 task-worker sessions covered all 188 numbered assignments. Three assignments resumed in new sessions. Four coordinator sessions also reported usage. The recount took the latest-request counters once for each changed cumulative usage report, checking for repeated totals and duplicate timestamp-and-counter records across sessions. This produced **25,956 distinct updates**. It excludes inherited opening balances when a coordinator forks. Worker sessions contributed 2,151,976,934 of the total. These are aggregate model-reported counts. Repeated context counts as input whenever a request reports it. An image-generation token equivalent and an API billing total were never established.

The contemporaneous ledger starts from an earlier run snapshot and adds post-handoff counter deltas. It records 3,627,729,289 total tokens including cached input. The independently scoped recount above is higher by 1,131,683. Both round to 3.63 billion. Keeping the two methods visible preserves the original closeout figure. [Usage snapshot and method](docs/implementation/state.json)

## Tests that reached a room

The recovery-policy client passed 4,420 runnable domain cases and 198 registered browser cases. The provider-correction service passed 941 PHP tests with 20,046 assertions. Eight browser builds, including two native Safaris, each ran four viewport sizes through the episode to an ending and Continue. The original release rehearsal also exercised an independently extracted archive, protected-host account saves, backup recovery and rollback. These figures belong to their named candidates. [Browser matrix](docs/evidence/spec001/browser-matrix.md) · [Release evidence](docs/evidence/spec001/release-readiness.md)

## Player resources

- **The Underworld Field Guide** opens like a boxed-game manual. It has a keyboard reference, an illustrated atlas of all twelve rooms, a three-dimensional inspection bench, a character register, optional activities, saving advice and a glossary. Choose Guides during play to open the current room in another tab. [Read the field guide](https://automateyournetwork.com/arcade/play/network-quest/manual/)
- **The complete ASCII walkthrough** gives the exact steps, repair alternatives, side quests, minigames, companions, endings and recovery paths. Search its bracketed section labels or room numbers. [Read the plain-text GameFAQ](https://automateyournetwork.com/arcade/play/network-quest/guides/network-quest-faq.txt)
- **Titan’s foldout field sheet** has twelve room illustrations and all fourteen passages on one side. Turn it over for a five-question repair ticket with room for your own measurements. Print landscape, double-sided, with short-edge binding. [Print the field sheet](https://automateyournetwork.com/arcade/play/network-quest/guides/titans-field-sheet.pdf)

## What we'd tell the next builder

- Ask what an observation actually proves. A power lamp, a physical link and a successful endpoint test answer three different questions.
- Give the art a route back to its editable source. A room image, a portrait and a model can then follow the same character into the next edition of the manual.
- Keep a player’s failed tests legible. When an apprentice changes a path, the old reading should remain in the notebook with its old conditions. Making a fresh reading meaningful is part of the lesson.
