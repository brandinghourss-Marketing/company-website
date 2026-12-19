import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Header from "@/Components/Header/Header";
import Footer from "@/Components/Footer/Footer";
import SmoothScroll from "@/Components/SmoothScroll/SmoothScroll";
import RevealObserver from "@/Components/Reveal/RevealObserver";
import Play from "@/Components/Play/Play";

// Fonts are self-hosted (src/app/fonts/, Google Fonts woff2 files, latin subset) so a build never has to reach
// fonts.googleapis.com. Variable fonts: one file covers every weight.
// Unbounded and Geist also get a latin-ext file (₹ and other currency signs live there). Those faces carry a
// unicode-range, so browsers only fetch them for pages that use such a character; globals.css lists the -ext
// family first in --fh / --fb (it covers nothing else, so every other character falls through to the latin face).
const geistSans = localFont({
  src: "./fonts/Geist-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});
const geistExt = localFont({
  src: "./fonts/Geist-latin-ext.woff2",
  weight: "100 900",
  variable: "--font-geist-ext",
  // latin-ext range only (font loader options must be literals)
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
  preload: false,
  adjustFontFallback: false,
});

const geistMono = localFont({
  src: "./fonts/GeistMono-latin.woff2",
  weight: "400 500",
  variable: "--font-geist-mono",
});

// Headlines (redesign): Unbounded 300-500
const unbounded = localFont({
  src: "./fonts/Unbounded-latin.woff2",
  weight: "300 500",
  variable: "--font-unbounded",
});
const unboundedExt = localFont({
  src: "./fonts/Unbounded-latin-ext.woff2",
  weight: "300 500",
  variable: "--font-unbounded-ext",
  // latin-ext range only (font loader options must be literals)
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
  preload: false,
  adjustFontFallback: false,
});

// The one accent word per big headline: Instrument Serif italic
const instrumentSerif = localFont({
  src: "./fonts/InstrumentSerif-Italic-latin.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
});

// Space Grotesk: legacy display font, and the type inside the SVG service scenes
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-latin.woff2",
  weight: "300 700",
  variable: "--font-display",
  // not on the first screen: no preload, so it does not compete with the headline and body fonts (PageSpeed, Dec 2026)
  preload: false,
});

const fontVars = [geistSans, geistExt, geistMono, unbounded, unboundedExt, instrumentSerif, spaceGrotesk].map((f) => f.variable).join(" ");

// html.js = JS ran; html.flick = flick stages run pinned (off for prefers-reduced-motion and without JS,
// where they fall back to stacked sections). Runs before paint so there is no layout jump.
const htmlFlags = `document.documentElement.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('flick')`;

export const metadata = {
  title: "Branding Hours | Digital Marketing & Branding Agency India",
  description: "Branding Hours is a full-service digital growth agency offering SEO, AEO, GEO, Social Media Marketing, Paid Media, Website Development, Branding, Hotstar Marketing, and Influencer Marketing across India.",
  metadataBase: new URL("https://brandinghours.com"),
  verification: {
    google: "K9SGC_XvCAr1rRz5Oy1lNROBCxUIPdQTKE_9nbWCVuY",
  },
  icons: {
    icon: "/assets/brand/mark.png",
    apple: "/assets/brand/mark.png",
  },
  openGraph: {
    siteName: "Branding Hours",
    locale: "en_IN",
    type: "website",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Branding Hours",
  url: "https://brandinghours.com",
  logo: "https://brandinghours.com/assets/brand/logo-on-white.jpeg",
  description: "Full-service digital growth agency offering SEO, AEO, GEO, Social Media Marketing, Paid Media Marketing, Website Development, Branding, Hotstar Marketing, and Influencer Marketing.",
  telephone: "+91-9871741353",
  email: "contact@brandinghours.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot no 10, Ghyan khand - 2, Shop - 3, Indirapuram",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201010",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/brandinghours_com/",
    "https://www.facebook.com/profile.php?id=61576789070336",
    "https://www.linkedin.com/company/107387708/",
    "https://www.youtube.com/@Brandinghourhours",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Branding Hours",
  url: "https://brandinghours.com",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://brandinghours.com/services",
    "query-input": "required name=search_term_string",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://brandinghours.com/#localbusiness",
  name: "Branding Hours",
  image: "https://brandinghours.com/assets/brand/logo-on-white.jpeg",
  url: "https://brandinghours.com",
  telephone: "+91-9871741353",
  email: "contact@brandinghours.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot no 10, Ghyan khand - 2, Shop - 3, Indirapuram",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201010",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "Australia" },
  ],
  sameAs: [
    "https://www.instagram.com/brandinghours_com/",
    "https://www.facebook.com/profile.php?id=61576789070336",
    "https://www.linkedin.com/company/107387708/",
    "https://www.youtube.com/@Brandinghourhours",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      // font variables on <html> so the :root tokens (--fh, --fb, --fm, --fa) can resolve them
      className={fontVars}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: htmlFlags }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          // after the page has loaded, so the tag scripts (GTM, GA4, Meta pixel, ~300 KB) do not compete with the
          // page on a phone. Every visit is still tracked. (PageSpeed, Dec 2026)
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f); })(window,document,'script','dataLayer','GTM-PGTHPFTX');`,
          }}
        />
      </head>
      <body
        className="antialiased"
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PGTHPFTX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* adds .in to .reveal elements and counts up [data-count] numbers on every page */}
        <RevealObserver />
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
        {/* the skater along the bottom of every page, and cards that lean to the mouse */}
        <Play />
      </body>
    </html>
  );
}
