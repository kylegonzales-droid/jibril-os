# Current baseline — public summary

Evidence cutoff: 3 December 2026. This summary intentionally omits private implementation locations and detailed security findings. The owner retains the complete internal inventory and verification records.

## What exists

| Capability | Status | Scope of evidence |
|---|---|---|
| Browser desktop shell, glass UI, chat and terminal renderer | VERIFIED source; served subset | Four deployed frontend assets matched the inspected private source snapshot. Visual/mobile acceptance was not rerun. |
| Accounts, sessions, project roles and invitations | VERIFIED source | Existing project-level application guards; not customer tenancy. |
| Project files, instructions, goals and progress | VERIFIED source | Project-scoped storage and permission logic; no claim of tenant-isolated execution. |
| Worker/task coordination and approvals | VERIFIED source and DEMO behavior | Private-owner adapter; real task execution was not exercised in this audit. |
| Terminal leases and recovery | VERIFIED source and DEMO behavior | Controls existing private sessions; does not provision customer sandboxes. |
| Backups, release procedures and previous acceptance | REPORTED | Historical reports were read; full recovery/visual/physical-device checks were not repeated. |
| Public registration, tenant isolation and hosted execution | PROPOSED / BLOCKED | Target design and acceptance gates are in this package. |
| Public provider billing and quotas | PROPOSED | Current private usage displays are not a customer billing system. |

## Repository and release provenance

The public Jibril OS repository exists and contains showcase content. Its inspected main commit is `61e7d72671399253700a53c098f9e63d739bc0ea`.

The audited private app runs from copied release artifacts with later static patches. No single clean Git commit was established for all of those bytes. Local source hashes bind the internal audit to the inspected snapshot. Neither the public main commit nor this documentation commit is claimed as the private deployed revision.

## Public-readiness gaps

- **BLOCKED:** customer workspace boundaries need separate ownership, membership, storage and authorization contracts.
- **BLOCKED:** customer tasks need separate filesystem, process, credential and network boundaries. The private owner runtime must not be reused as a shared public gateway.
- **BLOCKED:** public identity verification, recovery, durable abuse controls, revocation and complete export/deletion flows require implementation and tests.
- **BLOCKED:** all consequential actions need version-bound approvals, durable dispatch/fencing and ambiguous-outcome reconciliation.
- **BLOCKED:** provider adapters, customer-owned credentials, budget reservations and commercial compatibility require individual acceptance.
- **BLOCKED:** reproducible tracked builds, license/secret scanning, operational recovery and independent security review are release gates.

These describe product prerequisites, not a claim that a live public service was compromised or a published vulnerability report.

## Checks performed

- **VERIFIED:** current-source isolated DEMO run passed 46 behavioral tests. One copied test file failed to load because of a relative import path.
- **VERIFIED:** after correcting only that copied harness path, six gateway tests passed. Thus 52 behavioral tests passed across the applicable final runs. The original failure remains in private evidence.
- **VERIFIED:** read-only signed-out probes returned health 200, three protected API denials 401 and four matching frontend asset hashes.
- **VERIFIED:** 42 source assets and the private entry point remained unchanged during the audit.
- **REPORTED:** earlier, larger test totals belong to prior release reports and were not all rerun.
- **BLOCKED:** no two-customer isolation environment, penetration test, exhaustive dependency/license scan, real provider task or authenticated friend/device acceptance was completed here.

Tests used synthetic users and fresh SQLite databases with DEMO transports. Passing them does not demonstrate commercial multi-tenancy, uptime or production security.
