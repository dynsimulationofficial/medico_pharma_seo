import type { ReactNode } from "react";
import "./services.css";

/* The service-page visual layer lives in its own stylesheet rather than in
   globals.css. globals.css is 23,000 lines and ships on every route, which is
   a large part of why Googlebot spends most of its budget on resources here.
   Scoping this file to /services/* means these styles load only where they
   are used, and the rest of the site carries none of it. */

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children;
}
