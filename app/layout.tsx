import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "American Dream | World's Premier Entertainment-Retail Destination",
  description:
    "American Dream — 3 million square feet of luxury retail, world-class entertainment, and experiential dining. Minutes from Manhattan.",
  openGraph: {
    title: "American Dream | Where Global Brands Become Experiences",
    description:
      "The Western Hemisphere's most extraordinary entertainment-retail destination.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050507",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ad-black text-ad-white antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
