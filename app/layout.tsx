import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

const title = "Jerod Hollen — Solutions Engineer & Forward Deployed Engineer";
const description =
  "Solutions engineer and forward deployed engineer. Four years at Cloud Security Alliance turning ambiguous problems into integrations, self-serve tools, and production code. Open to remote US and San Diego.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jerodhollen.com"),
  title,
  description,
  keywords: [
    "Jerod Hollen",
    "Solutions Engineer",
    "Forward Deployed Engineer",
    "Cloud Security Alliance",
    "Ruby on Rails",
    "Next.js",
    "TypeScript",
    "San Diego",
  ],
  authors: [{ name: "Jerod Hollen", url: "https://jerodhollen.com" }],
  alternates: { canonical: "https://jerodhollen.com" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://jerodhollen.com",
    siteName: "Jerod Hollen",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jerod Hollen",
  jobTitle: "Solutions Engineer & Forward Deployed Engineer",
  email: "jerod.a.hollen@gmail.com",
  telephone: "+1-360-477-1854",
  url: "https://jerodhollen.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Western Washington University",
  },
  sameAs: [
    "https://www.linkedin.com/in/jerod-hollen/",
    "https://github.com/jhollen",
    "https://halfdollarhollen.com",
  ],
  knowsAbout: [
    "Solutions Engineering",
    "Forward Deployed Engineering",
    "Ruby on Rails",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Playwright",
    "Auth0",
    "OIDC",
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('jh-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="m-0 bg-paper p-0 font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
