# Delivery plan, threat model and acceptance gates

All implementation and target tests here are PROPOSED. Existing checks are separately documented in 01-CURRENT-SYSTEM.md. This backlog does not authorize a deployment or purchase.

## Prioritized bounded backlog

Assignments name roles, not dispatched jobs. No Claude worker has received a new build task in Phase 0.

| ID | Priority / owner | Bounded output | Acceptance / dependency |
|---|---|---|---|
| A0 | P0 / Codex + owner | Approve this architecture and select a clean repository destination | Design decisions recorded; no secrets/history copied; current private app unchanged |
| A1 | P0 / Codex | Extract allowlisted product source with manifest, attribution and reproducible build | Track complete release to a clean commit, SBOM/licenses, secrets scan including history, deterministic build; depends A0 |
| A2 | P0 / backend engineer (C role) | Workspace/membership schema and server-side authorization in isolated branch | Composite tenant FKs, transaction context and RLS; all A/B API negative tests pass; depends A1 |
| A3 | P0 / backend engineer | Verified identity, invitations, session/revoke workflows | Two synthetic customers, reset/revocation/MFA requirements, role ceilings and stream revocation; depends A2 |
| A4 | P0 / Codex + execution engineer | Two isolated runner environments and tool broker | No route/mount/session to owner PC, bounded resources/egress, hostile filesystem/network probes pass; depends A0/A1, no public ingress |
| A5 | P0 / backend engineer | Durable queue, outbox, attempt fencing and exact-scope approvals | Duplicate/crash/lease/reconciliation tests; require version-bound decisions on every public action path; depends A2/A4 |
| A6 | P1 / adapter engineer | One customer-owned API adapter, then a second independently | Connection ACL, no key leakage, streamed output, errors, metering and cancellation; depends A2/A5 |
| A7 | P1 / frontend engineer (B role) | Workspace switcher and tenant-scoped chat/tasks/events | Existing glass tokens, correct context, real states, zero private owner menus, mobile and accessible keyboard flow; depends A2/A3/A5 |
| A8 | P1 / backend + frontend | Sandbox-only terminal viewer/control | View versus control permissions, reconnect read-only, TTL/revoke, safe output, no desktop sessions; depends A4/A5/A7 |
| A9 | P1 / backend + operations | Export, deletion, retention, usage/budgets | Delete A without touching B; restore replays tombstones; parallel dispatch cannot overreserve; depends A2/A5/A6 |
| A10 | P1 / independent reviewer | Two-workspace adversarial integration pass and recovery drill | All threat tests below pass; review failures unchanged; no customer pilot until accepted |
| A11 | P1 / owner + operations | Private invited pilot release plan | Quotes, legal/provider gates, support owner, incident/rollback runbook; explicit release approval required |
| A12 | P2 / adapter engineer | Hosted coding SDK/CLI support | Adapter-specific auth/terms, sandboxing, conformance, output safety and budget tests; not a prerequisite to API-first pilot |

Estimated effort, not a commitment: Phase 0 review is now ready. A1–A3 and contract tests are a first implementation tranche; A4–A6 are a second; A7–A10 are integration/acceptance. A public execution product should be estimated in engineer-weeks after a sandbox benchmark, not promised for tomorrow. Existing private features reduce UX work but do not remove isolation, security or operational work.

## Two-workspace acceptance fixture

Create synthetic A and B with distinct verified users, owners, members, viewers, projects, agents, connections, artifact sentinels, budgets and task VMs. One identity may belong to both; membership in A grants nothing in B. Use disposable fake keys and stub provider responses for failure tests, then one authorized real provider conformance test with a capped budget before pilot. No owner personal files or accounts in fixtures.

### Required tests

| Test ID | Threat / behavior | Definition of done |
|---|---|---|
| T01 | IDOR/cross-tenant object IDs | A cannot list/read/search/count/change B project, task, agent, workflow, connection, artifact, approval, usage, export or event cursor; uniform non-disclosing denial |
| T02 | Cross-tenant FK and RLS | A task referencing B project/connection/artifact fails in DB and API; absent context denies reads/writes; migration role cannot leak into pooled app connection |
| T03 | Identity and invite abuse | Wrong recipient, expired/replayed token, forged role/workspace, login CSRF, unverified identity and session fixation rejected; owner transfer preserves owner invariant |
| T04 | Revocation during activity | Revoke member/connection while SSE, terminal and task run; stream/control/grants close within proposed 5-second target; expired workers cannot commit |
| T05 | Filesystem/escape paths | Traversal, symlink, junction, archive zip-slip, absolute path, Unicode/encoded path variants and shared temp/HOME probes cannot reach B or host data |
| T06 | Secrets exfiltration | Prompt injection, tool output, logs, crash dump, export and terminal attempt do not reveal broker-held keys; denied network cannot tunnel them; document unavoidable CLI credential exposure |
| T07 | Network/SSRF | Block loopback/private/metadata/owner networks for IPv4/IPv6, redirects and rebinding; permitted provider access still works through gateway |
| T08 | Approval confusion | Change tool argv/cwd/diff/model/target/resource/scope after review → reject; expired/replayed/cross-tenant/self-asserted/legacy-unversioned decisions cannot execute |
| T09 | Duplicate and crash delivery | 20 concurrent identical submits create one durable task/action; changed ancillary fields conflict; crash before/after dispatch and stale worker fence do not double-apply |
| T10 | Ambiguous external side effect | Provider accepts but response lost; side effect becomes needs_reconciliation, not automatic retry; action ID/receipt resolves truthfully |
| T11 | Cancellation and limits | Kill/revoke during tool and model call; no subsequent tool action; unconfirmed stop stays uncertain; fork/memory/disk/CPU/output limits protect B |
| T12 | Budget races | Concurrent agents reserve against one account; max-token/compute limits, retries and handoffs share budget; revoke key/429 updates truthful state |
| T13 | Terminal/stream isolation | B cannot attach to A, guess PTY ID, reuse URL/token or take control on reconnect; one controller, viewport limits, bounded output and escape-sequence policy |
| T14 | Memory and caching | A sentinel never appears in B via search, RAG, embeddings, prompt cache, workflow reuse, provider conversation IDs, logs, error text or notification payload |
| T15 | Deletion/export/restore | A export contains only A; A deletion removes live files/indexes/keys/tasks; backup expiry and tombstone replay proven; B intact |
| T16 | Provider conformance | Capabilities declared correctly; revoked/expired key, unavailable model, 429, interrupted stream, unsupported tools and malformed usage handled without fabricated success |
| T17 | Public web auth | Secure cookies, session expiry, durable throttle, trusted proxy rules, exact allowed origins, CSRF, CSP/XSS/file download and WebSocket origin checks pass |
| T18 | UX correctness | Desktop/mobile, keyboard, screen reader, reduced motion/transparency, internal scroll/drafts; no reveal on every poll; real loading/errors and unknown usage shown accurately |
| T19 | Supply chain/release | Clean locked build, dependency/license/secret scan, hashes, no private DB/upload/log/auth file in image/history; signed/promoted immutable artifacts |
| T20 | Recovery and operator access | Restore within target RPO/RTO, no lost approved scope/duplicate effect; support cannot silently impersonate; operator actions are separately audited |

## Threat model

Assets: customer identity, source, artifacts, messages, secrets, budgets, task authority and audit evidence; owner's private PC is an excluded protected asset. Actors include malicious tenants, compromised model/tool output, hostile repositories/dependencies, stolen sessions, overprivileged operators and compromised runners.

| Boundary / attacker | Risk | Required control | Residual risk / gate |
|---|---|---|---|
| Browser → API | Forged tenant/role, session theft, CSRF, abuse | Verified identity, membership/resource checks, safe cookies, origin, durable rate limits | Public penetration testing and auth review required |
| API → DB/objects/cache | Missing predicate or pooled context leaks data | Composite tenant constraints, RLS, private object gateway, tenant cache keys | Privileged role and backup paths need separate tests |
| Model → tools | Prompt injection fabricates permission or expands scope | Immutable task grants, server-side approvals and tool broker | Approval fatigue; UI must show actual side effects |
| Runner → host/other tenants | Escape, shared filesystem or credential reuse | Dedicated VM/microVM boundary, host patching, per-tenant identities, no shared sessions | Hypervisor/kernel vulnerabilities remain; operations responsibility |
| Runner → network/provider | SSRF, secret leak, spending abuse | Egress policy, secret broker, reserve/settle, per-call caps | External provider compromise/billing lag not eliminated |
| Queue → external side effects | Duplicate delivery, stale execution | Outbox, stable action ID, fencing, reconciliation | Universal exactly-once impossible without downstream cooperation |
| Operator → customer data | Overbroad support/admin access | Separate roles, recent auth, time-limited audited access | Emergency access process and review required |
| Retention → backups | Deleted data returns after restore | Tombstones, lifecycle jobs, bounded backup retention | Legal holds/provider retention must be disclosed |
| Release → production | Dirty artifact or dependency exposes secrets | Allowlisted extraction, pinned build, SBOM, history scan | No exhaustive scan completed in Phase 0 |

## Technical debt and migration risk

1. **Provenance:** freeze a SHA-identified source snapshot before extraction; preserve authorship and licenses. Do not overwrite active B/C candidates. Establish a reviewed first product commit independently of Blackforge's dirty branch.
2. **Schema:** current global owner/editor/viewer roles do not map automatically to workspace administrator/member/tool grants. Preserve original semantics during explicit migration; do not promote all existing project owners to platform administrators.
3. **Data:** no automatic private-DB migration. Start two synthetic tenants. Later import requires owner-selected allowlisted content, tenant assignment, file rights and deletion review. Never export private cookies, usage caches, terminal bindings or absolute paths.
4. **Execution:** remove private live-hub adapter from public composition. Keep interfaces only after tenant-scoped contracts/tests exist. Private pipes and worker registry cannot be mounted in customer sandboxes.
5. **Approvals/idempotency:** retain helpful existing tests, but upgrade global version enforcement and distributed action semantics. Current in-process locks do not survive multiple API replicas.
6. **UI:** preserve drafts and messages without duplicating legacy screens. Replace preview labels truthfully by deployment state. Public Home may reuse glass design; private owner-device controls remain excluded.
7. **Operations:** scheduled desktop tasks and Tailscale are not the public service supervisor. New public ingress, auth callback, backup and sandbox fleet need explicit deployment records and rollback.
8. **Licensing:** validate code ownership, xterm/font attribution and provider marks. A clean repository does not automatically remove license obligations or make the entire parent repository redistributable.

## Release gates and rollback

Gate D0: design accepted. Gate D1: clean tracked artifact + identity/tenancy negative suite. Gate D2: execution isolation + tool/budget contracts. Gate D3: provider conformance + deletion/recovery. Gate D4: independent adversarial review and owner-authorized private pilot. Public release is a separate approval after pilot results.

Use additive/expand-contract migrations, versioned API and task contracts, immutable build hashes and per-feature kill switches. Roll back code only against a tested compatible schema; never roll back a live DB to discard customer writes. A rollback must not re-enable a deprecated insecure approval path. Pause dispatch if compatibility is uncertain. Keep the private OS unchanged throughout.

## Phase 0 completion checklist

| Deliverable | Status |
|---|---|
| Existing system inventory with revisions/paths | VERIFIED evidence recorded; exact product Git commit BLOCKED and explicitly disclosed |
| Public-readiness gaps | VERIFIED source findings, public launch BLOCKED |
| Diagrams/trust boundaries | PROPOSED target and VERIFIED-source current map supplied |
| Database/authorization design | PROPOSED, supplied |
| Provider compatibility | VERIFIED official surfaces + PROPOSED adapters + BLOCKED commercial/CLI gates |
| Prioritized backlog | PROPOSED, bounded dependencies and acceptance supplied |
| Threat model/tests | PROPOSED matrix supplied; current DEMO checks separately labeled |
| Debt/migration | VERIFIED current risks + PROPOSED migration supplied |
| Cost/dependency analysis | VERIFIED current dependencies, PROPOSED assumptions, vendor quotes BLOCKED |
| Draft PR or documentation proposal | Documentation proposal supplied locally; no push/merge/deploy |

No PENDING design items are silently treated as implemented. Remaining external facts: canonical destination, vendor selection/quotes, legal review, independent security assessment and actual two-workspace execution validation.
