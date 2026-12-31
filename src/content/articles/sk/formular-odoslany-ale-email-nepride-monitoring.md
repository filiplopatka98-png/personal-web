---
title: "Formulár hlási „odoslané“, ale e-mail nepríde: ako odhaliť tiché zlyhanie"
date: 2026-12-31
read: 6
tags: ["WordPress", "Formuláre", "Správa webu"]
excerpt: "Návštevník vidí poďakovanie, ty nevidíš nič. Prečo formulár zlyháva potichu, kde sa správa stratí a ako si poskladať kópiu, upozornenie a pravidelný test."
metaDescription: "Formulár ukazuje „odoslané“, no správa nepríde? Kde sa stratí, ako ju ukladať do databázy, dostať upozornenie na zlyhanie a otestovať to."
featured: false
faq:
  - q: "Prečo formulár ukáže poďakovanie, hoci e-mail nepríde?"
    a: "Poďakovanie sa zobrazí, keď formulár spracuje odoslanie na webe. E-mail je ďalší krok: WordPress ho odovzdá serveru, ten ďalšiemu a nakoniec ho posudzuje poštová schránka príjemcu. Zlyhať môže ktorýkoľvek krok a formulár o tom nemusí vedieť."
  - q: "Ukladá Contact Form 7 odoslané správy?"
    a: "Nie. Podľa dokumentácie Contact Form 7 odoslané správy samo neukladá, takže pri chybe pošty sa môžu stratiť. Na ukladanie do databázy slúži doplnok Flamingo od toho istého autora."
  - q: "Ukladá Elementor formulár odoslania do databázy?"
    a: "V Elementor Pro áno. Akcia Collect Submissions je podľa dokumentácie Elementoru predvolene zapnutá a odoslania nájdeš v administrácii v Elementor > Submissions. Over to na každom formulári, akciu totiž niekto mohol odstrániť."
  - q: "Stačí nastaviť SMTP plugin?"
    a: "SMTP spoľahlivejšie odovzdá správu odosielajúcemu serveru, ale nechráni pred všetkým. Správa môže skončiť v spame príjemcu a po odovzdaní serveru WordPress o jej osude nevie nič. SMTP je jedna vrstva, nie celé riešenie."
  - q: "Ako často testovať formulár?"
    a: "Po každej väčšej aktualizácii pluginov, témy alebo úprave pošty a okrem toho pravidelne, napríklad raz mesačne. Test znamená vyplniť formulár na webe ako návštevník a overiť, že správa dorazila tam, kde ju čakáš."
  - q: "Je v poriadku ukladať odoslané údaje navždy?"
    a: "Nie. Formuláre obsahujú osobné údaje, preto ich uchovávaj len tak dlho, ako treba, a nastav ich automatické mazanie. Ja používam 30 dní pri logu zlyhaní."
---

Návštevník vyplní formulár, klikne na Odoslať a uvidí „Ďakujeme, ozveme sa.“ Ty nevidíš nič. Nik sa neozve, nik sa nespýta, kde zostala odpoveď. Prvé, čo zistíš, je, že sa dopyty nezhodujú s analytikou.

Takéto zlyhanie je nepríjemné preto, že je tiché: nič nespadlo, web beží, formulár ukazuje poďakovanie. Ukážem, kde sa správa stráca a ako si postaviť tri vrstvy, aby si sa o tom dozvedel, kým je to ešte dopyt a nie premeškaná zákazka.

## Kde sa správa stratí

Cesta jednej správy má viac krokov, než sa zdá:

1. formulár sa odošle a webový server ho spracuje (tu môže zablokovať firewall, vypršať čas alebo vrátiť chybu 500),
2. WordPress zavolá funkciu na odoslanie e-mailu (WordPress nemá vlastný poštový server, spolieha sa na hosting alebo externú službu),
3. odosielajúci server správu prijme a odovzdá ďalej,
4. poštová schránka príjemcu ju posúdi: prijme, pošle do spamu alebo zahodí.

Zlyhanie v krokoch 1 a 2 vie WordPress aspoň zaznamenať. Podľa vývojárskej dokumentácie WordPressu sa akcia `wp_mail_failed` spustí po zachytení výnimky v PHPMailer a dostane objekt chyby s adresátom, predmetom a obsahom správy. Krok 4 už WordPress nevidí. Ak správa skončí v spame, formulár aj odosielanie sa tvária, že je všetko v poriadku. Príčiny autentifikácie (SPF, DKIM, DMARC) som rozobral v článku [E-maily z webu a e-shopu chodia do spamu: SPF, DKIM a DMARC krok za krokom](/blog/objednavkove-emaily-spam-spf-dkim-dmarc/).

## Prvá vrstva: kópia v databáze

Najjednoduchšie poistenie je ukladať každé odoslanie, aby si ho mohol nájsť aj bez e-mailu.

**Contact Form 7** odoslané správy neukladá, takže pri chybe pošty sa môžu stratiť. Dokumentácia CF7 odporúča doplnok Flamingo, ktorý všetky správy uloží do databázy a dá ich prehľadávať v administrácii.
**Elementor Pro** má akciu Collect Submissions, ktorá je podľa dokumentácie predvolene zapnutá. Odoslania nájdeš v administrácii v Elementor > Submissions. Pozri sa na každý formulár, či ju niekto neodobral.

Kópia v databáze rieši „správa sa stratila“. Nerieši „neviem, že sa niečo stratilo“.

## Druhá vrstva: upozornenie na zlyhanie

Na to treba niečo, čo zachytí chybu a pošle ti správu inou cestou, než je samotná pošta. Ak totiž padne SMTP, upozornenie e-mailom nepríde tiež.

Pre jeden web s Elementor formulárom som si napísal malý plugin, ktorý sleduje tri typy zlyhaní:

zlyhala akcia formulára na serveri (e-mail, webhook, prepojenie na CRM),
zlyhalo odoslanie e-mailu zo strany WordPressu,
chyba, ktorú server nevidí: timeout, odpoveď 500 alebo blokácia firewallom. Tú zachytí skript v prehliadači, ktorý si všimne chybovú hlášku pod formulárom.

Každé zlyhanie sa zapíše aj s údajmi z formulára, takže sa dá správa dohľadať a ozvať sa osobe. Upozornenie ide na webhook do chatu a záložne e-mailom. Opakované chyby z jedného formulára sa spájajú, aby ťa nezaplavilo 50 hlásení, a záznamy sa po 30 dňoch mažú, lebo obsahujú osobné údaje.

Nemusíš si to písať. Dôležitá je myšlienka: **upozornenie nesmie závisieť od toho, čo sleduje**. Ak máš formulár aj upozornenie na ten istý poštový účet, jedno zlyhanie zhodí oboje.

Jedna výnimka stojí za zmienku. Formulár vložený cez službu tretej strany (napríklad vyskakovacie okno z nástroja na zber kontaktov) WordPress nevidí. Upozornenia tam treba zapnúť priamo v danej službe.

## Tretia vrstva: pravidelný test

Žiadny doplnok nenahradí vyplnenie formulára na webe. Po každej väčšej aktualizácii pluginov, témy alebo zmene pošty a aspoň raz mesačne: otvor stránku v anonymnom okne, vyplň formulár a over, že správa dorazila do schránky, že nie je v spame a že sa uložila aj do databázy. Pri aktualizáciách pomôže postup z článku [Aktualizácie vo WooCommerce: čo aktualizovať hneď a čo najprv otestovať](/blog/aktualizacie-woocommerce-co-hned-a-co-otestovat/).

Zámerné zlyhanie (napríklad vypnutie odosielania pošty) skúšaj len na stagingu, nie na ostrom webe.

## Čo z toho zvoliť

Pre malý firemný web stačia dve veci: **uložiť odoslania do databázy** a **raz mesačne formulár otestovať**. Pri webe, kde formulár prináša objednávky, dopyty alebo rezervácie, sa oplatí aj **upozornenie na zlyhanie**, pretože jeden stratený dopyt môže stáť viac než celá úprava.

## Kedy to dať von

Ak nevieš, kde sa u teba správa stráca, alebo ak formulár neprešiel testom po poslednej aktualizácii, môžem to prejsť. Účtujem 30 € za hodinu a odhad dostaneš vopred. Pri pravidelnej správe webu je kontrola formulárov súčasť práce, viac v článku [Správa WordPress webu: cena a čo v nej má byť](/blog/sprava-wordpress-webu-cena/).

## Chceš, aby som skontroloval tvoj formulár?

Pošli mi adresu webu a typ formulára (Contact Form 7, Elementor alebo iný). Prejdem, kde sa ukladajú odoslania a kam idú upozornenia, a dostaneš zoznam s odporúčaním. Je to čítanie bez zásahu do webu. Prehľad služieb je na stránke [Služby](/sluzby/).

## Zdroje

[WordPress Developer Resources: wp_mail_failed](https://developer.wordpress.org/reference/hooks/wp_mail_failed/)
[Contact Form 7: Save submitted messages with Flamingo](https://contactform7.com/save-submitted-messages-with-flamingo/)
[Flamingo (wordpress.org)](https://wordpress.org/plugins/flamingo/)
[Elementor: How to Save Form Submission Data](https://elementor.com/help/form-submissions/)
