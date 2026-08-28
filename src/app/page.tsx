import Aibanner from "@/components/Aibanner";
import MotorcycleBanner from "@/components/Banner";
import DualImageSection from "@/components/DualImageSection";
import TestimonialsBar from "@/components/TestimonialBaar";
import Benefits from "@/components/Benefits";
import FeaturedIn from "@/components/Feature";
import ScrollingLogos from "@/components/Scrollbar";
import NewEditsSection from "@/components/NewEditsSection/NewEditsSection";

export default function Home() {
  return (
    <>
      <Aibanner />
      <DualImageSection />
      <NewEditsSection />
      <Benefits />
      <TestimonialsBar />
      <MotorcycleBanner />
      <FeaturedIn />
      <ScrollingLogos />
    </>
  );
}
