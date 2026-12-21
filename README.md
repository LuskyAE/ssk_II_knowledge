# SSK II Knowledge v2.0 – pilot 01
Pracovný prototyp, nie produkčné vydanie. Schválený obsah: Video štandardy, 29 otázok
(17 Príprava na kvíz, 7 Vedomosti v praxi, 5 MASTER).

## Rýchle vyskúšanie
- Samostatný súbor `SSK_II_Knowledge_v2.0_pilot.html` obsahuje celý prototyp. Stiahni ho a otvor priamo v prehliadači (nepoužívaj iba textový náhľad).
- Zdrojový ZIP rozbaľ do samostatného adresára a otvor `index.html`. Súbory musia zostať v rovnakej štruktúre.
- Pilot štartuje v kapitole 01. Priame URL `?tema=01` je zachované. Neznáma kapitola zobrazí informáciu o pilotnej dostupnosti.
- Pokrok sa eviduje podľa poslednej odpovede na každú otázku. MASTER ocenenie sa získa pri 5/5 v jednom kompletnom pokuse, nie opakovaním jednotlivých chýb.
- Pri vypnutom úložisku sa výsledky uchovajú iba do obnovenia/zatvorenia stránky. Pri otvorení z lokálneho súboru závisí dostupnosť localStorage od prehliadača. Pokrok z v0.1.2 sa nemigruje: pilot používa vlastný oddelený kľúč.

## Zdrojový kód
- `index.html` – rozhranie a obrazovky
- `style.css` – štýly a responzívny layout, nadväzuje na pôvodnú vizuálnu identitu
- `app.js` – režimy, premiešavanie otázok i odpovedí, vyhodnotenie, opakovanie, pokrok
- `data/01_video_standardy.json` – jediný zdroj otázok (ID v2-01-A01 až C05)
- `data/topics.js` – vygenerovaný balík pre offline prevádzku bez fetch
- `build.py` – po zmene JSON, CSS alebo JS spusti `python3 build.py`. Vygeneruje dátový JS balík a offline HTML do zložky deliverables vedľa zdrojového priečinka.
- `test_logic.cjs` – `node test_logic.cjs`: automatický test logiky s minimálnym DOM modelom.

## Kontrola
Logický test prešiel všetkými 29 otázkami, správnou aj nesprávnou odpoveďou, opakovaním
chýb, vyhodnotením, získaním MASTER ocenenia, opätovným načítaním pokroku, prepínaním
témy, odchodom z tréningu, resetom a neplatnou adresou témy.
Neuskutočnil sa reálny vizuálny test v desktopovom ani mobilnom prehliadači, pretože
binárka lokálneho Chromium nie je dostupná. Potrebné manuálne overenie.

## Pred publikovaním
Pôvodný GitHub Pages portál ponechaj nezmenený. ZIP je pripravený na samostatné pilotné
testovanie, NIE na okamžité prepísanie existujúceho repozitára: obsahuje zatiaľ iba 01.
Po schválení nového rozhrania a doplnení ďalších kapitol nasadíme produkčnú verziu
s pôvodnými identifikátormi tém a QR adresami.
