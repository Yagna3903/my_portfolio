import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/content/portfolio";
import { barColor, social } from "@/lib/site";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

const name = `${profile.firstName} ${profile.lastName}`;
const title = `${name} | ${profile.title}`;
const description = `${profile.title} at ${profile.employer} in the ${profile.location}. Production AI systems: retrieval, evaluation, security, voice, and the .NET and Azure backends behind them.`;

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${name}` },
  description,
  alternates: { canonical: `${profile.siteUrl}/` },
  openGraph: { type: "website", siteName: name, locale: "en_CA", url: `${profile.siteUrl}/`, ...social(title, description) },
  twitter: { card: "summary_large_image", ...social(title, description) },
};

// Tells search engines who the site is about.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle: profile.title,
  worksFor: { "@type": "Organization", name: profile.employer },
  url: `${profile.siteUrl}/`,
  sameAs: [profile.linkedin, profile.github],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: barColor.light },
    { media: "(prefers-color-scheme: dark)", color: barColor.dark },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${mona.variable} tone-paper font-sans`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#main" className="tone-ink fixed left-4 top-4 z-[60] -translate-y-24 rounded-md px-4 py-3 focus:translate-y-0 print:hidden">Skip to content</a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
