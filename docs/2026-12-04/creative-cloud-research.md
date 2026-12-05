# Creative Studio: cloud-first research and design

Status: **PROPOSED**. Research record dated 4 December 2026. The underlying planning document and source list were inspected for this record; provider documentation was previously researched, not re-fetched during this documentation pass. Account access, current quotas/prices, output quality and Jibril end-to-end connections remain untested.

## Intended experience

One project workspace inside Jibril OS, with Story, Images, Video and Thumbnails. Reuse existing projects, conversations, review controls and design primitives. A generated concept image describes visual direction only; it does not prove any provider connection.

```mermaid
flowchart TD
    A[Authorised brief and references] --> B[Structured script and shot plan]
    B --> C[Human review of scope and budget]
    C --> D[Selected cloud provider adapter]
    D --> E[Durable job and real provider receipt]
    E --> F[Private asset intake with provenance]
    F --> G[Assembly, captions and QA]
    G --> H[Human approval and manual export]
```

## Capability boundaries

The content pipeline already has provider interfaces in `src/providers/ai/provider.ts` and `src/visuals/providers.ts`. The AI-video contract currently describes availability and a generation result; a complete asynchronous external job lifecycle still needs design and implementation.

The proposed adapter contract is `submit`, `status`, `cancel`, `reconcile` and `download`. Jobs retain input fingerprints, approved scope version, workspace/project ownership, provider/model, bounded variant/duration settings, provider request IDs, output hashes and measured usage where available.

Never silently resubmit an ambiguous paid request. If the provider may have accepted the job, mark it unknown and reconcile. A stopped poll is not confirmed cancellation. Credentials stay server-side; the agent receives a connection identity and bounded capabilities rather than a raw key.

## Provider and tool research

| Resource | Proposed purpose | Qualification |
|---|---|---|
| [OpenAI image generation](https://developers.openai.com/api/docs/guides/tools-image-generation) | Artwork, keyframes and reference edits | API access and an explicitly capped functional test are still required. |
| [Higgsfield API](https://docs.higgsfield.ai/docs) | Asynchronous cloud image/video jobs | [API billing](https://higgsfield.ai/creator-hub/help-center/integrations/what-is-the-higgsfield-api) is separate from website credits; do not assume a website subscription covers API calls. |
| [Comfy Cloud workflow API](https://github.com/Comfy-Org/docs/blob/main/development/api-development/quickstart.mdx) | Optional custom cloud workflow | Paid compute, compatible nodes/models and licences must be checked. |
| [Managed Comfy deployment](https://support.comfy.org/articles/2703236295-comfy-api-deploy-your-comfyui-workflow-as-an-api) | Optional managed workflow endpoint | A deployment mechanism is not an already-connected Jibril adapter. |
| [OpenArt MCP](https://openart.ai/mcp/) | Optional supported creative connection | Official OAuth/MCP is distinct from a general public API. |
| [OpenArt enterprise](https://openart.ai/enterprise/) | Separate enterprise API offering | Do not promise access without an account-specific capability check. |
| [Sharp](https://github.com/lovell/sharp) and SVG | Editable thumbnail text, crop and brand compositing | Deterministic text/layout avoids regenerating artwork for each title correction. |
| [FFmpeg](https://ffmpeg.org/legal.html) | Shot assembly, captions and QA | Review the actual build and codec licensing. |
| [Motion](https://github.com/motiondivision/motion) | Optional UI animation utility | MIT source; choose only if compatible with the app. No install is implied. |
| [React Flow](https://github.com/xyflow/xyflow) | Later workflow diagram/editor | MIT source; not needed for the first vertical slice. |
| [Remotion](https://www.remotion.dev/docs/terms) | Optional composition approach | Commercial/source-available licensing requires review; not an unconditional free default. |

## First vertical slice

1. Validate synthetic job/approval/failure contracts without paid calls.
2. Test one text provider and one image provider using owner-authorised source material and a spending ceiling.
3. Produce one short video shot through one selected adapter, retaining a genuine status and receipt.
4. Assemble approved assets and review an export with provenance and QA.

Character continuity, rights, factual accuracy and brand suitability remain human review tasks. Scripts and generated assets are drafts until reviewed. There is no automatic publishing promise.

## Cloud-first is not automatically always-on

Cloud models can serve a private PC-hosted API, but that API still needs its host online. Moving API, queue, assets and workers to independent cloud hosting is a separate milestone. A frontend-only host does not supply durable execution, tenant isolation or operational support.

