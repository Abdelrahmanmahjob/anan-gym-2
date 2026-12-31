"use client";

import { useSitePreferences } from "@/components/providers/site-preferences";
import { PageHero, type PageHeroContent } from "@/components/shared/page-hero";

const entries = {
  about: {
    en: { title: ["About", "."], breadcrumb: ["Home", "About"] },
    ar: { title: ["من ", "نحن."], breadcrumb: ["الرئيسية", "من نحن"] },
  },
  services: {
    en: { title: ["Elevate your\n", "workout."], breadcrumb: ["Home", "Services"] },
    ar: { title: ["ارتقِ\n", "بتمرينك."], breadcrumb: ["الرئيسية", "الخدمات"] },
  },
  plans: {
    en: { title: ["Membership ", "packages"], breadcrumb: ["Home", "Membership Plans"] },
    ar: { title: ["باقات ", "العضوية"], breadcrumb: ["الرئيسية", "باقات العضوية"] },
  },
  blog: {
    en: { title: ["Latest ", "posts."], breadcrumb: ["Home", "Blog"] },
    ar: { title: ["أحدث ", "المقالات."], breadcrumb: ["الرئيسية", "المدونة"] },
  },
  terms: {
    en: { title: ["Terms & ", "conditions."], breadcrumb: ["Home", "Terms & Conditions"] },
    ar: { title: ["الشروط ", "والأحكام."], breadcrumb: ["الرئيسية", "الشروط والأحكام"] },
  },
  privacy: {
    en: { title: ["Privacy ", "policy."], breadcrumb: ["Home", "Privacy Policy"] },
    ar: { title: ["سياسة ", "الخصوصية."], breadcrumb: ["الرئيسية", "سياسة الخصوصية"] },
  },
  classes: {
    en: { title: ["Upcoming\n", "classes."], breadcrumb: ["Home", "Classes"] },
    ar: { title: ["الحصص\n", "القادمة."], breadcrumb: ["الرئيسية", "الحصص"] },
  },
  timetable: {
    en: { title: ["Class\n", "timetable."], breadcrumb: ["Home", "Timetable"] },
    ar: { title: ["جدول\n", "الحصص."], breadcrumb: ["الرئيسية", "الجدول"] },
  },
  trainers: {
    en: { title: ["Meet the\n", "team."], breadcrumb: ["Home", "Trainers"] },
    ar: { title: ["تعرّف على\n", "الفريق."], breadcrumb: ["الرئيسية", "المدربون"] },
  },
  contact: {
    en: { title: ["Meet our fitness\n", "experts here."], breadcrumb: ["Home", "Contact"] },
    ar: { title: ["تواصل مع\n", "خبرائنا."], breadcrumb: ["الرئيسية", "تواصل معنا"] },
  },
  login: {
    en: { title: ["Member ", "login."], breadcrumb: ["Home", "Login"] },
    ar: { title: ["دخول ", "الأعضاء."], breadcrumb: ["الرئيسية", "تسجيل الدخول"] },
  },
  "forgot-password": {
    en: { title: ["Forgot ", "password?"], breadcrumb: ["Home", "Login", "Forgot password"] },
    ar: { title: ["نسيت ", "كلمة المرور؟"], breadcrumb: ["الرئيسية", "الدخول", "نسيت كلمة المرور"] },
  },
  join: {
    en: { title: ["Join ", "us."], breadcrumb: ["Home", "Register"] },
    ar: { title: ["انضم ", "إلينا."], breadcrumb: ["الرئيسية", "التسجيل"] },
  },
} as const;

export type RouteHeroSection = keyof typeof entries;

export function RouteHeading({ section }: { section: RouteHeroSection }) {
  const { locale } = useSitePreferences();
  const entry = entries[section][locale];
  const content: PageHeroContent = {
    title: [{ text: entry.title[0] }, { text: entry.title[1], accent: true }],
    breadcrumb: entry.breadcrumb.map((label, index) => ({ label, href: section === "forgot-password" && index === 1 ? "/login" : (section === "blog" || section === "terms" || section === "privacy" || section === "forgot-password") && index === 0 ? "/home" : undefined })),
    breadcrumbLabel: locale === "ar" ? "مسار التنقل" : "Breadcrumb",
  };
  return <PageHero locale={locale} content={content} />;
}
