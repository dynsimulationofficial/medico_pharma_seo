import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/data/products";
import CategoryProductList from "@/components/CategoryProductList";
import { categoryBodies } from "@/data/categoryBodies";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found | Medico Pharma",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: category.name,
    description:
      category.description ||
      `B2B information about ${category.name} from Medico Pharma. Availability is subject to regulatory requirements, market approvals and commercial verification.`,
    keywords: [
      category.name,
      `${category.name} B2B supplier`,
      `${category.name} manufacturing`,
      `${category.name} export`,
      "Medico Pharma Mumbai",
    ],
    alternates: {
      canonical: `/products/${category.slug}`,
    },
  };
}



export default async function DynamicCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const productsList = category.products || [];
  const body = categoryBodies[category.slug];
  const description =
    category.description ||
    `Explore ${category.name} information for qualified business, institutional and export enquiries.`;

  const faqs = [
    {
      question: `What products are listed under ${category.name}?`,
      answer: `This page provides B2B catalogue information for ${category.name}. Product availability, formulation, packaging and supply are confirmed only after a commercial and regulatory review.`,
    },
    {
      question: `Who can submit an enquiry for ${category.name}?`,
      answer: `Medico Pharma handles business, institutional, wholesale, manufacturing and export enquiries. We may request organisation details, intended market and applicable licences before progressing a regulated-product request.`,
    },
    {
      question: `Does this website sell prescription medicines directly to consumers?`,
      answer:
        "No. This website is for B2B information and business enquiries and does not provide medical advice or direct-to-consumer prescription medicine sales.",
    },
    {
      question: `Can ${category.name} be supplied for export?`,
      answer: `Export discussions are subject to product classification, destination-country approvals, licences, documentation and applicable trade and pharmaceutical regulations.`,
    },
  ];

  // FAQPage JSON-LD deliberately removed.
  // Google deprecated the FAQ rich result: it stopped appearing in Search on
  // 7 May 2026 and the documentation, Search Console report and Rich Results
  // Test support were withdrawn in June 2026. There is no rich result left to
  // earn. Meanwhile all 36 category pages built this block from category.name,
  // so they emitted byte-identical structured data -- a duplication signal on
  // pages already struggling to get crawled, for no upside. Do not reinstate.

  // LAYOUT. This template used to be a split screen: a fixed-height sticky
  // green column (height: calc(100svh - 78px), overflow-y: auto, scrollbar
  // suppressed) carrying eight stacked blocks, beside a product pane that
  // scrolled inside itself. A column asked to hold that much in one viewport
  // height could only cope by hiding 225-371px of copy behind an invisible
  // scroll region and letting flex-shrink crush the trust row to 2px on all
  // 25 pages. It is now an ordinary vertical page: hero band, products,
  // supply notes, regulatory band, FAQ. Nothing is in a fixed-height box,
  // nothing is hidden behind a suppressed scrollbar, nothing shrinks to fit.
  // Keep it that way -- if a block no longer fits, the page gets longer.

  return (
    // data-hero picks the hero treatment. Three are defined in globals.css:
    // "aurora" (drifting gradient mesh), "sweep" (layered planes with a
    // light sweep) and "depth" (stacked translucent panes, parallax).
    // Change the one word to switch; the other two cost nothing until used.
    <main className="category-page" data-hero="sweep">
      {/* 1. Hero band. A header, not a column: name, the one-line description
             and the three status chips, then the page moves on. */}
      <section className="category-hero">
        <span className="category-hero-dots" aria-hidden="true" />
        <span className="category-hero-glow" aria-hidden="true" />

        <div className="container category-hero-inner">
          <h1>{category.name}</h1>

          <p className="category-hero-lede">{description}</p>

          <ul className="category-hero-chips">
            <li>
              <strong>{String(productsList.length).padStart(2, "0")}</strong>
              <span>Listed items</span>
            </li>
            <li>
              <strong>B2B</strong>
              <span>Enquiry focus</span>
            </li>
            <li>
              <strong>REG</strong>
              <span>Subject to review</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Product grid, full width. */}
      <CategoryProductList
        productsList={productsList}
        categoryName={category.name}
      />

      {/* 3. Supply notes. Ordinary page flow, measure held to ~70ch.
             No accordion, no toggle: nothing here is hidden from a crawler.
             Headings and grouping come from src/data/categoryBodies.ts. */}
      {body && body.notes.length > 0 && (
        <section
          className="category-notes"
          aria-labelledby="category-notes-heading"
        >
          <div className="container category-notes-grid">
            <div className="category-notes-intro">
              <span className="eyebrow">Supply notes</span>
              <h2 id="category-notes-heading">
                {category.name} <em>in practice</em>
              </h2>
            </div>

            <div className="category-notes-body">
              {/* The opening paragraph of this category's copy, as a
                  standfirst above the first note. It sits in the text column
                  rather than beside the heading so it gets the same measure
                  as everything under it. */}
              {body.lead.map((paragraph) => (
                <p className="category-notes-lede" key={paragraph.slice(0, 48)}>
                  {paragraph}
                </p>
              ))}

              {body.notes.map((note, index) => (
                <article className="category-note" key={note.heading}>
                  <span className="category-note-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{note.heading}</h3>
                  {note.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Regulatory band. Carries the notice, the three assurance items and
             the commercial contact -- all of which used to be stacked in the
             bottom half of the old green column, where they were the first
             things to be cut off. */}
      <section className="category-notice" aria-labelledby="category-notice-heading">
        <span className="category-notice-dots" aria-hidden="true" />

        <div className="container category-notice-inner">
          <div className="category-notice-main">
            <span className="eyebrow light">Business &amp; regulatory notice</span>
            <p id="category-notice-heading">
              Product listings are informational and do not constitute a
              consumer offer, prescription, medical advice or guaranteed
              availability. Regulated supply is subject to applicable licences,
              approvals, documentation and market requirements.
            </p>

            <ul className="category-notice-points">
              <li>
                <span aria-hidden="true">✓</span>
                <strong>Quality Focused</strong>
                <small>Documented B2B supply</small>
              </li>
              <li>
                <span aria-hidden="true">◎</span>
                <strong>B2B Only</strong>
                <small>Commercial enquiries</small>
              </li>
              <li>
                <span aria-hidden="true">↗</span>
                <strong>Export Review</strong>
                <small>Market-specific checks</small>
              </li>
            </ul>
          </div>

          <aside className="category-notice-cta">
            <span>Business requirement?</span>
            <strong>Contact our commercial team.</strong>
            <Link href="/contact">
              Get in touch <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>

      {/* 5. FAQ, unchanged. */}
      <section
        className="section faq-section home-faq-section dynamic-category-faq"
        id="faq"
      >
        <div className="container faq-grid">
          <div>
            <div className="section-heading">
              <span className="eyebrow">Frequently asked questions</span>
              <h2>Useful answers before you enquire.</h2>
              <p>
                Information about B2B availability, verification and
                market-specific regulatory requirements.
              </p>
            </div>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <i aria-hidden="true" />
                </summary>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
