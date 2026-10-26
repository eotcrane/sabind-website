SABIND VENTURES WEBSITE (UI)
============================

How to open
-----------
Unzip the folder and double-click index.html. It opens in Chrome, Edge or
Firefox. No internet connection or installation is needed: fonts, drawings
and scripts are all inside this folder.

Folder structure
----------------
index.html          Home
about.html          About us
products.html       Products (with category filter)
industries.html     Industries
service.html        Service and spares
contact.html        Contact us (enquiry form)
css/style.css       All styles (colours and fonts are set at the top)
js/main.js          Menu, crane animation, product selector, filter, form checks
fonts/              Big Shoulders Display and Hanken Grotesk (open licence)
images/products/    Line drawings of every product (SVG)
images/favicon.svg  Browser tab icon

Replace these placeholders before going live
--------------------------------------------
Search all files for these and replace them with Sabind's real details:
  +91 XXXXX XXXXX          phone numbers (also tel:+910000000000 in links)
  info@yourdomain.in       general email
  sales@yourdomain.in      sales email
  service@yourdomain.in    service email
  Office address           office address (footer and contact page)
  "Add Sabind's founding year..."   history line on about.html

Logo: the hook-in-a-square mark is a stand-in. Replace the <svg class="brand-mark">
in each page header and footer with Sabind's real logo.

Before publishing
-----------------
1. The enquiry form checks the fields and shows a confirmation, but it does not
   send email yet. Connect it to your email service, CRM or website backend
   (js/main.js, look for "UI only").
2. Real photos can be added alongside the drawings later (images/ folder).

Colours
-------
White  #FFFFFF   page background
Black  #000000   text
Yellow #FFC20E   crane hook yellow, buttons and highlights
Steel  #5F666D   secondary text
