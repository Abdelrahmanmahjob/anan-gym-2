"use client";

import { PageHero, type NotFoundHeroContent } from "@/components/shared/page-hero";
import { useSitePreferences } from "@/components/providers/site-preferences";

const content = {
  en: {
    badge: "ERROR 404 · PAGE NOT FOUND",
    title: [{ text: "Off the " }, { text: "track.", accent: true }],
    body: "The page you’re looking for moved or doesn’t exist. Let’s get you back on track.",
    primaryCta: { label: "Back to home", href: "/" },
    secondaryCta: { label: "Explore classes", href: "/classes" },
  },
  ar: {
    badge: "خطأ 404 · الصفحة غير موجودة",
    title: [{ text: "خرجت عن " }, { text: "المسار.", accent: true }],
    body: "الصفحة اللي تدورها انتقلت أو غير موجودة. خلّنا نرجعك للمسار الصحيح.",
    primaryCta: { label: "العودة للرئيسية", href: "/" },
    secondaryCta: { label: "استكشف الحصص", href: "/classes" },
  },
} satisfies Record<"en" | "ar", NotFoundHeroContent>;

export default function NotFound() {
  const { locale } = useSitePreferences();
  return <main><PageHero kind="notFound" locale={locale} content={content[locale]} /></main>;
}
