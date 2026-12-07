#!/usr/bin/env sh
set -eu

KEEP_DATA=0
for arg in "$@"; do
  if [ "$arg" = "--keep-data" ] || [ "$arg" = "--keep-settings" ]; then
    KEEP_DATA=1
  fi
done

PLUGIN_DEST="$HOME/.gemini/config/plugins/agy-monitor"
DATA_DEST="$HOME/.gemini/antigravity/plugin_data/agy-monitor"

if [ -d "$PLUGIN_DEST" ]; then
  rm -rf "$PLUGIN_DEST"
  echo "[Agy Monitor] Removed plugin directory: $PLUGIN_DEST"
else
  echo "[Agy Monitor] Plugin directory not found: $PLUGIN_DEST"
fi

if [ "$KEEP_DATA" -eq 0 ] && [ -d "$DATA_DEST" ]; then
  rm -rf "$DATA_DEST"
  echo "[Agy Monitor] Removed plugin data directory: $DATA_DEST"
elif [ "$KEEP_DATA" -eq 1 ]; then
  echo "[Agy Monitor] Kept saved preferences & exports in: $DATA_DEST"
fi
