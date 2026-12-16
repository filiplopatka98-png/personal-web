---
title: "WooCommerce: Cannot Add More Than One Item to the Cart? Causes and Fixes (2026)"
date: 2026-12-16
read: 6
tags: ["WooCommerce", "E-shop", "Website repair"]
excerpt: "A customer cannot put more than one piece in the cart. Most often it is the stock setting on a variation, less often cache or a plugin. How to find the cause in a few steps."
metaDescription: "WooCommerce won't add more than one item to the cart? Usually it is variation stock, cache or a plugin. Step-by-step diagnosis and fix, from €30 per hour."
featured: false
faq:
  - q: "Why does WooCommerce not let me add more than one item to the cart?"
    a: "Most often stock management is on and only one piece is recorded in stock, or Sold individually is ticked on the product. For a variable product also check the stock setting on the specific variation, not only on the parent product."
  - q: "How do I tell whether the problem is stock or cache?"
    a: "Open the product in an incognito window and try adding it to the cart. If nothing changes even after clearing the cache, and the limit shows up for only one variation or one product, it is almost certainly a stock setting. If the cart behaves unpredictably for different visitors, suspect cache."
  - q: "Does the tool for clearing customer sessions also delete customers' carts?"
    a: "Yes. According to the WooCommerce documentation it clears the data of all ongoing sessions, including cart contents. Run it outside peak hours, not during a campaign."
  - q: "How much does fixing this cost?"
    a: "Diagnosing and fixing a stock setting is usually a matter of tens of minutes. I charge €30 per hour and you get an estimate up front, before any work starts."
---

A customer wants three T-shirts, filters or packs, but the cart allows only one. Or nothing happens when they click plus. No error message, just a lost order. A problem like this is almost always a setting, not a bug in the code. Here is the order in which I look for it.

## First, find out what exactly does not work

Before hunting for the cause, answer three questions. They give you half the solution.

1. **Does it affect all products or just one?** A single product or a single variation almost always points to a product setting. All products point to a plugin, the theme or cache.
2. **Is the quantity field missing, or does it just not react?** If the field is missing entirely, look for "Sold individually". If you can type a number but it drops back to 1 when you add to the cart, it is stock or a limit.
3. **Does the site show any message?** If so, write down the exact wording. If nothing is shown and the quantity just resets to 1, a theme or plugin script may be the cause.

## Cause 1: stock (the most common)

According to the WooCommerce documentation, with stock management on (the Inventory tab of the product, option "Manage stock"), sales are governed by the quantity you enter. At zero the product is marked out of stock. If one piece is recorded, the customer cannot add more to the cart. And if stock management is off, only the status "In stock" or "Out of stock" decides.

For a **variable product** there are two levels, and this is where mistakes happen:

- **Stock at the parent level.** One number applies to all variations together.
- **Stock at the variation level.** Each variation (Variations tab) has its own "Manage stock?" option and its own quantity.

A variation that does not manage stock itself takes it from the parent if that is enabled. The two can be mixed, so one pack size can have a limit of 1 and the others ten thousand. You often cannot see this on the product screen until you open every variation.

Two more things that are easy to miss:

- **Backorders.** The options "Do not allow", "Allow, but notify customer" and "Allow" decide whether more than the stock quantity can be ordered. For variations, backorders can only be set when the variation manages its own stock. When stock is managed at the parent level, the parent's setting applies.
- **Unpaid orders.** WooCommerce can hold stock for orders waiting for payment (the "Hold stock" setting under Settings > Products > Inventory, in minutes). A shop with a last piece can therefore briefly "run out" even though nobody has paid.

## Cause 2: "Sold individually"

This option on the Inventory tab allows only one piece per order. According to the documentation, the customer cannot change the quantity in the cart. The documentation recommends it for items with limited quantities. On an ordinary product it is a mistake, and unticking it is enough.

## Cause 3: a plugin or the theme

Plugins for minimum and maximum quantity, bundles, wholesale prices, or custom plus and minus buttons can add a limit. The approach is simple: on a staging copy of the site, disable suspect plugins one by one and test the cart after each. Do not do this on the live site. The browser console helps too: if a red JavaScript error appears after the click, a plugin script is blocking the button.

## Cause 4: cache

The cart, checkout and My Account pages must never be cached. The official WooCommerce guide says most caching plugins exclude them on their own, but with a custom setup you should verify the exclusion. For WP Rocket the documentation states it explicitly. It also lists cookies the cache must respect, for example `woocommerce_items_in_cart` and `wp_woocommerce_session_`.

If you suspect stale sessions, WooCommerce has a tool for clearing customer sessions under Status > Tools (Clear customer sessions). Be careful: according to the documentation it clears the data of all ongoing sessions, including cart contents, so do not run it during a campaign.

## How I check it

The fastest check is the page source of the product. For a variable product, the `data-product_variations` attribute holds a list of variations, and each lists a maximum quantity (`max_qty`). When one variation shows 1 and the others thousands, you do not have to guess: the problem is in the setting of that one variation. Then I open the product in the admin and check the stock of the parent and of the variation.

## What I dealt with in practice

On an e-shop with a variable product in three pack sizes, one of the sizes could not be added to the cart in larger quantities, although the other two worked. The page source showed a limit of one piece for that variation only. It was not a code bug, it was a stock setting. After changing stock management on the product and its variations and clearing the cache, I tested adding three pieces to the cart and it worked. Whether to keep tracking stock is the shop owner's decision: if they really have only one piece, the limit is correct. With stock management off, expect WooCommerce to stop showing the availability line on the product page.

Work like this usually takes tens of minutes. I charge €30 per hour and you get an estimate up front. For a broader view of repair costs, read [WordPress Site Repair: What to Do and What It Costs](/en/blog/oprava-wordpress-webu-postup-cena/).

## Want me to look at your shop?

Tell me which product it is and what happens when a customer tries to add more pieces. The assessment is free and you get the price up front. You can find an overview of services on the [Services](/en/services/) page. If you are thinking about regular checks of the shop, see [WordPress Maintenance Cost: Monthly Prices and What to Expect](/en/blog/sprava-wordpress-webu-cena/). If a slow cart bothers you as well, [a faster website](/en/blog/zrychlenie-webu-cena-co-je-v-cene/) or [choosing hosting](/en/blog/hostingy-sk-vykon/) may help.

## Sources

- [WooCommerce: product settings (Inventory, Sold individually)](https://woocommerce.com/document/managing-products/product-editor/)
- [WooCommerce: variable product (stock at parent and variation level)](https://woocommerce.com/document/variable-product/)
- [WooCommerce: product settings (Hold stock)](https://woocommerce.com/document/configuring-woocommerce-settings/products/)
- [WooCommerce: configuring caching plugins](https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins)
- [WooCommerce: system tools](https://woocommerce.com/document/understanding-the-woocommerce-system-status-report/tools/)
