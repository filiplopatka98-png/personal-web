---
title: "Prechod z OpenCartu na WooCommerce: ako nestratiť SEO (2026)"
date: 2026-11-30
read: 6
tags: ["WooCommerce", "E-shop", "SEO"]
excerpt: "Prechod e-shopu z OpenCartu na WooCommerce stojí alebo padá na presmerovaniach starých adries. Postup krok za krokom: mapa adries, 301 a 410, test a kontrola po spustení."
metaDescription: "Prechod z OpenCartu na WooCommerce bez straty SEO: mapa starých adries, 301 a 410, test pred spustením a kontrola v Search Console. Postup z praxe."
featured: false
faq:
  - q: "Stratím pri prechode z OpenCartu na WooCommerce pozície v Google?"
    a: "Nemusíš. Google v dokumentácii o presune webu uvádza, že presmerovanie 301 nestráca PageRank. Pozície ale môžu týždne kolísať, kým Google prehľadá staré aj nové adresy. Riziko je v zabudnutých presmerovaniach, nie v samotnej platforme."
  - q: "Aké presmerovania mám použiť?"
    a: "301 pre adresy, ktoré majú nový ekvivalent. 410 (alebo 404) pre zrušené produkty a značky bez náhrady. Nepresmerovávaj všetko na úvodnú stránku, Google nesúvisiace presmerovania nemusí brať ako zmysluplné."
  - q: "Ako dlho držať presmerovania?"
    a: "Čo najdlhšie. Dokumentácia Googlu o presune webu odporúča aspoň rok. Medzitým aktualizuj vlastné odkazy a najsilnejšie externé odkazy, aby ukazovali na nové adresy."
  - q: "Treba pri tejto migrácii nástroj Zmena adresy v Search Console?"
    a: "Len ak sa mení doména alebo subdoména. Ak e-shop zostáva na tej istej doméne a mení sa len systém a štruktúra adries, stačia presmerovania a nová mapa stránok."
  - q: "Dá sa migrácia urobiť bez výpadku e-shopu?"
    a: "Áno. Nový e-shop sa pripraví a otestuje bokom, adresy sa premapujú vopred a prepne sa naraz. Prepnutie sa plánuje na obdobie s nižšou návštevnosťou."
---

Kto prenáša e-shop z OpenCartu na WooCommerce, väčšinou rieši produkty, objednávky a zákazníkov. SEO sa pripomenie až po spustení, keď návštevnosť klesne. Pritom najväčšie riziko nie je v technológii, ale v tom, že staré adresy prestanú fungovať. Tu je postup, ktorým to robím ja.

## Prečo migrácia SEO bolí

OpenCart a WooCommerce skladajú adresy inak. Starý e-shop mohol mať adresy v tvare `index.php?route=product/product&product_id=…` alebo s vlastným SEO názvom, nový má iné cesty pre produkty a kategórie. Google si ale pamätá tie staré. Ak na nich po prepnutí nájde chybu 404, stratí väzbu medzi starou stránkou a novou, a pozície sa musia budovať nanovo.

Preto platí jednoduché poradie: **najprv mapa adries, potom presmerovania, až potom spustenie.**

## Krok 1: Zozbieraj všetky staré adresy

Nestačí sitemap. Zbieraj z viacerých zdrojov:

- mapa stránok starého e-shopu,
- zoznam stránok z Search Console (hlavne tie s kliknutiami a zobrazeniami),
- prístupové logy servera, z ktorých vidno adresy, ktoré návštevníci a roboty naozaj žiadali,
- admin OpenCartu: produkty, kategórie, značky, informačné stránky,
- obrázky, ak prinášajú návštevnosť.

Pri jednom e-shope s veľkým katalógom sa mi takto zozbieralo zhruba 180 tisíc adries. Väčšina z nich boli varianty s parametrami (filtre, zoradenie), ktoré sa nedajú presmerovať jedna k jednej.

## Krok 2: Rozhodni o každej adrese

Zo zbieraných adries som nakoniec urobil okolo 107 tisíc pravidiel. Pre každú adresu platí jedna z troch možností:

1. **301** na nový ekvivalent: produkt na produkt, kategória na kategóriu.
2. **410** (alebo 404) pre zrušené značky a produkty bez náhrady. Je to pravdivá odpoveď a Google ju rýchlejšie spracuje než chybu, ktorú sa snažíš zakryť.
3. **Preskoč.** Útočné adresy, náhodné parametre a spam sa nepresmerovávajú. Stačí, že nový web ich nezobrazí.

Čomu sa vyhni: **301 na úvodnú stránku pre všetko, čo sa nenašlo.** Google v dokumentácii o presune webu odporúča vyhnúť sa presmerovaniam na nesúvisiace stránky, takéto presmerovanie často skončí ako „soft 404".

Mapu ukladaj v tabuľke (stará adresa, nová adresa, kód). Z nej sa dajú vygenerovať pravidlá aj skontrolovať, či žiadna adresa nezostala bez rozhodnutia.

## Krok 3: Nasaď presmerovania a skontroluj reťazce

Pri desiatkach tisíc pravidiel sa oplatí otestovať, či presmerovania nespomaľujú odpoveď servera. Dôležité je, aby išla stará adresa na novú **jedným skokom**. Reťazec 301 na 301 na 301 plytvá prehľadávaním aj trpezlivosťou návštevníka.

## Krok 4: Otestuj pred spustením

Prejdi skriptom celý zoznam starých adries a over:

- vráti sa očakávaný kód (301, 410),
- cieľová adresa vracia 200,
- cieľ je správna kanonická adresa,
- na novom webe nezostal testovací `noindex`.

Vzorku adries skontroluj aj v nástroji Kontrola webovej adresy v Search Console.

## Krok 5: Spusti a pošli novú mapu stránok

Pri spustení:

- prepni a hneď skontroluj úvodnú stránku, kategórie a pár desiatok produktov,
- odošli novú mapu stránok do Search Console,
- uprav vlastné odkazy (menu, bannery, newslettre, sociálne siete, reklamy) na nové adresy.

Ak sa doména nemení, nástroj Zmena adresy v Search Console nepotrebuješ. Podľa dokumentácie Googlu je určený pre presun medzi doménami alebo subdoménami.

## Krok 6: Sleduj po týždňoch

Google musí navštíviť staré aj nové adresy, aby presun spracoval. Dokumentácia hovorí o tom, že pozície môžu kolísať týždne alebo aj dlhšie. Preto:

- v Search Console sleduj počet indexovaných adries a chyby 404,
- porovnávaj týždne, nie dni,
- chyby 404 na starých adresách s návštevnosťou dopĺňaj do mapy.

Presmerovania nechaj bežať aspoň rok.

## Čo by som urobil inak, keby si sa ma pýtal ešte pred migráciou

- Zober **zoznam adries zo Search Console skôr, než niečo zmeníš.** Je to jediný údaj o tom, čo Google naozaj ukazuje.
- Nemeň naraz doménu, systém, štruktúru adries aj dizajn. Každá zmena navyše sťažuje zistiť, čo spôsobilo prepad.
- Vyrieš aj rýchlosť nového e-shopu. Rozbor je v článku [rýchlosť webu vs. SEO](/blog/seo-rychlost-webu-poradie/).

Ak migráciu plánuješ a chceš vedieť, čo sa dá z tvojho e-shopu zachovať, napíš mi cez stránku [služby](/sluzby/). Základ pre posúdenie je zoznam adries a export zo Search Console. Širší pohľad na SEO pri WooCommerce je v článku [SEO pre WordPress a WooCommerce](/blog/seo-wordpress-woocommerce-zaklad/), a ak váhaš medzi platformami, pozri [WooCommerce vs. Shopify](/blog/woocommerce-vs-shopify/).
