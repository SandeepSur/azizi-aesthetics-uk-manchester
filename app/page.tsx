import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RatingStrip } from "@/components/RatingStrip";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { YourTimeSection } from "@/components/YourTimeSection";
import { ClinicSection } from "@/components/ClinicSection";
import { AboutAdibah } from "@/components/AboutAdibah";
import { HowItWorks } from "@/components/HowItWorks";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { VisitSection } from "@/components/VisitSection";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { ButterflyFlight } from "@/components/ButterflyFlight";

export default function HomePage() {
  return (
    <>
      <Header activePath="/" />
      <ButterflyFlight />
      <main>
        <Hero />
        <RatingStrip />
        <TreatmentsSection />
        <YourTimeSection />
        <ClinicSection />
        <AboutAdibah />
        <HowItWorks />
        <ReviewsSection />
        <FaqSection />
        <VisitSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
