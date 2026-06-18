import type { Metadata } from "next";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Today's Kids · Children's outfitter on South Main, Orange NJ",
  description:
    "A warm neighborhood children's clothing store on South Main Street in the City of Orange, NJ. Everyday play clothes to Sunday best, sizes for little ones through big kids. Stop in seven days a week.",
  openGraph: {
    title: "Today's Kids · Orange NJ",
    description:
      "Children's outfitter on South Main Street. Everyday to Sunday best, dressed for every season.",
    type: "website",
  },
  metadataBase: new URL("https://todays-kids.vercel.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=sentient@300,400,500,700&f[]=switzer@400,500,600&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
