#!/bin/sh
# Télécharge les bibliothèques PDF dans ./vendor/ (à lancer une seule fois, depuis le dossier de index.html)
set -e
mkdir -p vendor
curl -fL -o vendor/pdf.min.js                    https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js
curl -fL -o vendor/pdf.worker.min.js             https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js
curl -fL -o vendor/jspdf.umd.min.js              https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js
curl -fL -o vendor/jspdf.plugin.autotable.min.js https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js
echo "Bibliothèques téléchargées dans ./vendor/"
