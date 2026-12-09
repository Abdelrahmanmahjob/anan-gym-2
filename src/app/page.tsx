import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services/ServicesSection";
import { OfferSection } from "@/components/home/offer/OfferSection";
import { ClassesSection } from "@/components/home/classes/ClassesSection";
import { CoachesSection } from "@/components/home/coaches/CoachesSection";
import { PlansSection } from "@/components/home/plans/PlansSection";
import { AppSection } from "@/components/home/app/AppSection";
import { ReviewsSection } from "@/components/home/reviews/ReviewsSection";
import { FAQSection } from "@/components/home/faq/FAQSection";

export default function Home() {
  return <main>
    <Hero />
    <ServicesSection />
    <OfferSection />
    <ClassesSection />
    <CoachesSection />
    <PlansSection />
    <AppSection />
    <ReviewsSection />
    <FAQSection />
  </main>;
}
