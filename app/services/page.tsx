import type { Metadata } from "next";
import ServicesPage from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore TezSar Technology's web development, software engineering, mobile app development, UI/UX design, AI automation and cloud infrastructure services.",
};

export default function Page() {
  return <ServicesPage />;
}
