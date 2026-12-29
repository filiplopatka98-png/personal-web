---
title: "WooCommerce Updates: What to Update Now and What to Test First"
date: 2026-12-29
read: 6
tags: ["WooCommerce", "WordPress", "Site maintenance"]
excerpt: "Your store has 25 pending updates and you don't know which one to click first. How I sort them into three groups, what I test on staging and why checkout is not only about plugins."
metaDescription: "Dozens of pending updates on your store? How to sort them into: leave for now, test on staging first, and do now, including security fixes."
featured: false
faq:
  - q: "Should I back up before updating WooCommerce?"
    a: "Yes. WooCommerce's documentation recommends a current backup and a test on a staging copy whenever possible. Back up the database (products, orders, settings) and the wp-content folder (themes, plugins, uploads)."
  - q: "In what order should I update WooCommerce, plugins and the theme?"
    a: "According to WooCommerce's documentation, WooCommerce first, then extensions, themes and payment gateways in the same maintenance window. Before that, check each extension's 'Tested up to WooCommerce version' value. If it is older than the version you are moving to, look for an update or ask the developer."
  - q: "What if an update is a security fix but breaks my checkout?"
    a: "Try it on a staging copy first. If something breaks, don't leave a vulnerable plugin running unattended: if you don't use it, deactivate it; if you do, fix the compatibility as soon as possible. Postponing a security fix forever is not a plan."
  - q: "Why can checkout behave differently after a WooCommerce update even if all plugins are fine?"
    a: "A theme can override WooCommerce templates, such as the checkout. When the core changes, the override stays old. WooCommerce flags outdated overrides in its System Status report (WooCommerce > Status > System Status)."
  - q: "Is it normal that some updates can't be installed from the admin?"
    a: "Yes. Paid plugins and themes often tie updates to a valid licence. Without one, the update isn't offered in the admin, and these are exactly the ones that get forgotten, even when they contain a security fix."
  - q: "How much does it cost to have someone do this for me?"
    a: "I bill hourly at €30 per hour, with an estimate up front. With my regular site maintenance, updates and the checks afterwards are part of the work."
---

You open your store's admin and see a red number next to plugins: 27 updates. Some are small, others jump whole major versions. One "Update all" button would fix it in a minute, and that is exactly how a checkout sometimes breaks in the middle of the day. The other extreme is never updating, which sooner or later ends with a hacked site.

Here is how I sort them. It comes from an update overview I did for one store in December 2026: 42 active plugins and 27 pending updates, of which 25 could be run from the admin and 2 were blocked by licensing.

## Read first, click nothing

The first step is to find out what would change, and install nothing. For each update I look at three things:

- **size of the jump:** 1.64 → 1.66 is not the same as 7.5 → 8.0,
- **what the changelog says:** a security fix, a behaviour change, new requirements,
- **whether the plugin is part of the purchase flow:** payment gateway, shipping, invoicing, product import. A bug there costs money.

Then I split them into three groups.

## 1. Don't update yet

This group holds updates that would change how a plugin works, or that need something the site doesn't have yet. In my overview there were three:

- **a product feed plugin:** the new major version also requires a second, free plugin that wasn't installed, and it changes the interface. The feeds go to comparison sites, so a mistake shows up in sales. But note that older versions' changelogs fixed vulnerabilities. This is not "leave it forever", it is "schedule it".
- **product import and export:** a jump of major versions and a valid licence needed. If a plugin isn't used, it shouldn't be running active at all.
- **WordPress one version up:** two plugins that handle payment and returns had no confirmed compatibility.

The rule I take from this: "don't update yet" always has a reason and a date when I come back to it. Otherwise it is just postponing.

## 2. Update, with a test

This is everything that touches an order: WooCommerce itself, the payment gateway, invoicing, shipping, product variations, cookie consent. The procedure is the same as in the WooCommerce documentation, nothing special:

1. **Backup.** The database and the `wp-content` folder. WooCommerce's documentation recommends an automated backup, and for a manual one both parts.
2. **Staging.** A copy of the site where everything is updated together: WooCommerce, extensions, the theme and the payment gateways. Per the documentation, updates are not tested directly on the live site.
3. **Order.** WooCommerce first, then extensions, theme and gateways in the same window. For each extension I check "Tested up to WooCommerce version". If it's older than the version I'm moving to, I look for an update or write to the developer.
4. **Database update.** Some WooCommerce versions need a database update after installation. A notice appears in the admin; it's worth taking a backup first and waiting for it to finish.
5. **Test order.** Home page, product, cart, a test order, shipping, tax, payment, emails to the customer and to you. I pay with a test payment method, not a real card.

There's one more thing that doesn't show on the plugin list.

### Checkout templates that the theme overrides

In that same store a child theme carried its own versions of the checkout templates. WooCommerce changes its templates as the core changes, and the override in the theme stays old. In my case two checkout templates were behind the core: the order review override was version 5.2.0 while the core was at 11.2.2, and the payment template was 9.8.0 against 10.9.0 in the core. WooCommerce flags this in **WooCommerce > Status > System Status**: at the end of the page there is a list of overridden templates that are out of date. It recommends saving a backup of the old template file before updating it.

Why it matters: checkout can behave differently after an update even if every plugin is "green". Until you place a test order, you don't know.

WooCommerce's documentation also recommends using hooks wherever possible, because a template override has to be maintained with every change in the core. If a developer rewrote your whole checkout, ask why.

## 3. Low risk

Small version changes that fix bugs or security, and plugins that don't affect the order: search, forms, SMTP, cookies. These go in a batch after a backup. Other plugins whose changes I didn't read because the jump is small go the same way, but afterwards I go through the site in a private window.

If the site loses its styles after an update, see [Site Unstyled After an Update: Elementor and Cache](/en/blog/web-bez-stylov-po-aktualizacii-elementor-cache/).

## Plugins the admin doesn't offer

Two plugins in my overview couldn't be updated from the admin because the update is tied to a licence. One of them also had no active licence. A security plugin had reported critical vulnerabilities on both.

This is the group that is easiest to forget: it doesn't show up as a red number, nobody updates it, and it carries the most risk. The procedure:

1. Find out whether the plugin is needed. If not, deactivate and remove it.
2. If it is, sort out the licence or download the current version from the author.
3. Only then add it to the "with a test" group.

If a site has already been compromised, see [Japanese SEO Spam on WordPress: How to Spot and Clean It](/en/blog/japonsky-seo-spam-wordpress/).

## What I write down after each update

A one-line record: date, what was updated from which version to which, the test result, what was postponed and until when. When something breaks a month later, I know right away what changed.

## When not to do it yourself

If the site is a store with payments, if you have no staging or no backup you have ever tried to restore, or if the list contains licences you can't sort out, it pays to hand it over. I bill €30 per hour and you get an estimate up front. With regular maintenance, updates and the checks after them are part of the work; more in [WordPress Maintenance Cost: Monthly Prices and What to Expect](/en/blog/sprava-wordpress-webu-cena/). If something has already broken, see [WordPress Site Repair: What to Do When It Breaks and What It Costs](/en/blog/oprava-wordpress-webu-postup-cena/).

## Want me to go through it for you?

Tell me what kind of store you have and which plugins you use. An update overview is read-only, with no changes to the site, and you get the result as a list with a recommendation for each item. An overview of services is on the [Services](/en/services/) page.

## Sources

- [WooCommerce: How to update WooCommerce](https://woocommerce.com/document/how-to-update-woocommerce/)
- [WooCommerce: Testing updates using a staging environment](https://woocommerce.com/document/testing-updates-using-a-staging-environment/)
- [WooCommerce: Fixing outdated WooCommerce templates](https://woocommerce.com/document/fix-outdated-templates-woocommerce/)
- [WooCommerce Developer Docs: Classic theme development handbook](https://developer.woocommerce.com/docs/theming/theme-development/classic-theme-developer-handbook/)
- [WooCommerce: Understanding the WooCommerce System Status Report](https://woocommerce.com/document/understanding-the-woocommerce-system-status-report/)
