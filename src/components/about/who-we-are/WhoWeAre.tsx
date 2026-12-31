"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import styles from "./who-we-are.module.css";

const copy = {
  en: {
    eyebrow: "WHO WE ARE", title: "Empowering your", accent: "fitness journey.",
    badge: "Certified coaches",
    body: "Welcome to Anan Sustainability, where a healthier, happier you starts with personalized training and a supportive community. Our studio is a space for transformation, where people of every fitness level come together to reach their goals. With a focus on innovation and inclusivity, training here is more than a workout — it’s a lifestyle.",
    stats: [["10+", "Years of experience"], ["50+", "Expert coaches"], ["98%", "Member satisfaction"]],
    photos: ["Hexagonal dumbbells on a rack in a neon-lit gym.", "Rolled yoga mats, blocks, and a strap arranged on a studio floor."],
  },
  ar: {
    eyebrow: "من نحن", title: "نمكّنك في", accent: "رحلة لياقتك.",
    badge: "مدربون معتمدون",
    body: "أهلًا بك في عنان، حيث تبدأ نسختك الأكثر صحة وسعادة مع تدريب شخصي ومجتمع داعم. الاستوديو مساحة للتحوّل يجتمع فيها الناس من كل المستويات لتحقيق أهدافهم. ومع تركيزنا على الابتكار والشمول، التمرين هنا أكثر من مجرد تمرين — إنه أسلوب حياة.",
    stats: [["+10", "سنوات خبرة"], ["+50", "مدربًا خبيرًا"], ["98%", "رضا الأعضاء"]],
    photos: ["أثقال سداسية على رف في نادٍ بإضاءة نيون.", "حصائر يوغا وكتل وحزام في الاستوديو."],
  },
} as const;

export function WhoWeAre() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const revealRef = useScrollReveal(locale);
  return (
    <section ref={revealRef} className={styles.section + " " + revealStyles.scope} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="who-title" data-reveal-sequence="collage">
      <div className={styles.layout}>
        <div className={styles.collage} dir="ltr">
          <Image data-reveal="photo-main" className={styles.mainPhoto} src="/images/about/who-we-are/photo-main.png" alt={t.photos[0]} fill sizes="(max-width: 767px) 60vw, 360px" />
          <Image data-reveal="photo-secondary" className={styles.secondaryPhoto} src="/images/about/who-we-are/photo-secondary.png" alt={t.photos[1]} fill sizes="(max-width: 767px) 48vw, 300px" />
          <span data-reveal="ring" className={styles.ring} aria-hidden="true" />
          <div data-reveal="badge" className={styles.badge} dir={locale === "ar" ? "rtl" : "ltr"}>
            <span className={styles.check}><Image src="/images/about/who-we-are/badge-check.svg" width={22} height={22} alt="" /></span>
            {t.badge}
          </div>
        </div>
        <div className={styles.copy}>
          <p data-reveal="eyebrow" className={styles.eyebrow}><span aria-hidden="true" />{t.eyebrow}</p>
          <h2 data-reveal="heading" id="who-title">{t.title}<br /><span>{t.accent}</span></h2>
          <p data-reveal="body" className={styles.body}>{t.body}</p>
          <div className={styles.stats}>
            {t.stats.map(([value, label], index) => <div data-reveal="stat" style={{ "--reveal-index": index } as CSSProperties} className={styles.stat} key={label}><strong><bdi dir="ltr">{value}</bdi></strong><span>{label}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
