---
title: "Japonský SEO spam vo WordPresse: ako ho spoznať a vyčistiť (2026)"
date: 2026-12-18
read: 7
tags: ["WordPress", "Bezpečnosť", "Oprava webu"]
excerpt: "V Google sa pri tvojom webe objavujú japonské stránky, hosting hlási preťažené PHP a ty nič nevidíš. Ako japonský SEO spam spoznať, vyčistiť a dostať z vyhľadávania."
metaDescription: "Japonský SEO spam vo WordPresse: ako ho spoznať, postup čistenia krok za krokom, ako ho dostať z Google a prečo sa vracia. Z praxe, odhad ceny vopred."
featured: false
faq:
  - q: "Ako zistím, že mám japonský SEO spam?"
    a: "Do Google zadaj site:tvojadomena.sk a pozri, či sa tam nezobrazujú stránky, ktoré si nevytváral, najmä s japonským textom. Skontroluj aj Search Console: nové neznáme adresy, nárast prehľadávania a neznámych vlastníkov v nastaveniach. Podozrivé je aj preťažené PHP na hostingu bez dôvodu."
  - q: "Stačí spam zmazať a web je čistý?"
    a: "Nie. Spam je len výsledok. Útočník zvyčajne nechá v súboroch aj zadné vrátka, takže sa spam vráti. Treba preinštalovať jadro WordPressu, skontrolovať wp-content, .htaccess, databázu a používateľov a zmeniť všetky heslá a kľúče."
  - q: "Ako dlho trvá, kým spamové adresy zmiznú z Google?"
    a: "Dokumentácia Google presný čas neuvádza. Adresa, ktorá vracia chybu 404 alebo 410, sa z indexu vyradí postupne, ako ju Google znova prejde. Nástroj Odstránenia v Search Console ju skryje len dočasne, približne na šesť mesiacov."
  - q: "Je lepšie 404 alebo 410 pre podstrčené adresy?"
    a: "Pre Google je to jedno. Všetky chyby 4xx okrem 429 spracúva rovnako. 410 hovorí, že adresa je zámerne preč, preto ho používam pri spamových adresách."
  - q: "Koľko stojí vyčistenie napadnutého webu?"
    a: "Rozsah sa dá odhadnúť až po prehliadke súborov a databázy. Účtujem 30 € za hodinu a odhad dostaneš vopred, skôr než sa začne pracovať."
---

Web funguje, no hosting ti napíše, že PHP je na 100 % a stránka vracia chybu 503. Alebo ti niekto pošle snímku výsledkov Google, kde je pri tvojej doméne japonský text a ponuka falošného značkového tovaru. Takto vyzerá japonský SEO spam. Sám web si často nevšimneš, lebo ho nehackli kvôli tvojim návštevníkom, ale kvôli tvojej doméne v Google.

## Čo to je

Google ho v oficiálnom blogu popisuje ako „Japanese keywords hack“: na napadnutom webe vzniknú nové stránky s japonským textom v náhodne generovaných adresároch. Stránky sa speňažujú partnerskými odkazmi na obchody s falošným značkovým tovarom a zobrazujú sa vo vyhľadávaní. Google dodáva, že niekedy si útočníci pridajú svoj účet do Search Console ako vlastníka.

Cieľom nie je zničiť ti web. Cieľom je využiť dôveru, ktorú má tvoja doména, a dostať spam do výsledkov vyhľadávania.

## Ako ho spoznáš

1. **Google: `site:tvojadomena.sk`.** Zobrazí stránky, ktoré Google z domény pozná. Ak medzi nimi vidíš adresy, ktoré si nevytváral, alebo japonské názvy, máš to.
2. **Search Console.** V Stranách pribudnú neznáme adresy a v Štatistikách prehľadávania môže skočiť počet žiadostí. Skontroluj aj Nastavenia > Používatelia a povolenia, či tam nie je cudzí vlastník.
3. **Hosting.** Nevysvetliteľne vysoké využitie PHP alebo chyby 503. Každú podstrčenú adresu musí vybaviť WordPress a Googlebot ich prechádza hromadne.
4. **Zmenené súbory.** Cudzie PHP súbory v koreni alebo v `wp-content/uploads`, neznámi administrátori, upravený `index.php` alebo `.htaccess`.

## Z praxe: ako to vyzeralo u jedného klienta

Začiatkom decembra mi podpora hostingu hlásila, že e-shop klienta má PHP na 100 % a vracia 503. V logoch sa za jedno ráno objavilo okolo 2 000 požiadaviek na adresy typu `/search-detail-*.shtml`, ktoré web nikdy nemal. Google ich masovo sťahoval a každú musel vybaviť WordPress. Pre majiteľa web „fungoval“, kým nespadol.

Pôvod bol inde, než by si čakal. Klient mal na tom istom hostingovom účte, pod tým istým systémovým používateľom, aj ďalšie domény. Na jednej z nich bolo zadné vrátko od septembra. Až z nej útočník v noci zapísal zadné vrátka na hlavný web. Súbor `index.php` mal 13,8 kB škodlivého kódu namiesto niekoľkých riadkov a ladiaci log `debug.log` narástol na 7,2 GB.

Čo som spravil v ten deň:

- **Karanténa, nie mazanie.** Škodlivé súbory som presunul do samostatného adresára a pred čistením urobil export databázy.
- **Jadro WordPressu som preinštaloval** a overil kontrolnými súčtami. Cudzie súbory z koreňa som presunul do karantény.
- **`.htaccess` som obnovil** a pre podstrčené adresy nastavil 410.
- **Zmenil som soli v `wp-config.php`**, čím sa všetci prihlásení odhlásili.
- **Skontroloval som ostatné domény na účte.** Jednu s podvrhnutým obsahom som presunul do karantény, ďalšiu overil ako čistú.

Z celého incidentu si odnášam jedno poučenie: čistiť jeden web nestačí, ak ďalší web na tom istom účte ostal infikovaný. Útočník sa vráti cez ten druhý.

## Postup čistenia krok za krokom

Poradie vychádza z oficiálneho návodu WordPress.org „My site was hacked“, doplneného o veci z praxe.

1. **Zdokumentuj a zálohuj.** Zapíš si, čo vidíš a odkedy, a urob zálohu súborov aj databázy v súčasnom, infikovanom stave. Slúži ako referencia, ak niečo pokazíš.
2. **Skontroluj svoj počítač.** WordPress.org upozorňuje, že útočníci môžu mať trójsky kôň na tvojom zariadení, ktorý kradne prihlásenie do FTP aj administrácie.
3. **Povedz to hostingu.** Pri zdieľanom hostingu môže byť napadnutých viac než jeden web, a hosting z logov vie povedať viac než ty.
4. **Zmeň všetky prístupy.** FTP/SFTP, administrácia WordPressu, panel hostingu a databáza, pre všetkých používateľov. Do `wp-config.php` daj nové kľúče, čím sa odhlásia aj tí, ktorí sú ešte prihlásení. Zapni dvojfázové overenie.
5. **Preinštaluj jadro.** WordPress.org odporúča nahrať tú istú verziu cez FTP/SFTP a prepísať `wp-admin` aj `wp-includes`. Cez WP-CLI to isté urobí `wp core download --force` (voľba `--skip-content` stiahne WordPress bez predvolených tém a pluginov). Overenie robí `wp core verify-checksums`: porovná súbory s kontrolnými súčtami z WordPress.org. S voľbou `--include-root` upozorní aj na cudzie položky v koreni.
6. **Skontroluj `wp-content`.** Pluginy z WordPress.org overíš cez `wp plugin verify-checksums --all`. Platené pluginy a vlastné témy takto neoveríš, tie nahraď čistou kópiou od dodávateľa. Podľa mojej praxe do `uploads` nepatria PHP súbory.
7. **Skontroluj `.htaccess` a hlavné súbory.** Návod WordPress.org to uvádza ako súbor, na ktorý sa treba pozrieť určite, a menuje `index.php`, `header.php`, `footer.php` a `function.php`.
8. **Skontroluj používateľov a databázu.** Neznámi administrátori, cudzie články, upravené položky v nastaveniach.
9. **Sken skenerom.** WordPress.org ako príklady uvádza Quttera, GOTMLS, Wordfence a Sucuri. Sken nenahrádza ručnú kontrolu, ale pomôže nájsť, čo si prehliadol.
10. **Skontroluj ostatné weby na tom istom účte** a zmeň heslá ešte raz, keď je všetko čisté. Pri databáze zmeň aj jej používateľa a heslo a uprav `wp-config.php`.
11. **Aktualizuj všetko.** Jadro, pluginy, témy aj PHP.

## Ako dostať spam z Google

Čistý web ešte neznamená čistý Google. Spamové adresy v indexe ostanú, kým ich Google neprejde znova.

- **Podstrčené adresy musia vracať 404 alebo 410.** Podľa dokumentácie Google sa všetky chyby 4xx okrem 429 spracúvajú rovnako: už indexovaná adresa, ktorá vracia 4xx, sa z indexu vyradí a frekvencia jej prehľadávania sa postupne znižuje. Konkrétny čas Google neuvádza. Ak spamová adresa vráti 200 s prázdnou stránkou, Search Console ju môže ohlásiť ako soft 404.
- **Nástroj Odstránenia je dočasný.** Podľa nápovedy Search Console skryje adresu z výsledkov približne na šesť mesiacov, ale nevymaže ju. Trvalé riešenie je 404 alebo 410.
- **Neblokuj ich v `robots.txt`.** Nápoveda Search Console neodporúča používať `robots.txt` na blokovanie.
- **Prehodnotenie.** Google v blogu o riešení bežných hackov radí po vyčistení podať žiadosť o prehodnotenie (reconsideration request). Ak ti Search Console hlási manuálny zásah alebo bezpečnostný problém, rieš ho priamo v tom hlásení.

Sledovať to treba týždne: v Stranách sleduj, ako sa mení počet indexovaných a neindexovaných adries, a v `site:` či ubúda cudzích stránok.

## Prečo sa spam vráti

Najčastejšie z troch dôvodov. Prvý: ostalo zadné vrátko v súbore, ktorý si nenašiel. Druhý: ostal infikovaný iný web na tom istom hostingovom účte. Tretí: pôvodná diera, napríklad neaktualizovaný plugin alebo uniknuté heslo, ostala otvorená. Preto po čistení kontrolujem web aj o deň či dva neskôr: nové PHP súbory v koreni, nové neznáme adresy v logoch a v Search Console.

## Kedy to nerobiť sám

Ak nemáš prístup k súborom a logom, ak spam príde po každom čistení znova, alebo ak ide o e-shop so zákazníckymi údajmi, vyplatí sa prizvať niekoho, kto to robí pravidelne. Rozsah sa dá odhadnúť až po prehliadke súborov a databázy. Účtujem 30 € za hodinu a odhad dostaneš vopred. Čo bežne stojí oprava webu, nájdeš v článku [Oprava WordPress webu: postup a cena](/blog/oprava-wordpress-webu-postup-cena/).

## Chceš, aby som sa na tvoj web pozrel?

Napíš mi, čo vidíš (adresy v Google, hlásenie hostingu, upozornenie v Search Console) a či máš prístup k hostingu. Diagnostika je bezplatná a cenu dostaneš vopred. Prehľad služieb je na stránke [Služby](/sluzby/). Ak chceš mať web pod pravidelnou kontrolou, pozri [Správa WordPress webu: cena a čo v nej má byť](/blog/sprava-wordpress-webu-cena/). Výber hostingu, ktorý sa pri takom útoku nezahltí, rozoberá článok [Hostingy v SK z pohľadu výkonu](/blog/hostingy-sk-vykon/). A ako po čistení sledovať v Search Console, či sa to zlepšuje, ukazuje [Ako vyhodnotiť SEO: čo sledovať v Search Console a čo je len šum](/blog/ako-vyhodnotit-seo-search-console/).

## Zdroje

- [Google Search Central Blog: #NoHacked 3.0, Fixing common hack cases](https://developers.google.com/search/blog/2017/12/nohacked-30-fixing-common-hack-cases)
- [WordPress.org: FAQ My site was hacked](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)
- [WP-CLI: wp core verify-checksums](https://developer.wordpress.org/cli/commands/core/verify-checksums/)
- [WP-CLI: wp core download](https://developer.wordpress.org/cli/commands/core/download/)
- [WP-CLI: wp plugin verify-checksums](https://developer.wordpress.org/cli/commands/plugin/verify-checksums/)
- [Google Search Central: HTTP status codes a chyby siete](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)
- [Nápoveda Search Console: Odstránenia](https://support.google.com/webmasters/answer/9689846)
