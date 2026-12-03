import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Third-Party Pharmaceutical Manufacturing",
  description:
    "Sell medicines under your own brand without a factory. The four documents you need, the loan licence route, and exactly what the law requires on the pack. Request a quote.",
  alternates: { canonical: "/services/third-party-manufacturing" },
};

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* ------------------------------------------------------------------ *
 * CONTENT NOTE — see the pillar page for the full rule.
 * This page owns: the four documents, the loan-licence route and
 * statutory label compliance. The licence form numbers below were
 * verified against state drug-control sources (Delhi Drugs Control,
 * Telangana DCA, statedrugs.gov.in) rather than industry blogs, and
 * the page still tells the reader to confirm which apply to their own
 * product list. No certification, capacity, MOQ, timeline or
 * assistance claim is made, because none has been evidenced.
 * ------------------------------------------------------------------ */

const trustStrip = [
  ["Documents needed", "Four — wholesale drug licence, GST, trademark filing, company papers"],
  ["Licence to manufacture", "Held by the manufacturing unit"],
  ["Licence to sell", "Held by you"],
  ["Based in", "Mumbai, Maharashtra"],
] as const;

const jumpLinks = [
  ["What you need to start", "#documents"],
  ["Third-party or loan licence", "#loan-licence"],
  ["What the law puts on the pack", "#labelling"],
  ["Launch timeline", "#timeline"],
  ["Which model fits", "#routes"],
  ["FAQs", "#faqs"],
  ["Get a quote", "#enquiry"],
] as const;

const documents = [
  [
    "Wholesale drug licence",
    "You will store and distribute medicines even though you do not manufacture them",
    "State Licensing Authority (State FDA)",
  ],
  [
    "GST registration",
    "Invoicing, and interstate movement of stock",
    "GST portal, Government of India",
  ],
  [
    "Trademark registration or filing receipt",
    "An unprotected brand should not be printed on a pharmaceutical pack",
    "Trade Marks Registry",
  ],
  [
    "Company or firm registration and PAN",
    "Proof the firm exists, and the basis of the agreement",
    "MCA / Income Tax Department",
  ],
  [
    "Signed manufacturing agreement",
    "Records products, minimum order, pricing, responsibilities and exit",
    "Between you and us",
  ],
] as const;

const loanRoutes = [
  [
    "Third-party manufacturing",
    "The manufacturing unit",
    "Mostly the manufacturing unit's",
    "None additional — the existing licence applies",
    "A first brand, or adding products fast",
  ],
  [
    "Loan licence",
    "You",
    "Largely yours",
    "Form 24A → 25A, or 27A → 28A",
    "Product must be registered in your own name",
  ],
  [
    "PCD franchise",
    "The parent brand",
    "The parent brand's",
    "None additional",
    "Distributing an existing brand in a territory",
  ],
] as const;

const packDeclarations = [
  "Brand name, with the generic or molecule name and strength",
  "Manufactured by — name, address and manufacturing licence number",
  "Marketed by — your name and address",
  "Batch number",
  "Date of manufacture and date of expiry",
  "Maximum retail price, inclusive of all taxes",
  "Net quantity or pack size",
  "Storage conditions",
  "Rx symbol and the schedule warning where the product requires it",
] as const;

const labelResponsibility = [
  ["Brand name and trademark", "You", "—"],
  ["Artwork design and supply", "You, or designed to your brief", "Proofs and prints"],
  ["Marketed-by details and MRP", "You", "—"],
  ["Manufactured-by details and licence number", "—", "Manufacturing unit"],
  ["Batch number, manufacturing and expiry dates", "—", "Manufacturing unit"],
  ["Composition accuracy against the batch", "—", "Manufacturing unit"],
  ["Declaration completeness check on the proof", "Joint", "Joint"],
  ["Final written artwork approval", "You", "—"],
  ["Printing and pack-to-proof verification", "—", "Manufacturing unit"],
] as const;

const timeline = [
  [
    "01",
    "Enquiry and product selection",
    "You send the products or molecules, strengths, dosage forms, pack formats and approximate quantities; we confirm what can be placed and quote the minimum order and rates.",
    "You receive: a written quotation.",
  ],
  [
    "02",
    "Document submission",
    "Drug licence, GST, trademark filing receipt, company papers and PAN. This stage is entirely in your hands and it is where most launches actually lose time.",
    "You provide: the four documents.",
  ],
  [
    "03",
    "Agreement",
    "Executed with products, minimum order, pricing basis, lead time and responsibilities recorded.",
    "You provide: signature, and your questions on the terms.",
  ],
  [
    "04",
    "Artwork approval",
    "You supply artwork or approve what is designed to your brief, it is checked against the declaration list, and you sign off a proof in writing.",
    "You provide: artwork files or a brief, then written approval.",
  ],
  [
    "05",
    "Sample or trial batch approval",
    "You receive samples and the analytical results, and approve before bulk production starts. If the sample is rejected the clock restarts here, which is why it matters that you know this stage exists.",
    "You provide: written approval of the sample.",
  ],
  [
    "06",
    "Bulk production",
    "The batch runs at the nominated facility under its approved batch record, with in-process checks at every stage.",
    "You provide: nothing at this stage.",
  ],
  [
    "07",
    "Quality testing and packaging",
    "Finished-product testing against specification, batch release, then primary and secondary packing to your approved artwork.",
    "You receive: the certificate of analysis on release.",
  ],
  [
    "08",
    "Despatch",
    "Documents compiled and the consignment despatched to your nominated location.",
    "You receive: the full batch document set with the goods.",
  ],
] as const;

const routeComparison = [
  ["Who holds the manufacturing licence", "Manufacturing unit", "You", "The parent brand", "Manufacturing unit"],
  ["Who owns the brand", "You", "You", "The parent brand", "You"],
  ["Regulatory responsibility", "Mostly the unit's", "Largely yours", "The parent brand's", "Mostly the unit's"],
  ["Licence forms you need", "None additional", "Form 24A → 25A, or 27A → 28A", "None additional", "None additional"],
  ["Setup effort", "Lowest", "Highest", "Low", "Low"],
  ["Who designs the pack", "You, we print", "You, we print", "The parent's pack", "Designed to your brief"],
  [
    "Best for",
    "A first brand, or adding products fast",
    "Product must be registered in your name",
    "Selling an existing brand in a territory",
    "Ranges where pack design is the product",
  ],
] as const;

const clientProfiles = [
  ["Launching a first brand", "Lowest minimum, one or two products", "Usually none — start with the four documents"],
  ["Expanding an existing range", "Mid volume, three or four products across forms", "Drug licence, GST, registered brands"],
  ["Adding a therapeutic area", "Mid volume, new SKUs in one range", "All four documents"],
  ["Distributor moving to own label", "Low to mid volume, general range", "Wholesale licence, GST"],
  ["Institutions and tenders", "Large single-form volume", "All four, plus tender registrations"],
] as const;

const faqs = [
  [
    "What is third-party manufacturing in pharma?",
    "The licensed production of finished medicines for a company that owns a brand but not a plant. The manufacturing unit holds the manufacturing licence and the regulatory responsibility; you hold the licence to sell and the market. You need a wholesale drug licence, GST registration and a trademark filing before the first order. The term is interchangeable with contract manufacturing.",
  ],
  [
    "What documents are required?",
    "Four: a wholesale drug licence, GST registration, a trademark registration or at least the filing receipt, and your company or firm registration with PAN. A signed manufacturing agreement follows. The section above explains each one and who issues it.",
  ],
  [
    "Is a drug licence required for third-party manufacturing?",
    "Yes — a wholesale drug licence, held by you. This is the point first-time applicants most often get wrong: you need it even though you are not manufacturing, because you will store and distribute the medicines. The manufacturing licence does not cover your distribution.",
  ],
  [
    "Which wholesale licence form applies to my products?",
    "It depends on which schedule your products fall under. Applications go to the State Licensing Authority on Form 19, and the licence is granted on Form 20-B for drugs other than those in Schedules C, C(1) and X, and on Form 21-B for drugs in Schedules C and C(1). Schedule X drugs are applied for on Form 19-C and granted on Form 20-G. Most general ranges need 20-B and 21-B together. Confirm the combination for your own product list with your State FDA or a regulatory consultant before you apply.",
  ],
  [
    "Do I need a registered trademark, or is a filing receipt enough?",
    "A filing receipt is enough to begin, and we will not wait for full registration. What should not happen is an unprotected brand printed on a pack — that exposes you to losing the stock and the market after you have paid for both. Pick a name that is not already registered in class 5, which is where pharmaceuticals sit, and avoid anything close to an existing molecule name or an established brand.",
  ],
  [
    "What is a loan licence and how is it different?",
    "A loan licence is a government approval that lets you manufacture at a plant you do not own, with the manufacturing licence in your own name. In ordinary third-party manufacturing the licence and the regulatory responsibility sit with the manufacturing unit. Same plant, same batch record — a different name on the licence, and a materially different liability.",
  ],
  [
    "Which licence forms apply to a loan licence?",
    "For drugs other than those in Schedules C, C(1) and X: Form 24A to apply, Form 25A for the licence. For drugs in Schedules C and C(1), excluding Part XB and Schedule X: Form 27A and Form 28A. Large volume parenterals, sera, vaccines and r-DNA derived drugs: Form 27DA and Form 28DA. Cosmetics are applied for on Form COS-6 under the Cosmetics Rules 2020. Two things to watch, because online guidance often gets both wrong. A licence granted in Form 28 belongs to whoever owns the premises, so on a loan arrangement that is the host's own licence — the loan licensee's version carries the A. And Schedule X drugs sit outside the loan licence route entirely, so they cannot be made under one at all. Confirm which apply to your list with your regulatory consultant before relying on it.",
  ],
  [
    "Whose name appears as manufacturer on the pack?",
    "The manufacturing unit's, under manufactured by, with its address and manufacturing licence number. Yours appears under marketed by. That pairing is what makes a third-party pack lawful, and your brand remains the prominent element.",
  ],
  [
    "What is the minimum order quantity?",
    "It depends on the dosage form. Tablets and capsules carry the lowest minimums; injectables the highest, because a sterile batch cannot run below a viable size. It is a batch-economics number rather than a sales policy, and what drives it for each form is set out on the contract manufacturing page.",
  ],
  [
    "Will I get a sample batch before bulk production?",
    "You should approve a sample against its analytical results before bulk runs, and you should ask every manufacturer you shortlist whether they supply one. This is the stage first-time brand owners most often do not know exists, and the one that most often resets the timeline.",
  ],
  [
    "Do you publish a price list?",
    "No, and neither should anyone. A rate list cannot account for active ingredient cost, batch size or pack format, which are what actually set the price. Asking for a per-tablet price without naming the batch size and the pack gives you a number you cannot compare with anyone else's.",
  ],
  [
    "Is third-party manufacturing the same as contract manufacturing?",
    "Commercially, yes. Third party manufacturing, 3rd party pharma manufacturing, third party medicine manufacturing and contract manufacturing all describe the same arrangement: a licensed manufacturer produces the medicine, you market it under your own brand, and both names appear on the pack. The only naming difference that carries a real consequence is loan licensing, where the manufacturing licence is in your name.",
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
    "Minimum order by form, cost structure, agreement terms, IP and exclusivity.",
    "/services/contract-manufacturing",
  ],
  [
    "Private label and OEM manufacturing",
    "Artwork, pack design and who owns the formula.",
    "/services/oem-private-label",
  ],
  [
    "Pharmaceutical export services",
    "Incoterms, importer sourcing and destination registration.",
    "/services/export-services",
  ],
] as const;

export default function ThirdPartyManufacturingPage() {
  /* FAQPage schema deliberately omitted — FAQ rich results deprecated 7 May 2026. */
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Third-Party Pharmaceutical Manufacturing",
    provider: { "@type": "Organization", name: "Medico Pharma Healthcare" },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: "Third-Party Pharmaceutical Manufacturing",
    description:
      "Third-party pharmaceutical manufacturing coordination for companies selling medicines under their own brand, covering the documents required, the loan licence route and statutory label compliance.",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      { "@type": "ListItem", position: 3, name: "Third-Party Manufacturing" },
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
            <span className="svc-eyebrow">Third-party manufacturing</span>
            <h1 className="hero-anim" style={{ animationDelay: "180ms" }}>
              Third-Party Pharmaceutical Manufacturing <em>Services in India</em>
            </h1>

            <p className="pmx-anim" style={delay(260)}>
              Sell medicines under your own brand without owning a plant. The pack carries your brand, with both
              the manufactured-by and marketed-by entries — and the trademark and artwork stay entirely yours.
            </p>

            <div className="pmx-hero-actions pmx-anim" style={delay(360)}>
              <a href="#enquiry" className="pmx-button pmx-button-solid">
                Request a quote <span aria-hidden="true">→</span>
              </a>
              <a href="#documents" className="pmx-button pmx-button-quiet">
                What you need to start <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="svc-hero-media">
            <div className="svc-hero-frame">
              <Image
                src="/images/services/third-party-manufacturing.webp"
                alt="Finished packs and blister strips beside a bottling line in a cleanroom"
                width={1000}
                height={800}
                priority
                sizes="(max-width: 980px) 100vw, 46vw"
              />
            </div>
            <div className="svc-hero-badge">
              <b>Four documents</b>
              <span>To get started</span>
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
            Medico Pharma Healthcare arranges third-party pharmaceutical manufacturing from Mumbai, Maharashtra,
            for companies that want to sell medicines under their own brand without building a factory. You choose
            the products, a licensed facility manufactures them, and the pack carries your brand with both the
            manufactured-by and marketed-by entries.
          </p>
          <p>
            One thing worth saying plainly, because most pages in this category avoid it: third-party manufacturing
            and contract manufacturing are the same commercial arrangement. The Drugs Rules draw no distinction
            between them, and anyone offering you a comparison between the two is comparing a word with its
            synonym. The difference that genuinely matters is who holds the manufacturing licence — and that is a
            question about loan licensing.
          </p>
          <p>
            What you need before you can place an order is a short, specific list: a wholesale drug licence, GST
            registration, a trademark filing and your company papers. The next section sets out each one, why it is
            needed, and what to do if you do not have the drug licence yet.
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

      {/* ---------- DOCUMENTS ---------- */}
      <section className="pmx-section pmx-capabilities" id="documents">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">01</span>
            <h2>What you need to start third-party manufacturing</h2>
          </div>

          <p className="pmx-heading-copy">
            The documents required come to four. That is the whole list, and the wholesale drug licence is the one
            that stops most first-time applicants. Nothing gets quoted or produced until these are in place, and we
            would rather say so now than after you have chosen a product range.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Why it is needed</th>
                  <th>Who issues it</th>
                </tr>
              </thead>
              <tbody>
                {documents.map(([doc, why, who]) => (
                  <tr key={doc}>
                    <td>{doc}</td>
                    <td>{why}</td>
                    <td>{who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>Wholesale drug licence</h3>
          <p>
            You need one even though you will not be manufacturing anything yourself, because you will be storing
            and distributing medicines. First-time applicants consistently assume the manufacturer&apos;s licence
            covers them. It does not.
          </p>
          <p>
            Applications go to your State Licensing Authority on Form 19. The licence is granted on Form 20-B for
            drugs other than those in Schedules C, C(1) and X, and on Form 21-B for drugs in Schedules C and C(1).
            Schedule X drugs are applied for separately on Form 19-C and granted on Form 20-G. Most general ranges
            need 20-B and 21-B together. Confirm the combination your own product list needs with your State FDA or
            a regulatory consultant before you apply — the schedules, not the product names, decide it.
          </p>
          <p>
            You will need registered premises with the required storage, refrigeration where your range calls for
            it, and a competent person as defined in the Rules. Processing time varies by state.
          </p>

          <h3>GST registration</h3>
          <p>
            Required for the commercial transaction and for interstate movement of goods. Without it we cannot
            invoice you and you cannot move stock across state lines. If you are already trading in anything, you
            have this.
          </p>

          <h3>Brand name and trademark</h3>
          <p>
            A brand should be printed on a pack only once you hold a trademark registration or, at minimum, the
            filing receipt. That is rigour rather than obstruction: printing an unprotected brand exposes you to a
            cease-and-desist after you have paid for stock, and exposes the manufacturer to a dispute over packs
            already in the market. A filing receipt is enough to begin. A public trademark search before you commit
            to artwork costs nothing and saves a relaunch.
          </p>

          <h3>Company registration and PAN</h3>
          <p>
            Proof the firm exists, and the basis of the manufacturing agreement itself — company or firm
            registration, PAN, and identification for the authorised signatory. A proprietorship is perfectly
            workable; the papers are simply different ones.
          </p>
        </div>
      </section>

      {/* ---------- LOAN LICENCE ---------- */}
      <section className="pmx-section pmx-models-section" id="loan-licence">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">02</span>
            <h2>Third-party manufacturing or a loan licence: who holds the licence</h2>
          </div>

          <p className="pmx-heading-copy">
            This is the only real fork in this category, and it is not about terminology. In third-party
            manufacturing the facility holds the manufacturing licence and the regulatory responsibility that comes
            with it. Under a loan licence you hold the licence and use approved premises, which gives you more
            control and considerably more liability.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Who holds the licence</th>
                  <th>Regulatory responsibility</th>
                  <th>Forms involved</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                {loanRoutes.map(([route, holder, responsibility, forms, best]) => (
                  <tr key={route}>
                    <td>{route}</td>
                    <td>{holder}</td>
                    <td>{responsibility}</td>
                    <td>{forms}</td>
                    <td>{best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3>What a loan licence is</h3>
          <p>
            A government approval that lets you manufacture medicines at a plant you do not own. The premises, the
            equipment and the technical staff are the host manufacturer&apos;s; the licence, and the answerability
            that goes with it, are yours. It is a type of third-party arrangement rather than an alternative to one
            — the only difference is whose name sits on the manufacturing licence. Note that a wholesale licence is
            generally required alongside it.
          </p>

          <h3>The licence forms involved</h3>
          <p>
            For drugs other than those in Schedules C, C(1) and X, the loan licence application is Form 24A and the
            licence is granted on Form 25A. For drugs in Schedules C and C(1), excluding Part XB and Schedule X,
            the application is Form 27A and the licence is Form 28A. Large volume parenterals, sera, vaccines and
            recombinant DNA derived drugs use Form 27DA and Form 28DA. Cosmetics are applied for on Form COS-6
            under the Cosmetics Rules 2020.
          </p>
          <p>
            Two points where the guidance you find online is frequently wrong, and both are worth checking against
            the Rules yourself. The first is the suffix. A licence granted in Form 28 belongs to whoever owns the
            premises, so on a loan arrangement that is the host&apos;s licence rather than yours; the loan
            licensee&apos;s equivalent carries the A. The second is Schedule X. Those drugs sit outside the loan
            licence route entirely, and manufacturing them needs a licence held on premises you control, with the
            separate record-keeping and storage the schedule attaches to them.
          </p>
          <p>
            In every case the State FDA grants the licence after verifying documents and inspecting the host
            premises. Confirm with your regulatory consultant which of these apply to your product list before
            relying on it.
          </p>

          <h3>Which route suits which business</h3>
          <p>
            Third-party manufacturing suits almost every first brand: the lowest setup effort, no licence of your
            own to obtain, and the fastest route to a first batch. A loan licence suits a company that needs the
            product registered in its own name — for a tender, for an export registration, or because a principal
            requires it. It is slower and costlier to set up, and the regulatory burden is genuinely yours rather
            than nominally yours.
          </p>
        </div>
      </section>

      {/* ---------- LABELLING ---------- */}
      <section className="pmx-section pmx-quality-section" id="labelling">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">03</span>
            <h2>What the law puts on the pack, and who answers for it</h2>
          </div>

          <p className="pmx-heading-copy">
            The labelling requirements are the most anxious part of the process for a first-time brand owner, and
            almost nobody in this category explains them on a service page. Here is what goes on the pack and who is
            answerable for each line.
          </p>

          <h3>Who appears as manufacturer</h3>
          <p>
            The manufacturing unit does. The pack carries its name, its address and its manufacturing licence
            number under manufactured by. That is a legal statement of who made the product and who answers for it
            — not a branding decision — and it cannot be omitted or reduced to a code.
          </p>

          <h3>The marketed-by declaration</h3>
          <p>
            Your name and address appear under marketed by. Third-party packs carry both, and that pairing is what
            makes the pack lawful: one party made it, the other sells it, and both are identified. Your brand stays
            the prominent element; the manufacturer&apos;s name appears where the Rules place it.
          </p>

          <h3>Mandatory pack declarations</h3>
          <p>Every pack carries, at minimum:</p>
          <div className="pmx-quality-list">
            {packDeclarations.map((item) => (
              <div key={item}>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <p>
            Your product category may require further declarations. Every proof should be checked against that list
            before plates are made, and the printed pack checked again before the batch is released.
          </p>

          <h3>Who is responsible for label accuracy</h3>
          <p>Split, and worth stating precisely rather than leaving to assumption.</p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Responsibility</th>
                  <th>You</th>
                  <th>Manufacturing side</th>
                </tr>
              </thead>
              <tbody>
                {labelResponsibility.map(([item, you, us]) => (
                  <tr key={item}>
                    <td>{item}</td>
                    <td>{you}</td>
                    <td>{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            <Link href="/services/oem-private-label" className="pmx-text-link">
              Artwork design, pack formats and packaging components →
            </Link>{" "}
            Design lives there; statutory compliance lives here.
          </p>
        </div>
      </section>

      {/* ---------- TIMELINE ---------- */}
      <section className="pmx-section pmx-ledger-section" id="timeline">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">04</span>
            <h2>Launch timeline: enquiry to first despatch</h2>
          </div>

          <p className="pmx-heading-copy">
            Eight stages, from complete documents to first despatch. The stage most first-time brand owners do not
            know exists is the fifth, and it is the one that most often resets the clock. Timings are confirmed
            with your quotation.
          </p>

          <div className="pmx-service-ledger svc-steps pmx-reveal">
            {timeline.map(([code, title, body, handover]) => (
              <div className="pmx-service-ledger-row" key={code}>
                <span className="pmx-kicker">{code}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <p>
                    <strong>{handover}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p>
            What extends it: artwork revisions after proofing, a trademark not yet filed, a drug licence still
            pending, a rejected sample batch, or a long active-ingredient lead time on a particular molecule. Any
            timeline quoted anywhere — including ours — assumes none of those five. A repeat order against approved
            artwork and an approved formulation runs faster, because stages 2 to 5 are already behind you.
          </p>
        </div>
      </section>

      {/* ---------- ROUTES ---------- */}
      <section className="pmx-section pmx-glance-section" id="routes">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">05</span>
            <h2>Which model fits your business</h2>
          </div>

          <p className="pmx-heading-copy">
            Four routes into the market, of which third-party manufacturing is the most common. Same plant, same
            batch record, same quality system — what changes is whose name is on the licence, whose name is on the
            pack, and who carries the risk.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Third-party</th>
                  <th>Loan licence</th>
                  <th>PCD franchise</th>
                  <th>Private label / OEM</th>
                </tr>
              </thead>
              <tbody>
                {routeComparison.map(([factor, third, loan, pcd, label]) => (
                  <tr key={factor}>
                    <td>{factor}</td>
                    <td>{third}</td>
                    <td>{loan}</td>
                    <td>{pcd}</td>
                    <td>{label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Third-party manufacturing versus a PCD franchise is the comparison most first-time entrants get wrong,
            so it is worth being blunt: third-party manufacturing makes you a brand owner with an asset you keep,
            while a PCD franchise makes you a distributor of somebody else&apos;s brand in a territory you can lose.
            That is the difference that should decide it — not the margin in year one.
          </p>
        </div>
      </section>

      {/* ---------- CLIENTS ---------- */}
      <section className="pmx-section pmx-audience-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">06</span>
            <h2>Who we arrange third-party manufacturing for</h2>
          </div>

          <p className="pmx-heading-copy">
            What changes between these five is not the production. It is how much paperwork they already hold, and
            therefore how fast they can start.
          </p>

          <div className="pmx-table-wrap pmx-reveal">
            <table className="pmx-table">
              <thead>
                <tr>
                  <th>Client profile</th>
                  <th>Typical starting order</th>
                  <th>Documents usually already held</th>
                </tr>
              </thead>
              <tbody>
                {clientProfiles.map(([profile, order, held]) => (
                  <tr key={profile}>
                    <td>{profile}</td>
                    <td>{order}</td>
                    <td>{held}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            The first group most often does not know a wholesale licence is needed, and for them the licence rather
            than the manufacturing sets the launch date. The second group moves fastest, because the paperwork is
            already in place and the first batch can follow artwork approval directly. A distributor moving to their
            own label usually makes the single highest-margin change such a business can make — they already hold
            the wholesale licence, so what they need is the trademark and a product list. For tenders, the loan
            licence question comes up most often, because some tenders require the product registered in the
            bidder&apos;s own name; tell us the tender date at enquiry stage, not after award.
          </p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="pmx-section pmx-faq-section" id="faqs">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <span className="pmx-section-code">07</span>
            <h2>Third-party pharmaceutical manufacturing FAQs</h2>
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
            <span className="pmx-section-code">08</span>
            <h2>Request a third-party manufacturing quote</h2>
          </div>

          <p className="pmx-heading-copy">
            Send your product list and we reply with the minimum order quantity, rates and a launch timeline. If you
            do not hold a drug licence yet, say so in the message — it changes what we send you, not whether we
            reply.
          </p>

          <ContactForm />
        </div>
      </section>

      {/* ---------- RELATED ---------- */}
      <section className="pmx-section pmx-related-section">
        <div className="pmx-container">
          <div className="pmx-heading-row pmx-reveal">
            <h2>Related services</h2>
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
