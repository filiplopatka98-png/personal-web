---
title: "Migrating from OpenCart to WooCommerce Without Losing SEO (2026)"
date: 2026-11-30
read: 6
tags: ["WooCommerce", "E-shop", "SEO"]
excerpt: "Moving a shop from OpenCart to WooCommerce stands or falls on redirects from the old URLs. A step-by-step plan: URL map, 301 and 410, testing and post-launch checks."
metaDescription: "OpenCart to WooCommerce without losing SEO: map old URLs, use 301 and 410, test before launch and monitor Search Console. A practical plan from real work."
featured: false
faq:
  - q: "Will I lose Google rankings moving from OpenCart to WooCommerce?"
    a: "Not necessarily. Google's site move documentation says 301 redirects do not lose PageRank. Rankings can still fluctuate for weeks while Google recrawls the old and new URLs. The risk is forgotten redirects, not the platform itself."
  - q: "Which redirects should I use?"
    a: "301 for URLs that have a new equivalent. 410 (or 404) for discontinued products and brands with no replacement. Do not redirect everything to the homepage; Google may not treat unrelated redirects as meaningful."
  - q: "How long should I keep the redirects?"
    a: "As long as possible. Google's site move documentation recommends at least a year. In the meantime, update your own links and your strongest external links to point to the new URLs."
  - q: "Do I need the Change of Address tool in Search Console?"
    a: "Only if the domain or subdomain changes. If the shop stays on the same domain and only the system and URL structure change, redirects and a new sitemap are enough."
  - q: "Can the migration be done without downtime?"
    a: "Yes. The new shop is built and tested on the side, the URLs are mapped in advance and the switch happens in one go. Plan the switch for a low-traffic period."
---

People moving a shop from OpenCart to WooCommerce usually worry about products, orders and customers. SEO comes up only after launch, when traffic drops. Yet the biggest risk is not the technology but the old URLs that stop working. Here is the process I use.

## Why migrations hurt SEO

OpenCart and WooCommerce build URLs differently. The old shop may have used addresses like `index.php?route=product/product&product_id=…` or a custom SEO keyword, while the new one has different paths for products and categories. Google still remembers the old ones. If it finds a 404 on them after the switch, the link between the old page and the new one is lost and rankings have to be rebuilt.

So the order is simple: **URL map first, redirects second, launch last.**

## Step 1: Collect every old URL

A sitemap is not enough. Collect from several sources:

- the old shop's sitemap,
- the list of pages from Search Console (especially those with clicks and impressions),
- server access logs, which show the URLs visitors and bots actually requested,
- the OpenCart admin: products, categories, brands, information pages,
- images, if they bring traffic.

On one shop with a large catalogue I collected roughly 180 thousand URLs. Most of them were variants with parameters (filters, sorting) that cannot be redirected one to one.

## Step 2: Decide what happens to each URL

From those collected URLs I ended up with about 107 thousand rules. Every URL gets one of three outcomes:

1. **301** to a new equivalent: product to product, category to category.
2. **410** (or 404) for discontinued brands and products with no replacement. It is a truthful answer, and Google processes it faster than an error you try to hide.
3. **Skip.** Attack URLs, random parameters and spam are not redirected. It is enough that the new site does not serve them.

What to avoid: **a 301 to the homepage for everything that was not found.** Google's site move documentation advises against redirects to unrelated pages, and such redirects often end up as a "soft 404".

Keep the map in a spreadsheet (old URL, new URL, code). You can generate the rules from it and check that no URL was left without a decision.

## Step 3: Deploy the redirects and check for chains

With tens of thousands of rules, test whether redirects slow down server response. What matters is that an old URL reaches the new one in **a single hop**. A chain of 301 to 301 to 301 wastes crawling and the visitor's patience.

## Step 4: Test before launch

Run a script over the full list of old URLs and verify:

- the expected code comes back (301, 410),
- the target returns 200,
- the target is the correct canonical URL,
- no testing `noindex` is left on the new site.

Check a sample in the URL Inspection tool in Search Console too.

## Step 5: Launch and submit the new sitemap

At launch:

- switch over and immediately check the homepage, categories and a few dozen products,
- submit the new sitemap in Search Console,
- update your own links (menu, banners, newsletters, social profiles, ads) to the new URLs.

If the domain does not change, you do not need the Change of Address tool. According to Google's documentation it is meant for moves between domains or subdomains.

## Step 6: Monitor by the week

Google has to visit both the old and the new URLs to process the move. The documentation says rankings can fluctuate for weeks or longer. So:

- track the number of indexed URLs and 404 errors in Search Console,
- compare weeks, not days,
- add old URLs that still get traffic and return 404 to the map.

Keep the redirects for at least a year.

## What I would do differently if you asked me before the migration

- Take **the list of URLs from Search Console before you change anything.** It is the only data on what Google really shows.
- Do not change the domain, the system, the URL structure and the design all at once. Each extra change makes it harder to find what caused a drop.
- Fix the speed of the new shop too. The breakdown is in the article [site speed vs. SEO](/en/blog/seo-rychlost-webu-poradie/).

If you are planning a migration and want to know what can be preserved from your shop, write to me via the [services](/en/services/) page. The basis for an assessment is a list of URLs and an export from Search Console. A broader view of WooCommerce SEO is in [SEO for WordPress and WooCommerce](/en/blog/seo-wordpress-woocommerce-zaklad/), and if you are choosing between platforms, see [WooCommerce vs. Shopify](/en/blog/woocommerce-vs-shopify/).
