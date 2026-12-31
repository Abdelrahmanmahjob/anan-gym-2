"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import styles from "./values.module.css";

const icons = ["community", "inclusivity", "innovation", "personalization"] as const;
const copy = {
  en: {
    eyebrow: "OUR CORE VALUES", title: "Values that guide", accent: "everything we do.",
    cards: [
      ["Community", "Building a culture of belonging and encouragement."],
      ["Inclusivity", "Welcoming every body type, ability, and fitness level."],
      ["Innovation", "Delivering modern training methods and technology."],
      ["Personalization", "Shaping programs around each member’s goals."],
    ],
  },
  ar: {
    eyebrow: "قيمنا", title: "قيم توجّه", accent: "كل ما نقوم به.",
    cards: [
      ["المجتمع", "نبني ثقافة انتماء وتشجيع."],
      ["الشمول", "نرحّب بكل الأجسام والقدرات والمستويات."],
      ["الابتكار", "نقدّم أساليب تدريب وتقنيات حديثة."],
      ["التخصيص", "نصمّم البرامج حول أهداف كل عضو."],
    ],
  },
} as const;

export function Values() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const revealRef = useScrollReveal(locale);
  return (
    <section ref={revealRef} className={styles.section + " " + revealStyles.scope} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="values-title">
      <div className={styles.stage}>
        <header className={styles.header}>
          <p data-reveal="eyebrow"><span aria-hidden="true" />{t.eyebrow}</p>
          <h2 data-reveal="heading" id="values-title">{t.title}<br /><span>{t.accent}</span></h2>
        </header>
        <div className={styles.rail} role="region" aria-labelledby="values-title" tabIndex={0}>
          {t.cards.map(([title, body], index) => (
            <article data-reveal="card" style={{ "--reveal-index": index } as CSSProperties} className={styles.card} key={icons[index]}>
              <div className={styles.cardTop}>
                <span className={styles.icon}><Image src={`/images/about/values/${icons[index]}.svg`} width={22} height={22} alt="" /></span>
                <span className={styles.index} dir="ltr">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
