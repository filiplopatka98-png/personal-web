---
title: "Japanese SEO Spam on WordPress: How to Spot and Clean It (2026)"
date: 2026-12-18
read: 7
tags: ["WordPress", "Security", "Website repair"]
excerpt: "Japanese pages show up in Google for your domain, your host reports overloaded PHP, and you see nothing wrong. How to recognise Japanese SEO spam, clean it and get it out of search."
metaDescription: "Japanese SEO spam on WordPress: how to spot it, clean it step by step, get it out of Google and stop it returning. From real practice, estimate up front."
featured: false
faq:
  - q: "How do I know I have Japanese SEO spam?"
    a: "Search Google for site:yourdomain.com and look for pages you never created, especially with Japanese text. Also check Search Console: new unknown URLs, a jump in crawling and unknown owners in the settings. Unexplained PHP overload at your host is another warning sign."
  - q: "Is deleting the spam enough to make the site clean?"
    a: "No. The spam is only the result. The attacker usually leaves a backdoor in the files, so the spam returns. Reinstall WordPress core, check wp-content, .htaccess, the database and the users, and change all passwords and keys."
  - q: "How long until the spam URLs disappear from Google?"
    a: "Google's documentation gives no fixed time. A URL that returns 404 or 410 is dropped from the index gradually as Google recrawls it. The Removals tool in Search Console hides it only temporarily, for about six months."
  - q: "Should injected URLs return 404 or 410?"
    a: "For Google it makes no difference. It treats all 4xx errors except 429 the same way. 410 says the page is gone on purpose, so I use it for spam URLs."
  - q: "How much does cleaning a hacked site cost?"
    a: "The scope can only be estimated after inspecting the files and the database. I charge €30 per hour and you get an estimate up front, before any work starts."
---

Your site works, but your host tells you PHP is at 100% and the page returns a 503 error. Or someone sends you a screenshot of Google results where your domain shows Japanese text and offers of fake brand-name goods. That is Japanese SEO spam. You often do not notice it on the site itself, because it was not hacked for your visitors but for your domain's standing in Google.

## What it is

Google describes it on its official blog as the "Japanese keywords hack": new pages with Japanese text appear on the hacked site in randomly generated directories. The pages are monetised through affiliate links to stores selling fake brand-name merchandise, and they show up in search. Google adds that sometimes the attackers' accounts get added to Search Console as owners.

The goal is not to destroy your site. The goal is to use the trust your domain has and push spam into search results.

## How to spot it

1. **Google: `site:yourdomain.com`.** It lists the pages Google knows on the domain. If you see addresses you never created, or Japanese titles, you have it.
2. **Search Console.** Unknown URLs appear in Pages and the number of requests in Crawl stats can jump. Also check Settings > Users and permissions for an owner you do not know.
3. **Hosting.** Unexplained high PHP usage or 503 errors. WordPress has to handle every injected URL and Googlebot crawls them in bulk.
4. **Changed files.** Foreign PHP files in the root or in `wp-content/uploads`, unknown administrators, a modified `index.php` or `.htaccess`.

## From practice: how it looked for one client

At the beginning of December, hosting support told me a client's e-shop had PHP at 100% and was returning 503. In one morning the logs showed about 2,000 requests for addresses like `/search-detail-*.shtml`, which the site never had. Google was crawling them in bulk and WordPress had to handle each one. The owner thought the site "worked" until it went down.

The origin was elsewhere than you would expect. The client had other domains on the same hosting account, under the same system user. One of them had had a backdoor since September. From that one, the attacker wrote backdoors to the main site during the night. The `index.php` file contained 13.8 kB of malicious code instead of a few lines, and the debug log `debug.log` had grown to 7.2 GB.

What I did that day:

- **Quarantine, not deletion.** I moved the malicious files to a separate directory and exported the database before cleaning.
- **I reinstalled WordPress core** and verified it with checksums. Foreign files in the root went to quarantine.
- **I restored `.htaccess`** and set 410 for the injected addresses.
- **I changed the salts in `wp-config.php`**, which logged everyone out.
- **I checked the other domains on the account.** I moved one with injected content to quarantine and verified another as clean.

One lesson from the whole incident: cleaning one site is not enough if another site on the same account stays infected. The attacker comes back through the other one.

## Cleanup step by step

The order follows the official WordPress.org guide "My site was hacked", extended with things from practice.

1. **Document and back up.** Write down what you see and since when, and back up the files and the database in their current, infected state. It is your reference if you break something.
2. **Check your own computer.** WordPress.org warns that attackers may have a trojan on your device that steals your FTP and administration logins.
3. **Tell your host.** On shared hosting more than one site may be affected, and the host can tell you more from its logs than you can see.
4. **Change all access.** FTP/SFTP, WordPress administration, the hosting panel and the database, for all users. Put new keys in `wp-config.php`, which also logs out anyone still signed in. Turn on two-factor authentication.
5. **Reinstall core.** WordPress.org recommends uploading the same version over FTP/SFTP and replacing `wp-admin` and `wp-includes`. With WP-CLI, `wp core download --force` does the same (`--skip-content` downloads WordPress without the default themes and plugins). `wp core verify-checksums` verifies the result: it compares the files with checksums from WordPress.org. With `--include-root` it also warns about non-WordPress items in the root.
6. **Check `wp-content`.** For plugins from WordPress.org run `wp plugin verify-checksums --all`. You cannot verify paid plugins and custom themes this way, so replace them with a clean copy from the vendor. In my experience, PHP files do not belong in `uploads`.
7. **Check `.htaccess` and the main files.** The WordPress.org guide names `.htaccess` as the one file you will definitely want to look at, and lists `index.php`, `header.php`, `footer.php` and `function.php`.
8. **Check users and the database.** Unknown administrators, posts you did not write, modified entries in the settings.
9. **Scan.** WordPress.org gives Quttera, GOTMLS, Wordfence and Sucuri as examples. A scan does not replace a manual check, but it helps find what you missed.
10. **Check the other sites on the same account** and change the passwords once more when everything is clean. For the database, also change its user and password and update `wp-config.php`.
11. **Update everything.** Core, plugins, themes and PHP.

## How to get the spam out of Google

A clean site does not mean a clean Google. Spam URLs stay in the index until Google crawls them again.

- **Injected URLs must return 404 or 410.** According to Google's documentation, all 4xx errors except 429 are treated the same: an already indexed URL that returns 4xx is removed from the index and its crawl frequency gradually decreases. Google gives no specific time. If a spam URL returns 200 with an empty page, Search Console may report it as a soft 404.
- **The Removals tool is temporary.** According to the Search Console help, it hides a URL from results for about six months but does not delete it. The permanent fix is 404 or 410.
- **Do not block them in `robots.txt`.** The Search Console help advises against using `robots.txt` for blocking.
- **Reconsideration.** Google's blog on fixing common hacks advises filing a reconsideration request once the site is clean. If Search Console reports a manual action or a security issue, deal with it in that report.

Expect weeks: in Pages, watch how the number of indexed and non-indexed URLs changes, and in `site:` whether foreign pages are disappearing.

## Why the spam comes back

Usually for one of three reasons. First, a backdoor stayed in a file you did not find. Second, another site on the same hosting account stayed infected. Third, the original hole, such as an outdated plugin or a leaked password, stayed open. That is why I check the site again a day or two after cleaning: new PHP files in the root, new unknown URLs in the logs and in Search Console.

## When not to do it yourself

If you have no access to the files and logs, if the spam returns after every cleanup, or if it is an e-shop with customer data, it pays to bring in someone who does this regularly. The scope can be estimated only after inspecting the files and the database. I charge €30 per hour and you get an estimate up front. For what repairs usually cost, see [WordPress Site Repair: What to Do When It Breaks and What It Costs](/en/blog/oprava-wordpress-webu-postup-cena/).

## Want me to look at your site?

Tell me what you see (addresses in Google, a message from your host, a warning in Search Console) and whether you have access to the hosting. The diagnosis is free and you get a price up front. The services are on the [Services](/en/services/) page. If you want your site under regular care, see [WordPress Maintenance Cost: Monthly Prices and What to Expect](/en/blog/sprava-wordpress-webu-cena/). A host that does not get overloaded by such an attack is discussed in [SK Hosting from a Performance Angle: The Real Numbers](/en/blog/hostingy-sk-vykon/). And how to track in Search Console whether things improve after cleanup is covered in [How to Measure SEO: What to Watch in Search Console and What Is Just Noise](/en/blog/ako-vyhodnotit-seo-search-console/).

## Sources

- [Google Search Central Blog: #NoHacked 3.0, Fixing common hack cases](https://developers.google.com/search/blog/2017/12/nohacked-30-fixing-common-hack-cases)
- [WordPress.org: FAQ My site was hacked](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)
- [WP-CLI: wp core verify-checksums](https://developer.wordpress.org/cli/commands/core/verify-checksums/)
- [WP-CLI: wp core download](https://developer.wordpress.org/cli/commands/core/download/)
- [WP-CLI: wp plugin verify-checksums](https://developer.wordpress.org/cli/commands/plugin/verify-checksums/)
- [Google Search Central: HTTP status codes and network errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)
- [Search Console Help: Removals](https://support.google.com/webmasters/answer/9689846)
