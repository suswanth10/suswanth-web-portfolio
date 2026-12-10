#!/usr/bin/env bash
# Fills in your contact details. Usage:
#   CONTACT_EMAIL=you@example.com WEB3FORMS_KEY=your-access-key ./personalize.sh
set -euo pipefail
: "${CONTACT_EMAIL:?Set CONTACT_EMAIL first}"
: "${WEB3FORMS_KEY:?Set WEB3FORMS_KEY first (free key from web3forms.com)}"
sed -i.bak -e "s/{{EMAIL}}/${CONTACT_EMAIL}/g" -e "s/{{WEB3FORMS_KEY}}/${WEB3FORMS_KEY}/g" index.html && rm -f index.html.bak
echo "Done: email and form key set in index.html"
