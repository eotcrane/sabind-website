SABIND VENTURES WEBSITE
=======================

Live at: https://eotcrane.github.io/sabind-website/
Source:  https://github.com/eotcrane/sabind-website (GitHub Pages, main branch)

Pages
-----
index.html        Home (main Jamshedpur landing page, with FAQ)
about.html        About us
products.html     Products (category filter)
industries.html   Industries
areas.html        Areas we serve (Jamshedpur localities + Jharkhand + Barbil/Joda)
service.html      Service and spares (AMC comparison, FAQ)
contact.html      Contact us (enquiry form, map)
*-jamshedpur.html 14 product pages, one per product, each targeting
                  "[product] in Jamshedpur" (specs, local uses, options, FAQ,
                  Product + FAQ schema). Linked from the catalogue, the home
                  page selector and the industry pages.
404.html          Not-found page
sitemap.xml       Submit this in Google Search Console
robots.txt        Allows all crawlers, points to the sitemap

css/style.css     All styles. Colours and fonts are set at the top.
js/main.js        Menu, crane animation, product selector, filter, form checks
fonts/            Big Shoulders Display and Hanken Grotesk (open licences included)
images/           Product line drawings, favicon, logo.png, og-image.png (share preview)

Product pages: the capacity, span and lift figures in the "At a glance"
tables are typical ranges for each product class. Check them against the
manufacturer's current catalogue and correct any that differ.

Local SEO built in
------------------
- Titles, H1s and descriptions target "crane / hoist / EOT crane in Jamshedpur"
  and the Adityapur, Gamharia and nearby searches.
- LocalBusiness schema (JSON-LD) on every page with Jamshedpur address region,
  service areas and the product catalogue; FAQPage schema on Home and Service;
  BreadcrumbList on every page.
- Canonical URLs, Open Graph share image, geo meta tags, sitemap, robots.
- One "Authorised dealer" credit in the footer; the manufacturer is otherwise
  referred to as "our OEM partner".

REPLACE THESE PLACEHOLDERS BEFORE ASKING GOOGLE TO INDEX
---------------------------------------------------------
Search every .html file for these and replace them (a find-and-replace across
the folder does it in one pass):

  +91 XXXXX XXXXX          display phone number (all pages)
  tel:+910000000000        click-to-call links
  +91-XXXXX-XXXXX          phone inside the JSON-LD schema
  91XXXXXXXXXX             WhatsApp number in the wa.me links (country code, no +)
  info@yourdomain.in       general email
  sales@yourdomain.in      sales email
  service@yourdomain.in    service email
  Office address line 1    street address (footer, contact page, schema)
  Office address line 2
  "Add Sabind's founding year..."   history line on about.html

contact.html: replace the map iframe's q=Jamshedpur,+Jharkhand with the office
address or Google Maps pin so the map shows the exact location.

Logo: the hook mark is a stand-in. Replace <svg class="brand-mark"> in each
header and footer, plus images/favicon.svg and images/logo.png.

THREE THINGS THAT WILL ACTUALLY MAKE IT RANK IN JAMSHEDPUR
----------------------------------------------------------
1. Own domain (e.g. sabindventures.in) pointed at this GitHub Pages site.
   A github.io address will not rank for local terms. Once bought, change
   BASE in the canonical/og/schema/sitemap URLs (one find-and-replace of
   "https://eotcrane.github.io/sabind-website/").
2. Google Business Profile for "Sabind Ventures Pvt. Ltd." at the Jamshedpur
   office, category "Crane dealer" / "Material handling equipment supplier",
   with the website link, photos and the same phone number as the site.
   Ask customers in Jamshedpur for reviews.
3. Google Search Console: verify the domain, submit sitemap.xml.

The enquiry form validates and shows a confirmation but does not send email
yet. Connect it to an email service, CRM or form backend before launch
(js/main.js, look for "UI only").
