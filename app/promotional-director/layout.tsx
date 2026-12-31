import type { Metadata } from "next";
import localFont from "next/font/local";

// Geist SemiBold Italic from Vercel (SIL Open Font License, see app/fonts/Geist-OFL.txt).
// Used only by the closing lines of the career cards.
const geistItalic = localFont({
  src: "../fonts/Geist-SemiBoldItalic.woff2",
  weight: "600",
  style: "italic",
  variable: "--font-geist-italic",
  display: "swap",
  preload: false,
});

const githubPagesBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Promotional Director | bespoke MKTG",
  description:
    "Your own Director of Promotions for an independent bar, club or restaurant, without the full-time salary.",
  openGraph: {
    type: "website",
    siteName: "bespoke MKTG",
    title: "Promotional Director | bespoke MKTG",
    description:
      "Senior promotional direction for independent bars, clubs and restaurants, without adding another full-time salary to payroll.",
    url: `${githubPagesBasePath}/promotional-director/`,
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
    title: "Promotional Director | bespoke MKTG",
    description:
      "Senior promotional direction for independent bars, clubs and restaurants, without adding another full-time salary to payroll.",
    images: [`${githubPagesBasePath}/og/make-a-scene.jpg`],
  },
};

export default function PromotionalDirectorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className={geistItalic.variable} style={{ display: "contents" }}>{children}</div>;
}
