#!/usr/bin/env bash
# Runs at session start to announce ResearchForge is active.
# Only announces if inside a ResearchForge project (_rf/config.toml exists).

RF_CONFIG="$(pwd)/_rf/config.toml"
if [ -f "$RF_CONFIG" ]; then
  PROJECT_NAME=$(grep 'name' "$RF_CONFIG" | head -1 | sed 's/.*= *"\(.*\)".*/\1/')
  echo ""
  echo "╔══════════════════════════════════════════╗"
  echo "║  ResearchForge  — research assistant      ║"
  echo "║  Project: ${PROJECT_NAME:-unnamed}        ║"
  echo "║  Type /rf-help to see available skills   ║"
  echo "╚══════════════════════════════════════════╝"
  echo ""
fi
