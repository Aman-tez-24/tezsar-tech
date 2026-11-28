import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tech.tezsar.in"),
  title: {
    default: "TezSar Technology | Building Digital Possibilities",
    template: "%s | TezSar Technology",
  },
  description:
    "TezSar Technology builds digital products, software applications and intelligent technology solutions for modern businesses.",
  applicationName: "TezSar Technology",
  keywords: [
    "TezSar Technology",
    "Web Development",
    "App Development",
    "Software Development",
    "AI and Machine Learning",
    "Automation",
    "Cloud Solutions",
  ],
  openGraph: {
    title: "TezSar Technology",
    description:
      "Engineering digital experiences and building technology for tomorrow.",
    url: "https://tech.tezsar.in",
    siteName: "TezSar Technology",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
