import type { Metadata } from "next";
import ProcessPage from "@/components/process/ProcessPage";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover how TezSar Technology approaches digital projects through discovery, planning, purposeful engineering and delivery.",
};

export default function Page() {
  return <ProcessPage />;
}
