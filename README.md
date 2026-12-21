# SSK II Knowledge v2.0.4 – témy 01 až 04

Spoločný portál, 116 otázok a úloh:
- 01 Video štandardy: 17 kvíz + 7 prax + 5 MASTER.
- 02 Frame rate a metódy snímania: 17 kvíz + 7 prax + 5 MASTER.
- 03 Pomer strán a tvar pixelu: 17 kvíz + 7 prax + 5 MASTER.
- 04 Kompresia videa: 17 kvíz + 7 prax + 5 MASTER.

Zdrojové JSON tém 01 až 03 sú bitovo identické s verziou v2.0.3.
Téma 04 je nová, pripravená na učiteľskú kontrolu.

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
   - https://luskyae.github.io/ssk_II_knowledge/?tema=04

Staré súbory JSON pre kapitoly 05–06 a pôvodný topics.json môžu v repozitári
zostať. Nové rozhranie ich nenačítava. Build skript vyberá len explicitne
povolené kapitoly 01 až 04. Keď pribudne ďalšia skontrolovaná kapitola, pridaj
ju do zoznamu enabled v build.py a spusti python3 build.py. Nenahrávaj balík,
ktorý obsahuje len novú tému – vždy generuj spoločný data/topics.js.

## Súbory

- index.html – spoločné rozhranie, výber tém a kategórií.
- style.css, app.js – štýly a aplikácia.
- data/01_video_standardy.json, data/02_frame_rate.json, data/03_aspect_ratio.json, data/04_kompresia.json – otázky.
- data/topics.js – spoločný dátový balík obsahujúci všetky štyri témy.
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

Pri otázke témy 03 je v JSON pole source s odkazom na konkrétne snímky,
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

## Téma 04 – zdroje a obsahová kontrola

Podklady učiteľa: 01_Video.zip, zložka 06 Kompresia.
- Kompresia.pptx, snímky 2–36.
- Compression-01.jpg až -05.jpg, pracovný zošit.
- Quiz_V_Kompresia.docx a QUIZ VI B.docx – obe verzie kvízu.

Každá nová otázka obsahuje zdrojové pole source. Číselné zadania sú nové,
neopakujú presné zadania z ostrých kvízov. Aplikačné úlohy používajú
údaje zo zošita, alebo výslovne zadané modelové hodnoty. Aktuálne
odporúčania internetových platforiem sa neskúšajú; hodnoty z tabuľky
v zošite sa používajú ako zadané predvoľby.

Spresnenia:
- Stratová/bezstratová kompresia a intra/interframe sú dve odlišné hľadiská;
  I-frame nemusí byť bezstratová. P a B snímky sa vysvetľujú podľa
  základnej schémy z prezentácie.
- CBR opisuje približne stály cieľový tok, nie rovnakú veľkosť každej snímky.
- Pri výpočtoch veľkosti sa odlišuje priemerný video bitrate od celkového
  dátového toku, audio aj rezerva sú zahrnuté tam, kde to zadanie žiada.
- Desiatkové jednotky MB, KB, Mb a kbps sú pri prevodoch výslovne uvedené.
- Zadanie o poškodení referenčnej snímky je zjednodušený model presne
  uvedených závislostí, nie predpoveď správania každého skutočného kodeku.
- Zdrojové učivo sa neupravovalo.

## Kontrola

node test_logic.cjs – úspešne otestovaných všetkých 116 otázok, zobrazenie
štyroch tém, QR trasy 01 až 04, premiešavanie odpovedí, vyhodnotenie, tréning
chybných odpovedí, MASTER, nezávislý pokrok, reset, neplatné trasy, podporné
tabuľky a schéma tvaru pixelu. Výpočty aj závislosti referenčných snímok
v téme 04 boli overené nezávisle od logiky aplikácie. Vizuálny test v reálnom prehliadači ešte
nebol vykonaný (lokálna binárka Chromium nie je dostupná).
