---
title: "Vyhľadávanie vo WooCommerce e-shope: čo vybrať (2026)"
date: 2026-12-23
read: 7
tags: ["WooCommerce", "E-shop", "Vyhľadávanie"]
excerpt: "Zákazník napíše do vyhľadávania produkt, ktorý predávaš, a dostane nulu výsledkov. Čo vstavané vyhľadávanie WooCommerce naozaj hľadá, kedy stačí, kedy sa oplatí plugin a kedy vlastné riešenie."
metaDescription: "Vstavané vyhľadávanie vo WooCommerce hľadá len v názve a popisoch. Kedy stačí, kedy plugin a kedy vlastné riešenie, a ako merať hľadania bez výsledku."
featured: false
faq:
  - q: "Hľadá vstavané vyhľadávanie WooCommerce aj podľa kódu produktu (SKU)?"
    a: "Vo funkcii, ktorá skladá dopyt pre verejné vyhľadávanie v obchode, sú len názov, krátky popis a dlhý popis. SKU tam nie je. Vyhľadávanie produktov v administrácii a cez API ho hľadá. Na svojom e-shope si to over za minútu: zadaj do vyhľadávania presné SKU existujúceho produktu."
  - q: "Zvláda vstavané vyhľadávanie preklepy?"
    a: "Nie. Hľadá reťazec priamo v texte (LIKE so znakom % na oboch stranách), takže preklep, iný tvar slova alebo synonymum nenájde nič. Tolerancia preklepov je napríklad vo FiboSearch až v platenej verzii Pro."
  - q: "Ako zistím, čo zákazníci hľadajú?"
    a: "V Google Analytics 4 sa pri zapnutom rozšírenom meraní zbiera udalosť view_search_results z adries s parametrom q, s, search, query alebo keyword. WooCommerce má vyhľadávací parameter s. GA4 ti ukáže hľadané frázy, nie to, či mali výsledok. Hľadania bez výsledku treba logovať vo vyhľadávacom plugine alebo vlastnou udalosťou."
  - q: "Oplatí sa vlastné vyhľadávanie namiesto pluginu?"
    a: "Väčšinou nie. Dáva zmysel, keď plugin zaťažuje každú stránku, chceš znížiť počet pluginov a máš niekoho, kto kód bude udržiavať. Je to záväzok údržby, nie jednorazová úloha."
  - q: "Koľko stojí nastavenie alebo výmena vyhľadávania?"
    a: "Účtujem 30 € za hodinu s odhadom vopred. Rozbor toho, čo zákazníci hľadajú a čo nenájdu, je súčasťou práce. Licencia pluginu sa platí zvlášť, napríklad FiboSearch Pro začína na 59 USD na rok pre jeden web."
---

Zákazník príde do e-shopu s jasným úmyslom kúpiť. Napíše do vyhľadávania presný názov alebo kód produktu, ktorý predávaš, a dostane stránku „nič sa nenašlo“. Mnohí to nezopakujú s iným slovom a odídu. Hľadania bez výsledku sú pritom najlacnejší zdroj informácií o tom, čo ti v obchode chýba alebo je pomenované inak, než ako to hľadajú zákazníci.

## Čo vstavané vyhľadávanie vo WooCommerce naozaj hľadá

Pozrel som sa do zdrojového kódu WooCommerce. Verejné vyhľadávanie v obchode (adresa s `?s=` a `post_type=product`) skladá dopyt vo funkcii `WC_Query::get_main_search_query_sql()`. Pre každé zadané slovo hľadá reťazec `LIKE '%slovo%'` v troch poliach: **názov produktu, krátky popis a dlhý popis**. Viac slov sa spája spojkou „a“, takže produkt musí obsahovať každé z nich. Rovnako sa správa aj vyhľadávanie vo WordPresse, na ktorom WooCommerce stojí, podľa jeho dokumentácie hľadá v názve, výpisoch a obsahu.

Z toho vyplýva niekoľko vecí, ktoré sa v praxi prejavia:

- **Preklepy a iné tvary slov.** Hľadá sa presný reťazec, takže „kávovary“ nenájde produkt s názvom „kávovar“: hľadaný text je dlhší než ten v produkte. Preklep nenájde nič.
- **Kategórie, štítky a atribúty.** Vo funkcii vyššie nie sú. Ak zákazník hľadá „červená“ a farba je len atribút, produkt sa nenájde.
- **SKU.** Vo funkcii pre verejné vyhľadávanie nie je. Vyhľadávanie produktov v administrácii a cez API ho hľadá (metóda `search_products` pozerá aj do tabuľky `wc_product_meta_lookup`, vrátane SKU a GTIN). Jednoducho to otestuj na svojom e-shope zadaním presného SKU. Ak predávaš techniku alebo náhradné diely, je to prvá vec, ktorú treba skontrolovať.
- **Diakritika.** Závisí od kolácie databázy. Vyskúšaj „kavovar“ a „kávovar“ a pozri, či výsledky sedia.
- **Rýchlosť pri veľkom katalógu.** `LIKE` s percentom na začiatku nevie využiť bežný index, databáza prechádza texty produktov. Pri malom katalógu to nepoznáš, pri veľkom to môže byť citeľné. Presné čísla závisia od hostingu a katalógu, preto ich tu neuvádzam, zmeraj si ich u seba.

## Najprv zmeraj, potom vyberaj

Skôr než čokoľvek kúpiš alebo napíšeš, zisti, čo sa na tvojom webe deje.

1. **Hľadané frázy.** V Google Analytics 4 sa pri rozšírenom meraní zbiera udalosť `view_search_results`, ak je v adrese parameter `q`, `s`, `search`, `query` alebo `keyword`. WooCommerce používa `s`, takže to zvyčajne funguje bez zásahu.
2. **Hľadania bez výsledku.** GA4 ti povie, čo ľudia hľadali, nie či niečo našli. To treba logovať: vyhľadávací plugin si to zvyčajne ukladá, alebo pošleš vlastnú udalosť zo stránky výsledkov.
3. **Prejdi top 30 fráz ručne.** Zadaj ich sám a pozri, čo dostaneš. Za polhodinu uvidíš, či je problém v preklepoch, v kódoch, v atribútoch, alebo v tom, že produkt nazývaš inak než zákazník.

Z tohto vyjde jasné rozhodnutie. Ak väčšina hľadaní vráti zmysluplné výsledky a bez výsledku končia len ojedinelé frázy, vstavané vyhľadávanie stačí a nemusíš nič kupovať. Ak sa v zozname bez výsledku opakujú preklepy, kódy alebo farby a rozmery, treba niečo viac.

## Plugin: čo dáva zadarmo a čo za peniaze

Najrozšírenejší je FiboSearch (Ajax Search for WooCommerce). Podľa stránky pluginu na wordpress.org (verzia 1.35.0 z decembra 2026) hľadá bezplatná verzia v názve, dlhom a krátkom popise a **aj v SKU**, ukazuje živý našepkávač s obrázkom a cenou a vie hľadať v kategóriách a štítkoch. **Platená verzia Pro** pridáva to, čo býva pri e-shope rozhodujúce: tolerantné hľadanie pri preklepoch, hľadanie v atribútoch a vlastných poliach, hľadanie podľa SKU variácií a synonymá. Podľa cenníka z 22. decembra 2026 stojí Pro 59 USD v prvom roku pre jeden web do 10 000 produktov, obnova 50,15 USD ročne.

Alternatíva je Advanced Woo Search, ktorý podľa svojho popisu hľadá v názve, obsahu, výpise, kategóriách, štítkoch, ID a SKU. Pre veľké katalógy existujú aj externé služby, napríklad Luigi's Box. S nimi nemám vlastnú skúsenosť, preto ich nehodnotím.

Pri výbere pluginu pozri hlavne tieto veci:

- Hľadá v tom, čo hľadajú tvoji zákazníci? Skontroluj SKU, atribúty a prípadne EAN.
- Dá sa zistiť, čo ľudia hľadali a nenašli?
- Ako ovplyvní rýchlosť? Plugin načítava skripty a štýly. Zmeraj to pred a po (viď nižšie).
- Funguje s tvojou témou a s jazykmi, ktoré predávaš?

## Z praxe: nahradil som plugin vlastným modulom

Pri jednom e-shope s WooCommerce, ktorý prerábam na vlastnú tému, plánujem znížiť počet pluginov zo 41 na 24. Medzi nimi je aj FiboSearch. Nie je zlý, ale zaťažuje každú stránku a obchod z neho potreboval len základ: názov, popisy, SKU, poradie podľa zhody s názvom a kategórie spolu so siedmimi návrhmi v našepkávači.

Vyhľadávanie som preto napísal ako súčasť vlastného doplnku obchodu. Zatiaľ je to vo vývojovej verzii, na ostrom webe beží plugin ďalej. Pred nasadením som porovnal staré a nové riešenie na **80 hľadaniach**: najčastejšie frázy zo štatistiky, preklepy, hľadanie bez diakritiky, SKU a nezmyselné reťazce. Návrhy, počty výsledkov aj stránka výsledkov vyšli rovnako. Skripty a štýly vyhľadávania na stránke ubudli z približne 97 kB na 15 kB. Nový modul navyše ukladá históriu hľadaní a zobrazuje v administrácii frázy bez výsledku za 7, 30 a 90 dní.

Z tej štatistiky vyšlo niečo, čo by majiteľ obchodu bez nej nevidel: 46 hľadaní fráz s rokom, ktoré obchod nevrátili nič. Dôvod zatiaľ neviem, je to otázka na majiteľa obchodu, ale presne kvôli takejto informácii sa oplatí hľadania logovať.

Pri inom projekte, členskom webe, som anonymne logoval aj hľadaný výraz, počet výsledkov a to, či zákazník na niečo klikol. Z toho sa dajú odvodiť populárne témy aj návrhy synoným: „X bez výsledku, o minútu nato Y s klikom“.

Upozornenie: toto nie je odporúčanie pre každého. Vlastný kód znamená, že vyhľadávanie treba udržiavať pri každej aktualizácii WooCommerce. Dáva zmysel, ak máš v obchode už vlastný doplnok, vieš presne, čo má hľadať, a chceš znížiť počet pluginov. Ak nie, je jednoduchšie a lacnejšie kúpiť licenciu.

## Ako otestovať vyhľadávanie pred zmenou a po nej

Použi rovnakú sadu fráz pri každom riešení. Pri svojich testoch som použil top frázy, preklepy, hľadanie bez diakritiky, SKU a nezmysly, k nim by som pridal ešte EAN a atribúty. Takto to vyzerá ako zoznam:

- 10 najčastejších fráz zo štatistiky,
- 10 fráz s preklepom alebo s iným tvarom slova,
- tie isté frázy bez diakritiky,
- 5 SKU a 5 EAN kódov,
- frázy podľa atribútu (farba, rozmer, materiál),
- pár nezmyslov, aby si videl, čo sa zobrazí pri nule výsledkov.

Pri každej fráze si zapíš počet výsledkov a prvý produkt. Rýchlosť zmeraj v prehliadači (záložka Sieť v nástrojoch vývojára): koľko dát vyhľadávanie sťahuje na bežnej stránke a ako dlho trvá odpoveď našepkávača.

## Čo robiť s hľadaniami bez výsledku

- **Preklepy a iné názvy**: pridaj synonymum (plugin s podporou synoným) alebo doplň bežný názov do popisu produktu.
- **Kódy a EAN**: ak ich plugin nehľadá, pridaj ich do SKU alebo do textu, kým riešenie nezmeníš. Ak produkty importuješ z feedu dodávateľa, pozri [Import produktov z XML feedu dodávateľa do WooCommerce](/blog/import-xml-feed-dodavatela-woocommerce/).
- **Veci, ktoré obchod nemá**: ber to ako zoznam dopytu. Zákazník, ktorý opakovane hľadá niečo, čo nepredávaš, je tvoj nový sortiment alebo odkaz na iný obchod.
- **Stránka „nič sa nenašlo“**: nech ponúkne kategórie, populárne produkty a kontakt, nie prázdnu stránku.

## Kedy sa mi ozvať

Ak chceš vedieť, čo zákazníci v tvojom obchode hľadajú a nenájdu, rozbor urobím z dát v GA4 a z ručného testu top fráz. Účtujem 30 € za hodinu, odhad dostaneš vopred. Ak váhaš, či má WooCommerce pre tvoj obchod vôbec zmysel, pozri [Shoptet alebo WooCommerce](/blog/shoptet-alebo-woocommerce/). Ak je dôvodom problému pomalý web ako celok, začni pri článku [Koľko stojí zrýchlenie webu](/blog/zrychlenie-webu-cena-co-je-v-cene/). Prehľad služieb je na stránke [Služby](/sluzby/).

## Zdroje

- [WooCommerce, zdrojový kód: WC_Query (get_main_search_query_sql)](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-query.php)
- [WooCommerce, zdrojový kód: WC_Product_Data_Store_CPT (search_products)](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/data-stores/class-wc-product-data-store-cpt.php)
- [WordPress Developer Resources: WP_Query::parse_search](https://developer.wordpress.org/reference/classes/wp_query/parse_search/)
- [Google Analytics: rozšírené meranie, vyhľadávanie na webe (view_search_results)](https://support.google.com/analytics/answer/9216061)
- [FiboSearch (Ajax Search for WooCommerce) na WordPress.org](https://wordpress.org/plugins/ajax-search-for-woocommerce/)
- [FiboSearch: cenník](https://fibosearch.com/pricing/)
- [Advanced Woo Search na WordPress.org](https://wordpress.org/plugins/advanced-woo-search/)
