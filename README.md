# SSK II Knowledge v2.0.3 – témy 01 až 03

Spoločný portál, 87 otázok a úloh:
- 01 Video štandardy: 17 kvíz + 7 prax + 5 MASTER.
- 02 Frame rate a metódy snímania: 17 kvíz + 7 prax + 5 MASTER.
- 03 Pomer strán a tvar pixelu: 17 kvíz + 7 prax + 5 MASTER.

Zdrojové JSON tém 01 a 02 sú bitovo identické s verziou v2.0.2.
Téma 03 je nová, pripravená na učiteľskú kontrolu.

## Aktualizácia GitHub Pages

1. Rozbaľ ZIP. Súbory a priečinok data nahraj **do koreňa existujúceho
   repozitára**, nie do nového podpriečinka. Nahraj ich spoločne a potvrď
   prepísanie existujúceho index.html, app.js, style.css a data/topics.js.
2. Commitni zmeny a počkaj na dokončenie nasadenia Pages.
3. Skontroluj úvod a priame odkazy:
   - https://luskyae.github.io/ssk_II_knowledge/
   - https://luskyae.github.io/ssk_II_knowledge/?tema=01
   - https://luskyae.github.io/ssk_II_knowledge/?tema=02
   - https://luskyae.github.io/ssk_II_knowledge/?tema=03

Staré súbory JSON pre kapitoly 04–06 a pôvodný topics.json môžu v repozitári
zostať. Nové rozhranie ich nenačítava. Build skript vyberá len explicitne
povolené kapitoly 01 až 03. Keď pribudne ďalšia skontrolovaná kapitola, pridaj
ju do zoznamu enabled v build.py a spusti python3 build.py. Nenahrávaj balík,
ktorý obsahuje len novú tému – vždy generuj spoločný data/topics.js.

## Súbory

- index.html – spoločné rozhranie, výber tém a kategórií.
- style.css, app.js – štýly a aplikácia.
- data/01_video_standardy.json, data/02_frame_rate.json, data/03_aspect_ratio.json – otázky.
- data/topics.js – spoločný dátový balík obsahujúci všetky tri témy.
- build.py – generuje dátový balík a samostatný offline HTML súbor.
- test_logic.cjs – automatická kontrola aplikačnej logiky.
- README.md – tento návod.

Pokrok sa eviduje podľa poslednej odpovede na otázku. Kľúče localStorage
z pôvodného pilotu zostali zachované a sú oddelené pre jednotlivé témy.
Dostupnosť úložiska pri otváraní lokálneho súboru závisí od prehliadača.

## Téma 03 – zdroje a obsahová kontrola

Podklady učiteľa: 01_Video.zip, zložka 04_05 Aspect ratio a tvar pixelu.
- Aspect ratio _ Pixel.pptx, snímky 2–48.
- Aspect ratio _ Pixel-01.jpg až -04.jpg, pracovný zošit.
- Quiz III.docx, otázky 1–4 (otázky na samotné rozlíšenia už pokrýva téma 01).
- História Aspect Ratio _ Pomeru strán.docx, doplnkové historické poznámky.

Pri novej otázke je v JSON pole source s odkazom na konkrétne snímky,
stranu zošita alebo otázku kvízu. Pri odvodených praktických úlohách je
označené, z ktorého učiva sa úloha odvodzuje. Originalita úloh praxe
a MASTER spočíva v nových situáciách, nie v novom učive.

Poznámky k terminológii a presnosti:
- SAR sa používa v konvencii prezentácie (Storage Aspect Ratio), PAR ako
  Pixel Aspect Ratio, DAR ako Display Aspect Ratio.
- Pre PAL/NTSC výpočty sa používa celý zadaný raster, ako na snímke 11.
- Pri 4K ide výslovne o 4K UHD 3840 × 2160 so zobrazením 16 : 9.
- Pri filmových formátoch sa použil explicitný názov Super Panavision 70
  a 2,20 : 1 podľa snímky 41. V zošite je širšie označenie Panavision 70
  pri obrázku s pomerom 2,76 : 1; zámerne sa nepýta na nejednoznačný názov.
- Nepýtame sa na aktuálne limity sociálnych sietí ani na výlučný historický
  vznik štvorcových a portrétnych pomerov. Zadanie uvádza požadovaný pomer.
- Výpočty boli overené nezávisle pomocou presných zlomkov.
- Zdrojové učivo (prezentácia, zošit a kvíz) sa neupravovalo.

## Kontrola

node test_logic.cjs – úspešne otestovaných všetkých 87 otázok, zobrazenie
troch tém, QR trasy 01 až 03, premiešavanie odpovedí, vyhodnotenie, tréning
chybných odpovedí, MASTER, nezávislý pokrok, reset, neplatné trasy, podporné
tabuľky a schéma tvaru pixelu. Vizuálny test v reálnom prehliadači ešte
nebol vykonaný (lokálna binárka Chromium nie je dostupná).
