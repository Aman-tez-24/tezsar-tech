import type { Metadata } from "next";
import GetStartedPage from "@/components/get-started/GetStartedPage";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Start your next digital project with TezSar Technology. Share your requirements and explore how we can turn your ideas into meaningful digital solutions.",
};

export default function Page() {
  return <GetStartedPage />;
}
