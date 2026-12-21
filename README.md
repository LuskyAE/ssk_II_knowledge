# SSK II Knowledge v2.1.0 – témy 01 až 12

Spoločný portál, 348 otázok a úloh:
- 01 Video štandardy: 17 kvíz + 7 prax + 5 MASTER.
- 02 Frame rate a metódy snímania: 17 kvíz + 7 prax + 5 MASTER.
- 03 Pomer strán a tvar pixelu: 17 kvíz + 7 prax + 5 MASTER.
- 04 Kompresia videa: 17 kvíz + 7 prax + 5 MASTER.
- 05 Video formáty a kontajnery: 17 kvíz + 7 prax + 5 MASTER.
- 06 Farebné modely a vzorkovanie farieb: 17 kvíz + 7 prax + 5 MASTER.
- 07 SDR a HDR video: 17 kvíz + 7 prax + 5 MASTER.
- 08 Scenár: 17 kvíz + 7 prax + 5 MASTER.
- 09 Filmové zábery: 17 kvíz + 7 prax + 5 MASTER.
- 10 Techniky strihu: 17 kvíz + 7 prax + 5 MASTER.
- 11 Filmová montáž: 17 kvíz + 7 prax + 5 MASTER.
- 12 Kamery: 17 kvíz + 7 prax + 5 MASTER.

## Finálny obsahový audit v2.1.0

Všetkých 348 otázok bolo redakčne preskúmaných. Obsahovo je upravených
81 otázok (4 z nich nahradené novou úlohou v rovnakej téme a kategórii);
58 získalo zdrojový odkaz (46 bez ďalšej zmeny). Všetky otázky majú zdroj.
Zachovaných je 12 tém, pôvodné identifikátory otázok, režimy, štýl aj QR
odkazy. Nadpis otázky v kvíze teraz používa neutrálny identifikátor.
Predošlé výsledky sa automaticky neprepočítavajú; reset pokroku má význam
vtedy, ak treba merať výkon výhradne po audite.

Testy: `node test_logic.cjs` (vrátane 5 568 ciest voľby odpovede);
`python audit_verify.py` (52 číselných a kombinačných kontrol).
Oba testy úspešne prešli. Ide o simulovaný DOM, nie kontrolu vykreslenia
v reálnom prehliadači. Pred prvým nasadením overiť mobil a desktop.
Podrobný samostatný učiteľský protokol obsahuje register všetkých otázok a zmeny.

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
   - https://luskyae.github.io/ssk_II_knowledge/?tema=05
   - https://luskyae.github.io/ssk_II_knowledge/?tema=06
   - https://luskyae.github.io/ssk_II_knowledge/?tema=07
   - https://luskyae.github.io/ssk_II_knowledge/?tema=08
   - https://luskyae.github.io/ssk_II_knowledge/?tema=09
   - https://luskyae.github.io/ssk_II_knowledge/?tema=10
   - https://luskyae.github.io/ssk_II_knowledge/?tema=11
   - https://luskyae.github.io/ssk_II_knowledge/?tema=12

Pôvodný topics.json môže v repozitári zostať. Nové rozhranie ho
enačítava. Build skript vyberá len explicitne povolené kapitoly 01 až 12. Keď pribudne ďalšia skontrolovaná kapitola, pridaj
ju do zoznamu enabled v build.py a spusti python3 build.py. Nenahrávaj balík,
ktorý obsahuje len novú tému – vždy generuj spoločný data/topics.js.

## Súbory

- index.html – spoločné rozhranie, výber tém a kategórií.
- style.css, app.js – štýly a aplikácia.
- data/01_video_standardy.json, data/02_frame_rate.json, data/03_aspect_ratio.json, data/04_kompresia.json, data/05_formaty_kontajnery.json, data/06_farebne_modely.json, data/07_sdr_hdr.json, data/08_scenar.json, data/09_filmove_zabery.json, data/10_techniky_strihu.json, data/11_filmova_montaz.json, data/12_kamery.json – otázky.
- data/topics.js – spoločný dátový balík obsahujúci všetkých dvanásť tém.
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

## Téma 05 – zdroje a obsahová kontrola

Podklady učiteľa: 01_Video.zip, zložka 07 Formáty - Kontajnery.
- Formáty _ Kontajnery.pptx, snímky 2–11.
- Formats_Containers-01.jpg až -03.jpg, pracovný zošit.
- Kvízy I–IV – Video formáty a kontajnery, vrátane hodnotiaceho kľúča.

Každá nová otázka obsahuje zdrojové pole source. Všetky štyri varianty
kvízu boli zohľadnené. Praktické a MASTER úlohy používajú nové scenáre.

Spresnenia:
- Prípona je obvyklé vodidlo, nie záruka skutočného obsahu či kodeku.
- Maximálne počty audio stôp sa môžu líšiť podľa špecifikácie a implementácie;
  nepreberajú sa pevné alebo „neobmedzené“ hodnoty z prehľadových tabuliek.
- Kompatibilita a alfa kanál závisia od kontajnera, kodeku, spôsobu
  exportu a prehrávača. Konkrétne kombinácie v aplikačných úlohách sú
  výslovne zadané požiadavky cieľových zariadení, nie univerzálna záruka.
- Ogg je kontajner, Vorbis je stratový kodek. M4A môže obsahovať AAC alebo
  ALAC. WAV/AIFF sa pri nekomprimovanom audiu uvádzajú výslovne s PCM,
  DSD v uvedenom nekomprimovanom zapísaní.
- Prevod kompatibilných stôp do iného kontajnera bez prekódovania je
  vysvetlený priamo v zadaní MASTER, nejde o požiadavku poznať ďalší termín.
- Z predchádzajúcich tém sa využíva výpočet bitrate (so všetkými audio
  stopami a zadanou rezervou) a princíp, že bezstratový prevod
  neobnovuje už stratené údaje.
- Prezentácia, zošit a školské kvízy sa neupravovali.

## Téma 06 – zdroje a obsahová kontrola

Podklady učiteľa: 01_Video.zip, zložka 08 Vzorkovanie Farieb.
- Farebné Modely.pptx, snímky 3–25.
- Farebné Modely pre Video - Poznámky.docx.
- Vzorkovanie.docx, vrátane vzorcov RGB → YCbCr.
- YUV_ChromaSubsampling-01.jpg a -02.jpg, pracovný zošit.
- Quiz.docx, všetkých päť otázok.

Každá nová otázka obsahuje zdrojové pole source. Praktické a MASTER úlohy
sú odvodené z učiva, vrátane vedomostí o rozlíšení, fps a dátovom toku.

Spresnenia:
- Bitová hĺbka je v zadaniach uvedená na kanál/vzorku alebo na pixel.
  Počty farebných kombinácií sú teoretické pri použití všetkých kódov.
  Pri 48-bitovom RGB je 2^48 = 281 474 976 710 656 kombinácií,
  teda približne 281 biliónov (správne v prezentácii; v poznámkach
  je omylom uvedených 281 miliárd).
- Y je jasová informácia v zmysle zjednodušeného školského výkladu.
  U/V a Cb/Cr sú príbuzné jasovo-farebné modely, nie totožné číselné zložky.
- Pokles počtu farebných vzoriek o 75 % pri 4 : 2 : 0 a 4 : 1 : 1
  sa nevzťahuje na celkový objem videa ani na vnímanú kvalitu.
- Plné rozlíšenie Y platí pre samotný proces podvzorkovania, nie
  automaticky pre ďalšiu stratovú kompresiu. Ani 4 : 4 : 4 samo
  osebe nezaručuje bezstratové alebo nekomprimované video.
- Pri výpočtoch 4 : 2 : 0 a 4 : 1 : 1 sú použité zjednodušené
  modely priestorových skupín pre progresívny obraz; poloha vzoriek
  a filtre v reálnych formátoch sa môžu líšiť.
- Výpočty objemu sú teoretické, s tesne zapísanými bitmi bez audia,
  kontajnera a ďalšej kompresie; jednotky sú výslovne uvedené.
- V zadaniach konverzie RGB → YCbCr sa používajú zadané zaokrúhlené
  koeficienty z Vzorkovanie.docx pre 8-bitový plný rozsah, nie
  všeobecný postup pre všetky farebné normy. Vzorce sú vždy súčasťou zadania.
- Nová schéma vzorkovania je nakreslená priamo v aplikácii a má
  textový alternatívny popis.
- Zdrojové učivo sa neupravovalo.

## Téma 07 – zdroje a obsahová kontrola

Podklady učiteľa: 02_Video.zip, zložka 09_10 HDR Video.
- SDR a HDR video.pptx a obsahovo zhodné HDR _ SDR VIDEO.pdf, snímky 2–40.
- Poznamky VII.docx vrátane kontrolného testu a kľúča.
- HDR video vs SDR (Rec.docx – vysvetlenie pracovného postupu.
- HDR_Video_vzdelavaci_celok.docx – vzdelávacie ciele a praktický workflow.
- SDR_HDR_Video-02.jpg až -08.jpg – relevantné listy zošita; list -01
  obsahuje nesúvisiace učivo o Lumièrovcoch, preto nebol použitý.

Nové otázky majú pole source a vychádzajú zo školského učiva; konkrétne
situácie v kategóriách prax a MASTER sú nové. Zahrnuté sú SDR/HDR, jasový
a farebný rozsah, Rec.709, P3, Rec.2020/Rec.2100, PQ a HLG, bitová hĺbka,
tone mapping, LOG, normalizácia, druhy LUT a čítanie scopes.

Spresnenia:
- Dynamický rozsah, gamut a bitová hĺbka sú odlišné vlastnosti. Vyššia bitová
  hĺbka sama osebe nezaručuje HDR. Nepýtame sa na pevnú hodnotu jasu
  každého HDR displeja ani na percentá gamutu bez uvedenia spôsobu merania.
- Tone mapping sa používa pri prevode HDR do cieľového rozsahu SDR.
  Na už správne transformovaný klip ho netreba aplikovať druhýkrát.
- Technická LUT musí zodpovedať vstupnému profilu a cieľovému priestoru.
  V konkrétnych zadaniach sa uvažuje školský SDR workflow; reálne editory
  môžu niektoré transformácie vykonať automaticky.
- RGB Parade je merací nástroj; korekciu robí editor. Neutrálne plochy
  sa používajú na diagnostiku farebného nádychu.
- V podkladoch sú rôzne poradia kontroly WB a saturácie. Neskúša sa preto
  rigidné poradie týchto dvoch krokov: podstatná je správna interpretácia,
  technické úpravy jasu a farieb, následný look a opätovná kontrola.
- Hodnoty na okraji Waveformu samy osebe nezaručujú, že zdroj je nenávratne
  poškodený. Otázky odlišujú možné skryté detaily a stratu v zdroji.
- Zdrojové učivo sa neupravovalo.

## Redakčné zmeny starších tém (v2.0.6 → v2.0.7)

- 04/A13: schválené nové znenie s videami A a B a explicitným
  porovnaním veľkosti súborov; správne je „Dvojnásobná.“
- 01/B06: jednoznačný smer porovnania počtu pixelov v Full HD a 4K UHD.
- 02/C04: explicitné označenie kamier A a B a smer porovnania fps.
- 06/C01: explicitné označenie záznamov A/B, smer porovnania a
  podmienka rovnakej dĺžky pri výpočte objemu.
- Redakčná zásada: pri porovnávaní jednoznačne označ oba objekty,
  ich parametre a smer porovnania. Všetky štyri ID otázok sú zachované,
  takže existujúci uložený pokrok nie je resetovaný.

## Téma 08 – zdroje a obsahová kontrola

Podklady učiteľa: 02_Video.zip, zložka 10_11 Scenár.
- Scenár.pptx, snímky 2–31.
- Quiz Scenár.docx, všetkých päť otázok.
- Screenplay-01.jpg až -04.jpg, pracovný zošit. List -05 obsahuje
  nesúvisiace učivo o Georgesovi Mélièsovi, preto nebol použitý.

Všetkých 29 nových otázok má pole source s odkazom na konkrétne snímky,
pracovný zošit alebo školský kvíz. V praxi a MASTER sa používajú nové
scenáre a modelové situácie odvodené z daného učiva.

Redakčné a didaktické spresnenia:
- Otázky na formátovanie, M.O., POKR. a umiestnenie textových polí
  výslovne používajú školskú konvenciu z prezentácie a zošita.
  Profesionálne formáty a anglické skratky môžu mať odlišné konvencie;
  netestuje sa ich univerzálna zameniteľnosť.
- Pravidlo jedna strana približne jedna minúta je iba orientačný
  odhad stopáže diela, nie presná dĺžka filmu ani čas nakrúcania.
- Zvýrazňovanie slov je uvedené podľa štyroch kategórií v prezentácii;
  meno v akcii sa zvýrazňuje pri prvom výskyte, nie pri každom použití.
  Literárny scenár sa nemá meniť na podrobný technický opis kamery.
- Pri vsuvkách a dialógoch sú polia v dlhších možnostiach oddelené
  lomkami výslovne len kvôli zobrazovaniu kvízu. Nejde o predpísaný
  spôsob formátovania skutočného scenára.
- Príklady strihových prechodov používajú vizuálne podmienky tak,
  aby bolo zrejmé, či ide o prechod do/z tmy, prekrytie alebo priamy strih.
- Praktické plánovanie záberov a termínov uvádza všetky obmedzenia
  priamo v zadaní. Nehodnotí sa subjektívny filmový vkus.
- Nepýtame sa na aktuálne licencie, ceny a dostupnosť programov
  na tvorbu scenárov. Zdrojové učivo sa neupravovalo.

## Téma 09 – zdroje a obsahová kontrola

Podklady učiteľa: 02_Video.zip, zložka 12_14 Záber.
- Filmove zabery.pptx, snímky 3–64.
- Filmové zábery.docx, rozšírené poznámky k ECU, BCU, CU, MCU a ELS.
- FilmShots-01.jpg až -10.jpg, pracovný zošit vrátane kompozície.
- Quiz Zaber.docx, otázky 3–5; otázky 1–2 patria k téme 08 (Scenár),
  preto sa tu neopakujú.

Všetkých 29 nových otázok má pole source. Pokryté sú základné veľkosti
a pokročilé typy záberov, kamerové uhly, pohyby kamery, pravidlo 180°
a filmová kompozícia. V praxi a MASTER sa používajú nové situácie,
nie prepis ostrého kvízu.

Redakčné a didaktické spresnenia:
- Názvy celok, veľký celok a extrémny celok nie sú v každom školskom
  materiáli úplne zhodné. Otázky uvádzajú anglické názvy a skratky
  LS, ELS/EWS; nehodnotia samotný nejednoznačný slovenský názov.
- Veľkosť, počet postáv, funkcia, uhol a pohyb sú samostatné hľadiská.
  Jeden záber môže byť napríklad celok, Two Shot a Master Shot zároveň.
  Establishing a Master Shot sa môžu prekrývať svojou funkciou.
- Účinky kamerových uhlov a kompozície závisia od kontextu.
  Aplikačné úlohy vymedzujú cieľ a konkrétne vizuálne podmienky,
  nie subjektívne hodnotenie filmového vkusu.
- Pri pravidle 180° je os aj pôvodná poloha kamery výslovne zadaná.
  Nehodnotíme zámerné prekročenie osi, ktoré je možné filmársky pripraviť.
- Optický zoom mení ohniskovú vzdialenosť a zorný uhol bez fyzického
  presunu kamery. Perspektíva sa mení pri zmene polohy kamery.
  Tvrdenie na snímke 55 o meniacej sa vzdialenosti medzi hercom
  a pozadím pri zoome je nepresné; v otázkach sa nepoužíva.
  Pri Dolly Zoom ide o skutočný presun kamery a opačnú zmenu zoomu,
  čo približne zachová veľkosť hlavného objektu.
  Odborné spresnenie:
  https://www.adobe.com/sk/creativecloud/video/production/cinematography/camera-shots-and-angles/dolly-zoom-shot.html
  https://tamron-americas.com/blog/what-is-focal-length/
- Ďalšie názvy (napr. Bridging Shot, Money Shot) sú v prezentácii
  iba okrajovo uvedené, preto sa samostatne neskúšajú.
- Dve originálne schémy – rámovanie postavy a os 180° – sú vykreslené
  priamo v aplikácii a majú textové alternatívy. Balík neobsahuje
  prevzaté filmové fotografie ani videá. Závislosť od siete nevzniká.
- Pôvodný učebný materiál nebol menený.

## Téma 10 – zdroje a obsahová kontrola

Podklady učiteľa: 02_Video.zip, zložka 17 Techniky Strihu.
- Techniky strihu.pptx, snímky 5–50.
- TypesOfEditing-01.jpg a -02.jpg, pracovný zošit.
- V zložke nie je samostatný školský kvíz.

Všetkých 29 nových otázok má pole source. Prax a MASTER sa opierajú o
nové konkrétne situácie a všetky údaje potrebné na riešenie uvádzajú v
zadaní. Pokryté sú Murchove princípy, strihová skladba a všetky hlavné
strihové techniky z prezentácie. Základné kategórie montáže sú predmetom samostatnej témy 11.

Redakčné a didaktické spresnenia:
- Murchove princípy sú vodidlá; emócia, príbeh a rytmus majú prednosť.
  Percentá na snímke 7 majú v súčte 101 %, preto sa nepoužívajú na
  výpočty a nehodnotí sa ich mechanické memorovanie.
- Pri 3D priestore akcie vychádzame z fyzických priestorových vzťahov
  (snímka 15), nie z opakovanej vety o dvoch rozmeroch.
- Základný priamy strih sa môže zároveň použiť ako Match Cut, Smash Cut
  či ďalšia technika. Nevyžaduje sa ich vzájomná výlučnosť.
- Insert Shot označuje detail a jeho informačnú/emocionálnu funkciu;
  Cut Away spôsob použitia doplnkového záberu s návratom k hlavnej
  akcii. Jeden záber môže plniť obe úlohy.
- Cross Cut a Parallel Editing sa rozlišujú podľa snímky 27; v odbornej
  praxi sa názvy môžu prekrývať. Otázky výslovne odkazujú na školské
  rozdelenie.
- Jump Cut aj Smash Cut môžu byť zámerne nápadné. Neviditeľný strih
  je charakterizovaný cieľom skryť spoj, nie nutnosťou statickej kamery.
- J-Cut a L-Cut sa určujú podľa poradia zmeny zvuku a obrazu. Nová
  originálna schéma má spoločnú časovú os, textovú alternatívu a
  nevyžaduje sieť ani externé obrázky.
- Pôvodný učebný materiál nebol menený.

## Téma 11 – zdroje a obsahová kontrola

Podklady učiteľa: 02_Video.zip, zložka 18 Filmová Montáž.
- Filmová montáž.pptx, snímky 2–20.
- FilmMontage-01.jpg a -02.jpg, pracovný zošit.
- V zložke nie je samostatný školský kvíz.

Všetkých 29 otázok odkazuje na učivo prostredníctvom poľa source.
Historická časť, Kulešovov efekt, kreatívna geografia a päť metód
montáže podľa Ejzenštejna. Otázky praxe a MASTER pracujú s novými
scénami; odpovede sa neodvíjajú od znalosti celých ukážkových filmov.

Redakčné a didaktické spresnenia:
- Upravila sa formulácia historického kontextu, nie pôvodný podklad.
  Vo februárovej revolúcii roku 1917 abdikoval cár, v októbrovej
  revolúcii boľševici zvrhli dočasnú vládu. Nesprávne tvrdenie zo snímky
  2 o zvrhnutí cára boľševikmi sa neskúša.
- Vznik štátnej filmovej školy v Moskve roku 1919 je overený.
  Nehodnotíme nejednoznačné tvrdenie o absolútne prvej filmovej škole,
  presný počet obyvateľov, Leninov osobný vkus ani rebríčky popularity.
- Kulešovov efekt môže ovplyvniť interpretáciu nezmeneného záberu;
  nezaručuje identickú reakciu všetkých divákov. Schéma ukazuje
  totožnú neutrálnu tvár a dve odlišné situácie. Ide o originálny
  didaktický príklad, nie rekonštrukciu historického filmu.
- Metrická montáž je založená na dĺžkach záberov podľa časového
  pravidla. Rovnaké dĺžky sú príklad, nie jediná prípustná schéma.
  Pri rytmickej montáži je rozhodujúci pohyb či dianie v zábere;
  hudba môže pomáhať, ale nie je nutná.
- Výrazová montáž sleduje emocionálny výraz, intelektuálna vznik
  myšlienky zo vzťahu obrazov. Ich účinky sa môžu prekrývať.
  Pri klasifikácii otázky zreteľne stanovujú hlavný zámer.
- Nadvýrazová montáž spája metrický, rytmický a výrazový princíp.
  Zadania nepredpokladajú, že typy montáže sú vzájomne výlučné.
- Uplatňuje sa slovenské názvoslovie zo školského materiálu;
  pri menách uvádzame Kulešov a Ejzenštejn (Kuleshov, Eisenstein).
- Schéma je vykreslená priamo v aplikácii, má textovú alternatívu
  a nepotrebuje sieť ani prevzaté filmové obrazy.

Doplnkové odborné overenie:
- USHMM: Russian Revolution, 1917.
  https://encyclopedia.ushmm.org/content/en/article/the-russian-revolution-1917
- VGIK: história školy.
  https://vgik.info/stages-history/
- University of California Press: Kuleshov on Film.
  https://www.ucpress.edu/flyer/books/kuleshov-on-film/paper
- EBSCO Research Starters: Kuleshov and Pudovkin Introduce Montage to Filmmaking.
  https://www.ebsco.com/research-starters/film/kuleshov-and-pudovkin-introduce-montage-filmmaking/
- S. Eisenstein: The Filmic Fourth Dimension, The Eisenstein Reader.
  https://torch.ox.ac.uk/sitefiles/eisenstein-the-fourth-dimenson-in-cinema.pdf
- M. Smith: The Kuleshov Fallacy (Oxford University Press).
  https://blog.oup.com/2018/06/the-kuleshov-fallacy/

## Téma 12 – zdroje a obsahová kontrola

Podklady učiteľa: 02_Video.zip, zložka 19 Kamery.
- Kamera.pptx, snímky 2–70.
- Cameras-01.jpg až Cameras-06.jpg, pracovný zošit.
- V zložke nie je samostatný školský kvíz.

Všetkých 29 otázok odkazuje na konkrétne snímky alebo stránky zošita
prostredníctvom poľa source. Pokryté sú hlavné skupiny učiva (média,
typy kamier, optika, snímače, obrazový procesor, ADC a digitalizácia).
Prax aj MASTER používajú konkrétne modelové zadania, nie požiadavku
poznať aktuálne ceny či konkrétne komerčné modely. Otázky na filmárske
preferencie a presné obľúbené ohniská režisérov, menej rozpracované
alternatívne snímače a okrajové historické špecifikácie nie sú zaradené.

Redakčné a didaktické spresnenia:
- Analógový vs. digitálny záznam je rozdelenie podľa spôsobu záznamu,
  nie podľa toho, či médium vyzerá ako páska. Aj páska DV je digitálna.
  Prenos bez lokálneho úložiska neznamená, že každý stream nemá záznam.
- Ceny, veľkosti snímačov a výbava tried kamier nie sú pevné hranice.
  Pri výbere sa vychádza z explicitne zadaných funkcií. DSLR a
  bezzrkadlovka nie sú totožné; fixná ohnisková vzdialenosť neznamená
  nevymeniteľný objektív.
- Ohnisková vzdialenosť je optická veličina, nie fyzická vzdialenosť
  od okraja objektívu k snímaču. Pri porovnaní ohnísk sa nemení
  veľkosť snímača ani poloha kamery. Efekt clony sa viaže na rovnaké
  ohnisko, vzdialenosť zaostrenia a ostatné podmienky.
- F-stop vyjadruje geometrické clonové číslo, T-stop zohľadňuje aj
  skutočné svetelné straty. Nehodnotíme všeobecné tvrdenie, že každý
  zoom musí mať väčšie straty než každý prime.
- Anamorfický objektív opticky stláča obraz. Po de-squeeze závisí
  pomer strán od pôvodného rastra, faktora a orezu. Pomer 2,39 : 1
  nie je univerzálny; MASTER uvádza presný model 2,40 : 1.
- CCD a CMOS sa nehodnotia podľa zastaraných absolútnych tvrdení
  zo snímky 42 (pevný násobok spotreby či univerzálna kvalita).
  Rolling shutter môže spôsobiť deformáciu pri pohybe; CMOS
  môže využívať aj global shutter. Pri výbere sú funkcie zadané.
- Jeden Bayerov svetlocitlivý bod meria jednu filtrovanú zložku,
  DSP dopočítava zvyšné farby. Pri modelovej ideálne zarovnanej
  3-čipovej kamere sú k dispozícii tri priame vzorky na miesto.
  Nevyvodzujeme univerzálnu kvalitu obrazu ani RGB/YUV formát výstupu.
- Optický low-pass filter tlmí vysoké priestorové frekvencie a
  môže potláčať moiré za cenu zmäkčenia detailov. X-Trans je odlišné
  usporiadanie farebného filtra, nie záruka úplnej absencie moiré.
- ADC môže byť súčasťou snímača. Jeho úloha sa odlišuje od následného
  spracovania obrazu v DSP; nepredpokladáme, že výstup ADC je priamo
  jasová hodnota Y. Pri PCM uvádzame vzorkovanie, kvantovanie a kódovanie.
  Vzorkovanie diskretizuje čas, kvantovanie amplitúdu, kódovanie
  zapisuje úrovne. Modelové kvantovanie má explicitné úrovne a pravidlo.
- Počet možných kódov pri n bitoch je 2^n. Vyššia bitová hĺbka sama
  o sebe nezvyšuje frekvenciu vzorkovania a nezaručuje reálnu kvalitu.
- Pri výpočtoch surových dát je Mbit desiatkový milión bitov.
  Ide len o priamo namerané vzorky bez kompresie alebo výplne.
- Bayerova schéma je originálny, offline podklad s písmenami R/G/B
  a textovou alternatívou. Pôvodný učebný materiál nebol menený.

Doplnkové odborné overenie:
- Nikon: Understanding Focal Length.
  https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-focal-length
- Nikon: Understanding Maximum Aperture.
  https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-maximum-aperture
- Sony: What is a T-stop, or Transmission stop?
  https://www.sony.com/electronics/support/articles/00347434
- ARRI: Anamorphic De-squeeze White Paper.
  https://www.arri.com/resource/blob/178026/228c1a0523ed25947174567833cd8fb4/anamorphic-de-squeeze-white-paper-data.pdf
- Basler: Electronic Shutter Types.
  https://docs.baslerweb.com/electronic-shutter-types
- Hamamatsu: A visual guide to CCD vs. EM-CCD vs. CMOS.
  https://camera.hamamatsu.com/eu/en/learn/technical_information/thechnical_guide/visual_guide.html
- Basler: Handling Missing Pixel Values Caused By Debayering.
  https://docs.baslerweb.com/knowledge/handling-missing-pixel-values-caused-by-debayering
- JVC: 4KCAM White Paper (3-sensor/prism architecture).
  https://www.jvc.com/content/dam/jvc/usa/pro/professional-video/documents/brochures/pdf/JVC_4KCAM_WhitePaper.pdf
- Fujifilm: X-Trans CMOS.
  https://www.fujifilm-x.com/en-gb/products/x-trans-cmos/
- Analog Devices: Chapter 20 – Analog to Digital Conversion.
  https://wiki.analog.com/university/courses/electronics/text/chapter-20

## Kontrola

node test_logic.cjs – úspešne otestovaných všetkých 348 otázok, zobrazenie
dvanástich tém, QR trasy 01 až 12, premiešavanie odpovedí, vyhodnotenie, tréning
chybných odpovedí, MASTER, nezávislý pokrok, reset, neplatné trasy, podporné
tabuľky, schéma tvaru pixelu a schéma chroma subsamplingu. Výpočty aj závislosti referenčných snímok
v téme 04 boli overené nezávisle od logiky aplikácie. V téme 05 boli
nezávisle overené kombinácie kodekov podľa daných podmienok, počet
potrebných prekódovaní, postupy pri audio kópiách a výpočet bitrate.
V téme 06 boli nezávisle overené počty kódových kombinácií, priestorových
vzoriek, bitov na pixel, objem dát, priemerovanie vzoriek a konverzia RGB
→ YCbCr. Pri téme 07 bola overená zhodnosť zdrojového JSON s dátovým
balíkom, počet a jedinečnosť otázok, zdrojové odkazy, kľúče odpovedí,
výpočty v MASTER a integrita ZIP i samostatného HTML. Overený bol
aj presný rozsah štyroch zmien v témach 01–06. V téme 08 boli
overení všetci členovia požadovanej kombinácie záberov a jedinečné
riešenie natáčacieho plánu nezávislým vyhodnotením obmedzení.
Prvých sedem zdrojových JSON bolo bitovo identických s v2.0.7.
V téme 09 boli overené štruktúra oboch nových schém, správne označenia
rámov a pozícií kamery, jednoznačnosť odpovedí pri zadaných obmedzeniach,
počet otázok a integrita balíka. Prvých osem zdrojových JSON je bitovo
identických s v2.0.8. V téme 10 bola overená schéma J/L strihu,
časové rozdiely, počty otázok, úplnosť zdrojových odkazov a integrita
HTML aj ZIP. Prvých deväť zdrojových JSON je bitovo identických s v2.0.9.
V téme 11 boli overené štruktúra schémy, časové a snímkové výpočty,
jedinečné riešenie plánu nadvýrazovej montáže, úplnosť otázok a
integrita HTML aj ZIP. Prvých desať zdrojových JSON je bitovo identických
s v2.0.10. V téme 12 boli overené štruktúra Bayerovej schémy,
jedinečné riešenia výberu kamery a objektívu, výpočty kvantovania, kódovania,
objemu dát a anamorfického orezu, ako aj integrita HTML a ZIP. Prvých
jedenásť zdrojových JSON je bitovo identických s v2.0.11. Vizuálny test v reálnom
prehliadači nebol vykonaný (spúšťací skript Chromium je dostupný,
ale jeho binárka chýba).
