---
title: "Koľko stojí zrýchlenie webu: čo je v cene a ako posúdiť ponuku (2026)"
date: 2026-12-04
read: 6
tags: ["Rýchlosť webu", "Core Web Vitals", "Cena"]
excerpt: "Zrýchlenie webu stojí na Slovensku od 49 € po stovky eur. Čo ten rozdiel tvorí, čo má ponuka obsahovať a ako overiť, že sa web po zásahu naozaj zrýchlil."
metaDescription: "Koľko stojí zrýchlenie webu: ceny od 49 do 590 €, čo má ponuka obsahovať, ako poznať skutočné zrýchlenie a prečo skóre v PageSpeed nestačí."
featured: false
faq:
  - q: "Koľko stojí zrýchlenie webu na Slovensku?"
    a: "Verejné cenníky sa pohybujú od 49 € za automatizovaný balík po 190 až 400 € za základnú optimalizáciu a od 590 € za optimalizáciu celého webu. Komplexné weby a e-shopy sa cenia po audite. Ja začínam od 390 € a konečnú cenu poviem po meraní."
  - q: "Je lacné zrýchlenie za 49 € dosť?"
    a: "Na jednoduchý web s nezaťaženou témou môže stačiť cache, optimalizácia obrázkov a čistenie databázy. Pri e-shope alebo webe s ťažkými skriptmi tretích strán to spravidla nestačí, lebo príčinu treba najprv nájsť meraním. Pýtaj sa, či cena zahŕňa meranie pred a po."
  - q: "Ako poznám, že sa web naozaj zrýchlil?"
    a: "Porovnaj tie isté stránky, rovnakým nástrojom a v rovnakom režime pred aj po zásahu. Pozeraj nielen skóre, ale hlavne LCP, INP a CLS a reálne dáta od návštevníkov, ktoré Google zbiera za 28 dní. Dobrý poskytovateľ ti dá report s číslami pred a po."
  - q: "Stačí kúpiť cache plugin?"
    a: "Cache pomáha, ale nie je zázrak. Nepomôže s ťažkými obrázkami, skriptmi tretích strán ani s pomalým hostingom. Na hostingu, ktorý má vlastnú cache, môže plugin dokonca vadiť, preto sa nastavuje podľa servera."
  - q: "Garantuje zrýchlenie 100 bodov v PageSpeed?"
    a: "Také tvrdenie je varovanie. Skóre pochádza z laboratórneho merania a pri e-shope s košíkom, pokladňou a marketingovými skriptmi je často nereálne. Cieľom je dobrý zážitok návštevníka, teda zelené hodnoty Core Web Vitals, nie 100 bodov."
---

„Zrýchlime váš web za 49 €.“ „Zrýchlenie od 590 €.“ „Cena podľa auditu.“ Keď si prečítaš pár ponúk, rozdiely sú obrovské a nie je jasné, za čo vlastne platíš. Tu je prehľad, z čoho sa cena skladá, čo má ponuka obsahovať a ako po zásahu overíš, že sa web naozaj zrýchlil, a nielen zmenilo číslo v nástroji.

## Prečo sú ceny také rozdielne

Pozrel som sa 4. 12. 2026 na verejné cenníky slovenských poskytovateľov a rozpätie je široké:

| Typ ponuky | Cena | Čo cenník uvádza |
|---|---|---|
| Automatizovaný balík | 49 až 149 € | cache, optimalizácia súborov a obrázkov, čistenie databázy, oprava chýb v kóde (bez zmienky o meraní pred a po) |
| Základná optimalizácia | od 190 až 199 € | napríklad audit, obrázky a report so skóre pred a po (podľa jedného poskytovateľa) |
| Kompletná optimalizácia | od 399 až 590 € | napríklad všetky šablóny stránok, serverová cache, skripty, písma a technické SEO (podľa jedného poskytovateľa) |
| Komplexný web alebo e-shop | podľa auditu | napríklad katalóg, filtre, vyhľadávanie, pomalé integrácie, presun na rýchlejší hosting |

Ceny sa líšia aj tým, či sú s DPH alebo bez nej (niektorí poskytovatelia nie sú platcami DPH), takže si to over. Poskytovateľov nemenujem, nejde o hodnotenie. Dôležitejší než samotná suma je rozsah: **lacný balík rieši to, čo sa dá urobiť naslepo**. Drahší zásah začína diagnózou, lebo príčina pomalosti býva inde, než sa čaká.

## Čo má dobrá ponuka obsahovať

1. **Meranie pred zásahom.** Bez východiskových čísel sa nedá dokázať, že sa niečo zlepšilo.
2. **Zoznam stránok, ktoré sa merajú.** Nie len úvodná. Pri e-shope detail produktu, kategória a košík, pri firemnom webe hlavná stránka a najdôležitejšia podstránka. Každá šablóna sa správa inak.
3. **Cieľ v číslach.** Napríklad LCP pod 2,5 s, INP do 200 ms a CLS do 0,1. Takéto prahy „dobrých“ hodnôt uvádza Google v dokumentácii Core Web Vitals a posudzujú sa na 75. percentile načítaní stránky.
4. **Report po zásahu** s tými istými stránkami a rovnakým spôsobom merania.
5. **Poctivé „čo sa nedá“.** Niektoré veci stoja mimo kódu: hosting, tretie strany, rozhodnutie klienta ponechať ťažký slider. Dobrá ponuka to povie vopred.

## Skóre v PageSpeed nie je to isté ako rýchlosť pre návštevníka

PageSpeed Insights ukazuje dva druhy údajov a ľudia ich často zamieňajú. Skóre výkonu pochádza **iba z laboratórneho merania** (Lighthouse v simulovanom prostredí), ako uvádza dokumentácia Googlu. Reálne dáta od návštevníkov (Chrome User Experience Report) sú samostatne, za posledných 28 dní, a do skóre sa nezapočítavajú. Obe sa môžu rozchádzať.

Prakticky to znamená: skóre sa dá „vyleštiť“ bez toho, aby sa zlepšil zážitok návštevníkov, a naopak. Pri posudzovaní ponuky sa pýtaj, o ktoré čísla ide. Viac o tom, čo rýchlosť znamená pre poradie vo vyhľadávaní, píšem v článku [Rýchlosť webu a SEO](/blog/seo-rychlost-webu-poradie/), a čo robiť pri pomalom načítaní hlavného obsahu, v texte o [LCP nad 2,5 s](/blog/lcp-nad-2-5s-pricin/).

## Ako to vyzerá v praxi

Pri e-shope s bio kozmetikou na WooCommerce som merania opakoval po každom zásahu. Pred zrýchlením bolo skóre detailu produktu na mobile 27 a hlavný obsah sa zobrazoval za 18,3 s. Po dvoch týždňoch je to 83 bodov a 3,6 s, stránky sú o 52 až 73 % ľahšie a odozva servera je 120 až 250 ms. Nemenila sa téma ani sa web neprepisoval.

Čo z toho vyplýva pre posudzovanie ponuky:

- **Najväčší zisk neprišiel z obrázkov, ale zo skriptov.** Prvé meranie ukázalo, že web na mobile drží dole JavaScript. Skripty tretích strán som presunul až na prvú interakciu a knižnice načítavam len tam, kde sa používajú. Kto začne len kompresiou obrázkov, môže minúť hlavný problém.
- **Meranie po každom kroku odhalilo dve moje chyby.** Jedna zmena rozsypala úvodnú stránku po vyprázdnení cache a vrátil som ju späť. Druhá zhoršila skóre detailu produktu na 56 a po oprave bolo opäť 83. Bez merania by to ostalo skryté.
- **Dve veci sa vyriešiť nedali.** Hosting bez pamäťovej cache robí košík pomalým aj po všetkých úpravách a klient si chcel ponechať úvodný slider. Obe sú v správe uvedené otvorene.

Celý postup s číslami je v [prípadovej štúdii](/praca/natur-life/).

## Varovné signály v ponuke

- **Sľub 100 bodov alebo prvého miesta v Google.** Skóre nie je cieľ a o poradí rozhoduje oveľa viac než rýchlosť.
- **Cena bez merania a bez zoznamu stránok.** Nedá sa overiť, čo sa spravilo.
- **Iba inštalácia pluginu.** Cache plugin nahradí diagnózu len zriedka a na niektorých hostingoch s vlastnou cache robí problémy.
- **Žiadna zmienka o tom, čo sa nepodarí.** Každý web má limity, keď sa o nich nehovorí, ponuka je buď nepoctivá, alebo povrchná.

## Moja cena

Zrýchlenie webu a e-shopu začína **od 390 €**, konečná suma je fixná a poviem ju po meraní, nie vopred naslepo. Výsledok dostaneš v číslach pred a po. Predtým si môžeš dať urobiť **bezplatnú kontrolu webu**: pozriem rýchlosť na mobile, SEO a navrhnem tri opravy s najväčším dopadom. Ak ti stačí poradenstvo, hodina konzultácie je 30 €. Všetko je na stránke [Služby a ceny](/sluzby/).

## Zhrnutie

Zrýchlenie webu nie je jedna služba, ale rozsah od automatického balíka po diagnostiku a zásah do kódu a hostingu. Pri porovnávaní nehľadaj najnižšiu sumu, ale ponuku, ktorá meria pred a po, pomenuje stránky, určí cieľ v číslach a povie, čo sa nedá. Potom je cena len vedľajšia otázka.
