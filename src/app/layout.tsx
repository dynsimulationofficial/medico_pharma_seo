import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import "./security-fix.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.medicos-pharma.com"),
  title: {
    default: "Medico Pharma | Pharmaceutical Solutions",
    template: "%s | Medico Pharma",
  },
  description:
    "B2B pharmaceutical product, manufacturing and export information from Medico Pharma. Availability is subject to applicable regulatory and commercial requirements.",
  icons: {
    // /favicon.ico is declared here explicitly and served from public/.
    // It must NOT be reintroduced as src/app/favicon.ico: the App Router
    // file convention appends a per-build content hash to the URL
    // ("/favicon.ico?9ffbf14d8e5169b3"), and Googlebot crawled each of those
    // as a separate page. The file convention also wins over this entry, so
    // re-adding that file silently undoes the fix.
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "Medico Pharma",
    "pharmaceutical company",
    "pharmaceutical manufacturing",
    "B2B pharma",
    "pharmaceutical export",
  ],
  openGraph: {
    title: "Medico Pharma",
    description:
      "B2B pharmaceutical solutions built around quality, regulatory responsibility and dependable partnerships.",
    type: "website",
    url: "https://www.medicos-pharma.com",
    siteName: "Medico Pharma",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />

        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
          `}
        </Script>
        <Script 
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NDJ2L8NK"
          strategy="afterInteractive"
        />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yc0rgbimvc");
          `}
        </Script>
      </body>
    </html>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919768118800"
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Medico Pharma business WhatsApp"
      title="Business WhatsApp"
    >
      <span className="floating-whatsapp-label">Business WhatsApp</span>

      <span className="floating-whatsapp-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.99c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.14 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </span>
    </a>
  );
}
