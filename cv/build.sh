#!/usr/bin/env bash
# Gera os PDFs do currículo a partir de cv.html (inglês), cv-es.html (espanhol)
# e cv-pt.html (português).
# Uso:  cd cv && ./build.sh
set -euo pipefail

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

[ -x "$CHROME" ] || { echo "Google Chrome não encontrado em $CHROME"; exit 1; }

# fonte:pdf de saída
for pair in "cv.html:Bruna-Mello-CV.pdf" "cv-es.html:Bruna-Mello-CV-ES.pdf" "cv-pt.html:Bruna-Mello-CV-PT.pdf"; do
  SRC="${pair%%:*}"
  OUT="$HERE/../docs/${pair##*:}"

  # --virtual-time-budget dá tempo das fontes do Google carregarem antes de imprimir
  "$CHROME" \
    --headless \
    --disable-gpu \
    --no-pdf-header-footer \
    --virtual-time-budget=10000 \
    --print-to-pdf="$OUT" \
    "file://$HERE/$SRC" 2>/dev/null

  echo "PDF gerado: $OUT"
done
