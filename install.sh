#!/usr/bin/env sh
set -eu

SOURCE_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
PLUGIN_DEST="$HOME/.gemini/config/plugins/agy-monitor"

echo "[Agy Monitor] Installing to $PLUGIN_DEST ..."

NODE_BIN="node"
if command -v node >/dev/null 2>&1; then
  NODE_BIN="$(command -v node)"
elif [ -x "/opt/homebrew/bin/node" ]; then
  NODE_BIN="/opt/homebrew/bin/node"
elif [ -x "/usr/local/bin/node" ]; then
  NODE_BIN="/usr/local/bin/node"
fi

mkdir -p "$PLUGIN_DEST"

for item in plugin.json README.md assets bin dist skills src; do
  if [ -e "$SOURCE_DIR/$item" ]; then
    rm -rf "$PLUGIN_DEST/$item"
    cp -R "$SOURCE_DIR/$item" "$PLUGIN_DEST/$item"
  fi
done

cat > "$PLUGIN_DEST/mcp_config.json" <<EOF
{
  "mcpServers": {
    "monitor": {
      "command": "$NODE_BIN",
      "args": [
        "\${PLUGIN_ROOT}/bin/server.cjs",
        "--data_dir=\${PLUGIN_DATA}"
      ]
    }
  }
}
EOF

echo "[Agy Monitor] Installed v1.3.0 successfully! Node runtime: $NODE_BIN"
echo "[Agy Monitor] Open 'Agy Monitor' from the Left Sidebar or run /agy-monitor in a new chat."
