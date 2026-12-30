import type { Metadata } from "next";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const githubPagesBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Netlify sets URL to the project's primary address at build time (bespoke-mktg.com once the
// domain is connected). Link previews need absolute image URLs, so they resolve against it.
const siteUrl = process.env.URL ?? "https://bespoke-mktg.com";

const homeDescription =
  "Senior creative direction for brands that refuse to look like everyone else. 30+ years in nightlife, hospitality and experiential marketing.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "bespoke MKTG | Nothing about your brand gets recycled",
  openGraph: {
    type: "website",
    siteName: "bespoke MKTG",
    title: "bespoke MKTG | Nothing about your brand gets recycled",
    description: homeDescription,
    images: [
      {
        url: `${githubPagesBasePath}/og/make-a-scene.jpg`,
        width: 1200,
        height: 630,
        alt: "Make a scene. The bespoke MKTG black sheep in sunglasses and a magenta bow tie.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "bespoke MKTG | Nothing about your brand gets recycled",
    description: homeDescription,
    images: [`${githubPagesBasePath}/og/make-a-scene.jpg`],
  },
  description:
    "Senior creative direction for brands that refuse to look like everyone else. 30+ years in nightlife, hospitality and experiential marketing.",
  icons: {
    icon: `${githubPagesBasePath}/favicon.svg`,
    shortcut: `${githubPagesBasePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: "(function(){var hour=new Date().getHours();document.documentElement.dataset.theme=hour>=22||hour<6?'night':'day'})()"}} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
