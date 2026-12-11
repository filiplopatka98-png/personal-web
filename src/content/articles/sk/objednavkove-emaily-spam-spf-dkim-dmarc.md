---
title: "E-maily z webu a e-shopu chodia do spamu: SPF, DKIM a DMARC krok za krokom (2026)"
date: 2026-12-11
read: 8
tags: ["WordPress", "WooCommerce", "E-mail"]
excerpt: "Potvrdenie objednávky alebo správa z formulára končí v spame? Najprv zisti, či e-mail vôbec odišiel, potom nastav SMTP, SPF, DKIM a DMARC a výsledok over v hlavičke."
metaDescription: "E-maily z WordPressu a WooCommerce chodia do spamu? Postup so SMTP, SPF, DKIM a DMARC, príklady záznamov pre Google Workspace a kontrola v hlavičke e-mailu."
featured: false
faq:
  - q: "Prečo e-maily z WooCommerce chodia do spamu?"
    a: "Najčastejšie preto, že WordPress ich predvolene posiela cez PHP funkciu mail() z adresy typu wordpress@tvojadomena.sk a doména nemá správne nastavené SPF a DKIM. Prijímajúci server potom nevie overiť, že správa naozaj pochádza z tvojho e-shopu."
  - q: "Stačí nainštalovať SMTP plugin?"
    a: "Často nie. SMTP plugin rieši, cez ktorý server e-mail odíde. Aby ho prijímajúce servery uverili, musí v DNS domény sedieť SPF (kto smie posielať) a DKIM (podpis správy). Ja v takom prípade najprv pozriem log pluginu a až potom DNS."
  - q: "Aký SPF záznam mám použiť?"
    a: "Taký, aký zodpovedá tomu, cez čo reálne posielaš. Pre Google Workspace je to podľa jeho dokumentácie v=spf1 include:_spf.google.com ~all. Ak posielaš cez iného poskytovateľa alebo cez hosting, hodnotu skopíruj z jeho nastavení. Na doméne smie byť len jeden SPF záznam."
  - q: "Treba aj DMARC, keď neposielam hromadné e-maily?"
    a: "Google ho povinne vyžaduje od odosielateľov nad 5 000 správ denne na Gmail. Malý e-shop ho mať nemusí, ale odporúčam ho nastaviť s politikou none: nič nezablokuje a v reportoch uvidíš, kto posiela poštu za tvoju doménu."
  - q: "Ako zistím, že je všetko v poriadku?"
    a: "Pošli si testovaciu objednávku na Gmail, otvor správu cez Zobraziť originál a skontroluj, že SPF, DKIM aj DMARC majú výsledok PASS. Skóre si môžeš overiť aj nástrojom mail-tester.com, ktorý odporúča aj dokumentácia WooCommerce."
---

Zákazník urobí objednávku a potvrdenie mu nepríde. Alebo príde, ale až po upozornení v priečinku Spam. Pre e-shop je to horšie, než vyzerá: zákazník si myslí, že objednávka neprešla, a napíše, zavolá alebo objedná znova. Rovnaký problém majú firemné weby, kde správa z kontaktného formulára skončí v spame majiteľa.

Tu je postup, ktorý používam pri nasadzovaní webov. Ide v poradí od najjednoduchšieho po technické záznamy v DNS.

## Najprv zisti, či e-mail vôbec odišiel

Nezačínaj v DNS. Prvá otázka je, či WordPress e-mail naozaj odoslal. Funkcia `wp_mail()` vracia `true` už vtedy, keď odoslanie nezlyhalo na strane WordPressu. Podľa [dokumentácie WordPressu](https://developer.wordpress.org/reference/functions/wp_mail/) to neznamená, že e-mail aj dorazil.

Preto potrebuješ log odoslaných e-mailov. Dá ho SMTP plugin (ja pri klientoch používam FluentSMTP, ale logujú aj iné). Urob testovaciu objednávku alebo reset hesla a pozri sa do logu:

- **Záznam chýba alebo je „Failed“.** Problém je na strane webu alebo hostingu: zlé prihlasovacie údaje k SMTP, blokovaný port, neexistujúca schránka odosielateľa.
- **Záznam je „Sent“, ale e-mail je v spame alebo nedorazil.** WordPress svoju prácu urobil. Problém je v tom, ako správu posudzuje prijímajúci server, a to riešia kroky nižšie.

## Prečo WordPress posiela poštu „zle“

Podľa [dokumentácie funkcie wp_mail](https://developer.wordpress.org/reference/functions/wp_mail/) WordPress skladá správu cez PHPMailer a predvolene ju odosiela cez PHP funkciu `mail()`. Ak nezadáš inú adresu, odosielateľ je „WordPress“ a adresa `wordpress@` s doménou webu. Server hostingu pošle takú správu bez toho, aby ťa kdekoľvek overil.

Pre Gmail a ďalších poskytovateľov je to správa od neznámeho odosielateľa. Pri e-shope, kde stoja na doručení objednávkové e-maily, to nestačí.

## Krok 1: odosielaj z vlastnej domény cez SMTP

1. **Vytvor reálnu schránku na doméne webu**, napríklad `objednavky@tvojadomena.sk`.
2. **Nastav ju vo WooCommerce.** Adresa odosielateľa je v *WooCommerce → Nastavenia → E-maily*. [Dokumentácia WooCommerce](https://woocommerce.com/document/email-faq/) odporúča adresu na doméne obchodu. Adresy z Gmailu alebo Yahoo sa podľa nej pravdepodobne dostanú do spamu alebo budú zablokované.
3. **Nainštaluj SMTP plugin** a prepoj ho s tou istou schránkou (SMTP hostingu, Google Workspace alebo transakčná e-mailová služba). Adresa odosielateľa vo WooCommerce a v plugine sa má zhodovať.
4. **Pošli testovací e-mail** z pluginu a pozri sa do jeho logu.

Tým e-mail odíde zrozumiteľne a podpísaný skutočným serverom. Ešte ho ale treba „dokázať“ v DNS.

## Prečo to dnes záleží

Od 1. februára 2024 platia pre každého, kto posiela na adresy Gmail, [pravidlá odosielateľov Googlu](https://support.google.com/a/answer/81126): každá odosielajúca doména musí mať nastavené **SPF alebo DKIM**, podiel správ označených ako spam má byť pod 0,30 % (Google odporúča pod 0,10 %) a pole „Od“ nemá imitovať adresu Gmailu. Odosielatelia nad 5 000 správ denne na Gmail potrebujú **SPF aj DKIM a k tomu DMARC**.

Malý e-shop pod 5 000 správ denne nie je „hromadný odosielateľ“. Aj tak je rozumné mať všetky tri záznamy. WooCommerce vo svojej dokumentácii o [autentifikácii e-mailov](https://woocommerce.com/document/email-authentication) radí, aby si pri e-mailoch odosielaných hostingom overil u hostingu, že sú autentifikované cez SPF, DKIM a DMARC.

## Krok 2: SPF — kto smie posielať za tvoju doménu

SPF je TXT záznam v DNS, ktorý hovorí, ktoré servery smú posielať poštu za doménu. Hodnota závisí od toho, **cez čo naozaj posielaš**. Pre Google Workspace je podľa [jeho dokumentácie](https://knowledge.workspace.google.com/admin/security/set-up-spf) záznam:

```
v=spf1 include:_spf.google.com ~all
```

Google v dokumentácii odporúča koncovku `~all`. Zmeny v DNS sa podľa nej môžu prejaviť až po 48 hodinách. Ak posielaš cez iného poskytovateľa alebo cez hosting, skopíruj hodnotu z jeho nastavení. Pozor na dve pasce, obe vyplývajú zo štandardu [RFC 7208](https://www.rfc-editor.org/rfc/rfc7208.html):

- **Na doméne smie byť jediný SPF záznam.** Ak ich je viac, vyhodnotenie skončí chybou (permerror). Keď pridávaš ďalšieho odosielateľa, doplň ho do existujúceho záznamu, nevytváraj druhý.
- **Najviac 10 vyhľadávaní v DNS.** Každé `include`, `a`, `mx` a podobné sa počíta. Pri prekročení je výsledok opäť permerror.

## Krok 3: DKIM — podpis správy

DKIM pridá k správe digitálny podpis. Verejný kľúč dáš do DNS a odosielateľ ním podpisuje každú správu. Pri Google Workspace sa kľúč generuje v administrácii. Podľa [dokumentácie Googlu](https://knowledge.workspace.google.com/admin/security/set-up-dkim) je odporúčaný 2048-bitový kľúč (ak ho tvoj poskytovateľ domény nepodporuje, použi 1024-bitový). Predvolený selektor je `google`, záznam sa teda volá `google._domainkey` a začne fungovať najneskôr do 48 hodín.

Pri iných poskytovateľoch (hosting, SMTP služba) dostaneš hotový záznam, ktorý do DNS len skopíruješ. Dôležité je, aby sa podpis tvoril pre **tvoju doménu**, nie len pre doménu poskytovateľa. Inak neprejde zhoda domén, o ktorej je reč pri DMARC.

## Krok 4: DMARC — čo robiť, keď kontrola zlyhá

DMARC je TXT záznam na adrese `_dmarc.tvojadomena.sk`. Podľa [dokumentácie Googlu](https://knowledge.workspace.google.com/admin/security/set-up-dmarc) platí:

- správa prejde DMARC, ak prejde **SPF alebo DKIM** a príslušná doména sa zhoduje s doménou v poli „Od“;
- politika `p=none` nerobí nič, len zbiera správy; `quarantine` posiela podozrivé správy do spamu; `reject` ich odmieta;
- začať sa odporúča s `p=none` a sledovať reporty;
- SPF a DKIM treba nastaviť skôr; Google radí počkať 48 hodín a až potom pridať DMARC.

Úvodný záznam môže vyzerať takto:

```
v=DMARC1; p=none; rua=mailto:dmarc@tvojadomena.sk
```

Adresa za `rua=` je schránka, kam budú chodiť súhrnné reporty. Google odporúča použiť na ne samostatnú schránku, lebo ich môže byť veľa. Po pár týždňoch, keď reporty ukážu, že legitímna pošta prechádza, môžeš politiku sprísniť.

## Krok 5: over výsledok v hlavičke

Teraz urob skutočnú objednávku (alebo reset hesla) na adresu v Gmaile. V správe klikni na **Viac → Zobraziť originál** ([pomoc Gmailu](https://support.google.com/mail/answer/29436)). V hlavičke hľadaj výsledky `SPF`, `DKIM` a `DMARC`. Chceš vidieť **PASS** pri všetkých troch a pri nich svoju doménu.

Pozor: správa môže prejsť SPF aj DKIM a napriek tomu zlyhať v DMARC, ak sa overená doména nezhoduje s doménou v poli „Od“. Preto sa pozeraj aj na to, aká doména stojí pri výsledku. Skóre vieš overiť aj nástrojom [mail-tester.com](https://www.mail-tester.com), ktorý odporúča aj dokumentácia WooCommerce.

## Z praxe: SMTP fungovalo, e-mail išiel do spamu

Pri nasadení jedného klientskeho webu (nie e-shopu, ale e-maily z webu fungujú rovnako) som nastavil SMTP cez Google a testovacia správa odišla, a predsa pristála v spame. Po kontrole DNS bolo jasné prečo: **SPF záznam domény neobsahoval Google** a chýbal aj DKIM. Pošta odchádzala cez server, ktorý doména nikde nepovolila. Po oprave SPF začali správy prichádzať do doručenej pošty.

Poučenie: pri e-mailoch sa „odišlo“ a „dorazilo do schránky“ rozhodujú na dvoch rôznych miestach. Log pluginu ti povie len to prvé.

## Ak je všetko PASS a stále spam

Ak záznamy sedia, pozri sa na obsah a reputáciu: na to, či adresa odosielateľa existuje a prijíma poštu, na predmet a text e-mailov a na podiel správ, ktoré príjemcovia označia ako spam. Google odporúča držať ho pod 0,10 % a nikdy nedosiahnuť 0,30 % ([pravidlá odosielateľov](https://support.google.com/a/answer/81126)). Pri problémoch s hostingom a jeho adresami sa oplatí opýtať jeho podpory, ako je autentifikácia nastavená. Porovnanie hostingov je v článku [o výkone slovenských hostingov](/blog/hostingy-sk-vykon/).

## Moja ponuka

Ak nevieš, prečo ti e-maily z webu alebo e-shopu nechodia, pozriem sa na log, DNS aj hlavičku testovacej správy a pošlem ti **odhad práce vopred**. Hodinová sadzba je 30 €. Nastavenie e-mailov sa často rieši aj pri pravidelnej údržbe, o ktorej píšem v texte [Správa WordPress webu: cena a čo v nej má byť](/blog/sprava-wordpress-webu-cena/). Keď web padá úplne, pomôže [postup pri oprave WordPress webu](/blog/oprava-wordpress-webu-postup-cena/). Všetky ceny sú na stránke [Služby a ceny](/sluzby/).

## Zhrnutie

Najprv v logu zisti, či e-mail odišiel. Potom posielaj z adresy na vlastnej doméne cez SMTP a v DNS nastav SPF, DKIM a DMARC (začni s `p=none`). Výsledok vždy over v hlavičke skutočnej správy, nie len v nastaveniach. Záznamy a lehoty vychádzajú z dokumentácie Googlu, WordPressu a WooCommerce k 11. 12. 2026; hodnoty pre svojho poskytovateľa si over u neho.
