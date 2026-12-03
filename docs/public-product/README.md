# Jibril OS — public product architecture

**One workspace. Your own team of AI agents.**

Phase 0 documentation proposal, 3 December 2026. Owner: Kyle. Technical lead/reviewer: Codex, with source-review assistance.

This proposes a commercial, multi-user, multi-provider workspace. It is not an announcement of a production-ready hosted service.

## Read the plan

1. [Current baseline and readiness](01-CURRENT-SYSTEM.md)
2. [Target architecture and authorization](02-TARGET-ARCHITECTURE.md)
3. [Provider compatibility and cost model](03-PROVIDERS-AND-COSTS.md)
4. [Backlog, threat model and acceptance gates](04-DELIVERY-AND-THREATS.md)
5. [Evidence and publication boundaries](SOURCES.md)

## Recommended sequence

Start API-first with customer-owned keys. Build two synthetic workspaces with independent projects, connections, artifacts, task history and execution environments. Keep the existing private app separate. Add hosted coding SDKs/CLIs only after isolation, authentication and provider-specific commercial checks pass.

Kyle authorized proceeding with the recommended direction and pushing this proposal. This does not authorize a merge, deployment, purchase, new customer access or provider credential collection.

## Status labels

- **VERIFIED:** inspected source or an explicitly identified check; source inspection alone is not runtime proof.
- **REPORTED:** historical documentation or worker results not independently rerun here.
- **PROPOSED:** target behavior or future acceptance requirement, not implemented.
- **BLOCKED:** prerequisites or evidence missing before use.

## First measurable milestone

The Phase 0 design covers identity, tenant storage, provider adapters, durable tasks, approvals, isolated execution, budgets, privacy, operations and acceptance tests.

The next implementation milestone is a disposable two-workspace environment. All cross-workspace negative tests must pass before inviting a real customer. A login screen, a new frontend host or a private network link does not establish tenant isolation.

## Repository scope

This repository currently describes itself as a showcase. Its inspected base is commit `61e7d72671399253700a53c098f9e63d739bc0ea`. This docs-only proposal neither publishes the private backend nor proves that the repository contains the currently deployed private app. A clean tracked implementation boundary must be established separately.

No credentials, private backend code, internal host addresses, private conversations, database files or diagnostic logs are included. Detailed internal audit evidence stays private. No live app change is part of this proposal.
