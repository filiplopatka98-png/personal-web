---
title: "Ako vyhodnotiť SEO: čo sledovať v Search Console a čo je len šum (2026)"
date: 2026-12-14
read: 7
tags: ["SEO", "Search Console"]
excerpt: "Dostal si SEO report plný grafov a nevieš, či sa web zlepšuje? Pozri sa v Search Console na päť vecí v správnom poradí: indexácia, zobrazenia, dopyty, kliky a pozícia."
metaDescription: "Ako vyhodnotiť SEO v Google Search Console: indexácia, zobrazenia, dopyty, CTR a pozícia. Reálne čísla z môjho webu a otázky pre SEO agentúru."
featured: false
faq:
  - q: "Po koľkých dňoch sa dá SEO vyhodnotiť?"
    a: "Nie po týždni. Podľa dokumentácie Google môže indexácia nového obsahu trvať niekoľko dní a prehľadanie nového webu približne týždeň. Ja robím prvé vyhodnotenie po 14 dňoch ako kontrolu, že zmena vôbec zabrala, a skutočné po 30 dňoch. Tie isté čísla potom porovnávam o tri mesiace."
  - q: "Prečo mi klesla priemerná pozícia, hoci pribúdajú zobrazenia?"
    a: "Priemerná pozícia sa počíta zo všetkých dopytov, na ktoré sa web zobrazuje. Keď sa začne zobrazovať na stovkách nových dopytov, väčšinou spočiatku na horších pozíciách, priemer sa zhorší, aj keď web ako celok pribúda. Pozícia dáva zmysel pri jednom dopyte alebo jednej stránke, nie pre celý web."
  - q: "Stačí Search Console, alebo potrebujem aj Google Analytics?"
    a: "Search Console ukazuje, čo sa deje pred kliknutím: zobrazenia, dopyty, kliky a pozície. Čo návštevník urobí na webe a či poslal dopyt alebo objednávku, sa v nej nedozvieš. Na to potrebuješ meranie návštevnosti a formulárov alebo aspoň vlastný záznam, odkiaľ dopyty prišli."
  - q: "Je zlé, keď má web veľa neindexovaných stránok?"
    a: "Nie vždy. Podľa Googlu nie je stav „neindexované“ automaticky chyba: stránky s noindexom, presmerovania alebo duplicity majú byť mimo indexu. Dôležité je, aby boli indexované stránky, na ktorých ti záleží, a aby si poznal dôvod pri každej ostatnej."
  - q: "Aké CTR je dobré?"
    a: "Univerzálne číslo neexistuje, CTR závisí od pozície a typu dopytu. Porovnávaj dopyty na podobných pozíciách. Ak má dopyt 100 zobrazení na pozícii pod 10 a žiadny klik, rieš title a meta popis. Pri pozícii 30 nie je čo opravovať, pretože výsledok takmer nikto nevidí."
---

Platíš za SEO alebo ho robíš sám a po mesiaci chceš vedieť, či to funguje. Report od agentúry často ukazuje jedno číslo: pozície, „skóre“ alebo počet kľúčových slov. Nepovie, či sa zmena prejaví aj v zákazníkoch. Na prvé vyhodnotenie ti stačí zadarmo Google Search Console. Tu je poradie, v akom sa na ňu pozerám, aj s číslami z vlastného webu, ktoré na prvý pohľad vyzerajú horšie, než sú.

## Najprv: SEO sa nevyhodnocuje po týždni

Podľa [dokumentácie Googlu](https://support.google.com/webmasters/answer/7440203) môže trvať niekoľko dní, kým sa nový obsah zaindexuje, a nový web alebo stránka sa prehľadáva približne týždeň. Najnovšie dáta v prehľade výkonnosti navyše môžu byť predbežné a ešte sa zmeniť, Search Console ich zobrazuje bodkovanou čiarou ([definície metrík](https://support.google.com/webmasters/answer/7576553)).

Preto porovnávaj vždy rovnaké obdobia, napríklad 28 dní pred zmenou a 28 dní po nej, a zmenu si zapíš s dátumom.

## 1. Indexácia: je web vôbec v Googli?

V *Indexovanie → Stránky* vidíš, koľko adries je indexovaných a prečo ostatné nie. Podľa Googlu nie je „neindexované“ automaticky problém: stránky s noindexom, presmerovania alebo duplicity tam majú byť. Problém je, ak chýbajú stránky, na ktorých ti záleží, alebo ak nepoznáš dôvod.

Na mojom webe bolo 17. 11. 19 stránok indexovaných a 93 nie, z toho 86 v stave „Objavené – momentálne nie je v indexe“. Google ich našiel, ale ešte neprehľadal. Dnes je to 127 indexovaných a 20 neindexovaných. Kým nie je web v indexe, ostatné čísla nemá zmysel riešiť.

## 2. Zobrazenia: ukazuje sa web?

Zobrazenie znamená, že sa web objavil vo výsledkoch vyhľadávania. Ešte nie je návštevník, ale je to prvý signál, že Google stránky pozná a ponúka. Rast zobrazení pred rastom klikov je normálny.

## 3. Dopyty: na čo sa zobrazuješ?

V *Výkonnosť → Dopyty* nehľadaj počet, ale zhodu s tým, čo predávaš. Na mojom webe mal za posledných 28 dní najviac zobrazení dopyt „wordpress maintenance cost“ (196 zobrazení, pozícia 30). Je anglický, nezodpovedá mojim zákazníkom a nič mi neprináša. Dopyt „seo optimalizacia cena“ má 102 zobrazení na pozícii 8,1 a patrí presne k službe, ktorú ponúkam.

Počet dopytov narástol z 5 na 396. Pred mesiacom sa web zobrazoval takmer len na moje meno.

## 4. Kliky a CTR: kde sa stráca návštevník?

CTR je počet klikov delený počtom zobrazení. Číslo samo o sebe nepovie nič, treba ho čítať spolu s pozíciou:

- **Pozícia pod 10, veľa zobrazení, žiadne kliky:** výsledok vidno, ale nie je dôvod naň kliknúť. Opravuj title a meta popis.
- **Pozícia 30 a viac:** nie je čo opravovať v texte výsledku. Stránku skoro nikto nevidí a rieši sa obsah, odkazy a relevancia.

Môj „seo optimalizacia cena“ má 102 zobrazení na pozícii 8,1 a 0 klikov. Toto je dopyt, ktorý upravujem ďalej, nie ten s pozíciou 30.

## 5. Priemerná pozícia: najzavádzajúcejšie číslo

Podľa dokumentácie Googlu ide o priemernú pozíciu najvyššie umiestneného výsledku. V grafe sa počíta za celý web. Keď web začne mať stovky nových dopytov na pozíciách 20 až 50, priemer klesne, hoci web celkovo rastie.

Presne to sa stalo mne:

| Za 28 dní | 17. 11. 2026 | 14. 12. 2026 |
|---|---|---|
| Indexované / neindexované stránky | 19 / 93 | 127 / 20 |
| Zobrazenia | 178 | 4,44 tis. |
| Kliky | 15 | 21 |
| Dopyty | 5 | 396 |
| CTR | 8,4 % | 0,5 % |
| Priemerná pozícia | 5,4 | 18,5 |

Z reportu „pozícia sa zhoršila z 5,4 na 18,5“ by si mohol usúdiť, že SEO zlyhalo. Skutočnosť je opačná: v novembri sa web zobrazoval takmer len na moje meno, dnes na stovkách dopytov o službách. Kliky ale vzrástli len z 15 na 21. Čiže web je viditeľný, no zákazníkov prináša zatiaľ málo. To je poctivý záver, nie úspech.

## Čo nie je dobré meradlo

- **Počet kľúčových slov.** Bez zhody so službou a bez klikov je to číslo bez významu.
- **„SEO skóre“ z nástroja.** Hovorí o stave webu, nie o tom, či chodia zákazníci.
- **Jedno vlastné vyhľadávanie v Google.** Vidíš jeden výsledok pre seba. Search Console dáva údaje zo skutočných vyhľadávaní.
- **Pozícia celého webu.** Pozri ju pri konkrétnom dopyte alebo stránke.

## Otázky, ktoré sa oplatí položiť agentúre

1. Môžem dostať prístup do Search Console len na čítanie? Screenshot z reportu nestačí.
2. Ktoré dopyty prinášajú kliky a ktoré len zobrazenia?
3. Koľko stránok je indexovaných a prečo nie ostatné?
4. Čo ste zmenili a kedy? Porovnáme 28 dní pred a po.
5. Koľko dopytov z formulára alebo telefónu prišlo z vyhľadávania? Na toto Search Console neodpovie, treba samostatné meranie.

Poradie v Google ti nezaručí nikto, ani ja. Dá sa však poctivo ukázať, čo sa zmenilo a čo ďalej. Na vlastnom webe si pri každej úprave zapisujem dátum a východiskové čísla stránky a vyhodnotím po 14 a po 30 dňoch.

## Chceš to prejsť s niekým?

Ak chceš vedieť, v ktorej fáze je tvoj web, začína to kontrolou indexácie a dopytov. Ako vyzerá poriadny audit, opisuje článok [SEO audit: čo obsahuje a koľko stojí](/blog/seo-audit-co-obsahuje-cena/), základný postup je v [SEO optimalizácia: návod krok za krokom](/blog/seo-optimalizacia-webu-navod/) a ako sa skladá cena, v článku [SEO optimalizácia cena](/blog/kolko-stoji-seo-optimalizacia/). Môj audit malého webu (do približne 10 stránok) je od 99 €, opravy po ňom idú po hodinách, 30 €/h s odhadom vopred. Ponuka je na stránke [služieb](/sluzby/).
