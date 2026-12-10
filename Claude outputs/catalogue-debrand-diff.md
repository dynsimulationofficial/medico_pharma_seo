# Catalogue data change — originator brand names and live duplicates

**Review only. Not applied.** Two changes in one pass: originator brand names replaced with molecule names, and the three live antibiotic duplicates removed.

## 1. Originator brand names → molecule names

40 rows across 10 categories. Scope is **originator/innovator brands only** — names owned by the company that originated the product. Indian generic-manufacturer brands are not touched; see section 4.

| Was | Now | Brand owned by |
| --- | --- | --- |
| 100mg Keytruda Pembrolizumab Injection | **Pembrolizumab 100mg Injection** | Merck / MSD |
| 400mg Darzalex Daratumumab Injection | **Daratumumab 400mg Injection** | Janssen / J&J |
| 1mg Siromine Sirolimus Tablets | **Sirolimus 1mg Tablets** | named by you |
| 5% w/w Imiquad Imiquimod Cream | **Imiquimod 5% w/w Cream** | named by you |
| 2.5mg Mounjaro Tirzepatide Injection | **Tirzepatide 2.5mg Injection** | Eli Lilly |
| 2.5mg Zepbound Tirzepatide Injection | **Tirzepatide 2.5mg Injection** | Eli Lilly |
| 0.25mg Ozempic Semaglutide Injection | **Semaglutide 0.25mg Injection** | Novo Nordisk |
| 0.25mg Wegovy Semaglutide Injection | **Semaglutide 0.25mg Injection** | Novo Nordisk |
| 14 Mg Rybelsus Semaglutide Tablets | **Semaglutide 14mg Tablets** | Novo Nordisk |
| 3 Mg Rybelsus Semaglutide Tablets | **Semaglutide 3mg Tablets** | Novo Nordisk |
| 7 Mg Rybelsus Semaglutide Tablets | **Semaglutide 7mg Tablets** | Novo Nordisk |
| 5mg Eliquis Apixaban Tablets | **Apixaban 5mg Tablets** | BMS / Pfizer |
| Biktarvy Bictegravir Emtricitabine Tenofovir Alafenamide Tablets | **Bictegravir Emtricitabine Tenofovir Alafenamide Tablets** | Gilead |
| 300mg Dupixent Dupilumab Injection | **Dupilumab 300mg Injection** | Sanofi / Regeneron |
| 150mg Skyrizi Risankizumab Injection | **Risankizumab 150mg Injection** | AbbVie |
| Humalog 100 Iu | **Insulin Lispro 100 IU Injection** | Eli Lilly |
| Retin A 0.1 | **Tretinoin 0.1%** | Janssen / J&J |
| Centrum For Men | **Multivitamin and Multimineral Tablets** | Haleon |
| Tenormin | **Atenolol Tablets** | AstraZeneca |
| Tenormin 50mg | **Atenolol 50mg Tablets** | AstraZeneca |
| Zithromax | **Azithromycin Tablets** | Pfizer |
| Progynova 2mg Tablets | **Estradiol Valerate 2mg Tablets** | Bayer |
| 15g Fucidin Sodium Fusidate Ointment BP | **Sodium Fusidate 15g Ointment BP** | LEO Pharma |
| Voveran Sr Tablet | **Diclofenac Sodium Sustained Release Tablet** | Novartis |
| Primobolan Depot | **Metenolone Enanthate Injection** | Schering (originator) |
| Anavar Oxandrolone Tablets | **Oxandrolone Tablets** | Searle (originator) |
| Danabol Tablet | **Metandienone Tablet** | grey-market name |

Only the `name` field changes. `slug`, `image` and `internalUrl` are untouched — see section 5.

## 2. De-branding exposed two duplicate products

Once the brands come off, these are the same molecule at the same strength:

| Brands | Molecule | Resolution |
| --- | --- | --- |
| Mounjaro / Zepbound | Tirzepatide 2.5mg Injection | IDs unified — `2861005202609` → `2861005202602` |
| Ozempic / Wegovy | Semaglutide 0.25mg Injection | IDs unified — `2861005202610` → `2861005202603` |

Same treatment as the ketoconazole fix: one product, one ID, cross-listed into every category it belongs to. Rows that became identical within a category were then collapsed.

| Category | Rows before | Rows after |
| --- | --- | --- |
| `pharmaceutical-injection` | 15 | 13 |
| `weight-loss-medicine` | 3 | 2 |

`weight-loss-medicine` keeps one tirzepatide and one semaglutide injection rather than three listings of two molecules.

## 3. The three live antibiotic duplicates

| Removed | Kept | Why |
| --- | --- | --- |
| `2859108413231` — Azee 250mg Tablets | **`2853355425073`** — 250 Mg Azee Azithromycin Tablets | keep 2853355425073 — names the molecule; the other arrived from other-products and does not |
| `2859108413242` — Amoxicillin Trihydrate 500mg Capsules | **`2852361503190`** — 500mg Amoxicillin Trihydrate Capsules IP | keep 2852361503190 — cites the pharmacopoeial standard (IP); the other arrived from other-products |
| `2852361503189` — 250mg Paraxin Chloramphenicol Capsule | **`2852361503188`** — 250mg Paraxin Chloramphenicol Capsule | identical names, pre-existing duplicate. Keep the lower ID 2852361503188 arbitrarily |

`antibiotic-medicines`: 9 rows → 6. Two of the removed three arrived from the `other-products` dissolution; the Paraxin pair predates it.

## 4. Not changed — the generic-brand question is yours

Around 90 listings carry Indian generic-manufacturer brand names: Azee and Azicip (Cipla), Qutipin (Torrent), Omnacortil (Macleods), Zerodol (Ipca), Volini, Tugain, Sotret, Lariago, Ivermectol, Crisanta, Cernos, Tretiva, Metolar, and many more.

These are a different case from the originator set. They are the brands of companies that make generics, which is the trade this catalogue sits in, and naming them does not imply an appointment from an innovator. I have left them alone because your instruction was specific to originator brands.

That said, the same logic applies in weaker form: listing another manufacturer's brand implies a supply relationship with that manufacturer. If you want them converted to molecule names too, it is the same mechanical change and I can produce it as a second diff. I would not do it without you asking, because it would strip recognisable names a buyer may be searching for.

## 5. One thing this change does not reach

Brand names also appear in image file paths, which are visible in page source and in the image URL:

```
/images/products/anti-cancer-medicine/100mg-keytruda-pembrolizumab-injection.jpg
/images/products/antidiabetic-medicine/25mg-mounjaro-tirzepatide-injection.jpg
/images/products/weight-loss-medicine/025mg-wegovy-semaglutide-injection.jpg
```

Renaming the `slug` would change `internalUrl` and break the link to the image file, which is why only `name` changed. A complete de-branding needs the image files renamed on disk as well. I can prepare that list, but the files have to be moved on your side.

## Net effect

| | Before | After |
| --- | --- | --- |
| Product rows | 189 | 183 |
| Categories | 25 | 25 |
| Originator brand names in listings | 27 distinct | 0 |
| Same name twice in one category | 3 cases | none |
