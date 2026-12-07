# Agent Installation Guide (`INSTALL_AGENT.md`)

Follow these exact steps when the user asks you to install or update **Agy Monitor** on Windows, macOS, or Linux:

1. **Clone or pull the repository** into a temporary folder (do not modify any other user plugins, `config.json`, or conversation logs):
   - **Windows (PowerShell):**
     ```powershell
     $tmp = Join-Path $env:TEMP "agy-monitor-install"
     if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
     git clone --depth 1 https://github.com/duongbirken2510/agy-monitor.git $tmp
     powershell -NoProfile -ExecutionPolicy Bypass -File "$tmp\install.ps1"
     Remove-Item -Recurse -Force $tmp
     ```
   - **macOS / Linux:**
     ```sh
     tmp="$(mktemp -d)"
     git clone --depth 1 https://github.com/duongbirken2510/agy-monitor.git "$tmp"
     sh "$tmp/install.sh"
     rm -rf "$tmp"
     ```

2. **Verify installation:**
   - Check that `~/.gemini/config/plugins/agy-monitor/plugin.json` and `bin/server.cjs` exist.
   - Do **NOT** force-close Antigravity or edit `~/.gemini/config/config.json`.
   - Tell the user that **Agy Monitor** is ready in the Left Sidebar (`Agy Monitor`), the `+` Side Pane menu, or via `/agy-monitor` on the next turn (if updating an already-running version, remind them to click **Restart** on `agy-monitor` under **Customizations → MCP Servers**).
