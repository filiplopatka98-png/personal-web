---
title: "Website Speed Optimisation Cost: What's Included and How to Judge an Offer"
date: 2026-12-04
read: 6
tags: ["Website speed", "Core Web Vitals", "Pricing"]
excerpt: "Speed optimisation in Slovakia costs anywhere from 49 EUR to several hundred. What drives the difference, what an offer should include and how to verify the site really got faster."
metaDescription: "How much does website speed optimisation cost: prices from 49 to 590 EUR, what an offer should include and why a PageSpeed score alone is not enough."
featured: false
faq:
  - q: "How much does website speed optimisation cost in Slovakia?"
    a: "Public price lists range from 49 EUR for an automated package to 190-400 EUR for basic optimisation and from 590 EUR for a whole site. Complex sites and online stores are priced after an audit. I start at 390 EUR and give the final price after measuring."
  - q: "Is a cheap 49 EUR speed-up enough?"
    a: "For a simple site with a light theme, caching, image optimisation and database cleanup may be enough. For a store or a site with heavy third-party scripts it usually is not, because the cause has to be found by measuring first. Ask whether the price includes measurement before and after."
  - q: "How do I know the site really got faster?"
    a: "Compare the same pages, with the same tool and in the same mode, before and after. Look at LCP, INP and CLS rather than the score alone, and at the real-user data Google collects over 28 days. A good provider hands you a report with numbers before and after."
  - q: "Is buying a cache plugin enough?"
    a: "Caching helps, but it is not a miracle. It does not fix heavy images, third-party scripts or slow hosting. On a host that has its own cache a plugin can even get in the way, so it is configured according to the server."
  - q: "Does speed optimisation guarantee 100 points in PageSpeed?"
    a: "That claim is a warning sign. The score comes from a lab measurement and for a store with a cart, checkout and marketing scripts it is often unrealistic. The goal is a good visitor experience, meaning green Core Web Vitals, not 100 points."
---

"We will speed up your site for 49 EUR." "Speed optimisation from 590 EUR." "Price after audit." Read a few offers and the differences are huge, and it is unclear what exactly you are paying for. Here is how the price is built, what an offer should contain and how to check after the work that the site really got faster, not just that a number changed in a tool.

## Why prices differ so much

On 4 December 2026 I looked at public price lists of Slovak providers and the range is wide:

| Type of offer | Price | What the price list says |
|---|---|---|
| Automated package | 49 to 149 EUR | caching, file and image optimisation, database cleanup, code error fixes (no mention of measurement before and after) |
| Basic optimisation | from 190 to 199 EUR | for example an audit, images and a report with scores before and after (according to one provider) |
| Full optimisation | from 399 to 590 EUR | for example every page template, server caching, scripts, fonts and technical SEO (according to one provider) |
| Complex site or store | after an audit | for example catalogue, filters, search, slow integrations, a move to faster hosting |

Prices also differ in whether VAT is included (some providers are not VAT payers), so check that. I do not name the providers because this is not a ranking. The scope matters more than the sum: **a cheap package does what can be done blindly**. A more expensive job starts with a diagnosis, because the cause of a slow site is often somewhere other than expected.

## What a good offer includes

1. **Measurement before the work.** Without baseline numbers you cannot prove anything improved.
2. **A list of the pages that are measured.** Not just the homepage. For a store: product detail, category and cart. For a company site: the homepage and the most important subpage. Every template behaves differently.
3. **A target in numbers.** For example LCP under 2.5 s, INP within 200 ms and CLS within 0.1. Google lists these "good" thresholds in its Core Web Vitals documentation, assessed at the 75th percentile of page loads.
4. **A report after the work** covering the same pages and measured the same way.
5. **An honest "what cannot be done".** Some things sit outside the code: hosting, third parties, the client's decision to keep a heavy slider. A good offer says so up front.

## A PageSpeed score is not the same as speed for a visitor

PageSpeed Insights shows two kinds of data and people often mix them up. The performance score comes **only from the lab measurement** (Lighthouse in a simulated environment), as Google's documentation states. Real-user data (the Chrome User Experience Report) is shown separately, covers the last 28 days and is not part of the score. The two can disagree.

In practice that means a score can be polished without improving the visitor experience, and the other way round. When judging an offer, ask which numbers it refers to. I write more about what speed means for search ranking in [Website speed and SEO](/en/blog/seo-rychlost-webu-poradie/), and about slow main content loading in the article on [LCP over 2.5 s](/en/blog/lcp-nad-2-5s-pricin/).

## What it looks like in practice

On a WooCommerce store selling organic cosmetics I repeated the measurements after every change. Before the work the product detail page scored 27 on mobile and the main content appeared after 18.3 s. After two weeks it is 83 points and 3.6 s, pages are 52 to 73 % lighter and the server responds in 120 to 250 ms. The theme was not changed and the site was not rewritten.

What that means for judging an offer:

- **The biggest gain did not come from images but from scripts.** The first measurement showed that on mobile the site was held back by JavaScript. I moved third-party scripts to load only after the first interaction and load libraries only where they are used. Anyone who starts and ends with image compression can miss the main problem.
- **Measuring after each step exposed two mistakes of mine.** One change broke the homepage after the cache was cleared, and I reverted it. The other dropped the product detail score to 56 and after the fix it was back at 83. Without measuring, both would have stayed hidden.
- **Two things could not be solved.** Hosting without an object cache keeps the cart slow after all the edits, and the client wanted to keep the homepage slider. Both are stated openly in the report.

The full process with numbers is in the [case study](/en/work/natur-life/).

## Warning signs in an offer

- **A promise of 100 points or first place on Google.** The score is not the goal, and ranking depends on far more than speed.
- **A price with no measurement and no list of pages.** There is no way to verify what was done.
- **Just installing a plugin.** A cache plugin rarely replaces a diagnosis and on some hosts with their own cache it causes problems.
- **No mention of what will not work out.** Every site has limits; if nobody mentions them, the offer is either dishonest or superficial.

## My price

Speed optimisation for a website or store starts **from 390 EUR**. The final sum is fixed and I give it after measuring, not blindly in advance. You get the result in numbers before and after. Before that you can have a **free website check**: I look at mobile speed and SEO and suggest the three fixes with the biggest impact. If advice is enough, an hour of consulting is 30 EUR. Everything is on the [Services and prices](/en/services/) page.

## Summary

Speed optimisation is not one service but a range, from an automated package to diagnosis and work on code and hosting. When comparing, do not look for the lowest sum but for an offer that measures before and after, names the pages, sets a target in numbers and says what cannot be done. After that, the price is only a side question.
