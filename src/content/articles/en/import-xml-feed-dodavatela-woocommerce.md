---
title: "Importing a Supplier's XML Feed into WooCommerce: Steps and Pitfalls (2026)"
date: 2026-12-09
read: 7
tags: ["WooCommerce", "E-shop", "Import"]
excerpt: "How to get a supplier's XML feed into WooCommerce and keep prices and stock current: the tool, matching by SKU, a nightly import and what to do when it fails."
metaDescription: "Import products from a supplier's XML feed into WooCommerce: the tool, matching by SKU, nightly stock updates and what to do when the import fails on memory."
featured: false
faq:
  - q: "Can WooCommerce import a supplier's XML feed on its own?"
    a: "No. The built-in WooCommerce importer is, according to its documentation, a tool for CSV files. For an XML feed you need a plugin such as WP All Import with the WooCommerce add-on, or you convert the feed to CSV first."
  - q: "How do I avoid duplicate products when the import runs repeatedly?"
    a: "Match records by a unique identifier, most often the SKU. WP All Import has an option to look for an existing product before it creates a new one. Before the first live run, check that the SKU in the feed is truly unique and does not change."
  - q: "Can I update only stock and prices instead of the whole product?"
    a: "Yes. Create an import for existing items, switch off creating new products and removing old ones, and choose to update only the stock or price fields. Texts, images and categories stay untouched."
  - q: "How often should the import run?"
    a: "It depends on how often the supplier's feed changes and how fast you need prices and stock to follow. For a large catalogue it makes sense to run the import at night, when the store has the fewest visitors, and to check the log afterwards."
  - q: "Why does the import fail on a large feed?"
    a: "On a large catalogue, memory on the hosting is often the bottleneck. On my store the first nightly run after a hosting plan change failed on memory. What helps: running off-peak, hosting strong enough for the job, repeating the run if the previous one failed, and checking the log."
---

A supplier gives you a link to an XML feed and says: "everything is in there, products, prices and stock." That is not an online store yet. You still have to get the feed into WooCommerce, avoid duplicates, and then **refresh it automatically every day** so prices and stock stay correct. Here is how I do it, and what I learned on a store with about 16,700 products.

## Look at the feed first, not at the plugin

Before any import, ask the supplier for the feed documentation and check:

- **A unique product identifier.** Usually the SKU or the supplier's code. Everything else depends on it.
- **Prices.** Are they purchase or retail prices? With VAT or without? Margin and VAT are set during the import, not afterwards.
- **Stock.** The feed may contain an exact quantity, or only "in stock / out of stock". The setup differs accordingly.
- **Images.** Links to files on the supplier's server, which the import downloads into your store.
- **Categories.** The supplier's categories rarely fit your store one to one.

## The built-in importer is not enough

According to [its documentation](https://woocommerce.com/document/product-csv-importer-exporter/), WooCommerce has a **built-in CSV tool**. You cannot import a supplier's XML feed with it. You have two options: convert the feed to CSV before every import (by hand, each time something changes), or use a plugin that reads the XML straight from the link and can repeat the import.

I use **WP All Import** with the WooCommerce add-on. It is not the only plugin on the market, but I know it from practice, so that is what I write about. It is paid: the WooCommerce Import Package cost 169 USD per year on its [pricing page](https://www.wpallimport.com/pricing/) as of 9 December 2026.

## The import step by step

1. **New import from a URL.** You paste the feed URL into the plugin. The file is downloaded and the plugin shows you its structure.
2. **Field mapping.** You drag tags from the feed onto product fields: name, SKU, price, stock, categories, images. This is also where the price calculation (margin, VAT) is set.
3. **Matching to existing products.** Choose the option to look for an existing product before creating a new one, and match by SKU. Without it, every further run creates duplicates.
4. **What is overwritten on repeat runs.** Decide which data is updated on the next run. Typically price and stock yes, texts and categories no if you edited them by hand.
5. **Test on a small sample.** Import a few dozen products first and review them in the admin and on the site. Only then run the whole feed.
6. **Scheduling.** A repeat run can be set up with cron or with the plugin's automatic scheduling service. The [documentation](https://www.wpallimport.com/documentation/update-import/) lists both options.

## Stock and prices only: a separate import

Stock and prices change more often than descriptions. That is why it pays to have a **separate import just for them**. Following the plugin's [guide to syncing stock](https://www.wpallimport.com/documentation/syncing-stock/), you create it for existing items, match products by SKU, switch off creating new products and removing old ones, and set it to update only the stock fields. If stock is in the same file as the products, the same guide says you simply run the existing import again.

On a large catalogue the option to **skip records that have not changed** also helps. The plugin [stores a hash of the data](https://www.wpallimport.com/documentation/skip-records-if-their-data-has-not-changed/) and on the next run skips what did not change. There are catches: it speeds nothing up on the first run, the hashes are invalidated when the import template, its settings or the Function Editor code change, and it only works with the option to keep images in the media library enabled.

## From practice: a nightly import for a store with 16,700 products

On a store I manage (I do not name it), an import of about 16,700 products runs **every night at 2:30** and can take around two hours. The lessons:

- **On the first night after a hosting plan change the import failed on memory.** We changed the PHP plan from 16 workers of 1,024 MB to 8 of 768 MB, and the first nightly run ended with a memory (RAM) error. Importing thousands of products is a heavy job, so memory becomes the bottleneck.
- **The run repeats.** If the import fails, it starts again at 4:30 and 5:30. I check the result in the log, not just by an email saying "import finished".
- **Cache warming is partial.** It runs from 5:30 and goes through pages, articles and product categories. Individual products are not warmed.
- **Stock is a fixed value.** For products in stock, the import sets a fixed quantity (60) rather than an exact count.

Overall: importing a large feed is not "set it and forget it". It is a nightly job that needs enough memory, a time outside peak hours and a check of the result. I write about hosting in the article on [the performance of Slovak hosting providers](/en/blog/hostingy-sk-vykon/).

## What to watch out for

- **Duplicate content.** If other stores use the same feed texts, your pages are no different from theirs. Rewrite the texts for key categories and best-selling products. The technical SEO basics are in [SEO for WordPress and WooCommerce](/en/blog/seo-wordpress-woocommerce-zaklad/).
- **The supplier changing SKUs.** If the supplier renumbers products, the import cannot match them and creates new ones. Ask in advance whether the codes change.
- **Old products.** What disappears from the feed can stay in your store as "in stock". Decide what happens to a product that is no longer in the feed.
- **Store speed.** Thousands of products and images burden both the database and the hosting. See [speeding up a website](/en/blog/zrychlenie-webu-cena-co-je-v-cene/).
- **Moving from an old system.** If the feed replaces an old store, deal with the old URLs too, as in [moving from OpenCart to WooCommerce without losing SEO](/en/blog/migracia-opencart-woocommerce-seo/).

## When an import is not worth it

For a few dozen products, a CSV with manual edits is often quicker. An import pays off once prices or stock change regularly and you do not want to do it by hand. If the supplier has no usable feed, there is nothing to automate.

## My offer

If you need to connect a supplier's feed and keep it up to date, I will look at it and send you a **work estimate in advance**. My hourly rate is 30 EUR. Whole online stores on WooCommerce start at 1,490 EUR, and everything is on the [Services and prices](/en/services/) page. If you are not sure yet whether you want WooCommerce or a rented store, the [comparison with Shoptet](/en/blog/shoptet-alebo-woocommerce/) will help.

## Summary

You cannot get a supplier's XML feed into WooCommerce with the built-in importer: you need a plugin or a conversion to CSV. The basics are matching by SKU, a separate import for stock and prices, and a nightly run with a log check. The plugin information comes from its documentation and pricing page as of 9 December 2026, so check it before you buy.
