---
title: "WooCommerce Store Search: What to Choose (2026)"
date: 2026-12-23
read: 7
tags: ["WooCommerce", "E-shop", "Search"]
excerpt: "A customer types a product you sell into your search box and gets zero results. What the built-in WooCommerce search actually looks at, when it is enough, when a plugin pays off and when a custom solution makes sense."
metaDescription: "Built-in WooCommerce search only covers titles and descriptions. When it is enough, when a plugin or custom code pays off, and how to track empty searches."
featured: false
faq:
  - q: "Does the built-in WooCommerce search also look up the product code (SKU)?"
    a: "The function that builds the query for the public store search covers only the title, the short description and the long description. SKU is not there. Product search in the admin and through the API does look at it. You can check your own shop in a minute: type the exact SKU of an existing product into the search box."
  - q: "Does the built-in search handle typos?"
    a: "No. It looks for the string directly in the text (LIKE with a % sign on both sides), so a typo, a different word form or a synonym finds nothing. Typo tolerance is, for example in FiboSearch, only in the paid Pro version."
  - q: "How do I find out what customers search for?"
    a: "With enhanced measurement on, Google Analytics 4 collects the view_search_results event from URLs with a q, s, search, query or keyword parameter. WooCommerce uses the s parameter. GA4 shows you the searched phrases, not whether they returned anything. Searches with no results have to be logged by a search plugin or a custom event."
  - q: "Is custom search worth it instead of a plugin?"
    a: "Usually not. It makes sense when a plugin weighs down every page, you want fewer plugins and someone will maintain the code. It is an ongoing maintenance commitment, not a one-off task."
  - q: "How much does setting up or replacing search cost?"
    a: "I charge €30 per hour with an estimate up front. Analysing what customers search for and don't find is part of the work. The plugin licence is paid separately, for example FiboSearch Pro starts at $59 a year for one site."
---

A customer arrives at your shop ready to buy. They type the exact name or code of a product you sell and get a "nothing found" page. Many won't retry with another word and simply leave. Searches with no results are also the cheapest source of information about what your shop is missing, or what you call differently from how customers search.

## What the built-in WooCommerce search actually looks at

I looked into the WooCommerce source code. The public store search (the address with `?s=` and `post_type=product`) builds its query in `WC_Query::get_main_search_query_sql()`. For every word entered it looks for the string `LIKE '%word%'` in three fields: **product title, short description and long description**. Several words are combined with "and", so a product has to contain each of them. WordPress, which WooCommerce is built on, behaves the same way: according to its documentation it searches the title, excerpt and content.

A few practical consequences follow:

- **Typos and other word forms.** An exact string is searched, so "coffee makers" won't find a product titled "coffee maker": the search text is longer than the text in the product. A typo finds nothing.
- **Categories, tags and attributes.** They are not in the function above. If a customer searches for "red" and the colour is only an attribute, the product is not found.
- **SKU.** It is not in the function for public search. Product search in the admin and through the API does look at it (the `search_products` method also looks into the `wc_product_meta_lookup` table, including SKU and GTIN). Just test it on your shop by entering an exact SKU. If you sell equipment or spare parts, this is the first thing to check.
- **Diacritics.** It depends on the database collation. Try a search with and without accents and see whether the results match.
- **Speed on a large catalogue.** `LIKE` with a percent sign at the start can't use an ordinary index, so the database scans the product texts. In a small catalogue you won't notice, in a large one it can be noticeable. Exact numbers depend on the hosting and the catalogue, so I don't give any here; measure on your own shop.

## Measure first, choose later

Before you buy or write anything, find out what is happening on your site.

1. **Searched phrases.** With enhanced measurement, Google Analytics 4 collects the `view_search_results` event when the URL contains a `q`, `s`, `search`, `query` or `keyword` parameter. WooCommerce uses `s`, so this usually works without any change.
2. **Searches with no results.** GA4 tells you what people searched for, not whether they found anything. You have to log that: a search plugin usually stores it, or you send a custom event from the results page.
3. **Go through the top 30 phrases by hand.** Enter them yourself and see what you get. In half an hour you will see whether the problem is typos, codes, attributes, or the fact that you name a product differently from your customers.

A clear decision follows from this. If most searches return sensible results and only isolated phrases end with nothing, the built-in search is enough and you don't need to buy anything. If typos, codes, colours and sizes keep repeating in the no-results list, you need something more.

## Plugin: what you get for free and what you pay for

The most widespread one is FiboSearch (Ajax Search for WooCommerce). According to the plugin page on wordpress.org (version 1.35.0 from December 2026), the free version searches the title, the long and short description and **also SKU**, shows live suggestions with an image and price, and can search categories and tags. **The paid Pro version** adds what often decides things in a shop: tolerant search for typos, search in attributes and custom fields, search by variation SKU and synonyms. According to the pricing page of 22 December 2026, Pro costs $59 in the first year for one site with up to 10,000 products, with renewal at $50.15 a year.

An alternative is Advanced Woo Search, which according to its description searches the title, content, excerpt, categories, tags, ID and SKU. For large catalogues there are also external services such as Luigi's Box. I have no hands-on experience with them, so I don't rate them.

When choosing a plugin, look mainly at these things:

- Does it search what your customers search for? Check SKU, attributes and, if relevant, EAN.
- Can you see what people searched for and didn't find?
- How does it affect speed? A plugin loads scripts and styles. Measure before and after (see below).
- Does it work with your theme and with the languages you sell in?

## From practice: I replaced a plugin with my own module

On one WooCommerce shop I am rebuilding on a custom theme, I plan to cut the plugins from 41 to 24. FiboSearch is one of them. It isn't bad, but it weighs on every page, and the shop needed only the basics from it: title, descriptions, SKU, ranking by how well the title matches, and categories, with seven suggestions in the dropdown.

So I wrote the search as part of the shop's own add-on. For now it exists in a development version, and the live site still runs the plugin. Before switching I compared the old and the new solution on **80 searches**: the most frequent phrases from the statistics, typos, searches without diacritics, SKUs and nonsense strings. The suggestions, the result counts and the results page came out the same. The scripts and styles for search on a page dropped from about 97 kB to 15 kB. The new module also stores a search history and shows phrases with no results in the admin for the last 7, 30 and 90 days.

That statistic showed something the shop owner wouldn't have seen otherwise: 46 searches for phrases containing a year, which returned nothing in the shop. I don't know the reason yet, it is a question for the shop owner, but this is exactly why logging searches pays off.

On another project, a membership site, I also logged anonymously the search term, the number of results and whether the visitor clicked anything. From that you can derive popular topics and synonym suggestions: "X with no results, a minute later Y with a click".

A caution: this is not a recommendation for everyone. Custom code means the search has to be maintained with every WooCommerce update. It makes sense if the shop already has its own add-on, you know exactly what it should search, and you want fewer plugins. Otherwise it is simpler and cheaper to buy a licence.

## How to test search before and after a change

Use the same set of phrases for every solution. In my own tests I used the top phrases, typos, searches without diacritics, SKUs and nonsense; I would add EAN and attributes. As a list:

- the 10 most frequent phrases from the statistics,
- 10 phrases with a typo or another word form,
- the same phrases without diacritics,
- 5 SKUs and 5 EAN codes,
- phrases by attribute (colour, size, material),
- a few nonsense strings, so you can see what appears when there are zero results.

For each phrase write down the number of results and the first product. Measure speed in the browser (the Network tab in developer tools): how much data search downloads on an ordinary page and how long the suggestions take to respond.

## What to do about searches with no results

- **Typos and other names**: add a synonym (a plugin that supports synonyms) or put the common name into the product description.
- **Codes and EAN**: if the plugin doesn't search them, add them to the SKU or to the text until you change the solution. If you import products from a supplier feed, see [Importing Products from a Supplier XML Feed into WooCommerce](/en/blog/import-xml-feed-dodavatela-woocommerce/).
- **Things the shop doesn't sell**: treat it as a demand list. A customer who repeatedly searches for something you don't sell is a new range, or a link to another shop.
- **The "nothing found" page**: it should offer categories, popular products and a contact, not an empty page.

## When to get in touch

If you want to know what customers in your shop search for and don't find, I will do the analysis from the GA4 data and a manual test of the top phrases. I charge €30 per hour and you get an estimate up front. If you are unsure whether WooCommerce makes sense for your shop at all, see [Shoptet or WooCommerce](/en/blog/shoptet-alebo-woocommerce/). If the problem is a slow site as a whole, start with [How Much Does Speeding Up a Website Cost](/en/blog/zrychlenie-webu-cena-co-je-v-cene/). The services are on the [Services](/en/services/) page.

## Sources

- [WooCommerce source code: WC_Query (get_main_search_query_sql)](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-query.php)
- [WooCommerce source code: WC_Product_Data_Store_CPT (search_products)](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/data-stores/class-wc-product-data-store-cpt.php)
- [WordPress Developer Resources: WP_Query::parse_search](https://developer.wordpress.org/reference/classes/wp_query/parse_search/)
- [Google Analytics: enhanced measurement, site search (view_search_results)](https://support.google.com/analytics/answer/9216061)
- [FiboSearch (Ajax Search for WooCommerce) on WordPress.org](https://wordpress.org/plugins/ajax-search-for-woocommerce/)
- [FiboSearch: pricing](https://fibosearch.com/pricing/)
- [Advanced Woo Search on WordPress.org](https://wordpress.org/plugins/advanced-woo-search/)
