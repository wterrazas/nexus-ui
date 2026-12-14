#!/bin/sh
# Run from a trusted checkout. Never take the approval from the consumer config.
set -eu
test "$#" -eq 2 || { echo "Uso: gate.sh DIRETORIO_DO_BUILD DIRETORIO_DE_SAIDA" >&2; exit 2; }
here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
exec "$here/nexus-ui" audit --root "$1" --out "$2" --min-score 95 --review-file "${NEXUS_REVIEW_FILE:-/dev/null}"
