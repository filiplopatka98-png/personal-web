---
title: "WordPress Site Repair: What to Do When It Breaks and What It Costs (2026)"
date: 2026-12-02
read: 6
tags: ["WordPress", "Website repair", "Maintenance"]
excerpt: "White screen, critical error or a site broken after an update. What to do first, how to get back into the admin and what WordPress site repair costs."
metaDescription: "WordPress site repair: what to do after a critical error or white screen, how to get back into the admin and what repair costs (from €30 per hour)."
featured: false
faq:
  - q: "What should I do first when WordPress shows a critical error?"
    a: "Check whether WordPress sent you a recovery mode email, and find out what changed last (an update, a new plugin). Before any fix, back up the files and the database and write down the exact error message."
  - q: "How do I get into the admin if I cannot log in?"
    a: "Using FTP or a file manager, rename wp-content/plugins to plugins.hold, which deactivates all plugins. Log in, rename the folder back and reactivate plugins one by one. Plugin settings are kept, but you have to reactivate each plugin manually."
  - q: "How much does WordPress repair cost?"
    a: "Routine repair is billed by the hour. Slovak providers list, for example, 50 EUR per hour; I charge 30 EUR per hour with an estimate up front. Cleaning a hacked site is a different service and costs considerably more, for example from 499 EUR at one provider."
  - q: "Can you repair a site you did not build?"
    a: "Yes. With someone else's site the first step is a backup and a diagnosis, so it is clear what is broken and how long the repair will take. The price is agreed after that."
  - q: "When is it not a repair but a hack?"
    a: "When the site redirects visitors elsewhere, unknown files or users appear, or spam is sent from it. Deactivating a plugin is not enough then: files and the database must be checked and every password changed."
---

A site that worked yesterday shows a white screen or a critical error today. It usually happens after a plugin update, a PHP version change or an edit somebody made last. The good news is that the site can often be brought back without losing data, as long as you stay calm and follow a sensible order. This is the order I use.

## The first 15 minutes: do not delete or reinstall anything

1. **Write down the exact error text** and the time it appeared. Take a screenshot.
2. **Find out what changed last.** A core, plugin or theme update, a PHP change at the host, a new plugin. The culprit is very often the last thing that changed.
3. **Check the admin email.** Since WordPress 5.2, a fatal error triggers an email with a secret recovery mode link. If the email from WordPress does not arrive or lands in spam, see [site emails going to spam: SPF, DKIM and DMARC](/en/blog/objednavkove-emaily-spam-spf-dkim-dmarc/).
4. **Back up the files and the database**, even though the site is broken. Every further step can make things worse, and the backup is your way back.
5. **Check whether the hosting is down.** If other sites on the same server do not respond either, the problem is not in WordPress.

## How to get back into the site

**Recovery mode.** On a fatal error WordPress emails the administrator a link. After you click it, the plugin or theme that causes the error is paused for you only, and you can log in. Other visitors still see the broken site. Recovery mode does not fix the error, it only opens the way into the admin so you can decide what to do next.

**Deactivating all plugins over FTP.** If no email arrives and you cannot log in, open the `wp-content` folder over FTP or the hosting file manager and rename `plugins` to `plugins.hold`. All plugins are deactivated. Log in, rename the folder back and reactivate plugins one by one until you find the culprit. Plugin settings are kept, but each plugin has to be reactivated manually. The official WordPress documentation describes the same method.

**Finding the cause in the log.** Add these lines to `wp-config.php` above the line "That's all, stop editing":

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
```

Errors are then written to `wp-content/debug.log` and visitors do not see them. The WordPress documentation warns that debugging belongs on a local or staging install. If you must enable it on a live site, keep error display off (`WP_DEBUG_DISPLAY` set to `false`), turn debugging off after the fix and delete the log.

**Restoring from a backup.** If the cause is not obvious and the site is critical for the business, the fastest route is often to restore the last working backup and repeat the updates step by step, one plugin at a time. That is why a backup before every update matters, which I cover in [WordPress Maintenance Cost: Monthly Prices and What to Expect](/en/blog/sprava-wordpress-webu-cena/).

## What I remember from practice

On one e-shop, a cache plugin made the site behave unpredictably. I deactivated the plugin over FTP and, instead of an improvement, a critical error appeared. In the next step I found that the server runs LiteSpeed, which has its own cache, and proposed replacing the plugin with a solution that works with it. I gave the client an estimate of 2 hours up front. A second problem on the same shop, a product that could not be added to the cart in more than one piece, had nothing to do with the cache. The cause was the stock setting on the product variation. That is why I start with a diagnosis and not with a blind fix: two things are often broken at once.

## When it is not a repair but a hack

If the site redirects visitors to other pages, there are users in the admin you do not recognize, or spam is sent from the site, deactivating a plugin is not enough. Files and the database must be checked, all passwords changed and the entry point found. It is a different service from fixing an error, and it is priced differently.

## How much does WordPress repair cost

- **Repair by the hour.** One Slovak provider lists 50 EUR per hour on its website (price list valid from 8 October 2026). I charge **30 EUR per hour and always give an estimate up front**.
- **Cleaning a hacked site.** Usually a fixed price after analysis, from 499 EUR at one provider.

When choosing, ask three things. Is a backup made before any work? Will you get an estimate of hours before work starts? Will you get a short note afterwards on what the cause was and what changed? Price matters, but it matters more that someone can explain what went wrong. If it keeps happening, you probably do not need another repair but regular maintenance with staged updates and testing.

## Want me to look at your site?

Tell me what happened and what changed last. The assessment is free and you get the price up front, before any work starts. You can see what I offer on the [Services](/en/services/) page. If your site is also slow, read [Page Speed and SEO](/en/blog/seo-rychlost-webu-poradie/) and [Choosing a Host](/en/blog/hostingy-sk-vykon/).
