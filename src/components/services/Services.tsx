"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import { useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import { serviceHref, serviceSlugs } from "./service-data";
import styles from "./services.module.css";

const services = [
  { photo: "strength-training", icon: "strength" },
  { photo: "cardio-blast", icon: "cardio" },
  { photo: "flexibility", icon: "flexibility" },
  { photo: "personal-coaching", icon: "coaching" },
] as const;

const copy = {
  en: {
    eyebrow: "CHOOSE OUR PATH", title: "Choose our path", accent: "to fitness.", cta: "View details  →",
    cards: [
      ["Strength Training", "Build muscle and increase stamina."],
      ["Cardio Blast", "Heart health and weight loss."],
      ["Flexibility", "Clarity, mobility, and recovery."],
      ["Personal Coaching", "One-to-one trainer support."],
    ],
  },
  ar: {
    eyebrow: "اختر مسارك", title: "اختر طريقك", accent: "نحو اللياقة.", cta: "عرض التفاصيل ←",
    cards: [
      ["تدريب القوة", "ابنِ العضلات وارفع تحمّلك."],
      ["كارديو بلاست", "صحة القلب وخسارة الوزن."],
      ["المرونة", "صفاء، مرونة، واستشفاء."],
      ["التدريب الشخصي", "دعم فردي من مدربك."],
    ],
  },
} as const;

export function Services() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const revealRef = useScrollReveal(locale);
  const { dragHandlers, isDragging } = useHorizontalDrag(locale === "ar", { allowLinkDrag: true });

  return (
    <section ref={revealRef} className={`${styles.section} ${revealStyles.scope}`} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="services-path-title">
      <div className={styles.stage}>
        <header className={styles.header}>
          <p data-reveal="eyebrow" className={styles.eyebrow}><span aria-hidden="true" />{t.eyebrow}</p>
          <h2 data-reveal="heading" id="services-path-title">{t.title}<br /><span>{t.accent}</span></h2>
        </header>
        <div {...dragHandlers} className={styles.cards} data-dragging={isDragging || undefined} role="region" aria-labelledby="services-path-title" tabIndex={0}>
          {services.map(({ photo, icon }, index) => (
            <article className={styles.card} key={photo} style={{ "--card-index": index } as CSSProperties}>
              <div className={styles.photo} data-reveal="service-photo">
                <Image src={`/images/services/${photo}.png`} alt="" fill sizes="(max-width: 767px) 246px, 240px" />
              </div>
              <div className={styles.body} data-reveal="service-body">
                <div className={styles.top}>
                  <span className={styles.index} dir="ltr">0{index + 1}</span>
                  <span className={styles.icon}><Image src={`/images/services/icon-${icon}.svg`} alt="" width={22} height={22} /></span>
                </div>
                <h3><Link href={serviceHref(serviceSlugs[index])} data-drag-link>{t.cards[index][0]}</Link></h3>
                <p>{t.cards[index][1]}</p>
                <span className={styles.cta}>{t.cta}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
