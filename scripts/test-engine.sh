#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
tsc -p tsconfig.engine.json
for test in dist/engine-test/tests/engine/*.test.js; do
  echo "Running $test"
  node "$test"
done
echo "All engine tests passed"
