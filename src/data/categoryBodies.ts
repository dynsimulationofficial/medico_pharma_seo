// Per-category body copy for /products/<slug>.
//
// Replaces the single shared paragraph that used to render on every category
// page. That paragraph was identical across all of them apart from the
// category name, which is why all 36 pages normalised to one string and why
// twelve of them were never fetched by Google in 90 days.
//
// LAYOUT, second pass. The copy below is unchanged, word for word, from the
// approved draft -- it has only been redistributed. "lead" renders inside the
// green hero panel, which was designed around roughly one short paragraph and
// which hides its own overflow on desktop (the panel is a sticky, fixed-height
// pane with scrollbars suppressed). Everything else renders in the Supply
// notes section below the product list, under its own subheading, in ordinary
// page flow. All of it is server-rendered HTML with nothing behind a toggle.
//
// Headings are written from each category's own content; they are deliberately
// not a shared template across the 25.
//
// Reviewed and approved line by line: no efficacy, safety, dosage or treatment
// claims, no marketing superlatives, no originator brand names, and no
// assertion of authorised-distributor standing. Dosage forms and pack formats
// are read from products.json, not invented. Keep it that way when editing.

export interface CategoryNote {
  heading: string;
  paragraphs: string[];
}

export interface CategoryBody {
  /** Renders in the green hero panel. Keep this to one short paragraph. */
  lead: string[];
  /** Renders below the product list, each note under its own <h3>. */
  notes: CategoryNote[];
}

export const categoryBodies: Record<string, CategoryBody> = {
  "pharmaceutical-tablets": {
    lead: [
      "The broadest listing on the site: oral solid presentations spanning cardiovascular, central nervous system, anti-infective, hormonal and metabolic groups, supplied to wholesalers, hospital buyers and export partners.",
    ],
    notes: [
      {
        heading: "Strengths and release profiles",
        paragraphs: [
          "Several molecules appear here in more than one strength, and some in more than one release profile — immediate release alongside extended, sustained and prolonged-release presentations, plus dispersible tablets where a destination market asks for them. Because of that, an enquiry that names only a brand is usually the slowest to quote. Naming the molecule, the salt, the strength and the count per blister or bottle lets us come back with availability and a price rather than a clarifying question.",
        ],
      },
      {
        heading: "Manufacturing route and packing",
        paragraphs: [
          "Production runs through contract and third-party manufacturing arrangements with Indian facilities. Blister, strip and bottle packing are all available, and carton artwork can be developed under a buyer's own label where the volume supports a dedicated run.",
        ],
      },
      {
        heading: "Documentation prepared per destination",
        paragraphs: [
          "Documentation is prepared per destination rather than as a standard set. For most markets that means batch records and a certificate of analysis; several also ask for stability data on the specific pack, which is worth raising at enquiry stage rather than after a purchase order. Consignments are coordinated from Mumbai, and supply of prescription-category products is subject to the licences and registrations in force where the shipment lands. Listings here are informational rather than an offer of stock.",
        ],
      },
    ],
  },
  "pharmaceutical-capsules": {
    lead: [
      "Hard-shell and soft-gelatin capsule presentations, including extended-release capsules and fixed-combination products.",
    ],
    notes: [
      {
        heading: "Gelatin or hypromellose shells",
        paragraphs: [
          "The question that decides most capsule enquiries is the shell. Gelatin shells are bovine or porcine in origin, and that single fact governs whether a product can be sold at all in parts of the Gulf, in Israel, and to vegetarian and vegan buyers anywhere. Hypromellose shells avoid the issue but behave differently on the filling line and carry a different cost. Indian manufacturers run both, so the choice is open at the quotation stage — but settling it before a batch costs far less than re-formulating after one, and a buyer who does not raise it usually gets gelatin by default.",
        ],
      },
      {
        heading: "Fill, flow and release profile",
        paragraphs: [
          "Beyond that: fill weight, blend flowability for powder fills, and whether an extended-release profile is being matched to an existing product or developed fresh. Combination capsules add a compatibility question between the actives that is worth flagging early.",
        ],
      },
      {
        heading: "Manufacturing, packing and export",
        paragraphs: [
          "Contract, third-party and OEM manufacturing are all available, with blister or bottle packing and artwork under the buyer's own label. Export documentation is prepared to the destination's requirement. For prescription-category items, supply depends on the buyer's licence and the product's registration in the receiving market.",
        ],
      },
    ],
  },
  "pharmaceutical-injection": {
    lead: [
      "Injectables in vial and ampoule presentations, spanning small-molecule products, hormones and biologics — the widest handling range of any listing on the site.",
    ],
    notes: [
      {
        heading: "Temperature and the handover point",
        paragraphs: [
          "Temperature is what separates these products from everything else we supply. Some are ambient-stable, some need refrigeration, and the biologics need unbroken cold chain with a temperature log travelling alongside the consignment. That log is not a formality: in most destinations an excursion recorded in transit is grounds to refuse the delivery outright, and the loss sits with whoever owns the goods at that moment. Agreeing the handover point before dispatch matters more here than anywhere else in the catalogue.",
        ],
      },
      {
        heading: "Freight routing out of Mumbai",
        paragraphs: [
          "Air freight out of Mumbai is the normal route for the cold-chain items, with packaging qualified for the transit time rather than for the distance. Ambient products move by sea where volumes justify it.",
        ],
      },
      {
        heading: "Licensed buyers only",
        paragraphs: [
          "All injectables in this listing are prescription-category and move only to licensed buyers — hospitals, institutional purchasers and import agents holding the appropriate permissions in the destination market.",
          "An enquiry should carry the molecule, the strength, the presentation, the quantity, the destination and the storage capability at the receiving end. Availability is quoted per order; nothing in this group is held as general stock.",
        ],
      },
    ],
  },
  "anti-depressants-medicines": {
    lead: [
      "Oral solids in the central nervous system group — antidepressant, antipsychotic and mood-stabiliser molecules alongside related central nervous system products, listed mostly as tablets with one capsule presentation.",
    ],
    notes: [
      {
        heading: "Release profile and dissolution",
        paragraphs: [
          "Formulation work is the useful thing to know about here. A large share of this listing is sustained or prolonged-release rather than immediate release, and several items are dispersible. Modified-release manufacturing is not interchangeable between sites, so when a buyer is moving an existing product to a new supplier, the release profile and the dissolution specification are the first things to put in writing — not the molecule and strength alone.",
        ],
      },
      {
        heading: "Scheduling and import clearance",
        paragraphs: [
          "Every product in this group is prescription-category. Supply depends on the buyer holding the appropriate licence in the destination market and on the product being registered there, and in a number of markets molecules in this group carry additional scheduling or record-keeping requirements that sit on top of ordinary import clearance. Those rules vary by country and change; confirming them early avoids a consignment that cannot clear. Export from India adds its own paperwork for several of these molecules, which is handled at our end.",
        ],
      },
      {
        heading: "Manufacturing and private label",
        paragraphs: [
          "Contract and third-party manufacturing are both available through Indian facilities, with private-label packaging where volumes support it. The most useful enquiry carries the molecule, the strength, the release profile, the pack configuration and the destination market.",
        ],
      },
    ],
  },
  "skin-care-products": {
    lead: [
      "Two quite different kinds of supply sit in this listing, and they are worth separating at enquiry stage.",
    ],
    notes: [
      {
        heading: "The topical range and own-brand packs",
        paragraphs: [
          "The larger part is topical semi-solids — creams, ointments and a gel in tube packs, plus a foaming cleanser in a bottle. These are the most straightforward products on the site to put under a buyer's own brand. Fill size, tube material, cap style, carton and insert are all open, and Indian tube-filling lines will quote a dedicated run once the pack specification and volume are fixed. Where a formulation needs adjusting for a destination market, that is a development conversation rather than a stock enquiry, and the lead time reflects it.",
        ],
      },
      {
        heading: "Dermatology injectables",
        paragraphs: [
          "The smaller part is dermatology injectables, which share none of that flexibility. They are prescription-category products, move only to licensed buyers, and require cold-chain handling from dispatch through to delivery. They are also quoted per order rather than held.",
        ],
      },
      {
        heading: "Two routes to supply",
        paragraphs: [
          "For the topical range, an enquiry is most useful when it carries the fill size, the pack count and whether the artwork is yours or ours to develop. For the injectables, the destination country and the receiving entity's licence status determine whether an order can proceed at all.",
          "Manufacturing routes available: contract, third-party and OEM for the topical range; the injectables are supplied, not manufactured to order.",
        ],
      },
    ],
  },
  "pharmaceutical-medicines": {
    lead: [
      "A deliberately mixed listing. These are products that do not sit neatly in a single therapeutic group — an anticonvulsant, a macrolide, a growth hormone injection, a beta blocker, an anti-inflammatory and several others — held together by nothing more than that.",
    ],
    notes: [
      {
        heading: "Consolidating a mixed order",
        paragraphs: [
          "That makes it the least useful page to browse and one of the more useful ones to enquire against. Buyers consolidating a mixed order often need a handful of unrelated items in one shipment, and combining them into a single consignment from Mumbai costs less than running separate orders through separate suppliers. Where the items share a destination and a buyer licence, one set of export documents can cover the lot.",
        ],
      },
      {
        heading: "Quoted line by line",
        paragraphs: [
          "Because the group spans tablets, capsules and injectables, there is no single handling or packing answer. Each line is quoted on its own: form, strength, pack, and whether it needs temperature control.",
        ],
      },
      {
        heading: "Where another page fits better",
        paragraphs: [
          "If a product here fits a therapeutic category elsewhere on the site, that category page is the better starting point — this listing exists for the remainder. An enquiry naming the molecules and the destination will get a faster answer than one naming the page.",
        ],
      },
    ],
  },
  "pharmaceutical-ointment": {
    lead: [
      "Semi-solid topicals — ointments, gels and a brightening serum, supplied in tube and jar packs.",
    ],
    notes: [
      {
        heading: "Own-brand packs and pack specification",
        paragraphs: [
          "Semi-solids are the easiest category on the site to take on under a buyer's own brand, because almost everything about the finished pack is open. Fill weight, tube material and laminate, nozzle and cap, carton, insert and outer configuration are all specified by the buyer. Indian tube-filling lines will quote against a pack specification directly, and a dedicated run is practical at volumes well below what a tablet line would need.",
        ],
      },
      {
        heading: "Base selection and hot-climate stability",
        paragraphs: [
          "Base selection is the technical decision worth taking seriously. An ointment base, a cream base and a gel base behave differently in a hot climate, and a product that holds its consistency in a temperate market can separate or soften in a zone IV destination. Where a buyer is shipping into a hot and humid market, it is worth agreeing the base and the stability requirement before the first batch rather than discovering it from a returned consignment.",
        ],
      },
      {
        heading: "Regulatory status varies by market",
        paragraphs: [
          "Contract, third-party and OEM manufacturing are all available. Export documentation is prepared per destination, and regulatory status varies: some products in this group are cosmetic in one market and pharmaceutical in another, which changes both the licence needed and the claims permitted on the carton.",
        ],
      },
    ],
  },
  "antibiotic-medicines": {
    lead: [
      "Anti-infective oral solids — tablets, capsules and dispersible tablets across the macrolide, penicillin, cephalosporin and amphenicol classes.",
    ],
    notes: [
      {
        heading: "Tender and institutional documentation",
        paragraphs: [
          "Demand in this group tends to arrive as tenders and institutional orders rather than as single-pack enquiries, and the paperwork reflects that. Buyers at this volume generally ask for a certificate of analysis per batch, manufacturing and expiry dating against a required minimum shelf life, and in several destinations stability data generated under the climatic zone the consignment is going to.",
        ],
      },
      {
        heading: "Zone IVb stability data",
        paragraphs: [
          "That last point is worth drawing out, because it is where Indian manufacturing has a practical advantage. India sits in climatic zone IVb, the hot and very humid classification, so stability studies run here are generated under the most demanding of the four zones. Data produced for an Indian submission generally satisfies a buyer in zone III or IVa without a fresh study, which removes a step for African, South-East Asian and Gulf destinations in particular. Establishing the requirement before a run costs less than re-testing after one.",
        ],
      },
      {
        heading: "Packing and antimicrobial import rules",
        paragraphs: [
          "Dispersible presentations are included where institutional buyers ask for them, and both blister and bulk packing can be quoted. Antimicrobial supply is regulated separately from general pharmaceuticals in many markets, including restrictions on who may import and distribute, so the receiving entity's licence status is worth confirming at enquiry rather than at clearance.",
        ],
      },
    ],
  },
  "steroids-injections": {
    lead: [
      "Injectable and oral corticosteroid and anabolic products, including testosterone esters, human chorionic gonadotropin and somatropin, alongside oral prednisolone and prednisone.",
    ],
    notes: [
      {
        heading: "Controlled-substance status and export",
        paragraphs: [
          "This is the most tightly regulated listing on the site, and the regulation is the main thing to understand before enquiring. Anabolic agents are controlled substances in most destinations — scheduled in the United States, controlled in the United Kingdom, the European Union, Australia and elsewhere — and import is restricted to holders of specific authority. A general pharmaceutical import licence is usually not sufficient. Several of these molecules also sit on anti-doping prohibited lists, which brings separate obligations for buyers supplying sports or institutional settings.",
          "Export from India carries its own requirements for these products on top of whatever the destination demands. Both sides have to line up before anything ships.",
        ],
      },
      {
        heading: "Oil-based, aqueous and cold chain",
        paragraphs: [
          "Oil-based and aqueous injectables have different handling and different shelf lives; somatropin and chorionic gonadotropin need cold chain, the esters generally do not.",
        ],
      },
      {
        heading: "Who we can quote",
        paragraphs: [
          "We quote these only to buyers who can evidence the relevant permissions in the destination market. An enquiry that does not state the receiving entity and its licence status cannot be progressed, which is a function of the category rather than a preference.",
        ],
      },
    ],
  },
  "antimalarial-medicine": {
    lead: [
      "Chloroquine phosphate and quinine sulphate tablets, including a double-strength chloroquine presentation.",
    ],
    notes: [
      {
        heading: "Programme and tender channels",
        paragraphs: [
          "Antimalarials move almost entirely through programme and tender channels — ministries of health, donor-funded procurement, NGO supply chains and institutional buyers — rather than through retail distribution. That shapes everything about how an order is quoted. Volumes are large, pricing is per-thousand rather than per-pack, and the documentation requirements are set by the tender rather than by us.",
        ],
      },
      {
        heading: "Pack flexibility and dating",
        paragraphs: [
          "India is a long-standing source for this group, and the practical consequence for a buyer is pack flexibility: bulk blister, hospital packs and bottle presentations can all be run against the same tender, and shelf-life dating can be specified to the tender's minimum rather than taken as it comes. Zone IVb stability data generated in India covers most African and South-East Asian destinations without a fresh study.",
        ],
      },
      {
        heading: "Pre-qualification before a bid",
        paragraphs: [
          "Pre-qualification matters in this group more than in most. Where a tender requires WHO prequalification or a specific regulatory approval for the finished product, that is a question about the manufacturing site, and it needs asking before a bid rather than after an award.",
          "The most useful enquiry carries the tender document, or failing that the quantity, pack, dating requirement and destination.",
        ],
      },
    ],
  },
  "hiv-antiretroviral-medicine": {
    lead: [
      "Antiretroviral tablets, including tenofovir presentations and a bictegravir, emtricitabine and tenofovir alafenamide combination.",
    ],
    notes: [
      {
        heading: "Patent status settled per destination",
        paragraphs: [
          "India supplies a large share of the world's generic antiretrovirals, and that is the relevant context for anyone sourcing here: the manufacturing base, the regulatory familiarity and the tender experience all exist. What it does not mean is that any particular product is freely exportable to any destination. Patent status for antiretrovirals varies country by country, and a combination that can be supplied to one market may be protected in another. That question is settled per destination before a quotation, not after.",
        ],
      },
      {
        heading: "Programme procurement and prequalification",
        paragraphs: [
          "Supply in this group runs to institutional buyers, programme procurement and licensed importers. Donor-funded channels normally require the finished product to carry a specific approval or prequalification, which is a property of the manufacturing site and the product dossier rather than something a supplier can arrange around a tender deadline.",
        ],
      },
      {
        heading: "Fixed combinations",
        paragraphs: [
          "Fixed combinations carry their own considerations: bioequivalence data applies to the combination as a whole, not to its components, and substituting a component is a new product rather than a variation.",
          "An enquiry should state the molecules or the combination, the quantity, the destination, the receiving entity and whether the order is donor-funded or commercial.",
        ],
      },
    ],
  },
  "anti-cancer-medicine": {
    lead: [
      "A deliberately small listing: monoclonal antibody injectables, an oral immunosuppressant tablet and a topical immunomodulator cream, identified by molecule rather than by brand, which is how quotes in this group are written anyway.",
    ],
    notes: [
      {
        heading: "Cold chain and licensed buyers",
        paragraphs: [
          "Nothing here moves the way the rest of the catalogue does. Quantities are small, orders are specific, and supply runs to licensed institutional buyers, hospital pharmacies and import agents rather than to general distributors. The injectables require unbroken cold chain with temperature records accompanying the consignment, and a deviation in transit is normally enough to reject a delivery.",
        ],
      },
      {
        heading: "Import permits set the timeline",
        paragraphs: [
          "Import is controlled in most destinations and usually requires a product-specific permit, an import licence held by the receiving entity and, in some markets, documentation tied to a named institution. Those approvals sit with the buyer and take time. They are the pacing item on almost every order in this group — not availability, and not the quote.",
        ],
      },
      {
        heading: "Quoting against a permit already held",
        paragraphs: [
          "Working with an India-based supplier is useful here mainly at the documentation stage: we can quote against a permit already held and prepare export paperwork to match it, which shortens the gap between approval and dispatch. What we cannot do is shorten the approval itself.",
          "An enquiry is most useful when it states the molecule, the presentation, the quantity, the destination country, the receiving institution and what import documentation is already in place.",
        ],
      },
    ],
  },
  "antidiabetic-medicine": {
    lead: [
      "Oral and injectable products for metabolic management — semaglutide in both tablet and injection form, tirzepatide injection, and insulin lispro.",
    ],
    notes: [
      {
        heading: "Oral ambient, injectable cold chain",
        paragraphs: [
          "The split between oral and injectable is the practical dividing line. The tablets ship ambient and behave like any other oral solid. The injectables are cold-chain throughout: refrigerated storage at both ends, temperature logging in transit, and packaging qualified for the actual journey time out of Mumbai rather than for the distance on a map. Summer air freight into Gulf and African destinations is the case worth planning for, because ambient temperatures at the receiving airport can exceed what the packaging was validated against while the consignment sits on the apron.",
        ],
      },
      {
        heading: "Pen and cartridge approvals",
        paragraphs: [
          "Pen and cartridge presentations carry a second consideration: the device and the cartridge are regulated together in several markets, and a device approved in one destination is not automatically approved in another.",
        ],
      },
      {
        heading: "Licensed buyers and storage on arrival",
        paragraphs: [
          "All products in this listing are prescription-category and supplied to licensed buyers only — hospital pharmacies, institutional purchasers and importers holding the relevant permissions.",
          "Quantities in this group are quoted per order against confirmed cold-chain capability at the receiving end. An enquiry should state the molecule, the presentation, the quantity, the destination and the storage available on arrival.",
        ],
      },
    ],
  },
  "weight-loss-medicine": {
    lead: [
      "Injectable incretin products — tirzepatide and semaglutide — listed by molecule.",
    ],
    notes: [
      {
        heading: "Patent position and supply constraints",
        paragraphs: [
          "This is a small, specific listing and the constraints around it are tighter than the product count suggests. Both molecules are prescription-only in every market that permits them, both are subject to patent protection that varies considerably by country, and both have been in sustained global shortage, which affects availability and pricing in ways that no supplier controls.",
          "Patent position is the first thing to settle, before quantity or price. A product that can be supplied into one destination may be protected in another, and that question is resolved per market at enquiry rather than assumed.",
        ],
      },
      {
        heading: "Cold chain and pen presentations",
        paragraphs: [
          "Handling is cold chain end to end, with temperature records travelling with the consignment and packaging qualified for the transit time out of Mumbai. Pen presentations add device considerations, since in several markets the device and the drug are approved together rather than separately.",
        ],
      },
      {
        heading: "Evidenced import authority",
        paragraphs: [
          "Supply runs to licensed importers, hospital pharmacies and institutional buyers. We do not quote this group to general distributors or to buyers without evidenced import authority in the destination market.",
          "An enquiry should state the molecule, the presentation, the destination country and the import permissions already held.",
        ],
      },
    ],
  },
  "erectile-dysfunction-medicine": {
    lead: [
      "Oral tablets in this prescription category, including single-active and fixed-combination presentations.",
    ],
    notes: [
      {
        heading: "Legal status varies by destination",
        paragraphs: [
          "Legal status is the governing constraint and it varies more than buyers expect. These molecules are prescription-only in most markets, available over the counter in a few, and restricted or prohibited outright in others — several Gulf states among them. A consignment that clears one port can be seized at the next, and the difference is regulatory rather than logistical. Confirming the destination's position is the first step in any enquiry here, ahead of quantity and price.",
        ],
      },
      {
        heading: "Fixed combinations need their own submission",
        paragraphs: [
          "Fixed-combination products carry an additional layer. A combination approved in India is not automatically registrable elsewhere, and in markets where only the single actives are approved, the combination is a new product requiring its own submission rather than a variation of either component.",
        ],
      },
      {
        heading: "Finish, traceability and tamper-evident packing",
        paragraphs: [
          "Manufacturing runs through Indian contract and third-party arrangements, with blister packing and private-label artwork available at volume. Film coating and tablet embossing are specifiable where a buyer wants a distinct finished appearance.",
          "Counterfeiting is a known problem in this category, which makes batch traceability and tamper-evident packaging worth specifying rather than leaving to default. An enquiry should state the molecule, the strength, the pack configuration and the destination market.",
        ],
      },
    ],
  },
  "pain-relief-medicines": {
    lead: [
      "Analgesic and anti-inflammatory presentations in two forms — oral tablets, including a fixed-combination product, and topical gels in tube packs.",
    ],
    notes: [
      {
        heading: "Tablets and topical gels run differently",
        paragraphs: [
          "The two forms have almost nothing in common operationally, which is worth knowing before an enquiry. Tablets run on blister or strip lines and ship ambient at high volume. Topical gels are a filling operation: tube material, fill weight, nozzle, cap and carton are all buyer-specified, and the economics favour a dedicated run at much lower volumes than a tablet batch would need.",
        ],
      },
      {
        heading: "Fixed combinations and destination approval",
        paragraphs: [
          "Fixed-combination analgesics carry a regulatory wrinkle. Several combinations widely registered in India are not approved in European or North American markets, and a few have been withdrawn in specific countries. Checking the combination against the destination's approved list before quoting avoids a submission that cannot succeed.",
        ],
      },
      {
        heading: "Pack configuration and landed cost",
        paragraphs: [
          "Non-steroidal anti-inflammatory products are among the most price-sensitive lines in the catalogue, which makes pack configuration a real lever — strip count, bottle size and whether cartons are needed at all can move the landed cost more than the formulation does.",
          "Indian contract and third-party manufacturing cover both forms, with private-label artwork at volume. An enquiry should name the molecule or combination, the form, the pack and the destination.",
        ],
      },
    ],
  },
  "antiparasitic-medicine": {
    lead: [
      "Ivermectin tablet presentations, supplied to institutional, programme and distributor buyers.",
    ],
    notes: [
      {
        heading: "Campaign procurement and production slots",
        paragraphs: [
          "Antiparasitic supply tends to follow public health programmes rather than retail demand — mass drug administration campaigns, veterinary-adjacent human programmes and donor-funded procurement — and the buying pattern is accordingly lumpy. Large volumes against a campaign calendar, then nothing. Planning a production slot against a known campaign date is more useful here than quoting against open-ended availability.",
        ],
      },
      {
        heading: "Pack flexibility and tablet identification",
        paragraphs: [
          "India is a principal manufacturing source for this molecule, and the practical consequence is pack flexibility: blister, bulk and hospital packs can all be run against the same order, and tablets can be scored or embossed where a programme requires a specific identification.",
        ],
      },
      {
        heading: "Shelf life measured on arrival",
        paragraphs: [
          "Dating is the requirement that most often causes trouble. Campaign procurement frequently specifies a minimum remaining shelf life on arrival rather than at dispatch, which is a different calculation once sea freight and customs clearance are included. Agreeing it explicitly, in those terms, avoids a consignment being rejected for dating that would have been acceptable measured the other way.",
          "An enquiry is most useful with the quantity, the pack, the dating requirement measured on arrival, and the destination.",
        ],
      },
    ],
  },
  "pharmaceutical-syrup": {
    lead: [
      "Oral liquid presentations in bottle packs — a neurological supplement syrup and an appetite-related combination syrup.",
    ],
    notes: [
      {
        heading: "Flavour and sweetener are regional",
        paragraphs: [
          "Liquids are the most destination-sensitive form in the catalogue, and for reasons that have nothing to do with the active. Flavour preference is regional and strongly held: a syrup accepted in one market is often rejected in another on taste alone, and paediatric formulations are the least forgiving of all. Sweetener choice carries the same problem in a different form, since sugar-free presentations are expected in some markets and distrusted in others.",
        ],
      },
      {
        heading: "Preservative systems for hot climates",
        paragraphs: [
          "Preservative systems are the technical counterpart. A liquid shipped into a hot and humid destination needs a preservative system validated for that climate and for the in-use period after opening, which is a different study from the stability data covering an unopened bottle.",
        ],
      },
      {
        heading: "Bottle, closure and freight economics",
        paragraphs: [
          "Bottle material, closure type, whether a measuring cup or measuring device is included, and carton configuration are all buyer-specified. Indian liquid-filling lines will quote against a specification directly.",
          "Freight economics differ too: liquids are heavy and ship by sea in most cases, which lengthens the lead time and makes shelf-life dating at the point of arrival worth agreeing in advance. An enquiry should carry the flavour direction, the bottle size, the pack configuration and the destination.",
        ],
      },
    ],
  },
  "cardiovascular-medicine": {
    lead: [
      "Oral tablets for cardiovascular use — aspirin, labetalol, apixaban and amlodipine presentations.",
    ],
    notes: [
      {
        heading: "Chronic therapy and repeat scheduling",
        paragraphs: [
          "Cardiovascular products are chronic-therapy lines, and that single fact shapes the commercial terms more than the formulation does. Patients stay on them for years, so buyers order on repeating schedules rather than in one-off lots, and what matters is a production slot that can be relied on quarter after quarter. A supplier who can quote a schedule is more useful here than one quoting a single batch.",
        ],
      },
      {
        heading: "Pack counts follow prescription cycles",
        paragraphs: [
          "Pack configuration follows the same logic. Thirty-count and ninety-count presentations map to prescription cycles in most markets, and getting the count wrong means repackaging at the destination or a pharmacist dispensing loose.",
        ],
      },
      {
        heading: "Coating and batch-to-batch consistency",
        paragraphs: [
          "Two technical points worth raising early. Film coating on several of these molecules is functional rather than cosmetic, so a change of coating supplier is a formulation change and not a packaging one. And anticoagulants in this group carry narrower therapeutic margins than the rest of the catalogue, which makes batch-to-batch consistency and the dissolution specification worth writing into the order rather than leaving to the standard.",
          "Indian contract and third-party manufacturing cover this group, with blister and bottle packing and private-label artwork at volume. An enquiry should name the molecule, the strength, the pack count, the expected annual volume and the destination.",
        ],
      },
    ],
  },
  "pharmaceutical-cream": {
    lead: [
      "Cream-base topicals in tube packs — an antifungal cream and a scabicidal cream.",
    ],
    notes: [
      {
        heading: "The base matters as much as the active",
        paragraphs: [
          "A small listing, and one where the base matters as much as the active. Oil-in-water and water-in-oil bases feel entirely different on application, spread differently, and have different stability profiles in heat. Buyers moving a product between suppliers often specify the active and the strength and assume the rest follows; it does not, and the resulting cream can be rejected by distributors on texture alone even when it meets specification.",
        ],
      },
      {
        heading: "Aluminium, laminate or plastic tubes",
        paragraphs: [
          "Tube choice is the second decision. Aluminium, laminate and plastic tubes differ in barrier performance, in how they look on a shelf and in cost, and the right answer depends on the destination climate and the price point rather than on preference.",
        ],
      },
      {
        heading: "Hot-climate stability and dedicated runs",
        paragraphs: [
          "Where a cream is going into a hot and humid market, agreeing the base and the stability requirement before the first batch is the difference between a product that holds for its full shelf life and one that separates in a warehouse.",
          "Indian tube-filling lines quote against a pack specification directly, and dedicated runs are practical at modest volumes. Contract, third-party and OEM arrangements are all available, with artwork under the buyer's own label. An enquiry should carry the active, the base preference, the fill weight, the tube type and the destination.",
        ],
      },
    ],
  },
  "womens-health": {
    lead: [
      "A single combination tablet presentation, listed on its own rather than folded into a broader group.",
    ],
    notes: [
      {
        heading: "The ratio is the product",
        paragraphs: [
          "A one-product page is worth being straightforward about: this is an enquiry page rather than a range to browse. Combination hormonal products are among the more tightly regulated items in the catalogue, and the regulatory position rather than the manufacturing is what determines whether an order can proceed.",
          "Hormonal combinations are prescription-only in essentially every market and registered as specific combinations at specific ratios. The ratio is the product. A buyer seeking a different ratio of the same two actives is seeking a different product, with its own registration and its own bioequivalence data, not a variation on this one.",
        ],
      },
      {
        heading: "Where a submission replaces a shipment",
        paragraphs: [
          "Where the molecules are protected or the combination is unregistered in a destination, the route is a submission rather than a shipment, and that is a programme of work rather than an order.",
        ],
      },
      {
        heading: "Manufacturing and the wider capability",
        paragraphs: [
          "Manufacturing runs through Indian contract and third-party arrangements, with blister packing and private-label artwork where volumes support a dedicated run. Export paperwork is prepared against the destination's requirement.",
          "If what you need is a different hormonal combination rather than this one, an enquiry describing the actives and ratio is more useful than one naming this page — the manufacturing capability is broader than the listing.",
        ],
      },
    ],
  },
  "hair-loss-medicine": {
    lead: [
      "Topical scalp solutions — minoxidil presentations at two concentrations and a minoxidil with finasteride combination.",
    ],
    notes: [
      {
        heading: "The applicator is part of the product",
        paragraphs: [
          "Everything distinctive about this group is in the delivery rather than the active. Minoxidil is applied by the user over months, which makes the applicator a functional part of the product: a dropper gives measured application and suits a prescription positioning, a spray pump covers a wider area and suits retail, and buyers routinely want the same solution in both. Bottle size then follows the application interval, since a pack that does not last a convenient number of weeks gets abandoned.",
        ],
      },
      {
        heading: "Vehicle choice",
        paragraphs: [
          "The vehicle is the technical decision. Propylene glycol carries minoxidil well but is associated with scalp irritation; alcohol-reduced and glycol-free vehicles exist and behave differently in both absorption and shelf life. Where a buyer has a position on this, it needs stating at specification rather than assumed.",
        ],
      },
      {
        heading: "The finasteride combination",
        paragraphs: [
          "The finasteride combination sits differently from the plain solutions: it is prescription-category in most markets, carries specific labelling requirements around use by women, and is not registrable everywhere the plain solution is.",
          "Indian filling lines handle both the solutions and the combination, with buyer-specified bottles, applicators, cartons and artwork. An enquiry should state the concentration, the applicator, the bottle size and the destination.",
        ],
      },
    ],
  },
  "eye-care-medicine": {
    lead: [
      "A single ophthalmic presentation — bimatoprost eye drops in a dropper bottle.",
    ],
    notes: [
      {
        heading: "Sterile manufacture narrows the supplier field",
        paragraphs: [
          "Ophthalmics are a different manufacturing proposition from anything else on the site, and the difference is sterility. Eye drops are sterile products made on dedicated lines under conditions closer to injectable manufacture than to topical filling, and not every facility that makes creams or syrups can make them. That narrows the supplier field considerably and it is the first thing to establish when sourcing.",
        ],
      },
      {
        heading: "The container is part of the sterile system",
        paragraphs: [
          "The container is part of the sterile system rather than packaging around it. Dropper design governs drop volume, which governs how long a bottle lasts and therefore the pack economics. Preservative choice is the other half: multi-use bottles need a preservative system, preservative-free presentations need single-use containers or a valved bottle, and the two routes have different costs and different acceptability by market.",
        ],
      },
      {
        heading: "In-use shelf life and licensed supply",
        paragraphs: [
          "In-use shelf life after opening is specified separately from the unopened shelf life and is usually the shorter of the two. It belongs on the carton and in the submission, and buyers sometimes discover it late.",
          "This is prescription-category and supplied to licensed buyers. Indian sterile manufacturing is available on a contract basis. An enquiry should state the molecule, the concentration, the bottle and dropper specification, whether preservative-free is required, and the destination.",
        ],
      },
    ],
  },
  "anti-alcohol-drugs": {
    lead: [
      "A single product listing — acamprosate calcium tablets.",
      "Worth stating plainly what this page is: one molecule, listed on its own, with the manufacturing capability behind it being considerably broader than the listing suggests. If you are sourcing in this therapeutic area and need something adjacent, an enquiry describing the molecule is more useful than this page is.",
    ],
    notes: [
      {
        heading: "Enteric coating is a functional specification",
        paragraphs: [
          "Acamprosate itself has one characteristic that governs its manufacture: it is formulated as an enteric-coated tablet, because the coating is what determines where in the gut the tablet releases. Enteric coating is a functional specification, not a finish. A buyer transferring this product between suppliers needs the dissolution profile written into the order, in both acid and buffer stages, because a tablet that meets assay but fails the enteric test is a failed batch.",
        ],
      },
      {
        heading: "Pack size follows the therapy course",
        paragraphs: [
          "Pack size tends to follow a full therapy course rather than a monthly cycle, which makes the count worth confirming against the destination's prescribing practice rather than taking a default.",
        ],
      },
      {
        heading: "Licensed supply and private label",
        paragraphs: [
          "This is prescription-category and supply depends on the buyer's licence and the product's registration in the destination market. Indian contract and third-party manufacturing are available, with blister packing and private-label artwork at volume. An enquiry should carry the strength, the pack count, the dissolution requirement and the destination.",
        ],
      },
    ],
  },
  "nutraceuticals": {
    lead: [
      "Supplements rather than pharmaceuticals — a protein powder, a multivitamin capsule and a herbal extract capsule — and the route to market differs enough from the rest of the catalogue to be worth setting out.",
    ],
    notes: [
      {
        heading: "Private label and claim wording",
        paragraphs: [
          "These are the products most often taken on for private label and OEM. Formulation is open rather than fixed: blend composition, flavour system, sweetener choice, serving size and scoop, and whether the fill goes into jars, pouches or single-serve sachets. Label artwork, nutrition panel layout and claim wording are developed with the buyer, and claim wording in particular is governed by food-supplement rules in the destination country rather than by pharmaceutical regulation — the two are not interchangeable and a panel compliant in one market often is not in another.",
        ],
      },
      {
        heading: "FSSAI, not the drug regulator",
        paragraphs: [
          "Indian supplement manufacturing sits under FSSAI rather than the drug regulator, which is a different licence, a different audit and a different document set. It matters at export: a buyer expecting a pharmaceutical dossier for a supplement will be sent a free sale certificate and composition breakdown instead, and the two are not substitutes.",
        ],
      },
      {
        heading: "Minimum orders and lead times",
        paragraphs: [
          "Minimum order quantities here are set by the blend and the pack rather than by the molecule, so a short specification is usually enough for a workable indication: target composition or a reference product, pack format, fill weight, and the destination market. Lead times are shorter than for regulated products.",
        ],
      },
    ],
  },
};

export default categoryBodies;
