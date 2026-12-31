import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import SmoothScrollProvider from "../components/SmoothScrollProvider";
import { resumeData } from "../data/resumeData";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://hetkikani.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Het Kikani — Aspiring AI/ML Engineer | Data Science",
    template: "%s | Het Kikani",
  },
  description:
    "Portfolio of Het Kikani, an aspiring AI/ML engineer and Data Science student in Ahmedabad, India building practical machine learning applications, predictive models, and full-stack software.",
  keywords: [
    "Het Kikani",
    "AI/ML Engineer",
    "Data Science",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "NLP",
    "XGBoost",
    "SHAP",
    "FastAPI",
    "Streamlit",
    "Portfolio",
    "Ahmedabad",
    "Ananta Duology",
  ],
  authors: [{ name: resumeData.personal.name, url: SITE_URL }],
  creator: resumeData.personal.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Het Kikani — Portfolio",
    title: "Het Kikani — Aspiring AI/ML Engineer | Data Science",
    description:
      "Practical AI/ML applications, predictive models, data science case studies, and full-stack software built by Het Kikani in Ahmedabad, India.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Het Kikani — Aspiring AI/ML Engineer | Data Science",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Het Kikani — Aspiring AI/ML Engineer | Data Science",
    description:
      "Practical AI/ML applications, predictive models, data science case studies, and full-stack software by Het Kikani.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: resumeData.personal.name,
  jobTitle: resumeData.personal.headline,
  description: resumeData.personal.summary,
  url: SITE_URL,
  email: `mailto:${resumeData.contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressCountry: "IN",
  },
  alumniOf: resumeData.education.map((edu) => ({
    "@type": "EducationalOrganization",
    name: edu.institution,
  })),
  sameAs: [resumeData.contact.github, resumeData.contact.linkedin].filter(Boolean),
  knowsLanguage: resumeData.languages,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
