#!/bin/sh
set -eu

# Read the same block as speak-easy.txt, never the prompt on stdin.
rules=$(awk '
  /^```text$/ { block = 1; next }
  block && /^```$/ { block = 0; next }
  block { text = text $0 "\n"; next }
  chat && /^## / { exit }
  /^## In conversation$/ { if (text !~ /[^[:space:]]/) exit; print text; chat = 1 }
  chat { print }
' "${CLAUDE_PLUGIN_ROOT:?}/skills/speak-easy/SKILL.md")

if [ -z "$rules" ]; then
    echo "Speak Easy writing instructions are missing." >&2
    exit 1
fi

cat <<END
Speak Easy writing instructions for this session. Apply silently to every
answer, question, update and draft. Follow the requested language, tone,
length and format. Preserve required output, warnings, approvals, citations,
code, structured data and verbatim text. Personal style cards apply only
to drafts the user will send as themselves.

$rules
END
