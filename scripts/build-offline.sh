#!/bin/bash
# Build check for places where Google Fonts cannot be downloaded (for example the
# daily guide routine). It swaps the font import for a stand-in, runs the normal
# build, and always puts the real files back. Use: bash scripts/build-offline.sh
# Exit code 0 means the build passed. Never commit while this is running.
set -u
cd "$(dirname "$0")/.."
LAYOUT="src/app/[locale]/layout.tsx"
CSS="src/app/globals.css"
TMP="$(mktemp -d)"
cp "$LAYOUT" "$TMP/layout.tsx"
cp "$CSS" "$TMP/globals.css"
restore() { cp "$TMP/layout.tsx" "$LAYOUT"; cp "$TMP/globals.css" "$CSS"; rm -rf "$TMP"; }
trap restore EXIT

python3 - "$LAYOUT" "$CSS" <<'PY'
import re, sys
layout, css = sys.argv[1], sys.argv[2]
s = open(layout, encoding="utf-8").read()
s = re.sub(r'import \{[^}]*\} from "next/font/google";\n', "", s)
names = []
def stub(m):
    var = re.search(r'variable:\s*"--([^"]+)"', m.group(3)).group(1)
    names.append(var)
    return f'const {m.group(1)} = {{ variable: "stub-{var}", style: {{ fontFamily: "sans-serif" }} }};'
s = re.sub(r"const (\w+) = (\w+)\(\{(.*?)\}\);", stub, s, flags=re.S)
open(layout, "w", encoding="utf-8").write(s)
with open(css, "a", encoding="utf-8") as f:
    for var in names:
        f.write(f'\n.stub-{var}{{--{var}:sans-serif}}')
PY

npx next build
STATUS=$?
echo "build exit $STATUS"
exit $STATUS
