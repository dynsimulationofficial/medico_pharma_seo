import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Pharmaceutical Export Services from India",
  description:
    "Pharmaceutical export services from India for importers and distributors: how market tier decides your route, which certificates a registration needs, and which documents travel with the goods.",
  alternates: { canonical: "/services/export-services" },
};

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* ------------------------------------------------------------------ *
 * CONTENT NOTE — see the pillar page for the full rule.
 * This page explains the export framework: market tiers, registration
 * sequence, document types, Incoterms and logistics responsibility.
 * It deliberately states NO certification status, no named markets
 * served, no registration month-ranges, no MOQ, no Incoterms list, no
 * payment terms, no port, no shelf-life guarantee and no cold-chain
 * claim, because none of those has been evidenced. Each is described
 * as confirmed per enquiry, which is accurate. Add a figure only with
 * the document or the shipment record in hand.
 * ------------------------------------------------------------------ */

const trustStrip = [
  ["Who this is for", "Importers, distributors, wholesalers and institutional supply"],
  ["What decides your route", "Your market's regulatory tier"],
  ["Before the first shipment", "Product registration in your market"],
  ["Based in", "Mumbai, Maharashtra"],
] as const;

const jumpLinks = [
  ["Market tiers", "#markets"],
  ["Product registration", "#registration"],
  ["Export documentation", "#documents"],
  ["Commercial terms", "#terms"],
  ["Logistics and shipment", "#logistics"],
  ["The export process", "#process"],
  ["FAQs", "#faqs"],
  ["Request a quotation", "#enquiry"],
] as const;

const marketTiers = [
  [
    "Regulated",
    "USA, EU, UK, Japan, Australia, Canada",
    "Full dossier review, bioequivalence studies, and a pre-approval GMP inspection of the manufacturing site by the destination regulator before a single pack ships",
  ],
  [
    "Semi-regulated",
    "Gulf states, South Korea, Singapore, Brazil, South Africa",
    "Registration with the national authority — UAE MOHAP, Saudi SFDA, ANVISA, SAHPRA — with CDSCO WHO-GMP certification normally accepted as quality evidence",
  ],
  [
    "Emerging and rest of world",
    "Much of Africa, parts of Asia, Latin America, CIS",
    "WHO-GMP certification, a Certificate of Pharmaceutical Product and a Free Sale Certificate from CDSCO as the primary evidence of quality",
  ],
] as const;

const dossierContent = [
  "Certificate of Pharmaceutical Product (CoPP), in WHO format",
  "Free Sale Certificate",
  "WHO-GMP certificate for the manufacturing site",
  "Manufacturing licence copies",
  "Certificate of analysis",
  "Specifications and test methods",
  "Stability data",
  "Master formula record",
  "Packaging artwork and samples",
] as const;

const exportDocuments = [
  ["Drug export licence or export NOC", "CDSCO", "The product is authorised for export from India"],
  [
    "WHO-GMP certificate",
    "CDSCO or the state licensing authority",
    "GMP compliance of the named manufacturing site; normally required for tender and hospital supply",
  ],
  [
    "Certificate of Pharmaceutical Product (CoPP)",
    "CDSCO, in WHO format",
    "The product is authorised for manufacture and sale in India and made at the named site — the certificate your authority needs to register it",
  ],
  ["Free Sale Certificate", "CDSCO", "The product is freely sold in the Indian market without restriction"],
  [
    "Certificate of origin",
    "Pharmexcil or a chamber of commerce",
    "Origin of goods, for customs clearance and trade-agreement preference",
  ],
  ["Certificate of analysis", "The manufacturing unit's quality control, per batch", "Test results against the registered specification"],
  ["Material safety data sheet", "The manufacturing unit", "Handling, storage and transport safety data"],
  ["Batch manufacturing and packing records", "The manufacturing unit", "Full manufacturing traceability for the batch"],
  ["Commercial invoice", "Us", "Value, terms and description, for customs and your bank"],
  ["Packing list", "Us", "Pack configuration, quantities, weights, carton and pallet detail"],
  [
    "Bill of lading or airway bill",
    "The carrier or freight forwarder",
    "Title and transport contract — what your bank releases payment against",
  ],
  ["Insurance certificate", "The insurer", "Cargo cover, where the agreed Incoterm places it on our side"],
] as const;

const incoterms = [
  ["EXW", "The consignment is yours at the works.", "You arrange everything from collection onward."],
  [
    "FOB",
    "Delivered on board at the named port of loading.",
    "You book ocean freight and insurance, and carry risk from the ship's rail. Sea freight only.",
  ],
  ["CFR", "Ocean freight to your destination port is booked and paid on our side.", "Insurance remains yours. Sea freight only."],
  ["CIF", "As CFR, with cargo insurance added to the destination port.", "Sea freight only."],
  [
    "FCA, CPT, CIP",
    "The correct equivalents for air consignments under Incoterms 2020.",
    "FOB, CFR and CIF are maritime-only rules and should not be used for air freight.",
  ],
] as const;

const processStages = [
  [
    "01",
    "Enquiry and product list",
    "You send the destination country, the molecules or products, approximate quantity and registration status. We confirm whether that market can be supplied at all before anything else.",
  ],
  [
    "02",
    "Feasibility and market check",
    "We check the market tier, the registration route, the certification the destination authority requires against what the manufacturing unit holds, and product availability at your quantity.",
  ],
  [
    "03",
    "Quotation and terms",
    "A written offer with unit price, Incoterm, payment terms, minimum order, pack configuration and lead time. Quoted on more than one Incoterm where it helps you compare landed cost.",
  ],
  [
    "04",
    "Registration support and dossier",
    "The dossier content and certificates are compiled; you or your local agent file them with the authority. Skipped entirely where the product is already registered.",
  ],
  [
    "05",
    "Order confirmation",
    "Purchase order, artwork approval and the letter of credit or advance. Production is scheduled from this point, not before.",
  ],
  [
    "06",
    "Production and quality control",
    "Manufacture, in-process checks, finished-product testing and batch release against a certificate of analysis.",
  ],
  [
    "07",
    "Documentation and export packing",
    "Certificates issued and legalised where required, export packing and palletising, packing list and invoice prepared, pre-shipment inspection where your market requires one.",
  ],
  [
    "08",
    "Shipment and handover",
    "Goods to port, export clearance, documents released in the sequence your bank needs, and the vessel, container and sailing details to you.",
  ],
] as const;

const clientTypes = [
  [
    "National importers and distributors",
    "Full container loads on a repeat schedule",
    "Registration dossier support, and a supplier who will not undercut them in their own territory",
  ],
  ["Wholesalers and sub-distributors", "LCL to FCL", "Consistent availability and a competitive landed cost"],
  [
    "Hospital groups and institutional supply",
    "Scheduled contract volume",
    "CoPP, WHO-GMP certificate and batch documentation for compliance",
  ],
  ["Government and NGO tenders", "Large single consignments", "Tender-ready documentation to a fixed deadline"],
  ["Brand owners and marketing companies", "Range building, smaller per SKU", "Pack localisation, artwork and own-brand presentation"],
] as const;

const faqs = [
  [
    "Do I need to register the product before importing?",
    "Yes, in almost every market. Registration with your national authority must be complete before the first shipment, and most markets also require an import licence or permit per consignment even after registration is granted. This is the single thing first-time importers most often discover late, so we set the expectation before quoting rather than after. A supplier who tells you a container can sail next month, before registration exists, is either not exporting to your market or not telling you the whole picture.",
  ],
  [
    "How long does product registration take in my market?",
    "It depends on the tier and on how complete the dossier is at first submission. Emerging and rest-of-world markets are generally fastest; semi-regulated authorities take longer; regulated markets are measured in years from first filing because they require bioequivalence data and a pre-approval inspection of the site. Treat any figure quoted by anyone as an indicative range rather than a commitment — they move with the authority's workload. Tell us your destination country and we confirm the route in writing before quoting.",
  ],
  [
    "Which certificates does my authority need?",
    "Most semi-regulated and emerging-market authorities build a registration file on three: a WHO-GMP certificate for the manufacturing site, a Certificate of Pharmaceutical Product in WHO format, and a Free Sale Certificate, all issued through CDSCO. None of the three substitutes for another, and most authorities ask for at least two. The CoPP is product-specific and site-specific and carries a date, so it should be current for the registration you are actually filing rather than a copy of an older certificate.",
  ],
  [
    "Do you supply to regulated markets like the US and EU?",
    "Regulated markets require a full dossier review, bioequivalence data and a pre-approval GMP inspection of the manufacturing site by the destination regulator, typically measured in years from first filing. Tell us your destination country at enquiry stage and we will confirm in writing whether the route is open before you invest time in it — where the approval a market requires is not held, we say so at the enquiry rather than at month six.",
  ],
  [
    "What is the difference between CTD and ACTD?",
    "Format. CTD is the Common Technical Document, expected by regulated and most semi-regulated authorities. ACTD is the ASEAN variant used across much of Southeast Asia. In most markets only a locally registered entity can hold the registration, so the usual split is that the manufacturing, quality and regulatory content is compiled on our side and you or your local agent files it.",
  ],
  [
    "What is the minimum order quantity for export?",
    "It is set by dosage form and pack configuration, because a printed carton and a dedicated batch carry a fixed cost whatever the order size. Tablets and capsules sit lowest, injectables and ointments higher. The figure for your product is confirmed at quotation. If a first order sits below the minimum, tell us — a trial quantity can sometimes ride a scheduled batch.",
  ],
  [
    "Which Incoterms do you work on?",
    "Confirmed with your quotation, and we will quote on more than one term in the same offer so you can compare landed cost properly rather than comparing a unit price. One thing worth knowing whoever you buy from: FOB, CFR and CIF are maritime-only rules under Incoterms 2020. Air consignments are correctly quoted on FCA, CPT or CIP, and a supplier quoting FOB on an air shipment has made an error that will show up at your bank.",
  ],
  [
    "What payment terms apply to a first order?",
    "For a new international supply relationship the established norm is an irrevocable letter of credit at sight, or a part advance with the balance against shipping documents. Both protect each side equally. The terms for your order are confirmed in the quotation, and they usually move once a relationship has a shipment history behind it.",
  ],
  [
    "Who arranges the shipping and insurance?",
    "The Incoterm decides it, and it is worth being specific rather than saying the shipment is coordinated. Under FOB you book the vessel and the insurance and carry risk from the ship's rail. Under CFR the ocean freight to your destination port is booked on our side. Under CIF cargo insurance is added to that. Under EXW the consignment is yours from the works onward.",
  ],
  [
    "What shelf life will remain on arrival?",
    "Many importing markets will not clear a consignment unless a minimum proportion of shelf life remains on arrival, and this is the detail most often discovered at the port rather than at the quotation. Tell us your market's requirement at enquiry and we confirm against it in writing before you order.",
  ],
  [
    "Can packaging and labelling be localised for my market?",
    "Yes. Artwork, pack size, carton count, insert and language are produced to your regulator's format — generic and brand name, strength, composition, batch number, manufacturing and expiry dates, storage conditions, manufacturer and importer details, and the registration number once granted. You approve a printed proof before the run. Statutory label compliance for the Indian market is a different requirement and is covered on the third-party manufacturing page.",
  ],
  [
    "Do several markets need documents legalised?",
    "Yes — particularly across the Gulf and Africa, where the CoPP and Free Sale Certificate often have to be legalised or attested for the destination before the authority will accept them: chamber of commerce, Ministry of External Affairs, then the destination embassy, or an apostille where the country accepts one. Tell us the requirement at quotation stage; it adds time to the documentation schedule and it is a common cause of a rejected first filing.",
  ],
  [
    "What do you need from us to issue a quotation?",
    "Six things: destination country, product or molecule list, approximate quantity, whether the product is already registered in your market, pack and label requirements, and your preferred Incoterm. With those we confirm market feasibility first and then come back with a written offer.",
  ],
] as const;

const relatedServices = [
  [
    "Pharmaceutical manufacturing",
    "Dosage forms, the order process, packaging and batch documentation in full.",
    "/services/pharmaceutical-manufacturing",
  ],
  [
    "Pharmaceutical contract manufacturing",
    "Batch economics, minimum order and cost structure for a formulation you already own.",
    "/services/contract-manufacturing",
  ],
  [
    "Third-party pharmaceutical manufacturing",
    "Drug licence, loan licence and the document set to launch a brand in India.",
    "/services/third-party-manufacturing",
  ],
  [
    "Private label and OEM manufacturing",
    "Own-brand formulations, artwork and range building.",
    "/services/oem-private-label",
  ],
] as const;

export default function ExportServicesPage() {
  /* FAQPage schema deliberately omitted — FAQ rich results deprecated 7 May 2026. */
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pharmaceutical Export Services",
    provider: { "@type": "Organization", name: "Medico Pharma Healthcare" },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: "Pharmaceutical Export Services",
    description:
      "Pharmaceutical export coordination from India for importers and distributors, covering market tier assessment, registration dossier content, export documentation and shipment handover.",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      { "@type": "ListItem", position: 3, name: "Export Services" },
    ],
  };

  return (
    <main className="pmx-page svc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* ---------- HERO ---------- */}
      <section className="pmx-hero">
        <div className="pmx-hero-orb pmx-hero-orb-a" aria-hidden="true" />
        <div className="pmx-hero-orb pmx-hero-orb-b" aria-hidden="true" />

        <div className="pmx-container pmx-hero-grid">
          <div className="pmx-hero-copy">
            <span className="svc-eyebrow">Export services</span>
            <h1 className="hero-anim" style={{ animationDelay: "180ms" }}>
              Pharmaceutical Export Services <em>from India</em>
            </h1>

            <p className="pmx-anim" style={delay(260)}>
              Finished formulations for importers, distributors and institutional supply programmes — with the
              registration route, the certificates and the document set set out before you send an enquiry.
            </p>

            <div className="pmx-hero-actions pmx-anim" style={delay(360)}>
              <a href="#enquiry" className="pmx-button pmx-button-solid">
                Request an export quotation <span aria-hidden="true">→</span>
              </a>
              <a href="#markets" className="pmx-button pmx-button-quiet">
                See how market tier decides your route <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="svc-hero-media">
            <div className="svc-hero-frame">
              <Image
                src="/images/services/export-services.webp"
                alt="Air, sea and road freight moving containerised pharmaceutical consignments"
                width={1000}
                height={800}
                priority
                sizes="(max-width: 980px) 100vw, 46vw"
              />
            </div>
            <div className="svc-hero-badge">
              <b>Market tier first</b>
              <span>Then the quotation</span>
            </div>
          </div>
        </div>

        <div className="pmx-container">
          <div className="pmx-service-ledger svc-trust pmx-reveal">
            {trustStrip.map(([label, value]) => (
              <div className="pmx-service-ledger-row" key={label}>
                <span className="pmx-kicker">{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- POSITIONING ---------- */}
      <section className="pmx-section pmx-intro">
        <div className="pmx-container">
          <p>
            Medico Pharma Healthcare works with importers, international distributors, wholesalers, hospital groups
            and institutional supply programmes that source finished formulations from India. If you are building a
            supplier shortlist, this page answers the four questions that decide it: which regulatory tier your
            market sits in, what registration it requires before a first shipment, which documents travel with the
            goods, and how the commercial terms are set.
          </p>
          <p>
            Our export services cover sourcing, manufacturing coordination, export packaging, regulatory
            documentation and shipment handover, so one point of contact carries an order from first enquiry to
            port of loading.
          </p>
          <p>
            We are also direct about reach. Tell us your destination country at enquiry stage and we confirm in
            writing whether that market can be supplied before anything is quoted. A registration that cannot be
            completed costs both sides months, so it is better said at the start.
          </p>

          <nav className="pmx-related-list" aria-label="On this page">
            {jumpLinks.map(([label, href]) => (
              <a key={href} href={href} className="pmx-text-link">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ---------- MARKETS ---------- */}
      <section className="pmx-section pmx-capabilities" id="markets">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">01</span>
            <h2>Pharmaceutical export markets: how tier decides everything else</h2>
          </div>

          <p className="pmx-heading-copy">
            Before a price or a lead time means anything, both sides need to know which regulatory tier your market
            sits in, because the tier sets the dossier, the registration route and the realistic time to a first
            container. This is the structure every pharmaceutical exporter from India works to.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Market tier</th>
                  <th>Example markets</th>
                  <th>What the regulator requires</th>
                </tr>
              </thead>
              <tbody>
                {marketTiers.map(([tier, markets, requires]) => (
                  <tr key={tier}>
                    <td>{tier}</td>
                    <td>{markets}</td>
                    <td>{requires}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Regulated markets</h3>
          <p>
            The United States, European Union, United Kingdom, Japan, Australia and Canada run the most demanding
            route: a full dossier review, bioequivalence data, and a pre-approval GMP inspection of the
            manufacturing site by the destination regulator before a single pack ships. Timelines here are measured
            in years from first filing. Where the approval a market requires is not held for the site your product
            would be made at, we say so at the enquiry stage rather than at month six.
          </p>

          <h3>Semi-regulated markets</h3>
          <p>
            The Gulf states, South Korea, Singapore, Brazil and South Africa register through a national authority,
            and these authorities normally accept CDSCO WHO-GMP certification together with a CoPP as the evidence
            of manufacturing quality. This is where most Indian pharmaceutical exporters build their first serious
            volume, and where the documentation set does the most work for you.
          </p>

          <h3>Emerging and rest-of-world markets</h3>
          <p>
            Across much of Africa, parts of Asia, Latin America and the CIS, a WHO-GMP certificate, a CoPP and a
            Free Sale Certificate issued by CDSCO are the primary quality evidence a regulator asks for.
            Registration is faster and the investment is lower, which is why these are the markets where a new
            supply relationship can realistically begin within the year.
          </p>
        </div>
      </section>

      {/* ---------- REGISTRATION ---------- */}
      <section className="pmx-section pmx-models-section" id="registration">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">02</span>
            <h2>Product registration in your market</h2>
          </div>

          <h3>Why registration comes before the first shipment</h3>
          <p>
            This is the rule a first-time importer most often discovers late: the product must be registered with
            your national authority before the first shipment reaches your market, and most markets also require an
            import licence or permit before any consignment moves. A supplier who tells you a container can sail
            next month, before registration exists, is either not exporting to your market or not telling you the
            whole picture.
          </p>

          <h3>What goes into your dossier</h3>
          <p>
            The manufacturing, quality and regulatory content your dossier is built from is compiled on our side
            and obtained from the manufacturing unit:
          </p>
          <div className="pmx-quality-list">
            {dossierContent.map((item) => (
              <div key={item}>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <p>
            You or your local regulatory agent file it with the authority. That split matters, because in most
            markets only a locally registered entity can hold the registration.
          </p>

          <h3>What you handle locally</h3>
          <p>
            Local filing, authority fees, translation into the official language where required, appointment of a
            local agent or licence holder, and the import licence or permit itself. We supply the documents the
            filing needs and answer the authority&apos;s technical queries through you.
          </p>

          <h3>Indicative timelines</h3>
          <p>
            Registration time varies by authority and by how complete the dossier is at first submission, and the
            same authority can move at different speeds in different years. We confirm the expected range for your
            specific market and product in writing with the quotation rather than publishing a figure here that
            would be wrong for most enquiries. Have your own regulatory consultant confirm it independently too —
            on a registration timeline, two sources are worth more than one.
          </p>
        </div>
      </section>

      {/* ---------- DOCUMENTATION ---------- */}
      <section className="pmx-section pmx-quality-section" id="documents">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">03</span>
            <h2>Pharmaceutical export documentation</h2>
          </div>

          <p className="pmx-heading-copy">
            Export is the most document-heavy service in this category and the most verifiable, so here is the full
            set rather than a promise of complete documentation. Every certificate is named, with the authority
            that issues it and what it proves to your regulator, your bank and your customs officer.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Issued by</th>
                  <th>What it proves</th>
                </tr>
              </thead>
              <tbody>
                {exportDocuments.map(([doc, issuer, proves]) => (
                  <tr key={doc}>
                    <td>{doc}</td>
                    <td>{issuer}</td>
                    <td>{proves}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Which four decide whether a file opens at all</h3>
          <p>
            The drug export licence, WHO-GMP certificate, CoPP and Free Sale Certificate are the four that decide
            whether your authority will open a registration file. The CoPP is product-specific and site-specific
            and carries a date, so it should be current for the registration you are actually filing.
          </p>

          <h3>Legalisation and attestation</h3>
          <p>
            Several markets, particularly across the Gulf and Africa, require the CoPP and Free Sale Certificate to
            be legalised or attested for the destination before the authority will accept them — chamber of
            commerce, Ministry of External Affairs, then the destination embassy, or an apostille where the country
            accepts one. Tell us the requirement at the quotation stage; it adds time to the documentation schedule,
            and it is a common cause of a rejected first filing.
          </p>

          <h3>What we need from you</h3>
          <p>
            Destination country, product or molecule list, registration status in your market, pack and label
            requirements, your local agent or licence holder, and a copy of the import permit once issued. With
            those six we can quote and build the documentation set in one pass.
          </p>
        </div>
      </section>

      {/* ---------- TERMS ---------- */}
      <section className="pmx-section pmx-why-section" id="terms">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">04</span>
            <h2>Minimum order, Incoterms and payment</h2>
          </div>

          <p className="pmx-heading-copy">
            Three questions arrive in almost every first enquiry: what is the minimum order, which Incoterms apply,
            and what payment terms are acceptable. All three depend on the product, the destination and the volume,
            so all three are confirmed in the quotation. What can be set out here is how each one works, which is
            what lets you compare two offers properly.
          </p>

          <h3>Minimum order quantity</h3>
          <p>
            Export minimums are set by dosage form and by pack configuration, because a printed carton and a
            dedicated batch carry a fixed cost whatever the order size. Tablets and capsules sit lowest, injectables
            and ointments higher. Where a first order sits below the minimum, tell us — a trial quantity can
            sometimes be built around a scheduled batch.
          </p>

          <h3>Order quantity by container</h3>
          <p>
            Smaller consignments ship LCL; established volume ships as full container loads in 20ft and 40ft.
            Freight cost per pack falls sharply at FCL, so where your forecast supports it we will show you both
            rather than one.
          </p>

          <h3>Incoterms 2020</h3>
          <p>
            We quote on more than one term in the same offer so you can compare landed cost properly rather than
            comparing a unit price in isolation.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Term</th>
                  <th>What it means</th>
                  <th>What to watch</th>
                </tr>
              </thead>
              <tbody>
                {incoterms.map(([term, means, watch]) => (
                  <tr key={term}>
                    <td>{term}</td>
                    <td>{means}</td>
                    <td>{watch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Payment terms</h3>
          <p>
            For a first order the established norm in this trade is an irrevocable letter of credit at sight, or a
            part advance with the balance against shipping documents. Both protect each side equally, and both are
            what a bank expects to see on a new international supply relationship. Terms usually move once a
            relationship has a shipment history behind it.
          </p>
        </div>
      </section>

      {/* ---------- LOGISTICS ---------- */}
      <section className="pmx-section pmx-glance-section" id="logistics">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">05</span>
            <h2>Logistics, packing and shipment</h2>
          </div>

          <h3>Who books the freight</h3>
          <p>
            It depends on the Incoterm, and it is worth being specific rather than saying the shipment is
            coordinated. On FOB terms you book the vessel and carry transport risk from the ship&apos;s rail; the
            goods are delivered to the port, export clearance is handled and the documents handed over. On CFR and
            CIF terms the freight is booked on our side, and on CIF the cargo insurance runs to your destination
            port.
          </p>

          <h3>Sea and air</h3>
          <p>
            Sea freight for volume consignments and air freight where shelf life, urgency or a tender deadline
            justifies the cost. We will quote both against your order so you can see the landed-cost difference
            rather than assume it. Remember that the maritime-only terms do not apply to air consignments.
          </p>

          <h3>Export packing</h3>
          <p>
            Corrugated export shippers rated for sea freight, with carton count, gross and net weight, dimensions
            and pallet pattern confirmed on the packing list before dispatch. Palletised and shrink-wrapped for
            container loading where the consignment and the destination port call for it.
          </p>

          <h3>Destination-market labelling</h3>
          <p>
            Labels and inserts are produced to the destination regulator&apos;s format — generic and brand name,
            strength, composition, batch number, manufacturing and expiry date, storage conditions, the
            manufacturer&apos;s name and address, importer or licence-holder details, and the registration number
            once granted. Tell us which language the market requires at enquiry, because the space for it is
            planned from the first layout rather than retro-fitted.
          </p>

          <h3>Shelf life on dispatch</h3>
          <p>
            Many importing markets will not clear a consignment unless a minimum proportion of shelf life remains
            on arrival, and this is the detail most often discovered at the port rather than at the quotation. Tell
            us your market&apos;s requirement and we confirm against it in writing before you order.
          </p>

          <h3>Documentation handover</h3>
          <p>
            The full document set — commercial invoice, packing list, certificate of origin, certificates of
            analysis and the bill of lading or airway bill — is couriered and sent electronically on dispatch, in
            the sequence your bank requires for a letter of credit. Where documents must be legalised for your
            market, that runs in parallel with production rather than after it.
          </p>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="pmx-section pmx-ledger-section" id="process">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">06</span>
            <h2>The pharmaceutical export process, step by step</h2>
          </div>

          <p className="pmx-heading-copy">
            Eight stages from first enquiry to handover. Stages 4 to 6 overlap: where a product is not yet
            registered in your market, registration runs in parallel with artwork approval and production planning
            rather than after it, which is how a long registration timeline still ends in a shipment as soon as
            approval lands.
          </p>

          <div className="pmx-service-ledger svc-steps pmx-reveal">
            {processStages.map(([code, title, body]) => (
              <div className="pmx-service-ledger-row" key={code}>
                <span className="pmx-kicker">{code}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CLIENTS ---------- */}
      <section className="pmx-section pmx-audience-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">07</span>
            <h2>Who we supply: importers, distributors and institutional programmes</h2>
          </div>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Client type</th>
                  <th>Typical order</th>
                  <th>What they need most</th>
                </tr>
              </thead>
              <tbody>
                {clientTypes.map(([type, order, needs]) => (
                  <tr key={type}>
                    <td>{type}</td>
                    <td>{order}</td>
                    <td>{needs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Tenders fail on documentation and dates, not on price alone — send the tender document with your
            enquiry and we will confirm against the eligibility and documentation schedule before you commit to
            bidding. Hospital compliance teams ask for the WHO-GMP certificate, CoPP and batch records before a
            single pack is accepted, so those travel with the consignment. And if you need your own brand on the
            pack rather than ours, the{" "}
            <Link href="/services/oem-private-label" className="pmx-text-link">
              private label and OEM page
            </Link>{" "}
            covers formula ownership and artwork; this page covers getting it into your market.
          </p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="pmx-section pmx-faq-section" id="faqs">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">08</span>
            <h2>Pharmaceutical export services FAQs</h2>
          </div>

          <div className="pmx-quality-copy pmx-reveal">
            {faqs.map(([question, answer]) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ENQUIRY ---------- */}
      <section className="pmx-section pmx-enquiry-section" id="enquiry">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">09</span>
            <h2>Request a pharmaceutical export quotation</h2>
          </div>

          <p className="pmx-heading-copy">
            Tell us your destination country and product list and we will confirm whether that market can be
            supplied before we quote. A written offer follows with unit price, Incoterm, minimum order, pack
            configuration and lead time. If registration is still open in your market, we will set out the route
            alongside the offer.
          </p>

          <ContactForm />
        </div>
      </section>

      {/* ---------- RELATED ---------- */}
      <section className="pmx-section pmx-related-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <h2>Related manufacturing and supply services</h2>
          </div>

          <div className="pmx-related-list">
            {relatedServices.map(([title, body, href]) => (
              <article className="pmx-related-row pmx-reveal" key={href}>
                <div className="svc-card-media">
                  <Image
                    src={`/images/services/${href.split("/").pop()}.webp`}
                    alt=""
                    width={420}
                    height={236}
                    loading="lazy"
                    sizes="(max-width: 760px) 100vw, 300px"
                  />
                </div>
                <div className="svc-card-body">
                  <h3>
                    <Link href={href}>{title}</Link>
                  </h3>
                  <p>{body}</p>
                  <span className="svc-card-go">
                    Read the page <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
