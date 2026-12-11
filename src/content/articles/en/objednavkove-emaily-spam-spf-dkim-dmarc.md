---
title: "Website and Shop Emails Going to Spam: SPF, DKIM and DMARC Step by Step (2026)"
date: 2026-12-11
read: 8
tags: ["WordPress", "WooCommerce", "Email"]
excerpt: "Order confirmations or contact-form messages landing in spam? First check whether the email left at all, then set up SMTP, SPF, DKIM and DMARC and verify the result in the header."
metaDescription: "WordPress and WooCommerce emails going to spam? Steps with SMTP, SPF, DKIM and DMARC, example records for Google Workspace and how to check the email header."
featured: false
faq:
  - q: "Why do WooCommerce emails go to spam?"
    a: "Most often because WordPress sends them through the PHP mail() function from an address like wordpress@yourdomain.com, and the domain has no proper SPF and DKIM. The receiving server cannot verify that the message really comes from your store."
  - q: "Is installing an SMTP plugin enough?"
    a: "Often not. An SMTP plugin decides which server the email leaves through. For receiving servers to trust it, the domain's DNS must also have SPF (who may send) and DKIM (a message signature). I first check the plugin's log and only then the DNS."
  - q: "Which SPF record should I use?"
    a: "The one that matches what you actually send through. For Google Workspace, its documentation gives v=spf1 include:_spf.google.com ~all. If you send through another provider or your host, copy the value from their settings. A domain may have only one SPF record."
  - q: "Do I need DMARC if I do not send bulk email?"
    a: "Google requires it from senders of more than 5,000 messages a day to Gmail. A small store does not have to, but I recommend setting it up with policy none: it blocks nothing, and the reports show who sends mail on behalf of your domain."
  - q: "How do I know it works?"
    a: "Send a test order to a Gmail address, open the message with Show original and check that SPF, DKIM and DMARC all say PASS. You can also check the score with mail-tester.com, which the WooCommerce documentation recommends."
---

A customer places an order and the confirmation never arrives. Or it arrives, but only after they check the Spam folder. For a shop this is worse than it looks: the customer thinks the order failed and writes, calls or orders again. Company websites have the same problem when a contact-form message lands in the owner's spam.

Here is the procedure I use when I launch websites. It goes from the simplest check to the technical DNS records.

## First, find out whether the email left at all

Do not start in DNS. The first question is whether WordPress actually sent the email. The `wp_mail()` function returns `true` as soon as sending did not fail on the WordPress side. According to the [WordPress documentation](https://developer.wordpress.org/reference/functions/wp_mail/), that does not mean the email was delivered.

So you need a log of sent emails. An SMTP plugin provides one (I use FluentSMTP for clients, but others log too). Place a test order or request a password reset and look at the log:

- **The entry is missing or "Failed".** The problem is on the website or hosting side: wrong SMTP credentials, a blocked port, a sender mailbox that does not exist.
- **The entry says "Sent", but the email is in spam or never arrived.** WordPress did its job. The issue is how the receiving server judges the message, and that is what the steps below fix.

## Why WordPress sends mail "the wrong way"

According to the [wp_mail documentation](https://developer.wordpress.org/reference/functions/wp_mail/), WordPress builds the message with PHPMailer and by default sends it through PHP's `mail()` function. If you do not set another address, the sender is "WordPress" and the address is `wordpress@` plus the site's domain. The hosting server sends such a message without proving who you are.

To Gmail and other providers, that is a message from an unknown sender. For a shop that depends on order emails being delivered, it is not enough.

## Step 1: send from your own domain through SMTP

1. **Create a real mailbox on your domain**, for example `orders@yourdomain.com`.
2. **Set it in WooCommerce.** The sender address is in *WooCommerce → Settings → Emails*. The [WooCommerce documentation](https://woocommerce.com/document/email-faq/) recommends an address on the store's domain. According to it, Gmail or Yahoo addresses are likely to land in spam or be blocked.
3. **Install an SMTP plugin** and connect it to the same mailbox (your host's SMTP, Google Workspace or a transactional email service). The sender address in WooCommerce and in the plugin should match.
4. **Send a test email** from the plugin and check its log.

This makes the email leave in an orderly way, signed by a real server. You still have to prove it in DNS.

## Why this matters today

Since 1 February 2024, [Google's sender guidelines](https://support.google.com/a/answer/81126) apply to everyone who sends to Gmail addresses: every sending domain must have **SPF or DKIM**, the share of messages marked as spam should stay below 0.30% (Google recommends below 0.10%), and the From field must not impersonate a Gmail address. Senders of more than 5,000 messages a day to Gmail need **SPF and DKIM, plus DMARC**.

A small shop under 5,000 messages a day is not a "bulk sender". It still makes sense to have all three records. In its [email authentication guide](https://woocommerce.com/document/email-authentication), WooCommerce advises that if your host delivers the store's emails, you should confirm with the host that they are authenticated with SPF, DKIM and DMARC.

## Step 2: SPF, who may send for your domain

SPF is a TXT record in DNS that lists which servers may send mail for the domain. The value depends on **what you actually send through**. For Google Workspace, [its documentation](https://knowledge.workspace.google.com/admin/security/set-up-spf) gives this record:

```
v=spf1 include:_spf.google.com ~all
```

Google recommends the `~all` ending. According to the same page, a DNS change can take up to 48 hours to start working. If you send through another provider or your host, copy the value from their settings. Watch out for two traps, both from the [RFC 7208](https://www.rfc-editor.org/rfc/rfc7208.html) standard:

- **A domain may have only one SPF record.** With more than one, evaluation ends in an error (permerror). When you add another sender, extend the existing record instead of creating a second one.
- **At most 10 DNS lookups.** Every `include`, `a`, `mx` and similar counts. Going over the limit again gives permerror.

## Step 3: DKIM, a signature on the message

DKIM adds a digital signature to the message. You publish the public key in DNS and the sender signs every message with the private one. With Google Workspace the key is generated in the admin console. According to [Google's documentation](https://knowledge.workspace.google.com/admin/security/set-up-dkim), a 2048-bit key is recommended (use 1024-bit if your domain provider does not support it). The default selector is `google`, so the record is called `google._domainkey`, and it can take up to 48 hours to start working.

With other providers (hosting, an SMTP service) you get a ready record that you just copy into DNS. What matters is that the signature is made for **your domain**, not only for the provider's domain. Otherwise the domain alignment that DMARC checks will not pass.

## Step 4: DMARC, what to do when the check fails

DMARC is a TXT record at `_dmarc.yourdomain.com`. According to [Google's documentation](https://knowledge.workspace.google.com/admin/security/set-up-dmarc):

- a message passes DMARC if **SPF or DKIM** passes and the checked domain aligns with the domain in the From field;
- policy `p=none` does nothing and only collects reports; `quarantine` sends suspicious messages to spam; `reject` rejects them;
- the recommended start is `p=none`, watching the reports;
- SPF and DKIM come first; Google advises waiting 48 hours before adding DMARC.

A starting record can look like this:

```
v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com
```

The address after `rua=` is the mailbox that receives the aggregate reports. Google recommends a dedicated mailbox because there can be many. After a few weeks, once the reports show that your legitimate mail passes, you can tighten the policy.

## Step 5: check the result in the header

Now place a real order (or a password reset) to a Gmail address. In the message click **More → Show original** ([Gmail help](https://support.google.com/mail/answer/29436)). In the header look for the `SPF`, `DKIM` and `DMARC` results. You want **PASS** on all three, with your domain next to them.

Note that a message can pass SPF and DKIM and still fail DMARC if the authenticated domain does not align with the domain in the From field. So look at which domain sits next to each result. You can also check the score with [mail-tester.com](https://www.mail-tester.com), which the WooCommerce documentation recommends as well.

## From practice: SMTP worked, the email went to spam

When I launched one client website (not a shop, but website emails work the same way), I set up SMTP through Google and a test message went out, yet it landed in spam. A DNS check showed why: **the domain's SPF record did not include Google**, and DKIM was missing. Mail was leaving through a server the domain had never authorised. After I fixed SPF, messages started arriving in the inbox.

The lesson: "sent" and "arrived in the inbox" are decided in two different places. The plugin log tells you only the first.

## If everything says PASS and it is still spam

If the records are right, look at content and reputation: whether the sender address exists and receives mail, the subject and text of your emails, and the share of messages recipients mark as spam. Google recommends keeping it below 0.10% and never reaching 0.30% ([sender guidelines](https://support.google.com/a/answer/81126)). For problems on the hosting side, ask its support how authentication is set up. Hosting comparison is in the article [on Slovak hosting performance](/en/blog/hostingy-sk-vykon/).

## My offer

If you do not know why emails from your website or shop do not arrive, I will look at the log, the DNS and the header of a test message and send you an **estimate of the work up front**. My hourly rate is €30. Email setup is often handled as part of regular maintenance, which I describe in [WordPress Maintenance Cost: Monthly Prices and What to Expect](/en/blog/sprava-wordpress-webu-cena/). When the whole site is down, see the [WordPress repair procedure](/en/blog/oprava-wordpress-webu-postup-cena/). All prices are on the [Services and prices](/en/services/) page.

## Summary

First check in the log whether the email left. Then send from an address on your own domain through SMTP and set SPF, DKIM and DMARC in DNS (start DMARC with `p=none`). Always verify the result in the header of a real message, not only in settings. Records and time limits come from the Google, WordPress and WooCommerce documentation as of 11 December 2026; check the values for your own provider with them.
