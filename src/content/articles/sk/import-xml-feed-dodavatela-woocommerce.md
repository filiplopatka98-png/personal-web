---
title: "Import produktov z XML feedu dodávateľa do WooCommerce: postup a na čo si dať pozor (2026)"
date: 2026-12-09
read: 7
tags: ["WooCommerce", "E-shop", "Import"]
excerpt: "Ako dostať XML feed dodávateľa do WooCommerce a udržať ceny aj sklad aktuálne: nástroj, párovanie cez SKU, nočný import a čo robiť, keď import spadne."
metaDescription: "Import produktov z XML feedu dodávateľa do WooCommerce: nástroj, párovanie cez SKU, nočná aktualizácia skladu a čo robiť, keď import spadne na pamäti."
featured: false
faq:
  - q: "Vie WooCommerce importovať XML feed dodávateľa sám?"
    a: "Nie. Vstavaný importér WooCommerce je podľa jeho dokumentácie nástroj na súbory CSV. Na XML feed potrebuješ plugin, napríklad WP All Import s doplnkom pre WooCommerce, alebo feed najprv previesť na CSV."
  - q: "Ako zabrániť duplicitným produktom pri opakovanom importe?"
    a: "Nastav párovanie podľa jedinečného identifikátora, najčastejšie SKU. WP All Import má na to voľbu pokúsiť sa nájsť existujúci produkt skôr, než vytvorí nový. Pred prvým ostrým behom si over, že SKU je vo feede naozaj jedinečné a nemení sa."
  - q: "Dá sa aktualizovať len sklad a ceny, nie celý produkt?"
    a: "Dá. Vytvoríš import pre existujúce položky, vypneš vytváranie nových produktov aj odstraňovanie a v nastavení zvolíš, že sa majú aktualizovať iba polia skladu alebo ceny. Texty, obrázky a kategórie zostanú nedotknuté."
  - q: "Ako často má import bežať?"
    a: "Podľa toho, ako často sa mení feed dodávateľa a ako rýchlo potrebuješ ceny a sklad. Pri veľkom katalógu je rozumné nechať import bežať v noci, keď je na e-shope najmenej návštevníkov, a po behu skontrolovať log."
  - q: "Prečo import padá na veľkom feede?"
    a: "Pri veľkom katalógu býva úzkym miestom pamäť na hostingu. U mňa prvý nočný beh po zmene hostingového balíka spadol práve na pamäti. Pomáha beh mimo špičky, dostatočne silný hosting a opakovanie behu, ak predchádzajúci spadol, plus kontrola logu."
---

Dodávateľ ti dá odkaz na XML feed a povie: „tam máš všetky produkty, ceny aj sklad.“ Z toho ale ešte nie je e-shop. Treba feed dostať do WooCommerce, nevyrobiť duplicity a potom ho **každý deň automaticky obnovovať**, aby ceny a sklad sedeli. Tu je postup, ako to robím, a čo som sa naučil na e-shope s približne 16 700 produktmi.

## Najprv sa pozri na feed, nie na plugin

Pred akýmkoľvek importom si vypýtaj od dodávateľa dokumentáciu feedu a over:

- **Jedinečný identifikátor produktu.** Väčšinou SKU alebo kód dodávateľa. Na ňom stojí všetko ostatné.
- **Ceny.** Sú to nákupné ceny alebo predajné? S DPH alebo bez? Marža a DPH sa nastavujú pri importe, nie dodatočne.
- **Sklad.** Feed môže obsahovať presný počet kusov, alebo len stav „skladom / nie je skladom“. Podľa toho sa líši nastavenie.
- **Obrázky.** Odkazy na súbory u dodávateľa, ktoré sa pri importe sťahujú do tvojho e-shopu.
- **Kategórie.** Dodávateľove kategórie sa málokedy hodia na tvoj e-shop 1 : 1.

## Vstavaný importér nestačí

WooCommerce má podľa [svojej dokumentácie](https://woocommerce.com/document/product-csv-importer-exporter/) **vstavaný nástroj na CSV**. XML feed dodávateľa ním neimportuješ. Máš dve cesty: feed pred importom previesť na CSV (a robiť to ručne pri každej zmene), alebo použiť plugin, ktorý číta XML priamo z odkazu a vie import opakovať.

Ja používam **WP All Import** s doplnkom pre WooCommerce. Nie je to jediný plugin na trhu, ale poznám ho z praxe, takže píšem o ňom. Je platený: balík WooCommerce Import Package stál podľa [cenníka](https://www.wpallimport.com/pricing/) k 9. 12. 2026 169 USD ročne.

## Ako vyzerá import krok za krokom

1. **Nový import z odkazu.** Do pluginu vložíš URL feedu. Súbor sa stiahne a plugin ti ukáže jeho štruktúru.
2. **Mapovanie polí.** Tagy z feedu pretiahneš na polia produktu: názov, SKU, cena, sklad, kategórie, obrázky. Tu sa nastavuje aj prepočet ceny (marža, DPH).
3. **Párovanie na existujúce produkty.** Zvoľ možnosť pokúsiť sa nájsť existujúci produkt skôr, než sa vytvorí nový, a páruj podľa SKU. Bez toho vznikajú duplicity pri každom ďalšom behu.
4. **Čo sa pri opakovaní prepisuje.** Rozhodni, ktoré údaje sa pri ďalšom behu aktualizujú. Typicky cena a sklad áno, texty a kategórie nie, ak si ich upravil ručne.
5. **Skúška na malej vzorke.** Najprv importuj pár desiatok produktov a prezri si ich v administrácii aj na webe. Až potom spusti celý feed.
6. **Plánovanie.** Opakovaný beh sa dá nastaviť cez cron alebo cez automatickú plánovaciu službu pluginu. [Dokumentácia](https://www.wpallimport.com/documentation/update-import/) uvádza obe možnosti.

## Len sklad a ceny: samostatný import

Sklad a ceny sa menia častejšie ako popisy. Preto sa oplatí mať **samostatný import len na ne**. Podľa [návodu pluginu na synchronizáciu skladu](https://www.wpallimport.com/documentation/syncing-stock/) ho vytvoríš pre existujúce položky, produkty páruješ cez SKU, vypneš vytváranie nových aj odstraňovanie a nastavíš aktualizáciu iba polí skladu. Ak je sklad v tom istom súbore ako produkty, stačí podľa toho istého návodu existujúci import spustiť znova.

Pri veľkom katalógu pomáha aj voľba **preskočiť záznamy, ktoré sa nezmenili**. Plugin si [uloží odtlačok údajov](https://www.wpallimport.com/documentation/skip-records-if-their-data-has-not-changed/) a pri ďalšom behu preskočí, čo sa nezmenilo. Má to háčiky: pri prvom behu to nič neurýchli, odtlačky sa zneplatnia pri zmene šablóny importu, nastavení alebo kódu vo Function Editore, a funguje to len s voľbou ponechať obrázky v knižnici médií.

## Z praxe: nočný import pre e-shop so 16 700 produktmi

Na e-shope, ktorý spravujem (názov neuvádzam), beží import približne 16 700 produktov **každú noc o 2:30** a môže trvať aj okolo dvoch hodín. Poučenia:

- **V prvú noc po zmene hostingového balíka import spadol na pamäti.** Balík PHP sme zmenili z 16 procesov po 1 024 MB na 8 po 768 MB a prvý nočný beh skončil chybou kvôli pamäti (RAM). Import tisícov produktov je ťažká úloha, takže pamäť sa pri ňom stáva úzkym miestom.
- **Beh sa opakuje.** Ak import spadne, spustí sa znova o 4:30 a 5:30. Výsledok kontrolujem v logu, nie len podľa mailu, že „import prebehol“.
- **Cache sa zahrieva len čiastočne.** Zahrievanie cache beží od 5:30 a prechádza stránky, články a kategórie produktov. Samotné produkty nie.
- **Sklad je pevný údaj.** Pri skladom dostupných produktoch je v importe nastavený pevný počet kusov (60), nie presné množstvo.

Celkovo: import veľkého feedu nie je „nastav a zabudni“. Je to nočná úloha, ktorá potrebuje dosť pamäte, čas mimo špičky a kontrolu výsledku. O hostingu píšem v článku [o výkone slovenských hostingov](/blog/hostingy-sk-vykon/).

## Na čo si dať pozor

- **Duplicitný obsah.** Ak tie isté texty z feedu používajú ďalšie e-shopy, tvoje stránky sa od nich ničím nelíšia. Texty kľúčových kategórií a najpredávanejších produktov si prepíš. Základ technického SEO je v článku [SEO pre WordPress a WooCommerce](/blog/seo-wordpress-woocommerce-zaklad/).
- **Zmena SKU u dodávateľa.** Ak dodávateľ prečísluje produkty, import ich nespáruje a vytvorí nové. Pýtaj sa ho vopred, či sa kódy menia.
- **Staré produkty.** Čo sa z feedu stratí, môže zostať v e-shope ako „skladom“. Nastav, čo sa stane s produktom, ktorý vo feede už nie je.
- **Rýchlosť e-shopu.** Tisíce produktov a obrázkov zaťažia databázu aj hosting. Pozri si [zrýchlenie webu](/blog/zrychlenie-webu-cena-co-je-v-cene/).
- **Presun zo starého systému.** Ak feed nahrádza starý e-shop, rieš aj staré adresy, ako v texte [Prechod z OpenCartu na WooCommerce bez straty SEO](/blog/migracia-opencart-woocommerce-seo/).

## Kedy sa import neoplatí

Pri pár desiatkach produktov býva rýchlejšie CSV s ručnou úpravou. Import sa oplatí od chvíle, keď sa ceny alebo sklad menia pravidelne a nechceš to robiť ručne. Ak dodávateľ žiadny použiteľný feed nemá, nie je čo automatizovať.

## Moja ponuka

Ak potrebuješ pripojiť feed dodávateľa a udržať ho aktuálny, pozriem si ho a pošlem ti **odhad práce vopred**. Hodinová sadzba je 30 €. Celé e-shopy na WooCommerce začínajú od 1 490 € a všetko je na stránke [Služby a ceny](/sluzby/). Ak ešte nevieš, či chceš WooCommerce alebo prenajatý e-shop, pomôže [porovnanie so Shoptetom](/blog/shoptet-alebo-woocommerce/).

## Zhrnutie

XML feed dodávateľa do WooCommerce nedostaneš vstavaným importérom, treba plugin alebo prevod na CSV. Základ je párovanie cez SKU, samostatný import na sklad a ceny a nočný beh s kontrolou logu. Údaje o plugine vychádzajú z jeho dokumentácie a cenníka k 9. 12. 2026, pred nákupom si ich over.
