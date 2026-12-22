#!/usr/bin/env bash
# Launch AramGPT (Electron wrapper).
# --no-sandbox: Chromium's setuid sandbox doesn't work inside Flatpak;
# Flatpak already provides process isolation.
exec /app/lib/electron/electron --no-sandbox /app/share/aramgpt/main.js "$@"
