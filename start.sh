#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(pwd)}"
PORT="${PORT:-3000}"
DIST_DIR="$PROJECT_DIR/dist"
METADATA_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/home/runner/work/_temp}/omgithub-web}"

# Keep the requested project directory and build output inside the project.
time cd "$PROJECT_DIR"
/usr/bin/time -p mkdir -p "$DIST_DIR" "$METADATA_DIR"
/usr/bin/time -p rm -rf "$DIST_DIR"
/usr/bin/time -p mkdir -p "$DIST_DIR"
/usr/bin/time -p cp -a "$PROJECT_DIR/public/." "$DIST_DIR/"
/usr/bin/time -p test -f "$DIST_DIR/index.html"
/usr/bin/time -p node --check "$DIST_DIR/game.js"
/usr/bin/time -p node -e 'const fs=require("node:fs"); const path=require("node:path"); const project=path.resolve(process.argv[1]); const directory=path.join(project,"dist"); fs.writeFileSync(path.join(process.argv[2],"deployment-output.json"),JSON.stringify({project,directory},null,2)+"\n")' "$PROJECT_DIR" "$METADATA_DIR"

# This game has no external package dependencies; its build step is the static copy above.
# Keep the server in the foreground for the controller-owned app-server session.
/usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$DIST_DIR"
