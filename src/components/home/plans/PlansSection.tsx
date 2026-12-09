"use client";

import { useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { requestAuth } from "@/components/navigation/auth-events";
import { RiyalSymbol } from "@/components/ui/riyal-symbol";
import { useEntered } from "@/components/home/shared/use-entered";
import styles from "./plans-section.module.css";

const plans = [
  {
    id: "basic",
    name: ["Basic", "أساسية"],
    description: ["For getting started", "للبداية"],
    monthly: "199",
    yearly: "169",
    features: ["Gym floor access", "3 classes a week", "App & QR entry", "Locker"],
  },
  {
    id: "pro",
    name: ["Pro", "برو"],
    description: ["For training most days", "للتمرين أغلب الأيام"],
    monthly: "299",
    yearly: "254",
    features: ["Everything in Basic", "Unlimited classes", "Recovery zone", "1 PT session a month"],
    featured: true,
  },
  {
    id: "elite",
    name: ["Elite", "النخبة"],
    description: ["For serious progress", "لتقدّم جاد"],
    monthly: "449",
    yearly: "382",
    features: ["Everything in Pro", "4 PT sessions a month", "Nutrition plan", "2 guest passes"],
  },
] as const;

const featureArabic = [
  ["دخول صالة الأجهزة", "3 كلاسات بالأسبوع", "التطبيق والدخول برمز QR", "خزانة"],
  ["كل مزايا الأساسية", "كلاسات بلا حدود", "منطقة الاستشفاء", "جلسة تدريب شخصي شهريًا"],
  ["كل مزايا برو", "4 جلسات تدريب شخصي شهريًا", "خطة تغذية", "دعوتان لضيوف"],
] as const;

const copy = {
  en: {
    eyebrow: "MEMBERSHIP",
    heading: ["Pick your", "pass."],
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save 15%",
    entry: "ADMIT ONE",
    month: "/ month",
    yearNote: "Billed yearly · Save 15%",
    choose: (name: string) => `Choose ${name}`,
    popular: "MOST LOVED",
    currency: "Saudi riyals",
  },
  ar: {
    eyebrow: "العضوية",
    heading: ["اختر", "تذكرتك."],
    monthly: "شهري",
    yearly: "سنوي",
    save: "وفّر 15%",
    entry: "تذكرة دخول",
    month: "/ شهريًا",
    yearNote: "دفع سنوي · وفّر 15%",
    choose: (name: string) => `اختر ${name}`,
    popular: "الأكثر طلبًا",
    currency: "ريال سعودي",
  },
} as const;

export function PlansSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const { ref, entered } = useEntered();

  return (
    <section
      id="plans"
      ref={ref}
      className={`${styles.section} ${entered ? styles.entered : ""}`}
      data-locale={locale}
      aria-labelledby="plans-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 id="plans-title"><span>{t.heading[0]}</span><span>{t.heading[1]}</span></h2>
          <div className={styles.billing} role="group" aria-label={locale === "ar" ? "دورية الدفع" : "Billing period"}>
            <button type="button" aria-pressed={billing === "monthly"} className={billing === "monthly" ? styles.billingActive : ""} onClick={() => setBilling("monthly")}>{t.monthly}</button>
            <button type="button" aria-pressed={billing === "yearly"} className={billing === "yearly" ? styles.billingActive : ""} onClick={() => setBilling("yearly")}>
              {t.yearly}<span>{t.save}</span>
            </button>
          </div>
        </header>
        <div className={styles.plansGrid}>
          {plans.map((plan, planIndex) => {
            const name = plan.name[locale === "ar" ? 1 : 0];
            const featured = "featured" in plan && plan.featured;
            const amount = billing === "monthly" ? plan.monthly : plan.yearly;
            const features = locale === "ar" ? featureArabic[planIndex] : plan.features;
            return (
              <article className={`${styles.planCard} ${featured ? styles.featured : ""}`} key={plan.id}>
                {featured && <span className={styles.popular}>{t.popular}</span>}
                <div className={styles.ticketTop}>
                  <p className={styles.admit}>{t.entry}</p>
                  <h3>{name}</h3>
                  <p className={styles.description}>{plan.description[locale === "ar" ? 1 : 0]}</p>
                  <div className={styles.price} key={`${billing}-${plan.id}`}>
                    <RiyalSymbol label={t.currency} />
                    <strong>{amount}</strong>
                    <span>{t.month}</span>
                  </div>
                  {billing === "yearly" && <p className={styles.yearNote}>{t.yearNote}</p>}
                </div>
                <div className={styles.ticketPerforation} aria-hidden="true"><span /><span /></div>
                <div className={styles.ticketBottom}>
                  <ul>
                    {features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <button type="button" className={styles.choose} onClick={() => requestAuth("signup")}>
                    {t.choose(name)}<span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
