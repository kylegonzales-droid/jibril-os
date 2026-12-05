# Provider compatibility, costs and dependencies

Evidence reviewed 3 December 2026. Official documentation verifies an integration surface exists; it does not verify this app supports it, or grant commercial permission. All customer integrations below are PROPOSED until tested. Pin exact SDK/runtime/model versions and recheck terms before implementation.

## Compatibility matrix

| Integration | Kind | Supported documented authentication | Proposed capability and limits | Product status |
|---|---|---|---|---|
| OpenAI Responses | Hosted inference API; SDK is a client library | Customer-owned project API key; server-side secret reference | Streamed model responses/tools where declared by selected model; Jibril implements policy/execution loop | PROPOSED first-wave adapter; no private ChatGPT session reuse |
| OpenAI Codex | Coding-agent runtime plus SDK/CLI | Official CLI supports user login and API-key modes; use customer API key for the initial programmatic adapter | Sandbox-scoped coding, events and approval integration; confirm exact pinned SDK support | PROPOSED second wave; customer subscription hosting/redistribution not approved by this design |
| Anthropic Claude API | Hosted inference API plus SDK | Customer-owned Console API key or supported cloud-provider credentials | Response streaming/tool requests; tool request is not execution permission | PROPOSED first wave; permitted commercial authentication must be retained |
| Claude Agent SDK | Agent runtime SDK | API key or documented supported cloud-provider authentication | Agent loop inside tenant environment; explicit permission callback and hard tool broker | PROPOSED second wave; do not route through consumer subscription credentials |
| Unmodified Claude Code | CLI product | User authenticates through the binary's own supported flows, subject to current commercial conditions | Separate possible hosted-CLI offering; not equivalent to adding Claude.ai login to Jibril | BLOCKED pending adapter, terms/trademark review and end-user billing design |
| Gemini API | Hosted inference API and SDK | Documented customer API key mechanism; cloud-platform IAM is a separate adapter | Supported model-specific text/vision/tools/streaming, not assumed universal | PROPOSED later adapter; restrict API scope and quotas |
| Ollama local | Customer/self-hosted inference HTTP API | Local API requires no authentication by default; Jibril runner channel must supply identity and authorization | Tenant-approved endpoint, model license, resource capacity, tool support verified per model | PROPOSED later adapter; never expose an unauthenticated local port publicly |
| Ollama cloud | Hosted inference HTTP API | Documented account API key | Separate remote inference/billing/data handling from local inference | PROPOSED later adapter; not implicitly enabled by local Ollama support |
| Generic OpenAI-compatible server | Inference protocol compatibility | Explicit endpoint allowlist plus supported credential mechanism | Only tested capabilities; protocol similarity does not prove equivalent semantics | PROPOSED, SSRF gate required; arbitrary endpoints disabled |
| Other CLIs, local models, MCP tools | Separate execution/tool adapters | Provider/tool-specific official authorization | No automatically inherited account/session access | BLOCKED until individually specified and tested |

Official references: [OpenAI API](https://developers.openai.com/api/docs/quickstart), [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk), [Codex authentication](https://learn.chatgpt.com/docs/auth?surface=cli), [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview), [Claude commercial/auth rules](https://code.claude.com/docs/en/legal-and-compliance), [Gemini keys](https://ai.google.dev/gemini-api/docs/api-key), [Ollama authentication](https://docs.ollama.com/api/authentication).

Anthropic's documentation distinguishes third-party SDK products from hosting its unmodified CLI. The former should use API/cloud credentials; third-party Claude.ai login and subscription-token intermediation are restricted. Hosted CLI conditions require direct end-user authentication/billing and other conditions. This distinction blocks a shared-subscription business model; it does not mean all hosted CLI use is categorically forbidden. Review the full current terms rather than treating login support as resale permission.

Provider logos currently exist in the private app. Public use requires trademark review; use provider names in plain text where brand-asset permissions are unresolved. Model weights have separate licenses from Ollama/the inference server.

## Adapter contract

PROPOSED versioned contract:

- Identity: provider/adapter version, customer connection ID, model ID, declared capability set.
- Capabilities: chat/streaming, image input, structured output, tool proposals, sandbox execution, terminal, cancellation, usage reports and downstream idempotency. Each declaration has a conformance test.
- Authentication: create/test/revoke connection via secret broker; no raw key returned. Never scrape cookies, copy CLI auth files or infer authority from a model statement.
- Request: tenant/task/action IDs, immutable input refs, allowed tools, max tokens/time/spend, trace ID and cancellation token.
- Events: accepted/running/output/tool-proposed/tool-approved/tool-result/usage/completed/error/cancelled. Preserve provider finish reasons and provenance; don't expose chain-of-thought.
- Errors: expired/revoked key, permission denied, model unavailable, 429 with Retry-After, transient failure, budget exhausted, ambiguous delivery and cancellation unconfirmed.
- Availability/usage: connection-specific snapshots and timestamps; unknown means unknown. Private subscription percentages are not API billing. Model availability is refreshed, not hardcoded from marketing names.
- Secrets: encrypted using per-tenant data keys with KMS or equivalent envelope wrapping; short-lived authorized retrieval; rotation/revocation; log redaction and audit without key values.

A customer connection is never silently shared across workspaces, even for the same user. An explicit future shared-connection feature would need separate owner consent, ACLs and billing attribution.

## Plans and metering

PROPOSED pilot offer: charge for workspace software, seats, stored history and bounded execution capacity; customer pays its provider directly through its own key. No unlimited-agent or unlimited-compute claims. Multi-agent identities are configuration, not independent paid subscriptions or separate security principals.

Managed inference is optional future work: require provider-specific commercial permission, a payment ledger, fraud controls, customer-visible pricing and hard reserve/settle limits before enabling it. Do not assume Anthropic's hosted-CLI usage can be resold. No payment integration is installed in Phase 0.

Ledger records: workspace, provider connection, task/attempt/action, model, input/output/cached tokens where actually supplied, compute seconds, artifact bytes, currency, unit-price version and source/confidence. Separate measured usage from estimates. Deduplicate each provider receipt; reconcile provider invoices. Never bill fabricated token counts. Task cost and provider subscription allowance are different concepts.

Before dispatch, reserve a conservative maximum for every parallel task against one atomic workspace budget. Settle on actual verified usage and release unused holds. A customer-owned key may be used outside Jibril; Jibril limits its own requests, not the whole external account. Delayed provider billing and unsupported cancellation prevent an absolute real-time spend guarantee; bound each request and leave safety headroom.

## Cost model — illustrative assumptions, not vendor quotes

Phase 0 spend: **£0 authorized purchases**. Existing local tools were used. Running public isolated compute is not assumed free.

Monthly operating cost = control-plane hosting + database + auth/email + sandbox CPU/RAM/disk time + private object storage/egress + logs/backups/security + support + payment fees + optional permitted managed inference.

| Illustrative unit input | Assumption only | Two-workspace pilot example |
|---|---:|---:|
| Control-plane/auth/DB/backups combined | £60/month fixed planning allowance | £60 |
| Task compute | 200 tasks, 5 minutes each, £0.10/task-minute placeholder | £100 |
| Storage/logs/egress | £10/month planning allowance | £10 |
| Support | 2 hours at £25/hour opportunity cost | £50 |
| Total modeled cost | Before taxes, fees and model inference | £220/month |

At a hypothetical £50/workspace/month, two workspaces yield £100 revenue and a £120 modeled shortfall. This is a capacity/pricing sensitivity example, not a proposed profitable offer or current market price. Halving task duration halves the compute component, not fixed/support costs. Idle dedicated VMs can cost more than usage-based task compute. Obtain dated vendor quotes, currency/tax assumptions and a measured task benchmark before setting prices. Customer-owned inference is excluded from agency/platform gross margin but still shown to the customer as a separate cost.

## Dependencies, licenses and operational tradeoffs

| Area | Current evidence | Proposed decision / gate |
|---|---|---|
| Product backend | Node built-ins and node:sqlite; active artifact lacks its own package manifest | Establish tracked manifest, exact supported Node pin, lockfile if adding deps, reproducible builds and SBOM |
| Terminal renderer | Vendored xterm 6.0.0, addon-fit 0.11.0, MIT license files and PINNED.md | Retain attribution, hash provenance and vulnerability review before public release |
| Font | Self-hosted Inter WOFF2, Inter-OFL.txt, PROVENANCE.md | Preserve font license; no redistribution of Apple proprietary fonts |
| Private hub dependencies | package.json lists simplewebauthn, pdfjs-dist and web-push | Do not import the whole hub into public product; review only selected code and transitive dependencies |
| Postgres | PROPOSED shared control store with RLS/constraints | Additional operational backup, migration, pooling and recovery responsibility; no install yet |
| OIDC/auth | PROPOSED external standards-based identity | Vendor/region/fees/data agreement unresolved; no new service account |
| VM execution | PROPOSED dedicated Linux VMs then disposable microVMs | Patch/image/network operations and cost; benchmark before scaling |
| Object storage/secrets | PROPOSED private object store + envelope encryption | Confirm isolation, deletion, KMS availability and access policy tests |
| React/Fastify/Redis/etc. | Not current product requirements | No framework rewrite, package install or queue service justified merely by the public redesign |

No vulnerability scan, exhaustive license audit or external commercial agreement review has been completed. These remain BLOCKED release gates, not implied approvals.
