# SSK II Knowledge v0.1
Interaktívna učebná zóna k pracovnému zošitu – Teória videa.

## 1. Nasadenie na GitHub Pages
1. Rozbaľ ZIP na počítači. Obsahuje súbory index.html, style.css, app.js, NAVOD.md a podpriečinok data/ s dvoma JSON súbormi.
2. Otvor svoj repozitár: https://github.com/LuskyAE/ssk_II_knowledge
3. Prejdi do záložky **Code**. Použi **Add file → Upload files**.
4. Presuň do nahrávacej plochy súbory index.html, style.css, app.js a celý priečinok data. (NAVOD.md je voliteľný.)
   Dôležité: súbory musia byť v koreňovom priečinku repozitára, nie v ďalšom obalovom priečinku. Zachovaj názov data/ a súbory v ňom.
5. Zadaj názov zmeny: `SSK II Knowledge v0.1 – Video štandardy` a potvrď **Commit changes** do vetvy main.
6. V **Settings → Pages** ponechaj **Deploy from a branch → main → / (root)**; HTTPS musí byť zapnuté.
7. Sleduj záložku **Actions** a počkaj na úspešné nasadenie (zelená značka).
8. Otvor https://luskyae.github.io/ssk_II_knowledge/ (zatiaľ predpokladaná adresa; over ju v Settings → Pages). Priama adresa témy: https://luskyae.github.io/ssk_II_knowledge/?tema=01
9. Otestuj otvorenie z mobilu bez prihlásenia na GitHub. Až po overení adresy vytvor QR kód pre tlačený zošit.

Repozitár je verejný. Neukladaj doň osobné údaje, výsledky žiakov, heslá ani interné materiály, na ktoré nemáš právo zverejnenia.

## 2. Obsah a režimy učenia
- Prvá téma obsahuje 100 otázok, 7 podtém a 3 úrovne náročnosti (40 základných, 37 stredných, 23 pokročilých).
- Tréning 10, 20, 40 alebo všetky otázky; výber podtémy.
- V bežnom tréningu sa otázky vyberajú náhodne naprieč podtémami; odpovede sa premiešavajú vždy.
- V cielenom tréningu majú prednosť posledné nesprávne odpovede, potom ešte nevyskúšané otázky a napokon ostatné.
- Sebatest ukáže výsledky a odborné vysvetlenia až na konci.
- Možnosť zopakovať chyby z výsledku alebo všetky otázky s poslednou nesprávnou odpoveďou.
- Pokrok je lokálny; v inom prehliadači alebo zariadení sa automaticky neprenáša. Zmazanie lokálnych dát ho odstráni. Rozbehnutá séria sa po obnovovaní stránky neobnovuje, doterajšie odpovede však ostávajú uložené.
- Systém je určený pre formatívny tréning, nie na známkované písomky.
- Bez registrácie, databázy, externých knižníc, analytiky, reklám a externých CDN. Prevádzkovateľ hostingu môže spracúvať technické údaje o návšteve.
- Prístupné tlačidlá s klávesnicou, svetlý a tmavý režim.

## 3. Pridávanie tém
V súbore data/topics.json pridaj záznam s unikátnym id, title, description, file a count. Potom pridaj príslušný JSON do data/ podľa existujúceho vzoru. ID otázok ponechaj nemenné pri drobných úpravách; pri podstatnej zmene vedomosti prideľ nové ID.
Príklad:
```json
{"id":"02","title":"Kompresia videa","description":"Stratová a bezstratová kompresia.","file":"02_kompresia.json","count":100}
```
Priama URL novej témy: ?tema=02. Aplikácia sa pri doplnení ďalšej témy nemusí meniť.

## 4. Obsahová kontrola
Podklady: VIDEO ŠTANDARDY.pptx.pdf/.txt, Poznámky – Video Štandardy.pdf, pracovný zošit Video Standards-01/02.webp, Quiz.docx a relevantné otázky z QUIZ II _ FRAME RATE A VIDEO ŠTANDARDY.docx.
Otázky o dejinách snímkovej frekvencie, nemom filme a phi jave ponechané pre samostatnú tému. Prvá banka zahŕňa základnú filmovú frekvenciu 24 fps a úlohy spomalenia s explicitným výstupným fps.

Odborné spresnenia:
- NTSC farebný: približne 29,97 fps, nie presne 30.
- 4 : 3 je obdĺžnik, nie štvorec; pomer obrazu DAR nie je totožný s pomerom pixelu PAR.
- UHD 3840 × 2160 má 4-krát viac pixelov ako Full HD 1920 × 1080 (nie HD 1280 × 720, voči ktorému je to 9-krát).
- Vyššie rozlíšenie nezaručuje vyššiu vizuálnu kvalitu. Vnímanie plynulosti nemá univerzálnu pevnú hranicu 12 fps.
- 50i podľa konvencie učiva znamená 50 polí za sekundu, resp. 25 rámcov/s; neznamená 50 progresívnych snímok/s.
- Raster 720 × 576 a 720 × 480 opisuje bežné odvodené digitálne SD formáty, nie priamo analógové pixely.
- DCI 2K celý raster je 2048 × 1080 (približne 1,90 : 1); formát Scope 2,39 : 1 používa aktívnu plochu v rámci kontajnera. Rozlišuj 4K UHD 3840 × 2160 a DCI 4K 4096 × 2160.
- Neuvádzame tvrdenia o konkrétnych modeloch rekordných kamier, keďže v danej prezentácii nie sú spoľahlivo doložené.
- Nižšie či vyššie fps závisí od normy a konkrétneho profilu; tabulky z prezentácie sú výber bežných hodnôt, nie úplný zoznam.

Odborné referencie:
- ITU-R BT.1203-3, tabuľka 2 (SD, HD, UHD): https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1203-3-202201-I!!PDF-E.pdf
- DCI Compliance Test Plan (2K/4K): https://ctp.dcimovies.com/5a469c66c7393136f99eb06c7039e10cfea457e3/ctp.html
- Adobe, Pixel aspect ratio: https://helpx.adobe.com/in/premiere/desktop/edit-projects/intro-to-editing/pixel-aspect-ratio.html
- GitHub Pages – nastavenie zdroja publikovania: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Banka je pilotná: pred použitím v triede odporúčame učiteľskú kontrolu formulácií a náročnosti podľa presného rozsahu preberaného učiva.
