#!/usr/bin/env bash
# Gera o PDF do currículo a partir de cv.html.
# Uso:  cd cv && ./build.sh
set -euo pipefail

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$HERE/../docs/Bruna-Mello-CV.pdf"

[ -x "$CHROME" ] || { echo "Google Chrome não encontrado em $CHROME"; exit 1; }

# --virtual-time-budget dá tempo das fontes do Google carregarem antes de imprimir
"$CHROME" \
  --headless \
  --disable-gpu \
  --no-pdf-header-footer \
  --virtual-time-budget=10000 \
  --print-to-pdf="$OUT" \
  "file://$HERE/cv.html" 2>/dev/null

echo "PDF gerado: $OUT"
