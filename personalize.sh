#!/usr/bin/env bash
# Fills in your contact email. Usage:  CONTACT_EMAIL=you@example.com ./personalize.sh
set -euo pipefail
: "${CONTACT_EMAIL:?Set CONTACT_EMAIL first, e.g. CONTACT_EMAIL=you@example.com ./personalize.sh}"
sed -i.bak "s/{{EMAIL}}/${CONTACT_EMAIL}/g" index.html && rm -f index.html.bak
echo "Done: email set in index.html"
