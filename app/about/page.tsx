import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover TezSar Technology, our approach to engineering, design and building meaningful digital solutions.",
};

export default function Page() {
  return <AboutPage />;
}
