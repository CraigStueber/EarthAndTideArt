import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://earthandtideart.com"),

  title: {
    default: "Earth & Tide Art | Original Artwork",
    template: "%s | Earth & Tide Art",
  },

  description:
    "Explore Earth & Tide Art, an independent artist's gallery inspired by nature, wildlife, and the beauty of the natural world.",

  applicationName: "Earth & Tide Art",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Earth & Tide Art",
    description: "Original artwork inspired by the natural world.",
    url: "https://earthandtideart.com",
    siteName: "Earth & Tide Art",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <SiteHeader />

        <main id="main-content" className="site-main">
          {children}
        </main>

        <SiteFooter />
      </body>
    </html>
  );
}
