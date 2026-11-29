# Spec001 recovery on GoDaddy

On 2026-11-29 the T165 worker ran the immutable game package on the intended GoDaddy host. A new private directory outside the document root held three disposable accounts, independent databases, keys and archives. The service ran its normal PHP application handlers with synthetic authenticated sessions. No public site route or real provider identity took part.

The release archive SHA-256 was `3f51ddf808da4b02311ce311c1a6e4f59c82ff5df3ad025415f7dbe033c8616b`. Its release manifest SHA-256 was `d8fdbc45d20e76d2d9eb0b795762e082a4ee55012c1f539dbf2d126bb47c4180`, with code revision `15abb7bed50b80807215cd2f2e046e49fe9a9dd5`. The staging worker verified all 39,163 package checksums before the recovery run. Each drill verified the immutable manifest again. PHP 8.4.28 ran with SQLite 3.54.1 and libsodium 1.0.18.

## Recovery time and acknowledged progress

| Host measurement | First private run | Independent repeat |
| --- | ---: | ---: |
| Recovery point age at simulated loss, whole seconds | 4 s | 5 s |
| Restore process call, wall time | 134.43 ms | 174.75 ms |
| Restore through the surviving account's authenticated GET | 352.23 ms | 380.02 ms |
| Recovery command's internal elapsed time | 56 ms | 57 ms |
| Game DB / encrypted archive size | 139,264 / 139,379 B | 139,264 / 139,379 B |
| Operational commands including expected failures | 15 | 17 |

Each account received a successful revision 1 save through the packaged application. The survivor also received revision 2 after the first capture. Planned release rollback rejected the stale archive and preserved revision 2 and its exact bytes from a fresh, drained capture. For disaster recovery, the original game volume was made unavailable. The isolated candidate recovered revision 1. An old cookie received 401. A new synthetic session received HTTP 200 and the original payload bytes. The timing includes launching the restore, verifying the isolated data, recovering account access and reading the save. It excludes outage detection, manual operator mobilization, real provider authentication and public cutover.

## Deletion, expiry and failure behavior

- One post-backup deletion completed with HTTP 204. A second stopped immediately after the durable deletion intent. Its status remained pending throughout isolated replay. Both accounts were absent from the restored DB. The pending operation became completed on the first normal protected access after recovery.
- The external confirmation sweep removed an expired 24-hour binding and retained its marker. The separate game sweep removed a seven-day save acknowledgement and kept all three current writes.
- The repeat used authenticated copies with synthetic ages of 604,804 and 604,500 seconds. Game rotation removed only the expired game copy. The older ledger copy stayed available until the independently executed ledger job removed it. The younger encrypted copy of each kind survived. The seven-day behavior was exercised at its age boundary on the real filesystem.
- In each direct run, a truncated archive failed authentication and left no candidate. A missing backup key failed a new backup and left the last verified ciphertext unchanged. A stale planned rollback failed without an output DB.
- The four initial private attempts completed synthetic initialization but the hosting PHP launcher wrote an EasyApache cache diagnostic in the stripped job environment. Strict output verification stopped each run. The installed PHP 8.4 binary with the bundled sodium extension enabled produced the required JSON on stdout and zero application/CLI stderr. Every failed and successful private fixture was removed, and its absence was checked by SFTP.

[Redacted command results](host-recovery.json) · [Recovery runbook](../../operations.md) · [Original local exercise](../../implementation/loops/180-T165.md)

## Scheduled backup and recovery from a separate Mac

The actual GoDaddy cron service executed the packaged game backup once. A private single-use guard bounded the job. Its operational receipt arrived 45.72 seconds after installation and recorded 77 ms for the successful backup. After the worker removed the test line, the entire crontab matched its original bytes.

A separate Mac received the encrypted game archive, two encrypted ledger captures and the two independent synthetic keys into private directories. After the last in-scope deletion intent, the fixture drained writes and computed a SHA-256 over the complete ordered contents of the marker, spent-receipt, confirmation, retention-policy and migration tables. The earlier authentic ledger failed that comparison. The later capture matched every row. The Mac performed a complete isolated recovery from the eligible game and ledger copies and verified the sole surviving account's revision and payload hash.

The host's original live game, game archive, ledger, ledger archive and key locations were then made unavailable. The worker returned the encrypted game and current ledger plus their two keys from the Mac, compared each transferred file, and checked the reconstructed ledger against the separately retained digest before selecting it inside the private drill. The restored save response was HTTP 200 with exact revision 1 bytes, while the old session received 401. Neither deleted account returned. The pending operation became completed only on protected recovery access.

| Scheduled, two-machine measurement | Observed |
| --- | ---: |
| Actual cron game capture, UTC | 14:39:01 |
| Simulated compound loss, UTC | 14:39:16.918 |
| Observed recovery point age, whole seconds | 15 s |
| Simulated loss through escrow return, independent ledger validation and authenticated save read | 8,880.83 ms |
| Temporary scheduler entries remaining | 0 |
| Synthetic recovery directories remaining after cleanup on host and Mac | 0 |

## Operational inputs at the end of the first host drill

The host package, private storage, one scheduled invocation, separate receipt expiry, seven-day application rotation and cross-machine recovery now have execution evidence. Confirm which external, provider, manual and replicated copies actually cover the future production game and ledger, their longest retention and restoration-handling window. At activation, provision ongoing backup and missed-job monitoring, separately protected keys, and a durable current ledger with a way to account for every deletion through the recovery cutoff. The frozen digest in this drill proved the cutoff for a controlled three-account run. Each real recovery needs current operator evidence for its own cutoff. Public routing, real OAuth reauthentication and full-service restoration times remain separate release checks.

## November 29 retention and case-control join

The owner confirmed **one day** for the subscribed GoDaddy account backup and delegated the policy for future project-controlled copies. There were no historical production game accounts. The model assumes the host may snapshot the entire home. Material already held outside a controlled system requires its own evidence.

A read-only scope check at 16:07 UTC found zero scheduled entries in the account user's crontab. The current website release manifest contained 4,699 relative public paths. Its 36 changed files matched the 36 original-file paths. Every changed source resolved without symlinks under the actual document root, and none of the manifest filenames was a runtime database, encrypted archive or key. The generic staging source and rollback scope were also confined to the website build or public tree. No private backup contents were read. The prospective rule excludes the game's dedicated private state from ordinary website/manual backup, upload and download jobs.

The controller admits new recovery cases for an authenticated game archive captured within nine days. That covers seven days of application retention, up to 24 hours to reclaim an eligible copy, and one additional GoDaddy snapshot day. A case has 24 hours from its first issuance. One hour for cleanup response and another day for host capture of temporary work give a normal model of **11 days plus one hour**. Production uses a conservative 12-day backup input and one day of restoration handling. The resulting recorded deletion-marker minimum is 13 days. The current implementation retains those minimal markers indefinitely. Ordinary success-path rotation, restoration eligibility and physical erasure during an outage have different evidence. [Full controls and configuration](../../operations.md)

The original prospective Mac work location was included in Time Machine. At inspection the Mac had zero configured Time Machine destinations and no active Time Machine backup. On a new disposable root, a scoped directory exclusion changed its status to excluded. The verified controller requires an excluded issuer/worker or escrow location on the Mac. It audits the original capture ages of designated encrypted copies and both independent keys. Any additional backup or sync product must be checked when commissioning its storage location.

Seven operator tests passed. They exercised cross-machine deadlines, missing or replaced authority state, changed archive bytes, signature tampering, cleanup of enrolled work, protection of unrelated directories, termination of an in-flight command and stale escrow. A new signing authority cannot issue a second deadline for an earlier authority's captures. The host rehearsal then exercised the frozen controller against the immutable release. The Mac issued one RSA-3072 ticket. Retrying on the issuer and admitting copies on the Mac and GoDaddy returned the same deadline. The host used only the public verification key to restore the original snapshot, retained the surviving save and excluded both marked accounts.

An independently signed, synthetically aged ticket crossed its actual deadline on GoDaddy. Admission failed, the monitor reported overdue work, and the sweep reclaimed the enrolled private output. Missing registry state failed closed. The Mac signing key stayed on the Mac. All disposable directories were removed and verified absent. No recurring scheduler configuration changed during the controller rehearsal. Operator enrollment, escrow, periodic cleanup and missed-run alarms are activation actions. This join identified no existing independently operated copy of production game data. [Redacted scope, window arithmetic and host receipt](host-recovery-policy.json)
