# Evidence and publication boundaries

This is a public-safe documentation proposal. Detailed internal source paths, deployment metadata, audit findings, raw logs, personal data, database copies and source snapshots are deliberately excluded.

## Retained private evidence

The owner's internal package retains a file-hash manifest, signed-out probe results, original failure output, corrected gateway retest output, document checks and the detailed source inventory. This public summary reports their scope and limitations without making the private backend or its security map public.

## Official design references

- [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Firecracker production host guidance](https://github.com/firecracker-microvm/firecracker/blob/main/docs/prod-host-setup.md)
- [gVisor security architecture](https://gvisor.dev/docs/architecture_guide/intro/)
- [OpenAI API quickstart](https://developers.openai.com/api/docs/quickstart)
- [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk)
- [Codex authentication](https://learn.chatgpt.com/docs/auth?surface=cli)
- [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)
- [Claude legal/authentication guidance](https://code.claude.com/docs/en/legal-and-compliance)
- [Gemini authentication keys](https://ai.google.dev/gemini-api/docs/api-key)
- [Ollama authentication](https://docs.ollama.com/api/authentication)
- [ICO privacy by design/default](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-by-design-and-by-default/)

These were consulted on 3 December 2026. Availability, provider terms, SDKs and pricing can change; recheck before implementation. No legal/compliance certification or provider partnership is implied.

## Publishing checklist

- Documentation only under docs/public-product/.
- No credentials, session material, machine addresses, private messages or personal archives.
- No copied backend, local diagnostic logs or test databases.
- Existing public app/showcase code unchanged.
- Draft review branch and PR; no merge or deployment.
- Cost figures remain illustrative assumptions, not vendor quotes.
- Existing capability and proposed architecture labels remain distinct.
