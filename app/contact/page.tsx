import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with TezSar Technology to discuss your ideas, project requirements and digital transformation goals.",
};

export default function Page() {
  return <ContactPage />;
}
