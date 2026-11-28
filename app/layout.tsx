import type { Metadata, Viewport } from "next";

import "./globals.css";
import "@/components/navbar/Navigation.css";
import "@/components/footer/Footer.css";

import Navigation from "@/components/navbar/Navigation";
import Footer from "@/components/footer/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://tech.tezsar.in"),

  title: {
    default: "TezSar Technology | Engineering What Comes Next",
    template: "%s | TezSar Technology",
  },

  description:
    "TezSar Technology builds meaningful digital experiences through web development, software engineering, mobile applications, UI/UX design and intelligent automation.",

  applicationName: "TezSar Technology",

  keywords: [
    "TezSar Technology",
    "Web Development",
    "Software Engineering",
    "Mobile App Development",
    "UI UX Design",
    "AI Automation",
    "Digital Solutions",
    "Technology Services",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://tech.tezsar.in",
    siteName: "TezSar Technology",
    title: "TezSar Technology | Engineering What Comes Next",
    description:
      "Technology, creativity and engineering brought together to build meaningful digital solutions.",
    images: [
      {
        url: "/logo/logo.png",
        width: 512,
        height: 512,
        alt: "TezSar Technology",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171714",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
