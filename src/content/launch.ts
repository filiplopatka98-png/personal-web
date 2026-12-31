/**
 * DOČASNÝ launch allowlist pre blog.
 *
 * Kým je `ARTICLE_ALLOWLIST` neprázdny, na webe sa zobrazujú IBA tieto články
 * (SK slug vrátane prefixu `sk/`). Ostatné sa negenerujú (404) a nikde sa
 * nelistujú. Skryté zostávajú v repo, len sa nepublikujú.
 *
 * OBNOVENIE CELÉHO BLOGU: nastav `ARTICLE_ALLOWLIST = null` (alebo prázdne pole).
 */
export const ARTICLE_ALLOWLIST: string[] | null = [
  'sk/vyprsala-domena-sk-co-robit-lehoty', 'en/vyprsala-domena-sk-co-robit-lehoty',
  'sk/formular-odoslany-ale-email-nepride-monitoring', 'en/formular-odoslany-ale-email-nepride-monitoring',
  'sk/aktualizacie-woocommerce-co-hned-a-co-otestovat', 'en/aktualizacie-woocommerce-co-hned-a-co-otestovat',
  'sk/vyhladavanie-woocommerce-eshop-plugin-alebo-vlastne', 'en/vyhladavanie-woocommerce-eshop-plugin-alebo-vlastne',
  'sk/web-bez-stylov-po-aktualizacii-elementor-cache', 'en/web-bez-stylov-po-aktualizacii-elementor-cache',
  'sk/japonsky-seo-spam-wordpress', 'en/japonsky-seo-spam-wordpress',
  'sk/ako-vyhodnotit-seo-search-console', 'en/ako-vyhodnotit-seo-search-console', 'sk/woocommerce-nejde-pridat-viac-kusov-do-kosika', 'en/woocommerce-nejde-pridat-viac-kusov-do-kosika',
  'sk/objednavkove-emaily-spam-spf-dkim-dmarc', 'en/objednavkove-emaily-spam-spf-dkim-dmarc',
  'sk/import-xml-feed-dodavatela-woocommerce', 'en/import-xml-feed-dodavatela-woocommerce',
  'sk/shoptet-alebo-woocommerce', 'en/shoptet-alebo-woocommerce',
  'sk/checkout-konvertuje-9-uprav',
  'sk/lcp-nad-2-5s-pricin',
  'sk/headless-woo-nextjs-kedy',
  'en/checkout-konvertuje-9-uprav',
  'en/lcp-nad-2-5s-pricin',
  'en/headless-woo-nextjs-kedy',
  // 2026-08 — nové články (HPOS, Speculation Rules, CSS :has())
  'sk/woocommerce-hpos-migracia',
  'sk/speculation-rules-instant-navigacia',
  'sk/css-has-selektor-prakticky',
  'en/woocommerce-hpos-migracia',
  'en/speculation-rules-instant-navigacia',
  'en/css-has-selektor-prakticky',
  // 2026-08 — buyer-intent články (SK lokál + EN medzinárodne): cena, výber,
  // porovnania, proces — ťahajú klientov, nie devov.
  'sk/cenotvorba-eshop-models',
  'sk/woocommerce-vs-shopify',
  'sk/sk-platobne-brany-2026',
  'sk/discovery-call-30-minut',
  'sk/brief-3-tyzdne',
  'sk/hostingy-sk-vykon',
  'en/cenotvorba-eshop-models',
  'en/woocommerce-vs-shopify',
  'en/sk-platobne-brany-2026',
  'en/discovery-call-30-minut',
  'en/brief-3-tyzdne',
  'en/hostingy-sk-vykon',
  // 2026-08 — nové buyer-intent články (cena, výber technológie)
  'sk/kolko-stoji-web-eshop-2026',
  'sk/wordpress-alebo-web-na-mieru',
  'en/kolko-stoji-web-eshop-2026',
  'en/wordpress-alebo-web-na-mieru',
  // 2026-11 — buyer-intent: firemný web na dopyty (Profi House)
  'sk/firemny-web-dopyty',
  'en/firemny-web-dopyty',
  // 2026-11 — SEO články (návod + cena)
  'sk/seo-optimalizacia-webu-navod',
  'sk/kolko-stoji-seo-optimalizacia',
  'en/seo-optimalizacia-webu-navod',
  'en/kolko-stoji-seo-optimalizacia',
  // 2026-11-18 — SEO pre WordPress a WooCommerce
  'sk/seo-wordpress-woocommerce-zaklad',
  'en/seo-wordpress-woocommerce-zaklad',
  // 2026-11-19 — rýchlosť webu vs. SEO
  'sk/seo-rychlost-webu-poradie',
  'en/seo-rychlost-webu-poradie',
  // 2026-11-20 — čo je WooCommerce a pre koho sa hodí
  'sk/co-je-woocommerce-pre-koho',
  'en/co-je-woocommerce-pre-koho',
  // 2026-11-23 — Webnode vs. WordPress
  'sk/webnode-vs-wordpress-pre-malu-firmu',
  'en/webnode-vs-wordpress-pre-malu-firmu',
  'sk/sprava-wordpress-webu-cena',
  'en/sprava-wordpress-webu-cena',
  'sk/oprava-wordpress-webu-postup-cena',
  'en/oprava-wordpress-webu-postup-cena',
  'sk/seo-audit-co-obsahuje-cena',
  'en/seo-audit-co-obsahuje-cena',
  'sk/migracia-opencart-woocommerce-seo',
  'en/migracia-opencart-woocommerce-seo',
  'sk/zrychlenie-webu-cena-co-je-v-cene',
  'en/zrychlenie-webu-cena-co-je-v-cene',
];

/** Je článok (id `sk/slug` / `en/slug`) na webe? Bez allowlistu áno každý. */
export function isArticleVisible(id: string): boolean {
  return !ARTICLE_ALLOWLIST || ARTICLE_ALLOWLIST.length === 0 || ARTICLE_ALLOWLIST.includes(id);
}

/** Vyfiltruje kolekciu článkov na povolené (ak je allowlist aktívny). */
export function visibleArticles<T extends { id: string }>(list: T[]): T[] {
  return list.filter((a) => isArticleVisible(a.id));
}

/**
 * Skryté projekty (slug bez jazykového prefixu).
 *
 * Na rozdiel od článkov je tu denylist, nie allowlist — portfólio je
 * publikované celé a skrývame len výnimky. Skrytý projekt sa nikde nelistuje
 * a jeho stránka sa negeneruje; súbory ostávajú v repo.
 *
 * kukodetskysvet — 2026-09-22: kukodetskysvet.sk vracia HTTP 503 na všetkých
 * URL (`retry-after: 3600`), takže odkaz z portfólia vedie na nedostupný web.
 * Po obnovení webu stačí slug odtiaľto vymazať.
 */
export const HIDDEN_PROJECTS: string[] = [
  'kukodetskysvet',
  // debneniestropov — 2026-11-12: koncept prípadovej štúdie. Zverejniť (slug odtiaľto vymazať + push) až po súhlase
  // klienta (Peter, Profi House s.r.o.) s referenciou a po schválení textu Filipom.
  'debneniestropov',
];

/** Je projekt (id `sk/slug` / `en/slug`) na webe? */
export function isProjectVisible(id: string): boolean {
  return !HIDDEN_PROJECTS.includes(id.replace(/^(sk|en)\//, ''));
}

/** Vyfiltruje kolekciu projektov na zverejnené. */
export function visibleProjects<T extends { id: string }>(list: T[]): T[] {
  return list.filter((p) => isProjectVisible(p.id));
}
