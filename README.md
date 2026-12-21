# SSK II Knowledge v2.0.2 – témy 01 a 02

Aktualizácia pilotu, spoločný portál pre dve témy:
- 01 Video štandardy: 17 otázok na kvíz, 7 praktických úloh, 5 MASTER.
- 02 Frame rate a metódy snímania: 17 otázok na kvíz, 7 praktických úloh, 5 MASTER.

Znenie otázok zostalo nezmenené: téma 01 je pôvodný pilot; téma 02 je súbor
prevzatý z aktuálneho GitHub repozitára 21. 12. 2026.

## Aktualizácia GitHub Pages

1. Rozbaľ ZIP. Súbory a priečinok data nahraj **do koreňa existujúceho
   repozitára**, nie do nového podpriečinka. Nahraj ich spoločne a potvrď
   prepísanie existujúceho index.html, app.js, style.css a data/topics.js.
2. Commitni zmeny a počkaj na dokončenie nasadenia Pages.
3. Skontroluj úvod a priame odkazy:
   - https://luskyae.github.io/ssk_II_knowledge/
   - https://luskyae.github.io/ssk_II_knowledge/?tema=01
   - https://luskyae.github.io/ssk_II_knowledge/?tema=02

Staré súbory JSON pre kapitoly 03–06 a pôvodný topics.json môžu v repozitári
zostať. Nové rozhranie ich nenačítava. Build skript vyberá len explicitne
povolené kapitoly 01 a 02. Keď pribudne ďalšia skontrolovaná kapitola, pridaj
ju do zoznamu enabled v build.py a spusti python3 build.py. Nenahrávaj balík,
ktorý obsahuje len novú tému – vždy generuj spoločný data/topics.js.

## Súbory

- index.html – spoločné rozhranie, výber tém a kategórií.
- style.css, app.js – štýly a aplikácia.
- data/01_video_standardy.json, data/02_frame_rate.json – zdrojové otázky.
- data/topics.js – spoločný dátový balík obsahujúci obe témy.
- build.py – generuje dátový balík a samostatný offline HTML súbor.
- test_logic.cjs – automatická kontrola aplikačnej logiky.
- README.md – tento návod.

Pokrok sa eviduje podľa poslednej odpovede na otázku. Kľúče localStorage
z pôvodného pilotu zostali zachované a sú oddelené pre jednotlivé témy.
Dostupnosť úložiska pri otváraní lokálneho súboru závisí od prehliadača.

## Kontrola

node test_logic.cjs – úspešne otestovaných všetkých 58 otázok, zobrazenie
oboch tém, QR trasy 01 a 02, premiešavanie odpovedí, vyhodnotenie, tréning
chybných odpovedí, MASTER, nezávislý pokrok, reset a neplatné trasy.
Reálny vizuálny test v prehliadači ešte nebol vykonaný.
