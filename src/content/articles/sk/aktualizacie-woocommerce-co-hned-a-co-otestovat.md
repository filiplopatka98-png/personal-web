---
title: "Aktualizácie vo WooCommerce: čo aktualizovať hneď a čo najprv otestovať"
date: 2026-12-29
read: 6
tags: ["WooCommerce", "WordPress", "Správa webu"]
excerpt: "E-shop má 25 čakajúcich aktualizácií a ty nevieš, ktorú kliknúť ako prvú. Ako ich triedim do troch skupín, čo testujem na stagingu a prečo pokladňa nie je len o pluginoch."
metaDescription: "E-shop má desiatky čakajúcich aktualizácií? Ako ich roztriediť: čo nechať, čo otestovať na stagingu a čo spraviť hneď, aj s bezpečnostnými opravami."
featured: false
faq:
  - q: "Mám pred aktualizáciou WooCommerce spraviť zálohu?"
    a: "Áno. Dokumentácia WooCommerce odporúča aktuálnu zálohu a test na staging kópii, kedykoľvek je to možné. Zálohuje sa databáza (produkty, objednávky, nastavenia) aj priečinok wp-content (témy, pluginy, nahrané súbory)."
  - q: "V akom poradí aktualizovať WooCommerce, pluginy a tému?"
    a: "Podľa dokumentácie WooCommerce najprv samotný WooCommerce, potom rozšírenia, témy a platobné brány v tom istom servisnom okne. Pred tým skontroluj pri každom rozšírení údaj „Tested up to WooCommerce version“. Ak je staršia než verzia, na ktorú ideš, over aktualizáciu alebo sa spýtaj vývojára."
  - q: "Čo ak je aktualizácia bezpečnostná, ale rozbije mi pokladňu?"
    a: "Najprv ju vyskúšaj na staging kópii. Ak sa niečo láme, nenechávaj zraniteľný plugin bežať bez dohľadu: ak ho nepoužívaš, vypni ho, ak áno, rieš kompatibilitu čo najskôr. Odkladať bezpečnostnú opravu navždy nie je riešenie."
  - q: "Prečo sa po aktualizácii WooCommerce môže pokladňa správať inak, hoci pluginy sú v poriadku?"
    a: "Téma môže prepisovať šablóny WooCommerce, napríklad pokladne. Keď sa jadro zmení, prepis zostane starý. WooCommerce na to upozorňuje v stave systému (WooCommerce > Stav > Stav systému) pri zastaraných šablónach."
  - q: "Je normálne, že niektoré aktualizácie nejdú nainštalovať z administrácie?"
    a: "Áno. Platené pluginy a témy často viažu aktualizáciu na platnú licenciu. Bez nej sa v administrácii neponúkne, a práve tie sa potom ľahko zabudnú, aj keď obsahujú bezpečnostnú opravu."
  - q: "Koľko stojí, keď aktualizácie rieši niekto za mňa?"
    a: "U mňa sa účtuje hodinovo, 30 € za hodinu, s odhadom vopred. Pri pravidelnej správe webu sú aktualizácie a kontrola po nich súčasťou práce."
---

Otvoríš administráciu e-shopu a vidíš červené číslo pri pluginoch: 27 aktualizácií. Niektoré sú malé, iné sú skoky o celé hlavné verzie. Jedno tlačidlo „Aktualizovať všetko“ to vyrieši za minútu a presne tak sa aj občas pokazí pokladňa uprostred dňa. Druhá krajnosť je nikdy neaktualizovať, a to sa zase skôr či neskôr skončí napadnutým webom.

Ukážem ti, ako to triedim ja. Vychádzam z prehľadu aktualizácií, ktorý som robil pre jeden e-shop v decembri 2026. Bolo tam 42 aktívnych pluginov a 27 čakajúcich aktualizácií, z toho 25 sa dalo spustiť z administrácie a 2 blokovala licencia.

## Najprv len čítanie: nič neklikaj

Prvý krok je zistiť, čo sa vlastne zmení, a nič neinštalovať. Pri každej aktualizácii si pozriem tri veci:

- **veľkosť skoku:** 1.64 → 1.66 je iné ako 7.5 → 8.0,
- **čo píše changelog:** bezpečnostná oprava, zmena fungovania, nové požiadavky,
- **či je plugin súčasťou nákupu:** platobná brána, doprava, faktúry, import produktov. Tam chyba stojí peniaze.

Podľa toho ich rozdelím do troch skupín.

## 1. Neaktualizovať teraz

Sem patria aktualizácie, ktoré by zmenili spôsob, akým plugin funguje, alebo ktoré chcú niečo, čo na webe ešte nie je. V mojom prehľade to boli tri položky:

- **plugin na produktové feedy:** nová hlavná verzia vyžaduje aj ďalší, bezplatný plugin, ktorý na webe nebol, a mení rozhranie. Feedy bežia do porovnávačov, takže chyba sa prejaví na predaji. Ale pozor: staršie verzie v changelogu opravovali zraniteľnosti. Tento stav nie je „nechať tak navždy“, ale „naplánovať“.
- **import a export produktov:** skok o hlavné verzie a platná licencia. Ak sa plugin nepoužíva, nemá čo bežať aktívny.
- **WordPress o verziu vyššie:** dva pluginy, na ktorých visí platba a vrátenie tovaru, nemali potvrdenú kompatibilitu.

Pravidlo, ktoré z toho beriem: „neaktualizovať teraz“ má vždy dôvod a dátum, kedy sa k tomu vrátim. Inak je to len odkladanie.

## 2. Aktualizovať s testom

Tu je všetko, čo sa dotýka objednávky: samotný WooCommerce, platobná brána, faktúry, doprava, variácie produktov, súhlas s cookies. Postup je rovnaký ako v dokumentácii WooCommerce, nič vlastné:

1. **Záloha.** Databáza aj priečinok `wp-content`. Dokumentácia WooCommerce odporúča automatizovanú zálohu a pri ručnej zálohe oboje.
2. **Staging.** Kópia webu, kde sa aktualizuje všetko naraz: WooCommerce, rozšírenia, témy aj platobné brány. Priamo na ostrom webe sa podľa dokumentácie netestuje.
3. **Poradie.** Najprv WooCommerce, potom rozšírenia, téma a brány v tom istom okne. U každého rozšírenia sa pozriem na „Tested up to WooCommerce version“. Ak je staršie než verzia, na ktorú idem, hľadám aktualizáciu alebo píšem vývojárovi.
4. **Databázová aktualizácia.** Niektoré verzie WooCommerce po inštalácii vyžadujú aj aktualizáciu databázy. Zobrazí sa oznam v administrácii a stojí za to najprv spraviť zálohu a počkať, kým sa dokončí.
5. **Test objednávky.** Domov, produkt, košík, testovacia objednávka, doprava, daň, platba, e-maily zákazníkovi aj tebe. Platbu skúšam testovacím spôsobom platby, nie reálnou kartou.

K tomu patrí ešte jedna vec, ktorú na zozname pluginov nevidno.

### Šablóny pokladne, ktoré téma prepisuje

V tom istom e-shope mala detská téma vlastné verzie šablón pokladne. WooCommerce po každej zmene jadra mení svoje šablóny a prepis v téme ostáva starý. V mojom prípade boli dve šablóny pokladne za jadrom: prepis rekapitulácie objednávky mal verziu 5.2.0, kým jadro už 11.2.2, a šablóna platby 9.8.0 oproti 10.9.0 v jadre. WooCommerce na toto upozorňuje v **WooCommerce > Stav > Stav systému**, na konci stránky je zoznam prepisov, ktoré sú zastarané. Odporúča ich aktualizovať až po zálohe pôvodného súboru.

Prečo je to dôležité: pokladňa sa môže po aktualizácii správať inak, hoci každý plugin je „zelený“. Kým nie je test objednávky, nevieš to.

Dokumentácia WooCommerce zároveň odporúča pri úpravách vzhľadu používať hooky všade, kde sa dá, lebo prepis šablóny treba udržiavať pri každej zmene jadra. Ak ti vývojár prepísal celú pokladňu, pýtaj sa prečo.

## 3. Nízke riziko

Menšie zmeny verzie, ktoré opravujú chyby alebo bezpečnosť, a pluginy bez vplyvu na objednávku: vyhľadávanie, formuláre, SMTP, cookies. Tieto idú v dávke po zálohe. Ostatné pluginy, ktorých zmeny som nečítal, lebo skok je malý, idú rovnako, ale po aktualizácii prejdem web v anonymnom okne.

Ak je po aktualizácii web bez štýlov, pozri [Web po aktualizácii bez štýlov: Elementor a cache](/blog/web-bez-stylov-po-aktualizacii-elementor-cache/).

## Pluginy, ktoré admin neponúka

Dva pluginy v mojom prehľade nešli aktualizovať z administrácie, pretože aktualizácia je viazaná na licenciu. Jeden z nich navyše nemal aktivovanú licenciu. Bezpečnostný plugin pri nich hlásil kritické zraniteľnosti.

Toto je skupina, ktorá sa najľahšie zabudne: nehlási sa červeným číslom, nikto ju neaktualizuje a pritom nesie najväčšie riziko. Postup:

1. Zisti, či je plugin potrebný. Ak nie, vypni ho a odstráň.
2. Ak je, vybav licenciu alebo stiahni aktuálnu verziu od autora.
3. Až potom ho zahrň do skupiny „s testom“.

Keď sa web už napadol, pozri [Japonský SEO spam vo WordPresse: ako ho spoznať a vyčistiť](/blog/japonsky-seo-spam-wordpress/).

## Čo zapíšem po každej aktualizácii

Jednoriadkový záznam: dátum, čo sa aktualizovalo z akej verzie na akú, výsledok testu, čo sa odložilo a dokedy. Keď sa o mesiac niečo pokazí, viem hneď, čo sa menilo.

## Kedy to nerobiť sám

Ak je web e-shop s platbami, ak nemáš staging alebo zálohu, ktorú si nikdy neskúšal obnoviť, alebo ak sú v zozname licencie, ktoré nevieš vybaviť, oplatí sa to dať von. Účtujem 30 € za hodinu a odhad dostaneš vopred. Pri pravidelnej správe sú aktualizácie aj test po nich súčasťou práce, viac v článku [Správa WordPress webu: cena a čo v nej má byť](/blog/sprava-wordpress-webu-cena/). Ak už niečo spadlo, pozri [Oprava WordPress webu: čo robiť, keď spadne, a koľko to stojí](/blog/oprava-wordpress-webu-postup-cena/).

## Chceš, aby som to prešiel za teba?

Napíš mi, aký e-shop máš a aké pluginy používaš. Prehľad aktualizácií je čítanie bez zásahu do webu a výsledok dostaneš ako zoznam s odporúčaním pri každej položke. Prehľad služieb je na stránke [Služby](/sluzby/).

## Zdroje

- [WooCommerce: How to update WooCommerce](https://woocommerce.com/document/how-to-update-woocommerce/)
- [WooCommerce: Testing updates using a staging environment](https://woocommerce.com/document/testing-updates-using-a-staging-environment/)
- [WooCommerce: Fixing outdated WooCommerce templates](https://woocommerce.com/document/fix-outdated-templates-woocommerce/)
- [WooCommerce Developer Docs: Classic theme development handbook](https://developer.woocommerce.com/docs/theming/theme-development/classic-theme-developer-handbook/)
- [WooCommerce: Understanding the WooCommerce System Status Report](https://woocommerce.com/document/understanding-the-woocommerce-system-status-report/)
