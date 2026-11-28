import type { Metadata } from "next";
import WorkPage from "@/components/work/WorkPage";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore selected projects, digital experiences and technology solutions from TezSar Technology.",
};

export default function Page() {
  return <WorkPage />;
}
