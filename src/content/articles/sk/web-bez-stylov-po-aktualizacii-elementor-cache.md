---
title: "Web po aktualizácii bez štýlov: Elementor a cache (2026)"
date: 2026-12-21
read: 6
tags: ["WordPress", "Elementor", "Oprava webu"]
excerpt: "Web sa po aktualizácii načíta, ale je bez farieb a rozloženia. Ty ako prihlásený admin to nevidíš, návštevník áno. Prečo to robí Elementor spolu s cache a ako to opraviť."
metaDescription: "Web po aktualizácii vyzerá bez štýlov? Častá príčina: Elementor zmazal CSS a cache ďalej odkazuje na staré súbory. Ako to spoznať, opraviť a predísť tomu."
featured: false
faq:
  - q: "Prečo je web po aktualizácii bez štýlov, hoci v administrácii je všetko v poriadku?"
    a: "Častá príčina je, že Elementor zmazal svoje CSS súbory a cache plugin ďalej podáva uložené stránky, ktoré na ne odkazujú. Prehliadač dostane chybu 404 a stránku vykreslí bez štýlov. Prihlásenému používateľovi sa cache zvyčajne neservíruje, preto to u seba často nevidíš."
  - q: "Ako zistím, že chýbajú CSS súbory?"
    a: "Otvor web v anonymnom okne, stlač F12, prejdi na kartu Sieť (Network) a obnov stránku. Červené riadky s chybou 404 a cestou do uploads/elementor/css znamenajú, že stránka odkazuje na súbory, ktoré už neexistujú."
  - q: "Stačí kliknúť na Clear Files & Data v Elementore?"
    a: "Často áno, ale len spolu s vymazaním page cache. Elementor súbory zmaže a vygeneruje znova, no cache plugin môže ďalej podávať staré stránky. Pred zásahom urob zálohu, Elementor na to v dokumentácii upozorňuje."
  - q: "Na čo je prepínač CSS Print Method?"
    a: "V Elementor > Settings > Performance vieš prepnúť medzi External File a Internal Embedding. Pri Internal Embedding sa CSS vloží priamo do stránky a nezávisí od samostatných súborov. Hodí sa na rýchle riešenie a diagnostiku, stránky sú však väčšie."
  - q: "Dá sa tomu zabrániť?"
    a: "Čiastočne. Po každom čistení CSS treba zmazať aj page cache, po aktualizácii skontrolovať web v anonymnom okne a zvážiť vypnutie automatických aktualizácií prekladov. Presné riešenie závisí od cache pluginu, na jednom z mojich webov mi vlastná ochrana naopak spôsobila krátky výpadok štýlov, kým som ju neupravil."
  - q: "Koľko stojí takáto oprava?"
    a: "Diagnostika a oprava sa účtuje hodinovo, 30 € za hodinu, s odhadom vopred. Pri mojej pravidelnej správe webu je kontrola po aktualizácii súčasťou práce."
---

Po aktualizácii otvoríš svoj web a všetko vyzerá v poriadku. Potom ti zavolá zákazník, že stránka vyzerá ako holý text: bez farieb, bez rozloženia, menu pod sebou. V administrácii je všetko zelené a web odpovedá. Monitoring dostupnosti mlčí, lebo stránka vracia 200. Chýbajú len štýly.

## Čo sa vlastne stalo

Elementor ukladá vzhľad každej stránky do samostatných CSS súborov v priečinku `wp-content/uploads/elementor/css`. Keď ich zmaže, pri ďalšom zobrazení stránky ich vygeneruje znova. Problém nastane, ak máš page cache. Tá uchováva hotové HTML stránky a v nich sú odkazy na CSS súbory z čias, keď ešte existovali. Návštevník dostane uloženú stránku, prehliadač si pýta súbor, ktorý je preč, a dostane 404. Stránka sa vykreslí bez štýlov.

Ty to u seba často nevidíš, lebo mnohé cache pluginy prihlásenému používateľovi uloženú stránku neservírujú. Vidí to len anonymný návštevník.

Ten istý princíp platí, ak sa CSS zlučuje do minifikovaných súborov: cache potom odkazuje na staré zlúčené súbory, ktoré plugin medzitým zmazal.

## Ako to spoznáš za dve minúty

1. Otvor web v **anonymnom okne**, aby si nebol prihlásený.
2. Stlač **F12** a vyber kartu **Sieť** (Network). Obnov stránku.
3. Pozri sa na červené riadky. Chyba **404** na súbore typu `.../uploads/elementor/css/post-123.css` (alebo na minifikovanom súbore z priečinka cache pluginu) je presne tento problém.

Ak žiadne 404 nevidíš a štýly aj tak chýbajú, príčina je inde. Elementor v dokumentácii k problému „zmeny sa nezobrazujú“ uvádza aj konflikty pluginov, CDN a serverovú cache.

## Oprava, poradie je dôležité

Pred zásahom urob zálohu. Elementor na to upozorňuje pri nástroji na čistenie súborov.

1. **Vymaž page cache** v cache plugine, a ak ho plugin má, aj minify cache. Bez tohto kroku ďalšie body nepomôžu.
2. **Elementor > Nástroje > Clear Files & Data** a Uložiť zmeny. Staršie verzie tlačidlo volali Regenerate CSS & Data. Od verzie 3.28 je rovnaké tlačidlo aj v administračnej lište na webe pod „Edit with Elementor“ a po kliknutí z webu sa súbory hneď aj vygenerujú.
3. **CDN.** Ak je pred webom Cloudflare alebo iný CDN, vymaž aj jeho cache. Elementor pri Cloudflare uvádza Caching > Configuration > Purge Everything.
4. **Núdzové riešenie:** Elementor > Settings > Performance > **CSS Print Method**, prepni z External File na Internal Embedding (v dokumentácii Elementoru Internal File). CSS sa vloží priamo do stránky a nezávisí od súborov. Stránky sú o niečo väčšie, takže je to východisko na prežitie, nie cieľ.
5. Znova skontroluj web v anonymnom okne.

## Prečo sa to vracia

Elementor nemaže CSS len na tvoj pokyn. Na mojich weboch som v logu videl čistenie pri uložení nastavení stránky, pri použití nástrojov Elementora, po aktualizácii pluginov a pri automatickej aktualizácii jadra WordPressu. Raz sa za pol hodiny jednej dávky aktualizácií pluginov vyčistilo päťkrát.

WordPress navyše aktualizuje sám. Menšie verzie jadra a preklady sa podľa dokumentácie aktualizujú automaticky od verzie 3.7 a na nových inštaláciách od verzie 5.6 aj veľké verzie jadra. Takže web sa môže rozbiť aj večer, keď na ňom nikto nepracuje.

## Z praxe: 11 z 14 stránok bez štýlov

Pri októbrovom audite webov na Elementore som našiel jeden, ktorý bol rozbitý práve vtedy. Stránky v cache (page cache vo WP-Optimize) odkazovali na minifikované CSS z 13. októbra, ktoré už neexistovalo. Sken ukázal 18 chýbajúcich súborov a 11 rozbitých stránok zo 14, vrátane úvodnej. Po vymazaní page cache aj minify cache bolo chýbajúcich súborov nula. Iný web s rovnakým cache pluginom bol v tej chvíli v poriadku, takže problém sa dá prehliadnuť, kým sa nestretne čistenie CSS so starou cache.

Dlhodobé riešenie som postavil na akcii `elementor/core/files/clear_cache`, ktorú Elementor ponúka vývojárom. Keď Elementor zmaže CSS, malý doplnok zmaže aj page cache, po minúte ešte raz a vypne automatické aktualizácie prekladov. Nasadil som ho na tri weby a sledoval ich skenerom, ktorý kontroluje, či každý CSS súbor v stránkach naozaj existuje. Pri automatickej aktualizácii jadra 28. októbra doplnok zareagoval na dvoch weboch a sken nenašiel ani jednu chýbajúcu položku.

Na webe s LiteSpeedom a Autoptimize sa mi to vypomstilo. Ochrana tam aj po úprave nechávala asi minútu po každom čistení CSS, počas ktorej stránky odkazovali na ešte neexistujúce súbory. LiteSpeed totiž maže cache až na konci požiadavky, takže stránky vygenerované tesne po čistení sa uložili s odkazmi na chýbajúce súbory. Preto som ju tam vypol. Web sa bez nej nerozbije, len zmena farieb alebo fontov sa prejaví až po ručnom vymazaní cache. Poučenie: riešenie, ktoré maže cache, treba overiť meraním na konkrétnom webe, nestačí ho nahrať.

## Čo robiť po každej aktualizácii

- **Záloha pred aktualizáciou.** Bez nej nemáš kam sa vrátiť.
- **Anonymné okno po aktualizácii.** Úvodná stránka, kontakt a pri e-shope aj produkt a košík. Trvá to dve minúty.
- **Vedieť, aká cache na webe beží** a ako sa maže. Pri WP-Optimize, LiteSpeede a WP Super Cache sú to tri rôzne postupy.
- **Nespoliehať sa na monitoring dostupnosti.** Web bez štýlov vracia 200, takže ho nezachytí. Treba kontrolovať, či stránky obsahujú existujúce súbory.

## Kedy to nerobiť sám

Ak sa problém vracia po každej aktualizácii, ak je za webom viac vrstiev cache (plugin, server, CDN), alebo ak ide o e-shop, kde stránka bez štýlov znamená stratené objednávky, oplatí sa to riešiť systematicky. Účtujem 30 € za hodinu a odhad dostaneš vopred. Keď web po aktualizácii padne úplne, ukazuje bielu obrazovku alebo kritickú chybu, pozri [Oprava WordPress webu: postup a cena](/blog/oprava-wordpress-webu-postup-cena/).

## Chceš, aby som sa na to pozrel?

Napíš mi, aké pluginy a akú cache používaš a kedy sa problém objavil. Diagnostika je bezplatná a cenu dostaneš vopred. Prehľad služieb je na stránke [Služby](/sluzby/). Ak nechceš po každej aktualizácii kontrolovať web sám, pozri [Správa WordPress webu: cena a čo v nej má byť](/blog/sprava-wordpress-webu-cena/). A ak je dôvodom pomalosti aj to, že web drží veľa pluginov, pomôže [Koľko stojí zrýchlenie webu](/blog/zrychlenie-webu-cena-co-je-v-cene/).

## Zdroje

- [Elementor: My changes do not appear online](https://elementor.com/help/changes-dont-appear-online)
- [Elementor: Clear Files & Data](https://elementor.com/help/regenerate-css-data)
- [Elementor Developers: Elementor 3.28 Developers Update](https://developers.elementor.com/elementor-3-28-developers-update/)
- [Elementor Developers: PHP Hooks](https://developers.elementor.com/docs/hooks/php/)
- [WordPress Developer Resources: auto_update_{$type}](https://developer.wordpress.org/reference/hooks/auto_update_type/)
- [WordPress Developer Resources: async_update_translation](https://developer.wordpress.org/reference/hooks/async_update_translation/)
