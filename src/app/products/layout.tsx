import type { Metadata } from "next";
import type { ReactNode } from "react";

// `products/page.tsx` is a client component ("use client"), so it cannot
// export metadata itself -- which is why /products was falling back to the
// root layout's generic default title. This layout supplies the metadata for
// /products. It renders children unchanged and adds no markup.
//
// `template` has to be restated here. A nested layout that sets a plain
// string title resets the parent template to null for its children, which
// silently stripped the brand from all 36 /products/[slug] titles. Declaring
// `default` + `template` keeps /products correct AND keeps the brand on every
// category page. If the brand ever changes, change it in both this file and
// src/app/layout.tsx.
export const metadata: Metadata = {
  title: {
    default: "Pharmaceutical Products",
    template: "%s | Medico Pharma",
  },
  description:
    "Pharmaceutical product categories from Medico Pharma, covering tablets, capsules, injections, syrups, creams and ointments for B2B buyers, distributors and export partners.",
  alternates: { canonical: "/products" },
};

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return children;
}
