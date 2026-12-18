# Vera Collection — static sample storefront

A responsive catalogue site with HTML, CSS, JavaScript and all 48 supplied WebP images. There are 19 product listings; alternate photographs of the same product are grouped in the detail gallery. No dependencies, database, login, payments, or build step.

## Preview on your computer
Extract the ZIP. Open index.html in a browser, or run:
```sh
python3 -m http.server 8000
```
from the extracted directory and open http://localhost:8000.

## GitHub and Vercel deployment
1. Create a GitHub repository (or use your existing one).
2. Upload the **contents** of the extracted directory, including the assets folder. Ensure index.html is at the repository root. Do not upload only the ZIP.
3. In Vercel, import the repository as a new project. Select **Other** as the framework preset. Leave the build command empty (enable its override if needed). The output directory is the root (./). No installation, environment variables or database are necessary.
4. Deploy, then open the generated Vercel URL to confirm the page and product photographs load.

Official Vercel guide: https://vercel.com/docs/builds/configure-a-build

## Edit products and branding
- products.js: product names, descriptions, categories and photo references.
- app.js: WhatsApp product enquiry message and number.
- index.html: static headings, contact details, category tiles, and shop details.
- styles.css: colours, responsive layouts and typography.
- assets/images/: all supplied product photos and original promotional flyer.

## Before publishing
- The first phone number, 0794 630 756, was confirmed for WhatsApp (+254 794 630 756). The second phone number is 0702 541 542.
- Product names are descriptive and should be checked by the owner. Confirm exact product titles, sizes, prices and stock before introducing prices or online sales. The website deliberately requests enquiries instead of displaying unverified values.
- Address is transcribed from the flyer. The map link is a general search, not a verified exact pin.
- Review image rights, business details and the contact numbers with the store owner before publishing.
- There is no cart or checkout; the site is an enquiry-based product catalogue.
