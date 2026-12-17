---
title: "Oprava WordPress webu: čo robiť, keď spadne, a koľko to stojí (2026)"
date: 2026-12-02
read: 6
tags: ["WordPress", "Oprava webu", "Údržba"]
excerpt: "Biela obrazovka, kritická chyba alebo web rozbitý po aktualizácii. Čo spraviť ako prvé, ako sa dostať späť do administrácie a koľko stojí oprava WordPress webu."
metaDescription: "Oprava WordPress webu: čo robiť pri kritickej chybe alebo bielej obrazovke, ako sa dostať do administrácie a koľko oprava stojí (od 30 € za hodinu)."
featured: false
faq:
  - q: "Čo mám urobiť ako prvé, keď WordPress zobrazí kritickú chybu?"
    a: "Pozri sa, či ti neprišiel e-mail od WordPressu s odkazom na režim obnovy, a zisti, čo sa na webe zmenilo naposledy (aktualizácia, nový plugin). Pred akýmkoľvek zásahom zálohuj web aj databázu a poznač si presný text chyby."
  - q: "Ako sa dostanem do administrácie, keď sa neviem prihlásiť?"
    a: "Cez FTP alebo správcu súborov premenuj priečinok wp-content/plugins na plugins.hold, čím sa všetky pluginy vypnú. Po prihlásení priečinok premenuj späť a pluginy zapínaj po jednom. Nastavenia pluginov zostanú, zapnúť ich treba ručne."
  - q: "Koľko stojí oprava WordPress webu?"
    a: "Bežná oprava sa účtuje hodinovo. Slovenskí poskytovatelia uvádzajú napríklad 50 € za hodinu, ja účtujem 30 € za hodinu s odhadom vopred. Vyčistenie napadnutého webu je iná služba a stojí podstatne viac, napríklad od 499 € u jedného poskytovateľa."
  - q: "Dá sa opraviť web, ktorý som nerobil ja?"
    a: "Áno. Pri cudzom webe je dôležité najprv urobiť zálohu a diagnostiku, aby bolo jasné, čo je pokazené a koľko času oprava zaberie. Až potom sa dohodne cena."
  - q: "Kedy to nie je oprava, ale hack?"
    a: "Keď web sám presmerúva návštevníkov inam, objavili sa neznáme súbory alebo používatelia, alebo z neho odchádza spam. Vtedy nestačí vypnúť plugin, treba skontrolovať súbory aj databázu a zmeniť všetky heslá."
---

Web, ktorý fungoval včera, dnes ukazuje bielu obrazovku alebo hlášku o kritickej chybe. Väčšinou sa to stane po aktualizácii pluginu, zmene verzie PHP alebo po úprave, ktorú niekto spravil naposledy. Dobrá správa je, že web sa často dá vrátiť späť bez straty dát, ak nepanikáriš a držíš sa poradia. Tu je postup, ktorým to riešim.

## Prvých 15 minút: nič nemaž, nič nepreinštaluj

1. **Zapíš si presný text chyby** a čas, kedy sa objavila. Urob screenshot.
2. **Zisti, čo sa zmenilo naposledy.** Aktualizácia jadra, pluginu, témy, zmena PHP na hostingu, nový plugin. Vinník je veľmi často to posledné, čo sa menilo.
3. **Pozri do e-mailu administrátora.** Od WordPressu 5.2 pri kritickej chybe príde e-mail s tajným odkazom na režim obnovy. Ak e-mail z WordPressu nepríde alebo skončí v spame, pozri [e-maily z webu v spame: SPF, DKIM a DMARC](/blog/objednavkove-emaily-spam-spf-dkim-dmarc/).
4. **Urob zálohu súborov a databázy**, aj keď je web pokazený. Pri každom ďalšom kroku môžeš niečo zhoršiť a záloha je tvoj návrat.
5. **Skontroluj, či nepadá hosting.** Ak neodpovedajú ani iné stránky na tom istom serveri, problém nie je vo WordPresse.

## Ako sa dostať späť do webu

**Režim obnovy.** WordPress pri kritickej chybe pošle administrátorovi e-mail s odkazom. Po kliknutí sa pre teba pozastaví plugin alebo téma, ktoré chybu spôsobujú, a môžeš sa prihlásiť. Ostatní návštevníci stále vidia pokazený web. Režim chybu neopraví, len ti otvorí cestu do administrácie, aby si rozhodol, čo ďalej.

**Vypnutie všetkých pluginov cez FTP.** Keď e-mail nepríde a prihlásenie nejde, cez FTP alebo správcu súborov v hostingu otvor priečinok `wp-content` a premenuj `plugins` na `plugins.hold`. Tým sa všetky pluginy vypnú. Prihlás sa, premenuj priečinok späť a pluginy zapínaj po jednom, kým nenájdeš vinníka. Nastavenia pluginov zostanú zachované, zapnúť ich treba ručne. Takto postupuje aj oficiálna dokumentácia WordPressu.

**Zistenie príčiny v logu.** Do `wp-config.php` pridaj tieto riadky pred vetu „That's all, stop editing“:

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
```

Chyby sa potom zapisujú do súboru `wp-content/debug.log` a návštevníci ich nevidia. Dokumentácia WordPressu upozorňuje, že ladenie patrí na lokálnu alebo testovaciu inštaláciu. Ak ho musíš zapnúť na ostrom webe, nechaj zobrazovanie chýb vypnuté (`WP_DEBUG_DISPLAY` na `false`), po oprave ladenie vypni a log zmaž.

**Návrat zo zálohy.** Ak príčina nie je zrejmá a web je pre firmu kritický, často je najrýchlejšie vrátiť poslednú funkčnú zálohu a aktualizáciu zopakovať postupne, plugin po plugine. Preto je dôležité mať zálohu pred každou aktualizáciou, o čom píšem v článku [Správa WordPress webu: cena a čo v nej má byť](/blog/sprava-wordpress-webu-cena/).

## Čo si pamätám z praxe

Pri jednom e-shope sa s cache pluginom web správal nevypočítateľne. Plugin som vypol cez FTP a namiesto zlepšenia sa zobrazila kritická chyba. Pri ďalšom kroku som zistil, že server beží na LiteSpeede, ktorý má vlastnú cache, a navrhol som plugin nahradiť riešením, ktoré s ním počíta. Odhad na opravu som klientovi dal vopred na 2 hodiny. Druhý problém na tom istom webe, produkt, ktorý sa nedal pridať do košíka vo viac kusoch, nemal s cache nič spoločné. Príčinou bolo nastavenie skladu pri variácii produktu. Preto začínam diagnostikou a nie opravou naslepo, často sú pokazené dve veci naraz.

## Kedy to nie je oprava, ale hack

Ak web sám presmerúva návštevníkov na iné stránky, v administrácii sú používatelia, ktorých nepoznáš, alebo z webu odchádza spam, vypnutie pluginu nestačí. Treba skontrolovať súbory aj databázu, zmeniť všetky heslá a nájsť, kadiaľ útočník vošiel. Je to iná služba než oprava chyby a stojí aj inak.

## Koľko stojí oprava WordPress webu

- **Oprava chyby po hodinách.** Jeden zo slovenských poskytovateľov uvádza na webe 50 € za hodinu (cenník platný od 8. 10. 2026). Ja účtujem **30 € za hodinu a vždy dám odhad vopred**.
- **Vyčistenie napadnutého webu.** Zvyčajne fixná cena po analýze, u jedného poskytovateľa od 499 €.

Pri výbere sa pýtaj na tri veci. Robí sa pred zásahom záloha? Dostaneš odhad hodín skôr, než sa začne pracovať? Dostaneš po oprave stručný záznam, čo bola príčina a čo sa zmenilo? Cena je podstatná, ale dôležitejšie je, aby ti niekto vedel vysvetliť, čo sa pokazilo. Ak sa ti to stane opakovane, pravdepodobne nepotrebuješ ďalšiu opravu, ale pravidelnú správu s postupnými aktualizáciami a testovaním.

## Chceš, aby som sa na tvoj web pozrel?

Opíš mi, čo sa stalo a čo sa naposledy menilo. Posúdenie je bezplatné a cenu dostaneš vopred, skôr než sa začne robiť. Prehľad služieb nájdeš na stránke [Služby](/sluzby/). Ak ťa trápi aj pomalý web, pozri [Rýchlosť webu a SEO](/blog/seo-rychlost-webu-poradie/) a [výber hostingu](/blog/hostingy-sk-vykon/).
