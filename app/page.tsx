import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import ServicesPreview from "@/components/home/ServicesPreview";
import Expertise from "@/components/home/Expertise";
import FeaturedWork from "@/components/home/FeaturedWork";
import SolutionsPreview from "@/components/home/SolutionsPreview";
import ProcessPreview from "@/components/home/ProcessPreview";
import WhyTezSar from "@/components/home/WhyTezSar";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <ServicesPreview />
      <Expertise />
      <FeaturedWork />
      <SolutionsPreview />
      <ProcessPreview />
      <WhyTezSar />
      <ContactCTA />
    </>
  );
}
