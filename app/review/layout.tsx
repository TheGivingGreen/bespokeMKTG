import type { Metadata } from "next";

// Review page for Ozzie: interaction options side by side. Not linked and not indexed.
export const metadata: Metadata = {
  title: "Review options | bespoke MKTG",
  robots: { index: false, follow: false },
};

export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
