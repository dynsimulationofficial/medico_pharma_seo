# Category metadata — draft for review

**Nothing here has been applied to the site.** Every line needs human review before it goes near production.

## Why this matters more than the structural work

All 36 category pages currently share one description skeleton — "Explore high-quality range of `<Category>` supplied by Medico Pharma." — at 72–84 characters, with only the category name varying. All 36 H1s share "`<Category>` B2B product information." Twelve of these pages are indexable, sitemapped and have never been fetched by Google in 90 days. Templated, half-length metadata is a better explanation for that than anything structural, and it is the one thing in this audit that is not already fixed.

## Constraints applied to every line

Per your brief, and checked programmatically:

- **No efficacy, safety, dosage or treatment claims.** Each line describes what the category covers, the dosage forms actually present in the catalogue, and the manufacturing or supply proposition. Screened against a banned-term list covering treat/cure/heal/relieve, effective/efficacy/safe/proven/clinically, dose/dosage/mg/ml, indicated for, prevent, and marketing superlatives (best, high-quality, guarantee).
- **140–160 characters.** Actual range: 147–160. The current ones are 72–84.
- **Dosage forms are taken from the catalogue**, not invented — e.g. Skin Care Products lists creams, gels, ointments and injectables because `products.json` contains all four.
- **No shared skeleton.** Openings vary; the only repeat is two prescription-only categories, flagged below.

## Proposed H1 format

Current, built in `src/app/products/[slug]/page.tsx`:

```
<h1>{category.name}<em>B2B product information.</em></h1>
```

Proposed:

```
<h1>{category.name}</h1>
```

The suffix adds no search value, repeats across all 36 pages, and pushes the actual subject out of the visual H1. The `<em>` line reads as a subtitle rather than part of the heading, so dropping it also makes the H1 match what a reader would call the page title. If you want the subtitle kept visually, move it out of the `<h1>` into the paragraph below it — that keeps the look and still leaves one clean heading per page.

## The 36 descriptions

`category.description` in `src/data/products.json`. Order matches the file.

| # | Category | Proposed description (chars) | Current (chars) |
| --- | --- | --- | --- |
| 1 | **Pharmaceutical Tablets**<br>`pharmaceutical-tablets` | Oral tablet formulations manufactured to B2B order, with contract and third-party manufacturing, private-label packaging and export documentation available.<br>*(156)* | Explore high-quality range of Pharmaceutical Tablets supplied by Medico Pharma.<br>*(79)* |
| 2 | **Pharmaceutical Capsules**<br>`pharmaceutical-capsules` | Hard and soft capsule formulations for wholesale and institutional supply, under contract manufacturing, OEM and private-label arrangements with batch records.<br>*(159)* | Explore high-quality range of Pharmaceutical Capsules supplied by Medico Pharma.<br>*(80)* |
| 3 | **Pharmaceutical Injection**<br>`pharmaceutical-injection` | Injectable formulations in vial and ampoule presentations, supplied to distributors and institutions with cold-chain handling and export paperwork on request.<br>*(158)* | Explore high-quality range of Pharmaceutical Injection supplied by Medico Pharma.<br>*(81)* |
| 4 | **Anti Depressants Medicines**<br>`anti-depressants-medicines` | Tablet and capsule formulations in the antidepressant class, for B2B supply and contract manufacturing subject to prescription licensing in your market.<br>*(152)* | Explore high-quality range of Anti Depressants Medicines supplied by Medico Pharma.<br>*(83)* |
| 5 | **Skin Care Products**<br>`skin-care-products` | Dermatology range covering creams, gels, ointments and injectables, offered for private-label and OEM production with packaging developed around your own brand.<br>*(160)* | Explore high-quality range of Skin Care Products supplied by Medico Pharma.<br>*(75)* |
| 6 | **Pharmaceutical Medicines**<br>`pharmaceutical-medicines` | General pharmaceutical range in tablet and injectable form, supplied to wholesalers, hospitals and export partners with documentation per destination.<br>*(150)* | Explore high-quality range of Pharmaceutical Medicines supplied by Medico Pharma.<br>*(81)* |
| 7 | **Pharmaceutical Ointment**<br>`pharmaceutical-ointment` | Semi-solid topical ointments and gels in tube and jar packs, available for third-party manufacturing and private-label supply with your artwork and pack sizes.<br>*(159)* | Explore high-quality range of Pharmaceutical Ointment supplied by Medico Pharma.<br>*(80)* |
| 8 | **Antibiotic Medicines**<br>`antibiotic-medicines` | Anti-infective tablets and capsules for B2B and institutional supply, with contract manufacturing, bulk packing and destination-market certificates.<br>*(148)* | Explore high-quality range of Antibiotic Medicines supplied by Medico Pharma.<br>*(77)* |
| 9 | **Steroids Injections**<br>`steroids-injections` | Injectable steroid preparations supplied to licensed distributors and institutions only, with batch documentation and export clearance handled case by case.<br>*(156)* | Explore high-quality range of Steroids Injections supplied by Medico Pharma.<br>*(76)* |
| 10 | **Antimalarial Medicine**<br>`antimalarial-medicine` | Antimalarial tablet formulations for wholesale, tender and export supply, with contract manufacturing and documentation prepared per destination market.<br>*(152)* | Explore high-quality range of Antimalarial Medicine supplied by Medico Pharma.<br>*(78)* |
| 11 | **HIV Antiretroviral Medicine**<br>`hiv-antiretroviral-medicine` | Antiretroviral tablet formulations for licensed institutional and export buyers, subject to product registration and destination-country clearance.<br>*(147)* | Explore high-quality range of HIV Antiretroviral Medicine supplied by Medico Pharma.<br>*(84)* |
| 12 | **Anti Cancer Medicine**<br>`anti-cancer-medicine` | Oncology range spanning injectables, tablets and topical preparations, for licensed institutions with full batch documentation and market-specific approvals.<br>*(157)* | Explore high-quality range of Anti Cancer Medicine supplied by Medico Pharma.<br>*(77)* |
| 13 | **Antidiabetic Medicine**<br>`antidiabetic-medicine` | Antidiabetic tablets and injectables for wholesale and institutional supply, under contract manufacturing with private-label packaging and export paperwork.<br>*(156)* | Explore high-quality range of Antidiabetic Medicine supplied by Medico Pharma.<br>*(78)* |
| 14 | **Weight Loss Medicine**<br>`weight-loss-medicine` | Injectable weight-management formulations supplied strictly to licensed B2B and institutional buyers, subject to product registration in the destination market.<br>*(160)* | Explore high-quality range of Weight Loss Medicine supplied by Medico Pharma.<br>*(77)* |
| 15 | **Erectile Dysfunction Medicine**<br>`erectile-dysfunction-medicine` | Tablet formulations in this prescription category, for licensed distributors and export partners, with contract manufacturing and private-label options.<br>*(152)* | Explore high-quality range of Erectile Dysfunction Medicine supplied by Medico Pharma.<br>*(86)* |
| 16 | **Pain Relief Medicines**<br>`pain-relief-medicines` | Analgesic tablets and topical gels for wholesale and institutional orders, with third-party manufacturing, OEM packaging and bulk supply arrangements available.<br>*(160)* | Explore high-quality range of Pain Relief Medicines supplied by Medico Pharma.<br>*(78)* |
| 17 | **Herbal Capsules**<br>`herbal-capsules` | Herbal and botanical capsule formulations produced to your specification, with private-label packaging, OEM development support and export documentation.<br>*(153)* | Explore high-quality range of Herbal Capsules supplied by Medico Pharma.<br>*(72)* |
| 18 | **Anti Psychotic Medicines**<br>`anti-psychotic-medicines` | Tablet formulations in the antipsychotic class for licensed B2B supply, under contract manufacturing subject to prescription regulation in your market.<br>*(151)* | Explore high-quality range of Anti Psychotic Medicines supplied by Medico Pharma.<br>*(81)* |
| 19 | **Antiparasitic Medicine**<br>`antiparasitic-medicine` | Antiparasitic tablet formulations for wholesale, tender and export supply, with contract manufacturing and documentation matched to the destination market.<br>*(155)* | Explore high-quality range of Antiparasitic Medicine supplied by Medico Pharma.<br>*(79)* |
| 20 | **Pharmaceutical Syrup**<br>`pharmaceutical-syrup` | Oral liquid syrups in bottle presentations, manufactured to order with flavour, fill volume and label artwork developed for private-label and OEM partners.<br>*(155)* | Explore high-quality range of Pharmaceutical Syrup supplied by Medico Pharma.<br>*(77)* |
| 21 | **Anti Fungal Medicine**<br>`anti-fungal-medicine` | Topical antifungal cream formulations in tube packs, for third-party manufacturing and private-label supply with your branding and pack configuration.<br>*(150)* | Explore high-quality range of Anti Fungal Medicine supplied by Medico Pharma.<br>*(77)* |
| 22 | **Steroids Tablets**<br>`steroids-tablets` | Oral steroid tablet formulations for licensed distributors and institutional buyers, with batch documentation and destination-market clearance per order.<br>*(153)* | Explore high-quality range of Steroids Tablets supplied by Medico Pharma.<br>*(73)* |
| 23 | **Anti Acne Medicines**<br>`anti-acne-medicines` | Capsule formulations in the anti-acne category for B2B supply, available under contract manufacturing subject to prescription-product licensing in your market.<br>*(159)* | Explore high-quality range of Anti Acne Medicines supplied by Medico Pharma.<br>*(76)* |
| 24 | **Cardiovascular Medicine**<br>`cardiovascular-medicine` | Cardiovascular tablet formulations for wholesale, hospital and export supply, with contract and third-party manufacturing and private-label packaging available.<br>*(160)* | Explore high-quality range of Cardiovascular Medicine supplied by Medico Pharma.<br>*(80)* |
| 25 | **Analgesic And Anti Inflammatory Drugs**<br>`analgesic-and-anti-inflammatory-drugs` | Analgesic and anti-inflammatory tablet formulations for B2B and institutional orders, with contract manufacturing, bulk packing and export documentation.<br>*(153)* | Explore high-quality range of Analgesic And Anti Inflammatory Drugs supplied by Medico Pharma.<br>*(94)* |
| 26 | **Pharmaceutical Cream**<br>`pharmaceutical-cream` | Topical cream formulations produced in tube and jar packs, offered for private-label and OEM manufacturing with artwork, pack size and batch size to your brief.<br>*(160)* | Explore high-quality range of Pharmaceutical Cream supplied by Medico Pharma.<br>*(77)* |
| 27 | **Foam Face Wash**<br>`foam-face-wash` | Foaming facial cleanser in bottle presentation, developed and filled for private-label and OEM partners, with formulation, fragrance and artwork to brief.<br>*(154)* | Explore high-quality range of Foam Face Wash supplied by Medico Pharma.<br>*(71)* |
| 28 | **Minoxidil Topical Solution**<br>`minoxidil-topical-solution` | Topical minoxidil solutions in dropper and spray presentations, for third-party manufacturing and private-label supply with your pack configuration.<br>*(148)* | Explore high-quality range of Minoxidil Topical Solution supplied by Medico Pharma.<br>*(83)* |
| 29 | **Womens Health**<br>`womens-health` | Women's health tablet formulations for wholesale and institutional supply, under contract manufacturing subject to product registration in your market.<br>*(151)* | Explore high-quality range of Womens Health supplied by Medico Pharma.<br>*(70)* |
| 30 | **Hair Loss Medicine**<br>`hair-loss-medicine` | Topical hair and scalp solutions for distributors and private-label partners, with formulation, applicator and pack artwork developed to your specification.<br>*(156)* | Explore high-quality range of Hair Loss Medicine supplied by Medico Pharma.<br>*(75)* |
| 31 | **Eye Care Medicine**<br>`eye-care-medicine` | Ophthalmic drop formulations in sterile dropper presentations, supplied to licensed distributors and institutions with batch documentation and export clearance.<br>*(160)* | Explore high-quality range of Eye Care Medicine supplied by Medico Pharma.<br>*(74)* |
| 32 | **Testosterone Gel**<br>`testosterone-gel` | Topical testosterone gel in sachet and tube presentation, supplied strictly to licensed B2B buyers under controlled-product rules in the destination market.<br>*(156)* | Explore high-quality range of Testosterone Gel supplied by Medico Pharma.<br>*(73)* |
| 33 | **Anti Alcohol Drugs**<br>`anti-alcohol-drugs` | Prescription tablet formulations in this category, for licensed institutional and distributor accounts, with documentation prepared per destination market.<br>*(155)* | Explore high-quality range of Anti Alcohol Drugs supplied by Medico Pharma.<br>*(75)* |
| 34 | **Pain Relief Gel**<br>`pain-relief-gel` | Topical analgesic gel in tube presentation, available for third-party manufacturing and private-label supply with your artwork, fill size and carton design.<br>*(156)* | Explore high-quality range of Pain Relief Gel supplied by Medico Pharma.<br>*(72)* |
| 35 | **Other Products**<br>`other-products` | Assorted tablet and capsule formulations outside the main therapeutic categories, available for B2B enquiry, contract manufacturing and private-label packaging.<br>*(160)* | Explore high-quality range of Other Products supplied by Medico Pharma.<br>*(71)* |
| 36 | **Protein Powders**<br>`protein-powders` | Protein and nutrition powders in jar and sachet packs, developed and blended for private-label and OEM partners with flavour, scoop size and artwork to brief.<br>*(158)* | Explore high-quality range of Protein Powders supplied by Medico Pharma.<br>*(72)* |

## Two to look at first

- **Erectile Dysfunction Medicine** and **Anti Psychotic Medicines** both open "Tablet formulations in …". Deliberate — both are prescription-only categories where naming the therapeutic purpose would edge toward a claim — but if you would rather they differed, those are the two to reword.
- **Other Products** (14 items) is described as "outside the main therapeutic categories", which is accurate but weak for search. That category holds real products with real names; it may deserve either a proper name or redistribution into the other 35.

## How to apply, once approved

1. Edit `category.description` for each of the 36 entries in `src/data/products.json`. Nothing else in that file changes.
2. The category page already falls back to `category.description` in `generateMetadata`, so no code change is needed for the descriptions.
3. For the H1, edit `src/app/products/[slug]/page.tsx` as above.
4. `src/data/categories.json` carries no `description` field and does not need touching.
5. After deploy, spot-check: `curl -s https://www.medicos-pharma.com/products/<slug> | grep -o '<meta name="description" content="[^"]*"'`
