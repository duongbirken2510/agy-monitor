<div align="center">
  <img src="assets/logo.svg" width="84" height="84" alt="Agy Monitor Logo" />
  <h1>Agy Monitor</h1>
  <p><strong>100% Safe, Official-Standard MCP App Telemetry, Quota Runway &amp; Session Intelligence Dashboard for Google Antigravity 2.0</strong></p>

  <p>
    <a href="https://github.com/duongbirken2510/agy-monitor/releases"><img src="https://img.shields.io/github/v/release/duongbirken2510/agy-monitor?label=Release&color=2563eb" height="20" alt="Release" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-16a34a" height="20" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/MCP_App-SEP--1865-7c3aed" height="20" alt="MCP App SEP-1865" />
    <img src="https://img.shields.io/badge/Antigravity-2.0%2B_%7C_CLI-0f172a" height="20" alt="Antigravity 2.0+" />
    <img src="https://img.shields.io/badge/Platform-macOS_%7C_Windows_%7C_Linux-475569" height="20" alt="Platform" />
  </p>

  <p>
    <strong>English</strong> · <a href="docs/README_VI.md">Tiếng Việt</a> · <a href="INSTALL_AGENT.md">Agent Install Guide</a>
  </p>
</div>

---

## Overview

**Agy Monitor** (`agy-monitor`) is a lightweight, zero-intrusion **telemetry, quota planning, and conversation management plugin** built natively on Google Antigravity's official **MCP Apps (`@modelcontextprotocol/ext-apps`)** architecture.

Unlike unofficial UI mods that relaunch Antigravity with `--remote-debugging-port`, attach Chrome DevTools Protocol (CDP) hooks to the host window, patch client binaries, or read OAuth tokens from your OS keychain, **Agy Monitor runs inside an isolated sandboxed `ui://` iframe and parses local JSONL transcripts in 100% read-only mode**.

### Why Agy Monitor?

- **100% Sanctioned & Security-First:** Zero CDP injection, zero `config.json` mutation, zero OS Keychain / Credential Manager access, and zero undocumented internal API probing.
- **0% Idle CPU & 0 MB Idle RAM:** Lazy-loaded by Antigravity on demand. When the panel is closed, no background polling daemon runs on your machine.
- **Unified Desktop + CLI Visibility:** Automatically aggregates usage across both the **Antigravity Desktop App** (`~/.gemini/antigravity/brain`) and **Antigravity CLI (`agy`)** (`~/.gemini/antigravity-cli`).
- **Native Light/Dark Theme & Bilingual UI:** Synchronizes seamlessly with Antigravity's live CSS theme tokens (`light` / `dark`) and supports instant **English (`EN`)** and **Vietnamese (`VI`)** switching.

---

## Quick Installation

> **Prerequisites:** Google Antigravity 2.0+ installed and Node.js (`>= 20`) available on your system. No `npm install` or administrator privileges required (pre-bundled single-file distribution).

### Option 1: One-Prompt Agent Installation (Recommended)

Paste the following prompt directly into your **Antigravity** chat window (works on local Desktop, CLI, or Remote Control sessions):

> Install Agy Monitor from https://github.com/duongbirken2510/agy-monitor . Read `INSTALL_AGENT.md` first and run the platform installer (`install.ps1` on Windows or `install.sh` on macOS/Linux). Do not close the running app or modify `~/.gemini/config/config.json`.

### Option 2: Command-Line Installation

**Windows (PowerShell):**
```powershell
$tmp = Join-Path $env:TEMP "agy-monitor-install"
if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
git clone --depth 1 https://github.com/duongbirken2510/agy-monitor.git $tmp
powershell -NoProfile -ExecutionPolicy Bypass -File "$tmp\install.ps1"
Remove-Item -Recurse -Force $tmp
```

**macOS / Linux / WSL2:**
```bash
tmp="$(mktemp -d)" && \
git clone --depth 1 https://github.com/duongbirken2510/agy-monitor.git "$tmp" && \
sh "$tmp/install.sh" && \
rm -rf "$tmp"
```

Once installed, Antigravity discovers the plugin automatically—no app restart required for first-time installs:
- Click **Agy Monitor** in the **Left Sidebar** (Global full-page view),
- Open **Agy Monitor** from the **`+` menu** in the right-hand **Side Pane**, or
- Run `/agy-monitor` (or ask *"Open Agy Monitor"*) in any conversation.

---

## Core Feature Suite (`v1.3.0`)

### 1. Quota Burn-Rate, Runway Predictor & 10-Minute Early Warning
- Concentric **5-Hour + 7-Day Dual Quota Rings** on the Overview dashboard with background **60-second live quota checks** while open.
- Calculates real-time **60-minute token burn rate (`tokens/hour`)** and triggers a **Sticky Red Urgent Alert Banner + Gentle Web Audio Chime** when your active profile is within **10 minutes** (configurable) of depleting its 5-hour quota—automatically recommending your healthiest backup profile.

### 2. Multi-Account Quota Tracker & Quick Account Switcher (`⇄ Switch Account`)
- Header-level **Quick Account Switcher (`⇄`)** modal and per-row **`⇄ Switch`** + **`🌐 /u/N` Cloud Remote** buttons.
- One click switches Agy Monitor's active tracking profile, **auto-copies the backup account's email to your clipboard** for instant OAuth sign-in, and launches `https://antigravity.google.com/u/N/remote` so you can continue working in that Google account's browser tab immediately without touching OS Keychains.
- Track unlimited local profiles (`Ultra`, `Pro`, `Plus`, `Free`) with separate **`Gemini`** and **`Claude / GPT`** progress bars, sliding-window recovery countdowns, and a **7-day steady-pace reference marker**.

### 3. Context Doctor & `/compact` Advisor
- Continuously audits open conversations for **context bloat** (configurable threshold, default `>= 120K tokens`) and **repeated short-interval cache drops (`< 5 min`)**.
- Displays the per-turn token cost multiplier and provides one-click **Clean Session Branching** or `/compact` command copying.

### 4. Project & Workspace Cost Breakdown
- Automatically infers active workspaces and repositories from tool-call file paths across **macOS** (`/Users/...`), **Linux** (`/home/...`), and **Windows** (`C:\`, `D:\`, `E:\`).
- Ranks every project by session count, request volume, total tokens, prompt cache hit rate, and estimated cost (`USD` or `VND`). Click any project to filter its conversations immediately.

### 5. Subagent & `/swarm` Parent–Child Cost Trees
- Reconstructs multi-agent execution hierarchies by linking `invoke_subagent` and `/swarm` worker spawns to their child conversation transcripts.
- Displays parent tokens, individual worker roles/types (`research`, `browser`, `image-generator`, `swarm-worker`), per-worker token costs, and **combined tree totals**.

### 6. External Gemini API (`AQ.` Key / CLI) Usage Separation
- Detects and separates external `gemini-api` CLI / REST media invocations (**Image**, **Video**, **Music**, **TTS**, and **Analysis**) from your Antigravity subscription quota, automatically redacting any inline API keys.

### 7. Personal Model Efficiency Benchmark & Request Explorer
- **Model Scorecard (`0–100`):** Benchmarks every model you use (`Gemini 4 Carbon`, `Neon`, `Hydrogen`, `Claude`, etc.) using a composite score of **Prompt Cache Hit Rate (40%)**, **Throughput Speed `tok/s` (30%)**, and **Cache Stability (30%)**, alongside **Average Cost per User Turn**.
- **Request Explorer:** Filter individual model requests by project, source (`App` vs `CLI`), account profile, model, throughput (`tok/s` & step duration), and cache anomalies.

### 8. Full-Text Search, Batch Session Organizer, Markdown Export & Privacy-Safe Sync
- **Full-Text Search:** Search across user prompts, assistant replies, code blocks, and terminal commands with highlighted turn excerpts.
- **Batch Session Organizer:** Multi-select conversations to **Star ⭐**, **Pin 📌**, **Rename ✎**, **Tag 🏷**, or **Archive 📦** (persists locally and syncs automatically with Antigravity's local `ConversationService` HTTP API when available).
- **One-Click Markdown Exporter (`.md`):** Export single or batch conversations into clean, structured Markdown documents (saved under `~/.gemini/antigravity/plugin_data/agy-monitor/exports/` and downloaded instantly).
- **Privacy-Safe Multi-Device Sync:** Merge 53-week activity heatmaps across multiple workstations via a shared **iCloud Drive / Google Drive / Dropbox** folder—exporting **only anonymized daily request/token integers** (never conversation titles, prompts, file paths, or credentials).

---

## Architecture & Safety Guarantees

| Dimension | Unofficial UI / CDP Injectors | **Agy Monitor (`agy-monitor`)** |
| :--- | :--- | :--- |
| **Integration Mechanism** | Relaunches Electron with `--remote-debugging-port` & injects DOM scripts | Official **MCP App (`ui://` resource + `StdioServerTransport`)** |
| **Host Config & Binaries** | Modifies startup shortcuts or internal views | **Untouched** (never edits `config.json` or app binaries) |
| **Credentials & Keychain** | Reads/swaps OAuth tokens in OS Keychain | **Zero credential access** (100% read-only local transcript analytics) |
| **Background Resource Cost** | Continuous DOM observers & WebGL loops | **0% CPU / 0 MB RAM** when panel is closed |
| **UI Accessibility** | Custom overlays | Semantic responsive tables (`@container`), native `<dialog>`, `focusgroup` tabs |

---

## MCP Tools Reference

Server namespace: **`agy-monitor_monitor`**

| Tool Name | Visibility | Description |
| :--- | :--- | :--- |
| `open_monitor` | `model`, `app` | Opens or refreshes the interactive **Agy Monitor** dashboard in the Side Pane / Global view. Optional args: `{ days?: number, tab?: "overview" \| "accounts" \| "agents" \| "sessions" \| "requests" \| "settings", conversationId?: string }`. |
| `get_usage_summary` | `model` | Returns a compact text summary of token usage, 5h quota runway, active profile remaining %, top project, and cache hit rate without opening the UI. |
| `export_session_markdown` | `model` | Exports a conversation transcript by `conversationId` to a clean `.md` file and returns its path. |
| `app_*` (`6` internal tools) | `app` only | Powers live filtering, clean session branching (`sendMessage` `target: "new"`), composer context attachment (`updateModelContext`), batch organization, account profile persistence, and multi-device sync. |

---

## Updating & Uninstalling

- **Update:** Re-run the installation prompt or command above. Your saved preferences, account profiles, session stars/tags, and exported Markdown files live separately in `~/.gemini/antigravity/plugin_data/agy-monitor/` and are **preserved across updates**. After updating an already-running session, click **Restart** on `agy-monitor` under **Customizations → MCP Servers**.
- **Uninstall:**
  - **Windows:** `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1`
  - **macOS / Linux:** `sh ./uninstall.sh`
  - *(Pass `--keep-data` to retain your saved preferences and exported Markdown files in `plugin_data/agy-monitor`).*

---

## Building from Source

```bash
git clone https://github.com/duongbirken2510/agy-monitor.git
cd agy-monitor
npm install
npm run build
```

`npm run build` bundles `src/server.mjs` into `bin/server.cjs` (Node 20+ CommonJS) and compiles `src/app.mjs` + `src/styles.css` into a single self-contained CSP-compliant `dist/app.html` bundle via `esbuild`.

---

## License

Released under the [MIT License](LICENSE). Built for the Google Antigravity developer community.
