---
name: agy-monitor
description: Opens the Agy Monitor v1.2 dashboard (Quota Burn-Rate & Runway Predictor, Multi-Account Quota Tracker, Context Doctor, Project Breakdown, Subagent/Swarm Cost Tree, Personal Model Benchmark, Batch Session Organizer, Multi-Device Sync, and Markdown Exporter) or retrieves local usage summaries. Use when the user asks to view token usage, quota runway, account bars, project costs, subagent trees, cache health, or open Agy Monitor.
---

# Agy Monitor (v1.2.0)

Agy Monitor is a safe, 100% read-only official MCP App plugin for Antigravity (`agy-monitor_monitor`).

## How to Use

1. **Open the Interactive Dashboard UI**:
   Call the `open_monitor` MCP tool on server `agy-monitor_monitor` (lazy-loaded via `call_mcp_tool` with `ServerName: "agy-monitor_monitor"`, `ToolName: "open_monitor"`, `Arguments: {}` or `{"days": 30, "tab": "overview"}`).
   - Supported initial `tab` values: `"overview"`, `"accounts"`, `"agents"`, `"sessions"`, `"requests"`, `"settings"`.
   - Opens the interactive **Agy Monitor** UI panel in the side pane (and updates it if already open).
   - Users can also open **Agy Monitor** directly from the **Left Sidebar** (`Agy Monitor`) or the **Side Pane `+` menu**.

2. **Quick Text Summary without UI**:
   Call `get_usage_summary` on server `agy-monitor_monitor` for a concise text report covering token totals, 5h quota runway, active profile remaining %, top project, Context Doctor alerts, and average throughput (`tok/s`).

3. **Export Conversation to Markdown (`.md`)**:
   Call `export_session_markdown` on server `agy-monitor_monitor` with `{"conversationId": "<id>"}` (or click `⬇` inside the UI) to export any conversation transcript into `~/.gemini/antigravity/plugin_data/agy-monitor/exports/`.
