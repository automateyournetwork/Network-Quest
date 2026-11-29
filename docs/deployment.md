# Deploying the Spec001 game package

**Public website release is on hold.** On November 29 the owner withdrew public release authorization. Only the existing access-controlled staging URL, its registered callbacks and private game resources are in scope. Completing Spec001 tests does not authorize a live game or media upload, public route, detail page or listing change. Spec 001a must precede public activation and the owner must authorize it again. The intended future public location is `/arcade/network_quest/`. Its routing and registration belong to that later work. The default-prefix archive and its earlier integration examples remain versioned private handoff artifacts. [Staging evidence](evidence/spec001/staging.md) · [Package integration](../release/INTEGRATION.md)

## Receive and stage a version

1. Read the manifest and compare the candidate identity and archive hash with the coordinator's release record. On receipt, verify the archive against that trusted SHA-256. Extract into an empty, version-specific directory outside every document root. From there run `python3 tools/release-archive.py verify .`. This verifies every file and the full name inventory. A failed check keeps the previous public target in service.
2. Measure available disk space and inodes against this extraction, the prior version, package transfer, backup, restore and migration needs. Record the actual hosting allowance and headroom. Prepare the current shell, API and rollback target as a matched set. Where available, use a verified same-filesystem atomic link switch for the game's public directory. If the host requires copying files, prepopulate a separate complete public game directory and switch the mapping under a game-scoped maintenance window. Avoid copying over a directory that is serving requests.
3. Use the staging origin and prefix registered for the game, with dedicated test registrations, accounts, storage, keys and job configuration. Bind the game prefix, version-specific PHP path and private SAPI settings as a unit. Test through HTTPS with certificate and hostname verification. Other processes, roots and rewrites on that origin retain their existing configuration. [Host checks](evidence/spec001/host-probes.md) · [Provider preflight](evidence/spec001/provider-preflight.md)

| Location in or alongside the extraction | Operator mapping |
| --- | --- |
| `public/arcade/play/network-quest/` | Mount only this directory at the corresponding play URL. Preserve dotfiles during transfer. Its shell, credits, media, bundled scripts, `release.json` and `api/v1/index.php` must match the verified version. |
| `private/server/` and `private/specs/` | Keep together outside all webroots. The PHP front controller loads the packaged game and its production dependencies. The service reads the packaged migrations, save policy and schema at their fixed relative locations. |
| Root licenses, `SHA256SUMS`, `release/`, `metadata/`, `tools/`, `docs/`, `assets-src/` | Retain as private release materials for verification, support and source retrieval. The game's public credits remain accessible under the play URL. |
| Operator configuration, writable game database, independent deletion ledger, keys, archives, logs and restore workspace | Supply canonical private paths outside each public root and version directory, with independent recovery storage and keys. The public version pointer can move without moving these records. |

The fully extracted layout lets the front controller find its PHP code by location. For a separately placed public tree, set `NQ_PACKAGE_ROOT` to the exact private extraction root in the trusted game SAPI. Point `NQ_CONFIG_FILE` at the private, single-linked, mode-0600 JSON configuration in its mode-0700 parent. Supply every canonical document root via `NQ_DOCUMENT_ROOTS_JSON`, accounting for publicly mapped directories as well as the site root. First-time private initialization and migrations are deliberate operator actions. Exclusively create the empty mode-0600 ledger file and adjacent empty mode-0600 `.lock` file before initializing the independent ledger. Match the API/content/save/DB versions in the candidate manifest and preserve migration checksums. Use the packaged examples, production PHP executable and private recovery procedure. [Package initialization](../release/INTEGRATION.md) · [Recovery operations](operations.md)

## Route and cache checks

Keep the package's game-local `.htaccess` and the host's verified LiteSpeed PHP handler together. Route the original URI, method and query for the complete nested `api/v1` namespace to its single PHP entry point. Do not redirect API requests into the HTML game. Require support for the supplied rewrite, header, directory-index and option directives or configure their equivalent scoped to this game. On the local Apache 2.4 fixture, the game directory required explicit permission for MultiViews via `AllowOverride FileInfo Indexes Options=Indexes,MultiViews`. Its parent allowed FollowSymLinks for the tested cutover and rewrite. Disable listings and MultiViews, deny requests for Apache control files, and serve the correct MIME types for JavaScript, CSS, images, audio and GLB. Confirm that the HTTP handler executes the game PHP front before routing traffic to it. The production service admits the previously verified LiteSpeed boundary. Generic FastCGI SAPIs return unavailable on configured stateful requests. [Transport checks](implementation/hosting-header-admission.md)

The game-local rules disable gzip and Brotli for the PHP API front controller. On LiteSpeed a compressed save response acquired the HTTP ETag `"save-1-gzip"` while the saved revision in JSON was `"save-1"`. For a disposable staged slot, check that an ordinary browser GET returns its exact strong revision tag, a conditional write advances the slot, and a stale write receives HTTP 412. Static assets can still negotiate compression. [LiteSpeed compression controls](https://docs.litespeedtech.com/lsws/cp/cpanel/compression/)

Verify the active play path in a fresh browser and check actual GET responses. The shell, manifest, credits and stable media require `Cache-Control: no-cache`. Fingerprinted JS/CSS may return `public, max-age=31536000, immutable`. Every API success, error and callback requires `no-store`. Verify a backend outage in isolated staging too. Stop the staging game worker, request session, save and both callback paths, and check for exactly one `Cache-Control: no-store` on each gateway-generated 503. The site must still serve its normal static bytes and headers. Restart the worker and repeat normal game checks. Keep these headers through intermediary caches. The HTML shell permits only same-origin scripts. Each callback owns its separate script policy. Redact raw callback queries, cookies, CSRF values, receipt headers and request bodies in the front-end server as well as the game service. Retain a recoverable prior release and account for already-open tabs using the prior version's fingerprinted chunks at cutover. [Delivery contract](../specs/001-physical-layer-underworld/contracts/delivery.md)

## LiteSpeed host integration

The November 29 test put the game and two precompressed HTML representations under one new access-controlled parent on the existing site. Only that parent and its dedicated verifier have web-server configuration. The public stage uses a build with its exact nested prefix, and its relocated PHP front controller uses the selected release's verified private extraction. Keep the production-base candidate for the real play route. The public manifest, shell and bundle names depend on the compiled prefix. [Recorded artifact comparison](evidence/spec001/staging.md#november-29-godaddy-staging)

### Bind trusted PHP settings

On this LiteSpeed handler, per-directory `SetEnv` made a single named value readable while the process environment enumerated by the packaged entry lacked all six settings. The original entry returned 404. The following operator-only adapter was tested on PHP 8.4 with the LiteSpeed SAPI. Place its two files in one mode-0700 directory outside all document roots. Set both files to 0400. Keep the game configuration named inside the binding at 0600 in a 0700 directory. Keep the containing directories, files and bound entry under the operator's control.

1. Store this JSON as `web-environment.json`. Substitute the actual canonical absolute paths and validated nested URL prefix. The JSON string for `NQ_DOCUMENT_ROOTS_JSON` must enumerate every applicable document root. Preserve the order of the six names, and keep the game base's trailing slash.

```json
{
  "entry": "/operator/web/stage/network-quest/api/v1/index.php",
  "environment": {
    "NQ_ENVIRONMENT": "staging",
    "NQ_PACKAGE_ROOT": "/operator/private/versions/verified-release",
    "NQ_CONFIG_FILE": "/operator/private/config/game.json",
    "NQ_DOCUMENT_ROOTS_JSON": "[\"/operator/web\"]",
    "NQ_GAME_BASE": "/stage/network-quest/",
    "NQ_API_BASE": "/stage/network-quest/api/v1"
  }
}
```

2. Store the following as `web-entry.php` beside the JSON. It admits only the exact canonical front controller and the six private operator values. The shutdown handler restores each previous process-local value.

```php
<?php
declare(strict_types=1);

(static function (): void {
    $previous = [];
    register_shutdown_function(static function () use (&$previous): void {
        foreach ($previous as $key => $value) {
            putenv($value === false ? $key : $key . '=' . $value);
        }
    });
    try {
        $binding = json_decode(
            file_get_contents(__DIR__ . '/web-environment.json'),
            true,
            flags: JSON_THROW_ON_ERROR
        );
        if (PHP_SAPI !== 'litespeed' ||
            realpath($_SERVER['SCRIPT_FILENAME'] ?? '') !== $binding['entry']) {
            throw new RuntimeException();
        }
        $keys = [
            'NQ_ENVIRONMENT', 'NQ_PACKAGE_ROOT', 'NQ_CONFIG_FILE',
            'NQ_DOCUMENT_ROOTS_JSON', 'NQ_GAME_BASE', 'NQ_API_BASE'
        ];
        if (array_keys($binding['environment']) !== $keys) {
            throw new RuntimeException();
        }
        foreach ($keys as $key) {
            $value = $binding['environment'][$key];
            if (!is_string($value) || $value === '' || str_contains($value, "\0")) {
                throw new RuntimeException();
            }
            $previous[$key] = getenv($key, true);
            if (!putenv($key . '=' . $value)) {
                throw new RuntimeException();
            }
        }
    } catch (Throwable $failure) {
        http_response_code(503);
        header('Cache-Control: no-store');
        exit;
    }
})();
```

3. Configure the gated parent as shown. The game has one public PHP entry. Basic authentication uses a dedicated, newly created child of the host's restricted verifier directory. Supply the verifier through the host's normal access controls. After installation, test anonymous, authorized and second anonymous GETs in sequence, then verify the configured guest response comes from the packaged release. The observed statuses were 401/200/401 for the gate and 200 for the guest bootstrap.

```apache
AuthType Basic
AuthName "Network Quest private staging"
AuthUserFile "/operator/private/http-verifiers/network-quest/realm"
Require valid-user
Options -Indexes
Header always set X-Robots-Tag "noindex, nofollow"
Header always merge Vary "Authorization"
<Files "index.php">
  php_value auto_prepend_file "/operator/private/binding/web-entry.php"
</Files>
AddType model/gltf-binary .glb
```

For a registration change, create a fresh mode-0600 configuration under a 0700 parent. Validate it with the shipped configuration, game DB and independent ledger classes. Write a new private 0400 binding containing the validated config path, compare the active binding with its previously read bytes, and rename the new file over it on the same filesystem. Confirm the actual guest response and each configured provider's exact client, callback, scopes and PKCE on a fresh staged session. Restore the preceding binding on a failed entry check. A provider start validates the application configuration. The real provider exchange must still be observed through the game. Use a separate empty game database, ledger and rate key for the real controlled test accounts. Keep the preceding synthetic store available for a scoped rollback. On November 29 the operator bound GitHub first, then added Google to the same controlled-provider store. An existing guest session retained its CSRF token and received no replacement cookie. Both registered starts passed after the second switch. [Hosted registration checks](evidence/spec001/staging.md#dedicated-google-registration-and-session-continuity)

### Serve HTML representations on this host

The host added Real User Metrics scripts to plain HTML even after receiving `no-transform`. The game CSP blocked them. For normal gzip-capable browsers, verified precompressed copies delivered the exact shipped HTML, the correct MIME type and a single content encoding. The static fallback supports explicit identity and `gzip;q=0`. The Account-level Real User Metrics setting applies beyond the game. [Hosted browser observations](evidence/spec001/staging.md#november-29-godaddy-staging) · [GoDaddy Real User Metrics](https://www.godaddy.com/en-uk/help/why-am-i-signed-up-for-real-user-metrics-31969)

1. Under the same stage gate as `network-quest/`, create a sibling directory `representations/`. Generate each file from the verified **prefix-matched** public payload. The following Python runs from that parent, once per release in an empty versioned destination.

```python
from pathlib import Path
import gzip

destination = Path("representations")
destination.mkdir()
for source, name in [
    ("network-quest/index.html", "shell.html.gz"),
    ("network-quest/credits/media.html", "credits.html.gz"),
]:
    original = Path(source).read_bytes()
    encoded = gzip.compress(original, mtime=0)
    assert gzip.decompress(encoded) == original
    (destination / name).write_bytes(encoded)
```

2. Append these rules to that **game-specific parent**. Replace each literal `/stage/` with the configured protected stage prefix, escaping any regular-expression metacharacters in the conditions. The original and encoded HTML vary on Accept-Encoding. Only the game root, its explicit index and the credits select the precompressed files.

```apache
<FilesMatch "\.html$">
  Header always merge Cache-Control no-transform
  Header always merge Vary "Accept-Encoding"
</FilesMatch>
RewriteEngine On
RewriteOptions InheritDownBefore
RewriteCond %{REQUEST_URI} ^/stage/network-quest/(index\.html)?$
RewriteCond %{HTTP:Accept-Encoding} "(^|,)[[:space:]]*gzip([[:space:]]*;[[:space:]]*q=(1(\.0{0,3})?|0\.(0{0,2}[1-9][0-9]{0,2}))|)[[:space:]]*(,|$)" [NC]
RewriteRule ^ /stage/representations/shell.html.gz [END]
RewriteCond %{REQUEST_URI} ^/stage/network-quest/credits/media\.html$
RewriteCond %{HTTP:Accept-Encoding} "(^|,)[[:space:]]*gzip([[:space:]]*;[[:space:]]*q=(1(\.0{0,3})?|0\.(0{0,2}[1-9][0-9]{0,2}))|)[[:space:]]*(,|$)" [NC]
RewriteRule ^ /stage/representations/credits.html.gz [END]
```

3. Put these directives in `representations/.htaccess`. Keep the HTML CSP in sync with the selected game package. The explicit encoding declaration and compressor guards stopped LiteSpeed from encoding the representation a second time.

```apache
Options -Indexes
AddEncoding gzip .gz
SetEnv no-gzip 1
SetEnv no-brotli 1
RewriteEngine On
RewriteRule "\.html\.gz$" "-" [T=text/html,E=no-gzip:1,E=no-brotli:1]
<FilesMatch "\.html\.gz$">
  ForceType text/html
  Header set Cache-Control "no-cache, no-transform"
  Header merge Vary "Accept-Encoding"
  Header set X-Content-Type-Options nosniff
  Header set Referrer-Policy no-referrer
  Header set Content-Security-Policy "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self'; connect-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'"
</FilesMatch>
```

4. Request each of the three HTML URLs with gzip, identity and `gzip;q=0, identity`. Inspect the raw response, decode gzip exactly once, and compare the result with the verified shell or credits. Check Content-Type, Vary, Cache-Control, CSP and the original game API separately. With identity encoding, verify the game behavior and the CSP blocks in a clean browser. On the protected stage, check a second anonymous GET after an authorized request to the immutable JS asset.

## Updating a running protected stage

For a same-schema, same-service client change, verify the new prefix-specific package and default-prefix archive independently, including the common private tree, media, migrations and recipe. Keep both archives in the private version handoff. The November 29 update streamed verification without a second full extraction.

Build a complete successor for the existing protected directory in a private location on the same filesystem. Copy its access rules and representations, add the verified new public game files and preserve prior compatible fingerprinted assets. Validate every public file and the compressed HTML against the selected manifest. Prove Linux `renameat2(RENAME_EXCHANGE)` with two disposable private directories on the actual host. Exchange the complete protected stage and successor in one operation. The old directory becomes the private rollback target. Compare manifest, gate, API, prior/new asset responses and both compressed representations. Keep a disposable pre-update tab open to exercise session continuity, and check the updated wording in a fresh guest context. [Observed staging cutover](evidence/spec001/staging.md#retention-disclosure-update-on-the-protected-stage)

A retention change also requires the packaged ledger’s singleton and its runtime configuration to agree. Rehearse the forward and reverse transition with a disposable marker before changing the controlled-provider store. On this stage, a temporary private reader/writer guard selected only the two trusted operator configurations according to the committed ledger generation. Existing requests stayed online while earlier PHP dispatches drained. Under the guard and existing ledger lock, conditionally update only the matching singleton, atomically select its matching configuration, reopen through the packaged classes and verify DB/ledger/lock identity and guest continuity. Restore the previous front-controller binding rules and confirm the original PHP front bytes. Keep both provider registrations and their sessions bound to the existing store throughout. The retention floors and production enrollment requirements are recorded in the operations guide. [Recovery case controller](operations.md#recovery-case-controller)

## Verify the protected stage

- Record the hosted version and compare its release manifest and served asset bytes with the verified archive. Enter the game through the staged detail link. Start a guest adventure in the Arrival Lift, close Scene, press W, and click the visible Titan's Workshop label on the room image. Verify that The Titan's Workshop opens and its room art loads. Exercise reload and failure recovery through the staged game. Compare the chosen arcade listing, another game, analytics health and certificate-validation routes with their read-only baselines. Use route status, stable content or a version fingerprint appropriate to each surface. For a changing live analytics store, use an existing aggregate read-only health check and verify that game configuration, paths and jobs target their dedicated stores.
- Verify private-boundary denials with approved staging fixtures. Include the game SQLite files and journals, independent ledger, configuration, vendor sources, logs and backup location. Keep health checks and evidence free of real private values. Confirm both provider callbacks use the exact registered HTTPS origin and paths. Complete real Google and GitHub login, cancellation, separate-browser restoration, account isolation and conditional save checks with dedicated test identities on the staged candidate. Record observed status, versions and results through the original game tab. [SAVE acceptance](../SPEC.md) · [Staging evidence](evidence/spec001/staging.md)
- Confirm backup freshness, independent key and ledger recovery, retention coverage and the recorded rollback procedure on this host. Preserve the prior code, scoped site changes, tested recovery artifacts and their private locations. Keep all verification on the protected stage during the release hold. Spec 001a and renewed owner authorization precede public smoke or any listing change. [Recovery drill](evidence/spec001/recovery-drill.md) · [Execution sequence](../specs/001-physical-layer-underworld/tasks.md)

## Switch and recover

Drain game writes using the package's `private/server/bin/backup.php` command and the protected ops configuration. Gate game ingress and stop/drain old workers, including workers from an earlier version that may predate the drain. Verify there are no in-flight writes, capture and validate fresh game and independent ledger backups, then migrate or switch the public mapping, trusted PHP version path and running workers together. Verify the active release, API and last acknowledged save before resuming writes. If verification fails, keep ingress drained and retain the affected release for diagnosis.

When the previous code reads the current schema and content safely, restore its matched public and private code and keep the current database. For an incompatible change or disaster, admit an eligible signed recovery case through the packaged recovery-case controller before it invokes the packaged PHP restore command. Use the enrolled private output, check the case deadline, deletion cutoff and every current acknowledgement, and monitor and sweep the case on schedule. A stale pre-release database cannot replace newer acknowledged progress. Recheck the game, both providers, save revision, staging sentinels and the external deletion ledger after the switch. Record the selected target, times and outcome privately. [Recovery case controller](operations.md#recovery-case-controller) · [Observed rollback cases](evidence/spec001/recovery-drill.md)

Copyright 2026 John Capobianco. SPDX-License-Identifier: CC-BY-4.0.
