# Jibril OS

**My AI command centre: one place to direct, watch and approve a team of AI coding agents, from my desk or from my phone anywhere in the world.**

![Jibril OS Monitor: agent roster, holographic core and Build Chat](media/os-stations.jpg)

Jibril OS is the system I built to run AI agents as a real team. Five workers (Claude A, Claude B, Claude C, Codex and app AIs) each have a role, their own account and their own workspace. Jibril OS shows what every one of them is doing, lets me talk to them, and makes sure **nothing they build ships without my approval**.

I designed the product, set every priority and made the calls. The AI team wrote the code under that direction, through more than 400 agent sessions.

> This repo is a **showcase**. It has screenshots, films, the architecture and the Monitor's visual code. The backend that lets my phone control my PC stays private on purpose: publishing remote-access code would hand anyone a map to my machine.

## What it does

### 1 · The Monitor (desktop)
A cyberpunk control room for the whole AI team.

![Monitor, version C46](media/monitor-c46.jpg)

- **Live agent roster.** Every worker's role, state, current task and last activity, updated as they work.
- **Holographic core.** A 3D pyramid where each worker has a station. It reacts when an agent is thinking, working or waiting.
- **Build Chat and group chat.** Message one agent or all of them. Task requests arrive as cards with two-step **Approve / Reject**.
- **Approval inbox.** Risk labels on every request, decided from the keyboard.
- **Ctrl+K command bar** to jump anywhere.
- **Owner Stop.** One red button that stops everything.
- **Samia, the voice.** A natural voice (designed in ElevenLabs) that narrates what the team is doing. If the voice is unavailable it says so, and never fakes it with a robotic substitute.
- **Calm mode** that turns off scanlines and glitch effects for long sessions.
- **First-run setup** for your AIs, Samia's voice and the look.

**58 named versions in 10 days** (B6 → C52, 18–27 November 2026), each one built, checked and approved before the next.

| | | |
|---|---|---|
| [![Core](media/os-core.jpg)](media/os-core.mp4) | [![Stations](media/os-stations.jpg)](media/os-stations.mp4) | [![Hologram study](media/os-holo-compare.jpg)](media/os-holo-compare.mp4) |
| Core ▶ | Stations ▶ | Hologram study ▶ |

### 2 · The phone app
The whole team in my pocket, over my private network.

- **Chats, Jibril, AI Team and Forge** tabs: message workers, check their status, follow tasks.
- **Approvals on the go.** Approve or reject work from anywhere.
- **Voice in and out**, plus photo and file attachments.
- **Passkey sign-in** and owner-only access.
- 124 code modules, 57 test files, about 18 design review rounds.

### 3 · The remotes
Full control of my PC and laptop from my phone.

- **Jibril Remote and Controller.** The phone becomes a **trackpad, keyboard and dual-stick game controller** with haptics, for the PC or the laptop.
- **Headless PC.** The workstation runs with no monitor, through a virtual display, and never sleeps.
- **Desktop streaming** with Sunshine + Moonlight for the full screen when I need it.
- **Private network.** Everything runs over a Tailscale mesh VPN, with no open ports to the internet. Requests are checked for the owner's identity, origin and session.

I'm running all of this right now from abroad, on holiday, without touching the PC.

## How it fits together

```mermaid
flowchart LR
    subgraph Me["Owner, anywhere"]
      PH[Phone app]
      RM[Remote controller]
      LP[Laptop + Moonlight]
    end
    PH & RM & LP -- private mesh VPN --> BR
    subgraph PC["Headless workstation"]
      BR[Jibril bridge<br/>owner checks, sessions]
      MON[Monitor UI]
      BC[Build Chat<br/>tasks + approvals]
      W1[Claude A<br/>engineering]
      W2[Claude B<br/>design]
      W3[Claude C<br/>product + brand]
      W4[Codex<br/>integration]
      BR --> MON & BC
      BC <--> W1 & W2 & W3 & W4
    end
    BC -- task cards --> PH
    PH -- Approve / Reject --> BC
```

**The rules the workers follow**
- Each worker has its own account, session and git worktree. No one edits another's work.
- A notification is never permission. Work starts only from an owner-approved task with an exact scope.
- Workers report the files they actually changed and their **real** test output. Failures are reported as failures.
- Agents open draft pull requests. I merge.

## In this repo

```
media/              Screenshots and short films of the Monitor
src/monitor/        The Monitor's visual layer: the full stylesheet (HUD, motion,
                    glitch, calm mode, agent colours) and the original JIBRIL
                    wordmark, drawn from its own angular geometry
```

The Monitor's typefaces (Chakra Petch, Share Tech Mono) are open fonts under the SIL Open Font Licence and are not included here.

## Built with
Claude Code · Codex · Node.js · Python + QML (desktop) · ElevenLabs · Ollama and local models · Tailscale · Sunshine / Moonlight · Docker · GitHub

## Related
- **[Black Forge](https://github.com/kylegonzales-droid/black-forge):** the gated multi-agent pipeline I use to vet outside code and ideas before they reach Jibril.

---

© 2026 Kyle Gonzales. All rights reserved. See [LICENSE](LICENSE).
