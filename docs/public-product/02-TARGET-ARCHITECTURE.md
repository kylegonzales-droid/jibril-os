# Target architecture — PROPOSED throughout

Nothing in this document is an implemented public capability. These choices target a small, reviewable two-workspace pilot, not an immediate large SaaS launch.

## Decisions

1. Preserve the private product. Public code has no import or network path to the private hub, owner terminals, owner caches or local archives.
2. Use one organization/workspace tenant boundary initially: `workspace` is the customer organization. Do not add a second ambiguous organization layer before needed. One verified identity may join multiple workspaces, with separate memberships.
3. Start with a modular Node.js/TypeScript control-plane application, PostgreSQL, private object storage and a separate execution service. Use built-in PostgreSQL job/outbox tables first; Redis and a workflow platform are optional later decisions, not requirements.
4. Reuse reviewed visual tokens, xterm renderer and interaction contracts. Preserve the current frontend initially; a React/TypeScript migration can occur behind parity tests, not as a prerequisite for tenancy. Frontend code is never an authorization boundary.
5. Linux execution plane on dedicated infrastructure, outside the owner's tailnet and desktop. Prefer disposable microVMs per task, attached to one tenant only. For the two-workspace pilot, two dedicated Linux VMs with separate OS disks and identities are an acceptable simpler initial boundary. A plain container on the owner's Windows host is not the selected boundary.
6. Customer-owned API keys first. API inference and CLI agents are distinct adapter classes. CLI support stays disabled until per-adapter isolation and commercial-auth gates pass.

## Context and trust boundaries

```mermaid
flowchart TB
  subgraph U[Untrusted client zone]
    A[Desktop or mobile browser A]
    B[Desktop or mobile browser B]
  end
  IDP[Verified identity provider: OIDC]
  subgraph CP[Control-plane trust zone]
    API[HTTPS API and BFF: auth, memberships, policy]
    ORCH[Durable scheduler + approval service]
    EV[Authorized event streaming]
    DB[(PostgreSQL: tenant constraints + RLS)]
    OBJ[(Private objects: tenant-scoped gateway)]
    SEC[Secret broker: encrypted connection references]
  end
  subgraph EX[Separate execution trust zone]
    RUN[Runner supervisor: signed task grants + fencing]
    VA[Workspace A task VM: ephemeral disk, no host mounts]
    VB[Workspace B task VM: ephemeral disk, no host mounts]
    EG[Restricted egress and provider proxy]
  end
  PA[Provider APIs]
  PRIVATE[Owner private PC, hub, terminals and tailnet]
  A --> API
  B --> API
  API --> IDP
  API --> DB
  API --> OBJ
  API --> ORCH
  ORCH --> DB
  ORCH --> RUN
  RUN --> VA
  RUN --> VB
  VA --> EG
  VB --> EG
  EG --> SEC
  EG --> PA
  RUN --> EV
  EV --> API
  PRIVATE -. no route or credentials .- CP
```

The dashed owner boundary denotes deliberate disconnection, not a connector. Browser A cannot choose tenant B by changing an ID. A task VM cannot reach control-plane admin APIs, databases, secret storage, metadata services, private networks or another VM.

## Identity, memberships and authorization

Use standards-based OIDC Authorization Code + PKCE with state/nonce validation and verified issuer/audience. The backend owns the session, with Secure/HttpOnly/SameSite cookies, CSRF/Origin protections and server-side revocation. Do not keep bearer credentials in browser localStorage. Provider selection, hosting region and identity-service pricing remain owner-review decisions.

Use `(issuer, subject)` as external identity, not a mutable email address. Verify contact ownership before invitations are accepted. If first-party passwords are later chosen, implement a separately reviewed password/recovery/MFA system; never collect Claude/OpenAI passwords.

| Operation | Owner | Administrator | Member | Viewer |
|---|---|---|---|---|
| Read assigned projects/events | Yes | Yes | Yes | Yes |
| Edit assigned projects/tasks | Yes | Yes | Explicit project grant | No |
| Invite/revoke ordinary members | Yes | Yes, within allowed role ceiling | No | No |
| Promote administrator, transfer ownership | Yes, recent authentication | No | No | No |
| View/edit budget or billing | Yes | Explicit billing grant | No | No |
| Add connection | Yes | Explicit connection grant | Explicit grant, self-owned connection | No |
| Use connection | Explicit connection ACL | Explicit connection ACL | Explicit connection ACL | No by default |
| Reveal a stored API key | Never | Never | Never | Never |
| Approve write/command/network action | Explicit tool grant and current policy | Explicit tool grant | Explicit tool grant | No |
| View terminal | Separate terminal-view grant | Separate terminal-view grant | Separate terminal-view grant | No by default |
| Control terminal | Separate short-lived control grant | Same | Same | No |
| Delete/export workspace | Owner with recent auth | Export only if delegated | Own data subject request | Own data subject request |

Workspace membership is necessary, not sufficient. Effective permission = active membership AND project role AND tool/connection grant AND task scope AND live budget AND current resource state. Organization administrator never implies infrastructure root or another tenant's access. Platform operators use a separate administration service, with time-limited audited access; no hidden support impersonation.

Invites: hashed one-use token, exact intended identity/contact, role ceiling, expiry and transactionally accepted membership. An invite carries no tool/terminal authority. Revocation invalidates current sessions/grants as appropriate, closes streams and keyboard leases, cancels queued tasks and stops active execution where policy requires. Ownership transfer cannot leave zero owners. Last-owner deletion requires explicit workspace deletion/transfer.

## Database design

PostgreSQL is selected for transactions, constraints, durable queue/outbox and defense-in-depth row security. Pin a supported version at implementation; no database install occurs in Phase 0. RLS requires careful role design: table owners and privileged roles may bypass policies. Use a non-owner, non-BYPASSRLS application role, FORCE RLS where appropriate, and separate migration credentials. [Official PostgreSQL row-security documentation](https://www.postgresql.org/docs/current/ddl-rowsecurity.html).

Every tenant-owned record includes `workspace_id NOT NULL`. Use composite unique keys `(workspace_id,id)` and composite foreign keys so a task in A cannot reference a project, connection, artifact or agent in B. UUID randomness is not authorization. Workspace context comes from verified session membership, never solely a request body/header. Each DB transaction sets a transaction-local workspace context; missing context denies all tenant rows. Connection-pool reset and background jobs must pass the same tests. RLS does not protect files, caches, runners or privileged code by itself.

| Table/group | Essential keys and data | Constraints and purpose |
|---|---|---|
| users, external_identities | user ID, issuer/subject, verified contact reference, status | Global identity only; unique issuer+subject; no provider password |
| sessions | hashed session token, user, auth time, expiry, revoked time | Device/session listing and revoke-all; no raw bearer values |
| workspaces | ID, name, lifecycle, policy version, region | Customer boundary; active/suspended/deleting/deleted |
| workspace_memberships | workspace, user, role, status | Unique membership; owner invariant |
| projects, project_memberships | workspace, project ID, user, project role | Composite tenant FKs; no global owner bypass |
| invitations | workspace, project optional, target identity, role, token hash, expiry, consumed/revoked | Role ceiling, one-use transaction |
| provider_connections | workspace, ID, provider/auth type, owner, secret reference, status | No raw secrets in this table; ACL controls use |
| connection_grants, tool_grants | workspace, subject, resource, permitted actions, expiry | No broad inferred grant from agent role |
| agents, agent_versions | workspace, agent ID, role/instructions reference, connection/model ID, capability set | Immutable executable configuration version; display identity is not a credential |
| workflows, workflow_versions, workflow_steps | workspace, ID/version, bounded DAG and bindings | No unbounded recursion; immutable task snapshot |
| tasks | workspace, ID, project, creator, state, idempotency key, canonical payload hash, policy version, budget | Unique `(workspace,creator,idempotency_key)`; payload mismatch =409 |
| task_attempts | workspace, task, attempt number, lease/fencing token, worker, heartbeat, start/end, outcome | One current claim; bounded retry; external ambiguous state recorded |
| task_events | workspace, task, monotonic sequence, type, actor, timestamp, safe payload | Unique task+sequence; authorized resumable streaming |
| approvals | workspace, task, immutable action hash, tool/args/resource/diff hash, policy and config versions, approver, expiry/status | Single-use decision; mutation invalidates approval |
| execution_grants | workspace, task, attempt, sandbox ID, allowed scope, expiry, fence | Signed short-lived capability, not a model-generated permission |
| artifacts, artifact_links | workspace, ID, task/project, opaque storage key, MIME, size, sha256, rights, retention | Private retrieval; tenant-scoped URL; no absolute host path |
| terminal_sessions, terminal_leases | workspace, task/sandbox, subject, mode, expiry, fence | One controller, explicit control, no reconnect regrant |
| budget_accounts, reservations, usage_ledger | workspace, period/currency, limits, holds, actuals, source/confidence | Atomic reservation; immutable deduplicated usage; no mixed currencies |
| outbox, delivery_receipts | workspace, task/attempt/action ID, state, destination, receipt | Same transaction as state change; deduplicating consumer |
| audit_events | workspace, actor/service, action/resource, decision, policy hash, time | Payload minimization, tamper-evident export; no keys/prompts by default |
| export_jobs, deletion_jobs | workspace, requester, lifecycle, manifest, deadline, backup expiry | Async, audited, idempotent retention workflows |

Index tenant/project lists, ready job state+scheduled time, task-event sequence, outstanding approvals, session expiry and outbox retries. Encrypt backups and secret references; enforce object and queue tenant context independently. Any later vector/RAG memory uses separate tenant namespaces and authorization before retrieval, including cache keys and embeddings deletion.

## Task orchestration and evidence

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> awaiting_approval
  awaiting_approval --> queued: authorized current approval
  awaiting_approval --> rejected
  queued --> running: atomic claim and budget reservation
  running --> awaiting_approval: new consequential action
  running --> retry_wait: known retryable failure
  retry_wait --> queued: bounded backoff
  running --> needs_reconciliation: uncertain external side effect
  running --> succeeded: validated result and evidence
  running --> failed
  queued --> cancelled
  running --> cancelling
  cancelling --> cancelled: runner acknowledges stop
  needs_reconciliation --> succeeded: confirmed receipt
  needs_reconciliation --> failed: confirmed failure
```

Cancellation has a deadline. If stop cannot be confirmed, terminate/quarantine the sandbox and show an uncertain outcome, never silently claim cancellation. Distinguish agent-produced result, runner-confirmed action, test-passed result and owner-accepted delivery.

Assignment contract: workspace, task/project IDs, assignee+agent-config version, objective, inputs by artifact ID, permitted tools, immutable scope, acceptance tests, budget/time limits, dependencies and stop condition. Handoffs create child tasks with shared parent correlation and explicit evidence. The child cannot expand authority, reset budgets or increase workflow depth.

Queue design: PostgreSQL atomic `FOR UPDATE SKIP LOCKED` claims; attempt lease+heartbeat; monotonically increasing fencing token checked by runner/tool gateway; transactional outbox for dispatch and events. A task ID is durable across reconnection. Reusing an idempotency key returns the same saved task only if the entire canonical request matches, including thread/mode/config; otherwise 409.

No universal exactly-once promise: network failures can hide external acceptance. Use stable action IDs and downstream idempotency when supported. If the provider cannot deduplicate or prove a side effect, mark `needs_reconciliation`; never blindly retry a publish, write, payment or command. Expired leases cannot commit results or continue tool calls. Stopping a lease requires sandbox termination or fencing, not merely a database flag.

Initial policy defaults, all PROPOSED: one running task/workspace, two globally in the pilot; 10-minute task wall time, 60-second tool timeout, at most two retries for known transient safe failures, 20 tool calls/task, workflow depth two, four handoffs maximum. User approval never disables hard limits. Limits become explicit plan configuration, with measured adjustment later.

## Isolation and tool gateway

Each task environment has a fresh non-root OS identity, tenant-only scratch storage, read-only approved source snapshot, explicit writable output directory, read-only base image and bounded temporary disk. No shared HOME, browser profile, SSH agent, Docker socket, provider CLI session, cloud metadata credentials, desktop drive, or host filesystem mount. Destroy task environments after artifact extraction; sanitize or destroy scratch disks before reuse. Snapshots containing customer state are never used for another tenant.

The supervisor authenticates to the control plane using workload identity/mTLS and receives one signed task grant. Customer code cannot request new grants. Provider calls go through a capability-filtering broker: retrieve only the authorized connection, restrict provider/model/tool and reserve token/cost limits. Avoid injecting raw API keys into arbitrary code when a proxy can make the request. CLIs needing a credential require separately scoped tenant credentials and a documented exposure limit.

Default-deny network egress. Permit only approved provider/artifact endpoints through a policy gateway; restrict DNS, redirects, address rebinding, IPv4/IPv6 private ranges, loopback, metadata and all owner/Tailscale networks. A URL allowlist alone is insufficient. Dependency installation/network access requires separate scope approval and reproducible source restrictions. Command approval displays executable, argv, cwd, environment names, filesystem/network scope, expected side effects and expiry. Changed commands/diffs invalidate approvals.

MicroVMs do not configure egress filtering automatically; production isolation also needs host hardening, patching, resource limits and protected control sockets. [Firecracker host guidance](https://github.com/firecracker-microvm/firecracker/blob/main/docs/prod-host-setup.md). Plain containers are not treated as the complete untrusted-code boundary; [gVisor](https://gvisor.dev/docs/architecture_guide/intro/) is a possible evaluated alternative, not an installed dependency.

Terminal backend attaches only to the task's sandbox PTY, not registered desktop terminals. Output authorization is per tenant/project/task; parse terminal control sequences safely, do not auto-open links or expose clipboard. Output limits and optional redaction cannot guarantee that arbitrary program output contains no secrets, so terminals need explicit disclosure/retention policy. View permission and keyboard control remain separate; reconnect stays view-only until explicitly requested.

## Client APIs and events

Proposed routes: `/api/workspaces`, `/:wid/projects`, `/:wid/connections`, `/:wid/agents`, `/:wid/tasks`, `/:wid/tasks/:tid/approvals/:aid`, `/:wid/tasks/:tid/events`, `/:wid/tasks/:tid/terminal`, `/:wid/usage`, `/:wid/export`, `/:wid/deletion`. All resource IDs require server-derived workspace validation.

Use SSE for ordered task updates and resumable cursors; use authenticated WebSocket only for terminal duplex. Validate ownership at initial attach, every control message, reconnect and periodic stream checks. Revocation closes existing streams. Never include session tokens in URLs. Counts, search, autocomplete, errors and export jobs enforce the same boundary. Status animations consume real state/events; no invented reasoning or progress percentages.

## Deletion, export and operations

PROPOSED defaults for review: task content/artifacts 30 days, tenant-visible audit 90 days, encrypted recovery backups up to 30 days; workspace owners may request shorter content retention. Legal requirements/holds and provider retention must be documented separately. These are product choices, not statutory periods or already configured behavior.

Deletion: recent-auth confirmation → suspend new work → revoke grants/stop tasks → scoped export opportunity → remove live rows/objects/secrets/caches/indexes → deletion manifest → age backup copies out by a published deadline. A restore replays deletion tombstones before serving traffic. Do not restore customer-deleted data as active. Record only minimal necessary financial/security records under a documented retention basis.

Export includes tasks, approved scope, evidence, project files and structured metadata, not provider secrets or other tenants' data. Use short-lived, authorized downloads. Account deletion across multiple workspaces needs ownership transfer and per-controller handling.

Privacy-by-design assessment, lawful basis, controller/processor roles, subprocessor list, regional storage/transfers, access requests, incident communications and retention policy require review before real customer data. [ICO design/default guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-by-design-and-by-default/). Phase 0 does not make a compliance certification.

Proposed pilot recovery objectives: control-plane RPO 24h/RTO 4h, explicitly tested before invitation and published without an uptime guarantee. Add sanitized health/queue-age/lease/denial/budget alerts, audit correlation IDs and a tenant pause switch. Incidents isolate affected tenants, revoke grants, preserve minimal forensic evidence and communicate verified facts. Support does not silently open customer terminals.
