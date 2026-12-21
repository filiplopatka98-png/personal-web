---
title: "Site Unstyled After an Update: Elementor and Cache (2026)"
date: 2026-12-21
read: 6
tags: ["WordPress", "Elementor", "Website repair"]
excerpt: "The site loads after an update but has no colours or layout. You, logged in as admin, don't see it, your visitors do. Why Elementor and caching cause it and how to fix it."
metaDescription: "Site unstyled after an update? Often Elementor deleted its CSS and the cache still links to the old files. How to spot it, fix it and prevent it."
featured: false
faq:
  - q: "Why is my site unstyled after an update when the admin looks fine?"
    a: "A common cause is that Elementor deleted its CSS files while a cache plugin keeps serving saved pages that still link to them. The browser gets a 404 and renders the page without styles. Logged-in users are usually not served the cache, so you often don't see it yourself."
  - q: "How do I check that CSS files are missing?"
    a: "Open the site in a private window, press F12, go to the Network tab and reload. Red rows with a 404 error and a path under uploads/elementor/css mean the page links to files that no longer exist."
  - q: "Is clicking Clear Files & Data in Elementor enough?"
    a: "Often yes, but only together with clearing the page cache. Elementor deletes the files and regenerates them, yet a cache plugin may keep serving old pages. Take a backup first, as Elementor's own documentation advises."
  - q: "What does the CSS Print Method setting do?"
    a: "In Elementor > Settings > Performance you can switch between External File and Internal Embedding. With Internal Embedding the CSS is printed inside the page and no longer depends on separate files. It is handy as a quick fix and for diagnosis, but pages get larger."
  - q: "Can this be prevented?"
    a: "Partly. After every CSS clear the page cache has to be cleared too, the site should be checked in a private window after each update, and automatic translation updates are worth considering turning off. The exact fix depends on the cache plugin. On one of my sites my own protection briefly caused missing styles until I changed it."
  - q: "How much does a fix like this cost?"
    a: "Diagnosis and repair are billed hourly at €30 per hour, with an estimate up front. With my regular site maintenance, checking the site after updates is part of the work."
---

You update your site and open it, and everything looks fine. Then a customer calls to say the page looks like plain text: no colours, no layout, the menu stacked in a list. The admin area is all green and the site responds. Uptime monitoring stays quiet because the page returns 200. Only the styles are missing.

## What actually happened

Elementor stores the look of each page in separate CSS files in `wp-content/uploads/elementor/css`. When it deletes them, it regenerates them the next time the page is shown. The trouble starts when you use a page cache. The cache keeps finished HTML pages, and those pages contain links to CSS files from the time when they still existed. A visitor gets the saved page, the browser asks for a file that is gone, and receives a 404. The page renders without styles.

You often don't see it yourself, because many cache plugins don't serve saved pages to logged-in users. Only anonymous visitors see it.

The same principle applies when CSS is combined into minified files: the cache then points to old combined files that the plugin has meanwhile deleted.

## How to spot it in two minutes

1. Open the site in a **private window** so you are not logged in.
2. Press **F12** and choose the **Network** tab. Reload the page.
3. Look at the red rows. A **404** on a file such as `.../uploads/elementor/css/post-123.css` (or on a minified file from the cache plugin's folder) is exactly this problem.

If you see no 404s and styles are still missing, the cause is elsewhere. Elementor's own documentation for "changes do not appear" also lists plugin conflicts, CDN and server-level caching.

## The fix, in this order

Take a backup before you touch anything. Elementor warns about this next to its file-clearing tool.

1. **Clear the page cache** in your cache plugin, and the minify cache too if the plugin has one. Without this step the next points won't help.
2. **Elementor > Tools > Clear Files & Data**, then Save Changes. Older versions called the button Regenerate CSS & Data. Since version 3.28 the same button is also in the admin bar on the front end under "Edit with Elementor", and clicking it there regenerates the files straight away.
3. **CDN.** If Cloudflare or another CDN sits in front of the site, clear its cache too. For Cloudflare, Elementor points to Caching > Configuration > Purge Everything.
4. **Emergency workaround:** Elementor > Settings > Performance > **CSS Print Method**, switch from External File to Internal Embedding (called Internal File in Elementor's documentation). The CSS is printed inside the page and doesn't depend on files. Pages get a little larger, so this is a way to get by, not a goal.
5. Check the site again in a private window.

## Why it keeps coming back

Elementor doesn't clear its CSS only when you ask. On my sites I have seen it in the log when page settings were saved, when Elementor tools were used, after plugin updates and during an automatic WordPress core update. Once, a single batch of plugin updates cleared the CSS five times within half an hour.

WordPress also updates itself. According to its documentation, minor core versions and translations have been auto-updated by default since version 3.7, and new installs from version 5.6 also auto-update major core versions. So a site can break in the evening when nobody is working on it.

## From practice: 11 of 14 pages without styles

During an October audit of Elementor sites I found one that was broken at that very moment. The cached pages (page cache in WP-Optimize) linked to minified CSS from 13 October that no longer existed. A scan showed 18 missing files and 11 broken pages out of 14, including the home page. After clearing the page cache and the minify cache, the number of missing files was zero. Another site with the same cache plugin was fine at that moment, so the problem is easy to miss until a CSS clear meets an old cache.

I built the long-term fix on the `elementor/core/files/clear_cache` action, which Elementor offers to developers. When Elementor deletes its CSS, a small plugin also clears the page cache, clears it again after a minute and turns off automatic translation updates. I deployed it on three sites and watched them with a scanner that checks whether every CSS file linked in the pages really exists. During the automatic core update on 28 October the plugin reacted on two sites and the scan found not a single missing item.

On a site running LiteSpeed with Autoptimize it backfired. Even after an adjustment, the protection left about a minute after every CSS clear when pages linked to files that didn't exist yet. LiteSpeed clears its cache only at the end of the request, so pages generated right after the clear were saved with links to missing files. I switched the protection off there. The site doesn't break without it, but a change of colours or fonts only shows after a manual cache purge. The lesson: a fix that clears the cache has to be verified by measuring on the specific site, uploading it is not enough.

## What to do after every update

- **Take a backup before updating.** Without it you have nothing to go back to.
- **Check in a private window afterwards.** Home page, contact page and, for a shop, a product and the cart. It takes two minutes.
- **Know which cache runs on the site** and how it is cleared. WP-Optimize, LiteSpeed and WP Super Cache each need a different procedure.
- **Don't rely on uptime monitoring.** A site without styles returns 200, so monitoring won't catch it. You have to check that the pages link to files that exist.

## When not to do it yourself

If the problem returns after every update, if there are several cache layers behind the site (plugin, server, CDN), or if it is a shop where an unstyled page means lost orders, it is worth fixing systematically. I charge €30 per hour and you get an estimate up front. If your site goes down completely after an update, with a white screen or a critical error, see [WordPress site repair: steps and price](/en/blog/oprava-wordpress-webu-postup-cena/).

## Want me to take a look?

Tell me which plugins and which cache you use and when the problem appeared. The diagnosis is free and you get a price up front. The services are on the [Services](/en/services/) page. If you don't want to check the site yourself after every update, see [WordPress maintenance cost: what the price should include](/en/blog/sprava-wordpress-webu-cena/). And if slowness is also caused by too many plugins, [how much website speed optimisation costs](/en/blog/zrychlenie-webu-cena-co-je-v-cene/) will help.

## Sources

- [Elementor: My changes do not appear online](https://elementor.com/help/changes-dont-appear-online)
- [Elementor: Clear Files & Data](https://elementor.com/help/regenerate-css-data)
- [Elementor Developers: Elementor 3.28 Developers Update](https://developers.elementor.com/elementor-3-28-developers-update/)
- [Elementor Developers: PHP Hooks](https://developers.elementor.com/docs/hooks/php/)
- [WordPress Developer Resources: auto_update_{$type}](https://developer.wordpress.org/reference/hooks/auto_update_type/)
- [WordPress Developer Resources: async_update_translation](https://developer.wordpress.org/reference/hooks/async_update_translation/)
