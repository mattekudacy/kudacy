import type { Metadata } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const SITE_URL = "https://mattekudacy.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cyrus Mante | ML Engineer",
    template: "%s | Cyrus Mante",
  },
  description: "Professional portfolio of Cyrus Mante, experienced ML Engineer specializing in machine learning, deep learning, and intelligent system architecture.",
  icons: { icon: '/favicon.ico' },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Cyrus Mante",
    title: "Cyrus Mante | ML Engineer",
    description: "Professional portfolio of Cyrus Mante, experienced ML Engineer specializing in machine learning, deep learning, and intelligent system architecture.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyrus Mante | ML Engineer",
    description: "Professional portfolio of Cyrus Mante, experienced ML Engineer specializing in machine learning, deep learning, and intelligent system architecture.",
  },
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: "vNsSYP91tgKTP4BamgyPUliCJN-OLIqtOVFJUuuquAM",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Cyrus Mante",
  url: SITE_URL,
  image: `${SITE_URL}/images/me-cropped.jpg`,
  description: "ML Engineer specializing in machine learning, deep learning, and intelligent system architecture.",
  jobTitle: "ML Engineer",
  sameAs: [
    "https://github.com/mattekudacy",
    "https://linkedin.com/in/cyrusmante",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Cyrus Mante",
  url: SITE_URL,
  publisher: {
    "@type": "Person",
    name: "Cyrus Mante",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint to avoid a flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${jetbrainsMono.variable} ${outfit.variable} font-sans bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-300 min-h-screen antialiased selection:bg-primary/30`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
