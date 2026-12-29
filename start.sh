#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-3000}"
OUTPUT_DIR="$PROJECT_DIR/dist"
DEPLOYMENT_FILE="/home/runner/work/_temp/omgithub-web/deployment-output.json"

cd "$PROJECT_DIR"
/usr/bin/time -p npm ci
/usr/bin/time -p mkdir -p "$OUTPUT_DIR" "$(dirname "$DEPLOYMENT_FILE")"
/usr/bin/time -p cp index.html style.css game.js "$OUTPUT_DIR/"
/usr/bin/time -p node -e 'const fs=require("node:fs");const path=require("node:path");const [project,directory,file]=process.argv.slice(1);fs.writeFileSync(file,JSON.stringify({project,directory:path.resolve(directory)})+"\n")' "$PROJECT_DIR" "$OUTPUT_DIR" "$DEPLOYMENT_FILE"

printf 'Serving %s on port %s\n' "$OUTPUT_DIR" "$PORT"
cd "$OUTPUT_DIR"
exec /usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0
