---
title: "Form Says \"Sent\" but the Email Never Arrives: How to Catch Silent Failures"
date: 2026-12-31
read: 6
tags: ["WordPress", "Forms", "Site maintenance"]
excerpt: "The visitor sees a thank-you message and you see nothing. Why forms fail silently, where the message gets lost and how to build a stored copy, an alert and a regular test."
metaDescription: "Form says \"sent\" but no email arrives? Where the message gets lost, how to store submissions in the database, get a failure alert and test it."
featured: false
faq:
  - q: "Why does a form show a thank-you message even though the email never arrives?"
    a: "The thank-you message appears when the form has processed the submission on the site. The email is a further step: WordPress hands it to a server, that server passes it on, and finally the recipient's mailbox decides what to do with it. Any step can fail and the form may not know."
  - q: "Does Contact Form 7 store submitted messages?"
    a: "No. According to the Contact Form 7 documentation it doesn't store submitted messages itself, so they can be lost if mail fails. The Flamingo plugin by the same author saves them to the database."
  - q: "Does an Elementor form save submissions to the database?"
    a: "In Elementor Pro, yes. According to Elementor's documentation the Collect Submissions action is on by default and submissions appear in the admin under Elementor > Submissions. Check every form, because someone may have removed the action."
  - q: "Is setting up an SMTP plugin enough?"
    a: "SMTP hands the message to the sending server more reliably, but it doesn't protect against everything. The message can still land in the recipient's spam, and once the server has accepted it, WordPress knows nothing more about it. SMTP is one layer, not the whole solution."
  - q: "How often should I test a form?"
    a: "After every larger update of plugins or the theme, after any change to mail settings, and regularly in between, for example once a month. A test means filling in the form on the site as a visitor and checking that the message arrived where you expect."
  - q: "Is it fine to keep submitted data forever?"
    a: "No. Forms contain personal data, so keep it only as long as needed and set it to delete automatically. I use 30 days for the failure log."
---

A visitor fills in a form, clicks Send and sees "Thank you, we'll be in touch." You see nothing. Nobody gets in touch, nobody asks where the reply is. The first sign is that enquiries don't match your analytics.

This kind of failure is annoying because it is silent: nothing has crashed, the site is running, the form shows a thank-you message. I'll show where the message gets lost and how to build three layers so you find out while it is still an enquiry and not a missed job.

## Where the message gets lost

One message travels through more steps than it seems:

1. the form is submitted and the web server processes it (a firewall can block it here, it can time out or return a 500 error),
2. WordPress calls its email-sending function (WordPress has no mail server of its own and relies on your hosting or an external service),
3. the sending server accepts the message and passes it on,
4. the recipient's mailbox judges it: accepts it, sends it to spam or drops it.

WordPress can at least record a failure in steps 1 and 2. According to the WordPress developer documentation, the `wp_mail_failed` action fires after a PHPMailer exception is caught and receives an error object with the recipient, subject and content of the message. Step 4 WordPress can't see. If the message ends up in spam, the form and the sending both pretend everything is fine. I covered the authentication side (SPF, DKIM, DMARC) in [Emails From Your Website or Store Land in Spam: SPF, DKIM and DMARC Step by Step](/en/blog/objednavkove-emaily-spam-spf-dkim-dmarc/).

## Layer one: a copy in the database

The simplest insurance is to store every submission, so you can find it even without the email.

**Contact Form 7** doesn't store submitted messages, so they can be lost when mail fails. The CF7 documentation recommends the Flamingo plugin, which saves all messages to the database and lets you search them in the admin.
**Elementor Pro** has the Collect Submissions action, which according to its documentation is on by default. You'll find submissions in the admin under Elementor > Submissions. Check each form to make sure nobody removed it.

A copy in the database solves "the message got lost". It doesn't solve "I don't know that something got lost".

## Layer two: an alert on failure

For that you need something that catches the error and tells you by a different route than the mail itself. If SMTP goes down, an alert by email won't arrive either.

For one site with an Elementor form I wrote a small plugin that watches three kinds of failure:

the form's action failed on the server (email, webhook, CRM connection),
WordPress failed to send the email,
an error the server doesn't see: a timeout, a 500 response or a firewall block. A script in the browser catches this by noticing the error message under the form.

Each failure is logged together with the form data, so the message can be recovered and the person contacted. The alert goes to a chat webhook, with email as a fallback. Repeated errors from one form are merged so you don't get 50 alerts, and records are deleted after 30 days because they contain personal data.

You don't have to write this yourself. The idea is what matters: **the alert must not depend on the thing it watches**. If the form and the alert use the same mail account, one failure takes down both.

One exception is worth mentioning. A form embedded through a third-party service (for example a pop-up from a contact-collection tool) is invisible to WordPress. Turn on notifications in that service itself.

## Layer three: a regular test

No plugin replaces filling in the form on the site. After every larger update of plugins or the theme, after any mail change, and at least once a month: open the page in a private window, fill in the form and check that the message arrived in the inbox, that it isn't in spam and that it was also saved in the database. For updates, the approach in [WooCommerce Updates: What to Update Now and What to Test First](/en/blog/aktualizacie-woocommerce-co-hned-a-co-otestovat/) helps.

If you want to provoke a failure on purpose (for example by switching off mail sending), do it only on staging, never on the live site.

## What to choose

For a small business site two things are enough: **store submissions in the database** and **test the form once a month**. On a site where the form brings in orders, enquiries or bookings, an **alert on failure** is also worth it, because a single lost enquiry can cost more than the whole setup.

## When to hand it over

If you don't know where your messages get lost, or the form hasn't passed a test since the last update, I can go through it. I bill €30 per hour and you get an estimate up front. With regular site maintenance, checking the forms is part of the work; more in [WordPress Maintenance Cost: Monthly Prices and What to Expect](/en/blog/sprava-wordpress-webu-cena/).

## Want me to check your form?

Send me the site address and the type of form (Contact Form 7, Elementor or something else). I'll go through where submissions are stored and where alerts go, and you get a list with a recommendation. It is read-only, with no changes to the site. An overview of services is on the [Services](/en/services/) page.

## Sources

[WordPress Developer Resources: wp_mail_failed](https://developer.wordpress.org/reference/hooks/wp_mail_failed/)
[Contact Form 7: Save submitted messages with Flamingo](https://contactform7.com/save-submitted-messages-with-flamingo/)
[Flamingo (wordpress.org)](https://wordpress.org/plugins/flamingo/)
[Elementor: How to Save Form Submission Data](https://elementor.com/help/form-submissions/)
