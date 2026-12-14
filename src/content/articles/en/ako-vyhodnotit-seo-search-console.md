---
title: "How to Measure SEO: What to Watch in Search Console and What Is Just Noise (2026)"
date: 2026-12-14
read: 7
tags: ["SEO", "Search Console"]
excerpt: "Got an SEO report full of charts and cannot tell whether your site is improving? Look at five things in Search Console in the right order: indexing, impressions, queries, clicks and position."
metaDescription: "How to measure SEO in Google Search Console: indexing, impressions, queries, CTR and position. Real numbers from my own site and questions for an SEO agency."
featured: false
faq:
  - q: "How soon can you evaluate SEO?"
    a: "Not after a week. According to Google's documentation, indexing new content can take a few days and crawling a new site roughly a week. I do a first check after 14 days to see whether a change had any effect at all, and the real evaluation after 30 days. I then compare the same numbers again three months later."
  - q: "Why did my average position drop while impressions are growing?"
    a: "Average position is calculated across all queries your site appears for. When the site starts appearing for hundreds of new queries, mostly at weaker positions at first, the average gets worse even though the site as a whole is growing. Position makes sense for a single query or a single page, not for the whole site."
  - q: "Is Search Console enough, or do I also need Google Analytics?"
    a: "Search Console shows what happens before the click: impressions, queries, clicks and positions. It does not tell you what visitors do on your site or whether they sent an enquiry or an order. For that you need traffic and form tracking, or at least your own record of where enquiries came from."
  - q: "Is it bad if a site has many non-indexed pages?"
    a: "Not always. According to Google, 'not indexed' is not automatically an error: pages with noindex, redirects or duplicates are supposed to stay out of the index. What matters is that the pages you care about are indexed and that you know the reason for each of the others."
  - q: "What is a good CTR?"
    a: "There is no universal number, because CTR depends on position and query type. Compare queries at similar positions. If a query has 100 impressions at a position below 10 and no clicks, work on the title and meta description. At position 30 there is nothing to fix, because almost nobody sees the result."
---

You pay for SEO or do it yourself, and after a month you want to know whether it works. An agency report often shows a single number: positions, a "score" or a count of keywords. It does not say whether the change shows up in customers. For a first evaluation, free Google Search Console is enough. Here is the order in which I look at it, with numbers from my own site that look worse at first glance than they are.

## First: SEO is not evaluated after a week

According to [Google's documentation](https://support.google.com/webmasters/answer/7440203), new content can take a few days to be indexed, and a new site or page takes about a week to be crawled. The newest data in the performance report may also be preliminary and still change, which Search Console shows as a dotted line ([metric definitions](https://support.google.com/webmasters/answer/7576553)).

So always compare the same periods, for example the 28 days before a change and the 28 days after, and write the change down with its date.

## 1. Indexing: is the site in Google at all?

Under *Indexing → Pages* you see how many URLs are indexed and why the others are not. According to Google, "not indexed" is not automatically a problem: pages with noindex, redirects or duplicates belong there. The problem is when pages you care about are missing, or when you do not know the reason.

On 17 November, 19 pages of my site were indexed and 93 were not, 86 of them as "Discovered – currently not indexed". Google had found them but not crawled them yet. Today it is 127 indexed and 20 not indexed. Until the site is in the index, the other numbers are not worth worrying about.

## 2. Impressions: does the site show up?

An impression means your site appeared in search results. It is not a visitor yet, but it is the first sign that Google knows your pages and offers them. Impressions growing before clicks do is normal.

## 3. Queries: what do you show up for?

Under *Performance → Queries*, do not look at the count but at how well queries match what you sell. On my site over the last 28 days, the query with the most impressions was "wordpress maintenance cost" (196 impressions, position 30). It is in English, does not match my customers and brings me nothing. The query "seo optimalizacia cena" has 102 impressions at position 8.1 and belongs exactly to a service I offer.

The number of queries grew from 5 to 396. A month ago the site appeared almost only for my own name.

## 4. Clicks and CTR: where do visitors get lost?

CTR is clicks divided by impressions. On its own it says nothing, so read it together with position:

- **Position below 10, many impressions, no clicks:** the result is visible, but there is no reason to click it. Fix the title and meta description.
- **Position 30 or worse:** there is nothing to fix in the result text. Almost nobody sees the page, so the work is content, links and relevance.

My "seo optimalizacia cena" has 102 impressions at position 8.1 and 0 clicks. That is the query I am improving next, not the one at position 30.

## 5. Average position: the most misleading number

According to Google's documentation, this is the average position of your topmost result. In the chart it is calculated for the whole site. When a site gains hundreds of new queries at positions 20 to 50, the average drops even though the site is growing.

That is exactly what happened to me:

| Last 28 days | 17 Nov 2026 | 14 Dec 2026 |
|---|---|---|
| Indexed / not indexed pages | 19 / 93 | 127 / 20 |
| Impressions | 178 | 4.44 thousand |
| Clicks | 15 | 21 |
| Queries | 5 | 396 |
| CTR | 8.4% | 0.5% |
| Average position | 5.4 | 18.5 |

From a report saying "position worsened from 5.4 to 18.5" you could conclude SEO failed. The reality is the opposite: in November the site appeared almost only for my name, and today for hundreds of queries about services. But clicks only rose from 15 to 21. So the site is visible, yet brings few customers so far. That is an honest conclusion, not a success story.

## What is not a good measure

- **Number of keywords.** Without a match to a service and without clicks, it is a meaningless number.
- **An SEO "score" from a tool.** It describes the state of the site, not whether customers arrive.
- **One search you ran yourself.** You see one result, for yourself. Search Console uses data from real searches.
- **Position of the whole site.** Look at it for a specific query or page.

## Questions worth asking an agency

1. Can I get read-only access to Search Console? A screenshot from a report is not enough.
2. Which queries bring clicks and which only impressions?
3. How many pages are indexed and why are the others not?
4. What did you change and when? Let's compare the 28 days before and after.
5. How many enquiries by form or phone came from search? Search Console cannot answer that, it needs separate tracking.

Nobody can guarantee a position in Google, me included. What can be done honestly is to show what changed and what comes next. On my own site I write down the date and the starting numbers of a page for every change, and evaluate after 14 and 30 days.

## Want to go through it with someone?

If you want to know which stage your site is at, it starts with checking indexing and queries. What a proper audit looks like is described in [SEO audit: what it includes and what it costs](/en/blog/seo-audit-co-obsahuje-cena/), the basic process is in [SEO optimisation: a step-by-step guide](/en/blog/seo-optimalizacia-webu-navod/), and how the price is built up is in [SEO optimisation cost](/en/blog/kolko-stoji-seo-optimalizacia/). My audit of a small site (up to about 10 pages) starts at €99, and fixes afterwards are billed by the hour, €30/h with an estimate up front. The offer is on the [services page](/en/services/).
