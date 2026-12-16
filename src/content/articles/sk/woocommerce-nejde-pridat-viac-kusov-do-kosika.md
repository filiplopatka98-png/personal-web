---
title: "WooCommerce: produkt sa nedá pridať do košíka vo väčšom počte. Príčiny a postup (2026)"
date: 2026-12-16
read: 6
tags: ["WooCommerce", "E-shop", "Oprava webu"]
excerpt: "Zákazník nevie dať do košíka viac ako jeden kus. Najčastejšie za to môže nastavenie skladu pri variácii, menej často cache alebo plugin. Ako príčinu nájsť v pár krokoch."
metaDescription: "WooCommerce nedovolí pridať do košíka viac kusov? Najčastejšie ide o sklad pri variácii, cache alebo plugin. Postup krok za krokom a cena opravy od 30 €/h."
featured: false
faq:
  - q: "Prečo mi WooCommerce nedovolí pridať do košíka viac ako jeden kus?"
    a: "Najčastejšie je zapnutá správa zásob a na sklade je evidovaný jediný kus, alebo je pri produkte zaškrtnuté „Predávať jednotlivo“. Pri variabilnom produkte treba skontrolovať aj nastavenie skladu pri konkrétnej variácii, nielen pri rodičovi."
  - q: "Ako zistím, či je problém v sklade alebo v cache?"
    a: "Otvor produkt v inkognito okne a vyskúšaj ho pridať do košíka. Ak sa nezmení nič ani po vymazaní cache a limit sa ukazuje len pri jednej variácii alebo jednom produkte, ide skoro určite o nastavenie skladu. Ak sa košík správa nevypočítateľne pre rôznych návštevníkov, podozrievaj cache."
  - q: "Zmaže nástroj na vymazanie relácií zákazníkov aj košíky zákazníkov?"
    a: "Áno. Podľa dokumentácie WooCommerce vymaže údaje všetkých prebiehajúcich relácií vrátane obsahu košíkov. Spúšťaj ho mimo špičky, nie počas kampane."
  - q: "Koľko stojí oprava takéhoto problému?"
    a: "Diagnostika a oprava nastavenia skladu býva otázkou desiatok minút. Účtujem 30 € za hodinu a odhad dostaneš vopred, skôr než sa začne pracovať."
---

Zákazník chce tričká, filtre alebo balenia po troch kusoch, no košík mu dovolí len jeden. Alebo mu po kliknutí na plus nič nepribudne. Žiadna chybová hláška, len stratená objednávka. Takýto problém býva takmer vždy nastavenie, nie chyba v kóde. Tu je poradie, v akom ho hľadám.

## Najprv zisti, čo presne nejde

Pred hľadaním príčiny si odpovedz na tri otázky. Dajú ti polovicu riešenia.

1. **Týka sa to všetkých produktov, alebo jedného?** Jeden produkt alebo jedna variácia znamená takmer vždy nastavenie produktu. Všetky produkty naznačujú plugin, tému alebo cache.
2. **Chýba pole s počtom kusov, alebo len nereaguje?** Ak pole chýba úplne, hľadaj „Predávať jednotlivo“. Ak sa dá zadať číslo, ale pri pridaní sa zníži na 1, ide o sklad alebo limit.
3. **Zobrazí web nejakú správu?** Ak áno, zapíš si presné znenie. Ak sa nezobrazí nič a množstvo sa len vráti na 1, príčinou môže byť aj skript témy alebo pluginu.

## Príčina 1: sklad (najčastejšia)

Podľa dokumentácie WooCommerce sa pri zapnutej správe zásob (v produkte karta „Zásoby“, voľba „Spravovať zásoby“) riadi predaj množstvom, ktoré zadáš. Pri nule sa produkt označí ako vypredaný. Ak je evidovaný jeden kus, zákazník do košíka viac nedostane. A ak je správa zásob vypnutá, rozhoduje len stav „Na sklade“ alebo „Vypredané“.

Pri **variabilnom produkte** sú dve úrovne a práve tu sa chyby robia:

- **Zásoba na úrovni rodiča.** Jedno číslo platí pre všetky variácie spolu.
- **Zásoba na úrovni variácie.** Pri každej variácii (karta „Varianty“) je vlastná voľba „Spravovať zásoby?“ s vlastným počtom kusov.

Variácia, ktorá si zásobu nespravuje sama, ju preberá z rodiča, ak je zapnutá. Dá sa to aj miešať, a tak sa stane, že jedna veľkosť balenia má limit 1 a ostatné desaťtisíc. Z obrazovky produktu to často nevidíš, kým každú variáciu neotvoríš.

Ešte dve veci, ktoré sa prehliadajú:

- **Povolenie doobjednávok.** Voľby „Nepovoliť“, „Povoliť, ale upozorniť zákazníka“ a „Povoliť“ rozhodujú, či sa dá objednať aj viac, než je na sklade. Pri variáciách sa dá doobjednávka nastaviť len vtedy, keď si variácia spravuje zásobu sama. Keď sa zásoba spravuje na úrovni rodiča, platí jeho nastavenie.
- **Neplatené objednávky.** WooCommerce vie držať zásobu pre objednávky čakajúce na platbu (nastavenie „Hold stock“ v Nastavenia > Produkty > Zásoby, v minútach). Obchod s posledným kusom tak môže chvíľu „nemať“ tovar, hoci ho nikto nezaplatil.

## Príčina 2: „Predávať jednotlivo“

Táto voľba v karte Zásoby povolí kúpu len jedného kusu v jednej objednávke. Podľa dokumentácie zákazník nemôže zmeniť množstvo v košíku. Dokumentácia ju odporúča pre veci s obmedzeným počtom kusov. Pri bežnom produkte je to chyba, ktorú stačí odškrtnúť.

## Príčina 3: plugin alebo téma

Pluginy na minimálne a maximálne množstvo, balíčky, veľkoobchodné ceny alebo vlastné tlačidlá plus a mínus môžu limit pridať. Postup je jednoduchý: na kópii webu (staging) vypínaj podozrivé pluginy po jednom a po každom vyskúšaj košík. Na ostrom webe to nerob. Pomôže aj konzola prehliadača: ak sa po kliknutí zobrazí červená chyba v JavaScripte, skript pluginu blokuje tlačidlo.

## Príčina 4: cache

Košík, pokladňa a Môj účet sa nesmú cachovať. Oficiálny návod WooCommerce hovorí, že ich väčšina cache pluginov vylučuje sama, no pri vlastnom nastavení treba vylúčenie overiť. Pri WP Rocket ho dokumentácia výslovne uvádza. Dokumentácia vymenúva aj cookies, ktoré cache musí rešpektovať, napríklad `woocommerce_items_in_cart` a `wp_woocommerce_session_`.

Ak podozrievaš staré relácie, WooCommerce má v Stav > Nástroje nástroj na vymazanie relácií zákazníkov (anglicky Clear customer sessions). Pozor: podľa dokumentácie vymaže dáta všetkých prebiehajúcich relácií vrátane obsahu košíkov, takže ho nespúšťaj počas kampane.

## Ako to overujem ja

Najrýchlejšia kontrola je v zdrojovom kóde stránky produktu. Pri variabilnom produkte je v atribúte `data-product_variations` zoznam variácií a pri každej je uvedený maximálny počet kusov (`max_qty`). Keď je pri jednej variácii hodnota 1 a pri ostatných tisíce, nemusíš nič hádať: problém je v nastavení tejto jednej variácie. Potom otvorím produkt v administrácii a skontrolujem sklad rodiča aj variácie.

## Čo som s tým riešil v praxi

Na e-shope s variabilným produktom v troch veľkostiach balenia sa jedno z balení nedalo pridať do košíka vo väčšom počte, hoci pri ostatných dvoch to fungovalo. Zdrojový kód ukázal obmedzenie na jeden kus len pri tejto jednej variácii. Nebola to chyba kódu, bolo to nastavenie skladu. Po úprave správy zásob pri produkte a jeho variáciách a vymazaní cache som otestoval pridanie troch kusov do košíka a fungovalo to. Rozhodnutie, či zásobu viesť ďalej, patrí majiteľovi obchodu: ak naozaj má len jeden kus, limit je správny. Pri vypnutej správe zásob treba počítať s tým, že WooCommerce na stránke produktu prestane zobrazovať riadok o dostupnosti.

Takýto zásah zvyčajne zaberie desiatky minút. Účtujem 30 € za hodinu a odhad dostaneš vopred. Širší pohľad na ceny opráv nájdeš v článku [Oprava WordPress webu: postup a cena](/blog/oprava-wordpress-webu-postup-cena/).

## Chceš, aby som sa na tvoj e-shop pozrel?

Napíš mi, ktorý produkt to je a čo sa zobrazí, keď zákazník skúsi pridať viac kusov. Posúdenie je bezplatné a cenu dostaneš vopred. Prehľad služieb nájdeš na stránke [Služby](/sluzby/). Ak rozmýšľaš o pravidelnej kontrole obchodu, pozri [Správa WordPress webu: cena a čo v nej má byť](/blog/sprava-wordpress-webu-cena/). Ak ti zároveň vadí pomalý košík, môže pomôcť [rýchlejší web](/blog/zrychlenie-webu-cena-co-je-v-cene/) alebo [výber hostingu](/blog/hostingy-sk-vykon/).

## Zdroje

- [WooCommerce: nastavenia produktu (Zásoby, Predávať jednotlivo)](https://woocommerce.com/document/managing-products/product-editor/)
- [WooCommerce: variabilný produkt (správa zásob na úrovni rodiča a variácie)](https://woocommerce.com/document/variable-product/)
- [WooCommerce: nastavenia produktov (Hold stock)](https://woocommerce.com/document/configuring-woocommerce-settings/products/)
- [WooCommerce: nastavenie cache pluginov](https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins)
- [WooCommerce: systémové nástroje](https://woocommerce.com/document/understanding-the-woocommerce-system-status-report/tools/)
