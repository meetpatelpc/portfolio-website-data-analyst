import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Meet Patel — Data Analyst Portfolio",
  description:
    "Interactive Next.js portfolio of Meet Patel — Data Analyst pursuing M.Sc. (IT). Skilled in SQL (MySQL), Python, Power BI, relational data modeling, MongoDB, and business visualization.",
  keywords: [
    "Meet Patel",
    "Data Analyst",
    "SQL",
    "MySQL",
    "Python",
    "Power BI",
    "MongoDB",
    "Matplotlib",
    "Seaborn",
    "CHARUSAT",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Meet Patel" }],
  openGraph: {
    title: "Meet Patel — Data Analyst Portfolio",
    description:
      "Detail-oriented Data Analyst specializing in SQL database querying, relational data modeling, Python analytics, and Power BI visualizations.",
    type: "website",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%230F766E'/%3E%3Crect x='14' y='34' width='8' height='16' rx='2' fill='%23F8FAFC'/%3E%3Crect x='28' y='24' width='8' height='26' rx='2' fill='%23F59E0B'/%3E%3Crect x='42' y='14' width='8' height='36' rx='2' fill='%23F8FAFC'/%3E%3C/svg%3E",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Meet Patel",
  jobTitle: "Data Analyst",
  email: "mailto:patelmeet6115@gmail.com",
  telephone: "+91-99045-83634",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Khambhat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/meetpatelpc",
    "https://linkedin.com/in/meet-patel-938a16343",
  ],
  knowsLanguage: ["English", "Hindi", "Gujarati"],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Smt. Chandaben Mohanbhai Patel Institute of Computer Applications (CMPICA), CHARUSAT",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "N.V. Patel College of Pure and Applied Science, CVM University",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('mp-theme');if(s==='light'||s==='dark'){document.documentElement.setAttribute('data-theme',s);}else{document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
