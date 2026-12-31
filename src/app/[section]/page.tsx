import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RouteLoading } from "@/components/shared/RouteLoading";
import { Services } from "@/components/services/Services";
import { ClassesSection } from "@/components/home/classes/ClassesSection";
import { CoachesSection } from "@/components/home/coaches/CoachesSection";
import { RouteHeading, type RouteHeroSection } from "@/components/navigation/RouteHeading";
import { WhoWeAre } from "@/components/about/who-we-are/WhoWeAre";
import { Values } from "@/components/about/values/Values";
import { Experience } from "@/components/about/experience/Experience";
import { Timetable } from "@/components/timetable/Timetable";
import { PlansSection } from "@/components/home/plans/PlansSection";
import { BlogPosts } from "@/components/blog/BlogPosts";
import { ContactSection } from "@/components/contact/ContactSection";
import { LegalSections } from "@/components/legal/LegalSections";
import { LoginSection } from "@/components/login/LoginSection";
import { JoinSection } from "@/components/join/JoinSection";
import { ForgotPasswordSection } from "@/components/forgot-password/ForgotPasswordSection";

const sections = ["about", "services", "plans", "blog", "terms", "privacy", "classes", "timetable", "trainers", "contact", "login", "join", "forgot-password"] as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

type SectionPageProps = { params: Promise<{ section: string }> };

export default function SectionPage({ params }: SectionPageProps) {
  return <Suspense fallback={<RouteLoading />}><SectionContent params={params} /></Suspense>;
}

async function SectionContent({ params }: SectionPageProps) {
  const { section } = await params;
  if (!sections.includes(section as RouteHeroSection)) notFound();

  return (
    <main>
      <RouteHeading section={section as RouteHeroSection} />
      {section === "about" && <><WhoWeAre /><Values /><Experience /></>}
      {section === "services" && <Services />}
      {section === "plans" && <PlansSection />}
      {section === "blog" && <BlogPosts />}
      {section === "contact" && <ContactSection />}
      {section === "login" && <LoginSection />}
      {section === "join" && <JoinSection />}
      {section === "forgot-password" && <ForgotPasswordSection />}
      {(section === "terms" || section === "privacy") && <LegalSections type={section} />}
      {section === "classes" && <ClassesSection />}
      {section === "timetable" && <Timetable />}
      {section === "trainers" && <CoachesSection />}
    </main>
  );
}
