# Jibril OS: recent engineering work

Record date: 4 December 2026. This is a sanitized documentation record, not a production-readiness certificate.

Kyle owns the product direction, visual references, priorities and release decisions. Claude B/C implement bounded assignments; Codex coordinates, integrates and reviews evidence. A worker result and independent acceptance are different kinds of evidence.

## Status vocabulary

- **VERIFIED ARTIFACT:** the named source or saved report was inspected for this record. Historical execution is identified separately.
- **REPORTED EXECUTION:** a preserved delivery/test report records the result; this documentation pass did not rerun it.
- **PROPOSED:** a target design or next milestone, not a working integration.
- **BLOCKED / UNVERIFIED:** missing acceptance, access or release work is stated explicitly.

## App and release work

| Area | Evidence and state | Remaining limit |
|---|---|---|
| Private Jibril OS workspace | VERIFIED ARTIFACT: the selected runtime release is `20261203-progress-goals`. Its source is copied release artifacts with later static patches, not a clean canonical Git commit. | A public documentation commit does not identify the private server's executing bytes. Release hashes are required. |
| Home glass exploration | VERIFIED ARTIFACT: Home-only CSS/renderer candidate and synthetic screenshots exist; the saved browser report records 23 passing checks. | This report is historical synthetic acceptance, not proof of live deployment. |
| Approved 2.5D visual direction | VERIFIED ARTIFACT: the owner selected a generated visual concept with floating glass, translucent material, teal/champagne reflections and restrained depth. | Generated concepts are not screenshots of a functioning release. |
| All-page glass and motion pass | VERIFIED AND ACTIVATED at 2026-12-04T22:14:27.239Z. Scope includes shared surfaces, navigation, hover/focus, motion and resource discovery. | The release evidence below records the tested asset hashes and private rollback state. |
| Cloud Creative Studio | PROPOSED: a cloud-first story, image, video and thumbnail workflow. | No cloud generation adapter or account connection is claimed by the planning documents. |

## Exact-scope approval work

VERIFIED ARTIFACT: the final bounded backend handoff and candidate exist. REPORTED EXECUTION: the final combined synthetic acceptance command recorded **99/99 passing, exit 0, zero skipped**. This documentation pass did not rerun those checks.

- **Claude C:** strict expected-version approval/rejection handling and orchestrator caller migration. The report records 400 for missing/malformed versions, 409 for stale versions, and preserved exact-version decisions and safe replay.
- **Claude B:** retired the unversioned approval route, paired displayed scope with the authoritative version, preserved no-tools decisions, and requested re-review on 409 without an automatic approval retry.
- **Codex:** reviewed bounded prompts and diffs, reproduced the defect, caught a scope/version pairing gap and empty-scope regression, assembled the candidate, and ran the final combined checks recorded in the handoff.

The production candidate changes are in `coord-lifecycle.mjs`, `bridge.mjs`, `index.html` and `os-orchestrator/service.mjs`. They are a limited integration package, not a complete deployable runtime. Other implicit-version callers/tests still need migration and broader acceptance.

One Claude C harness follow-up recorded **32/33 and FAILED** because required monitor dependencies were not staged. Codex later completed isolated source/asset staging and recorded 33 passing access cases. The original failed receipt remains failed; the later result does not rewrite it.

**Not established:** full terminal end-to-end acceptance, browser/live-host acceptance for this backend change, public customer isolation, or deployment of this backend candidate.

## Repository boundary

- [Jibril OS](https://github.com/kylegonzales-droid/jibril-os) is the public showcase/documentation destination for this record. The earlier public product architecture remains a draft review proposal: [PR #1](https://github.com/kylegonzales-droid/jibril-os/pull/1).
- [Blackforge](https://github.com/kylegonzales-droid/Blackforge) contains private workspace implementation history. Its working tree contains unrelated and private state; bulk staging is inappropriate.
- [AI Content Agent](https://github.com/kylegonzales-droid/ai-content-agent) is the content-pipeline source destination. Generated films, stills, weights, databases and credentials belong outside commits.

Public architecture, reviewed source code and private deployment are three different states. This record does not merge them.

## Evidence handling

The underlying reviewed artifacts are the bounded backend final report/readiness/logs, cloud planning document/source list, Home candidate/browser report and release entry point. Private absolute paths, machine addresses, account/session details, task messages and raw logs are intentionally omitted from this public copy.



## Activated optical-glass release

Build `20261204-optical-glass` is live as a five-asset static patch. HTTPS readback matched each SHA-256 and health was200 before/after. The entry point, backend, accounts, permissions and processes were unchanged. Exact prior asset bytes are retained privately for rollback.

Independent synthetic acceptance: **72 all-page checks, 91 chat checks and 16 terminal checks; 179 total passing**. These do not establish a real worker/model reply, physical-device control, Firefox/Safari behaviour or commercial readiness.

The app now has shared light/dark optical glass, inside-edge reflections, a sliding navigation lens, short route/title reveals, stable keyboard/touch targets and bounded mouse spring depth on Home/resource cards. Reduced motion stops motion; forced colours use solid surfaces. Reduced-transparency CSS is present but has not been measured on a physical device. Custom-accent primary text uses measured foreground selection; colour cross-fades were removed to avoid transient low contrast.

Resources adds17 searchable official references with combined category filters, safe external links and explicit planned/optional/reference labels. It does not connect providers or authorize spending. The UI gallery uses actual production surfaces.

Claude B reviewed the staged source and found theme/contrast/nesting risks. Codex corrected them and independently reran acceptance. Claude C was asked for recent-source inventory; its final response was not assumed complete.

### Served asset fingerprints

| Asset | SHA-256 |
|---|---|
| `product.css` | `9209612bf9fa3cdfab9e8bc181385b70ad5370cfa5547e4321bc8a2a96874005` |
| `particles.js` | `2f534eaba0017d76d8b0c04cfa43b2472b016fa27ed01338d9603fee304de88d` |
| `runtime.js` | `433c39f099c4072128b0cf54a00c177ba993b1fa6e8d36076f36bbe3d45a31a0` |
| `beta.js` | `1f2199332acf9eec0d6b071d10e4a563b7243b52c21a5fd7a547c910fd3536d5` |
| `index.html` | `7347e7a278c689443dac67b8b6a96cc73e9c470d1984a3257a348402923437b5` |

### Failures kept in the private review record

An initial harness expected the old Members title; it now waits for actual navigation completion. Old chat waits read the retained page before navigation finished; they now wait for aria-busy to clear and actual send submission. A real phone grid conflict collapsed chat to zero height; explicit workspace rows fixed it. A test caught transient low contrast during custom-accent cross-fades; foreground and background now switch together. The first activation preflight stopped because two candidate edits had accidentally been captured as baseline hashes; all original live assets were proven unchanged against an earlier immutable manifest before that record was corrected. No failing check was relabelled or removed.
