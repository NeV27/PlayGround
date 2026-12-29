#!/usr/bin/env bash
set -euo pipefail

: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL to capture.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory.}"
: "${RUNTIME_DIR:?RUNTIME_DIR must point to the worker runtime scripts.}"

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
# The runtime capture helper opens the exact URL, waits for page rendering,
# writes final-desktop.png and final-mobile.png, and closes its own browser.
/usr/bin/time -p env CAPTURE_STRICT=1 node "$RUNTIME_DIR/scripts/default-capture.mjs"
