import type { Metadata } from "next";
import SolutionsPage from "@/components/solutions/SolutionsPage";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore TezSar Technology solutions designed to help startups, growing businesses and established organizations build, improve and scale their digital operations.",
};

export default function Page() {
  return <SolutionsPage />;
}
