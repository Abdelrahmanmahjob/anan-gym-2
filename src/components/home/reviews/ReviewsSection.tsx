"use client";

import { useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useEntered } from "@/components/home/shared/use-entered";
import { useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import styles from "./reviews-section.module.css";

const copy = {
  en: {
    eyebrow: "MEMBERS SAY", title: <>Real members,<br /><span>real results.</span></>, rating: "4.9 from 860 reviews", since: "Member since", quotes: [
      ["The 6AM HIIT class is the best part of my day.", "Abdullah S.", "2025"],
      ["Coaches actually remember your goals.", "Khalid A.", "2024"],
      ["Clean, open late, never too crowded.", "Majed M.", "2025"],
      ["The app streak keeps me coming back.", "Yazeed K.", "2023"],
      ["Lost 9 kg in four months. No magic, just a good plan.", "Turki R.", "2025"],
    ],
  },
  ar: {
    eyebrow: "أعضاؤنا", title: <>أعضاء حقيقيين،<br /><span>ونتائج حقيقية.</span></>, rating: "4.9 من 860 مراجعة", since: "عضو منذ", quotes: [
      ["كلاس HIIT الساعة 6 الصبح أحلى شي في يومي.", "عبدالله س.", "2025"],
      ["المدربين فعلًا يتذكرون أهدافك.", "خالد ع.", "2024"],
      ["نظيف ومفتوح لين متأخر وما يزدحم.", "ماجد م.", "2025"],
      ["سلسلة التطبيق تخليني أرجع كل يوم.", "يزيد ك.", "2023"],
      ["نزلت 9 كيلو في أربع شهور. بدون سحر، بس خطة صح.", "تركي ر.", "2025"],
    ],
  },
} as const;

const rotations = [-3, 2, -1, -2, 1] as const;
const desktopCards = [styles.card1, styles.card2, styles.card3, styles.card4, styles.card5] as const;

export function ReviewsSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const { ref, entered } = useEntered();
  const { dragHandlers, isDragging } = useHorizontalDrag(locale === "ar");
  const [active, setActive] = useState(0);
  return (
    <section id="reviews" ref={ref} className={`${styles.section} ${entered ? styles.entered : ""}`} data-locale={locale} aria-labelledby="reviews-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 id="reviews-title">{t.title}</h2>
          <p className={styles.rating}><strong>4.9</strong><span aria-label="5 stars">★★★★★</span><small>{t.rating}</small></p>
        </header>
        <div className={styles.desktopGrid}>
          {t.quotes.map(([quote, name, year], i) => <article key={name} className={`${styles.card} ${desktopCards[i]}`} style={{ "--rotation": `${rotations[i]}deg`, "--card-index": i } as React.CSSProperties}>
            <span className={styles.tape} aria-hidden="true" /><span className={styles.stars} aria-label="5 stars">★★★★★</span>
            <blockquote lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>{quote}</blockquote><strong>{name}</strong><small>{t.since} {year}</small>
          </article>)}
        </div>
        <div id="reviews-track" className={styles.mobileTrack + (isDragging ? " " + styles.dragging : "")} dir={locale === "ar" ? "rtl" : "ltr"} {...dragHandlers} onScroll={(event) => {
          const viewport = event.currentTarget;
          const bounds = viewport.getBoundingClientRect();
          const center = (bounds.left + bounds.right) / 2;
          let nearest = 0;
          let distance = Infinity;
          Array.from(viewport.children).forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const offset = Math.abs((rect.left + rect.right) / 2 - center);
            if (offset < distance) { distance = offset; nearest = index; }
          });
          setActive(nearest);
        }}>
          {t.quotes.map(([quote, name, year], i) => <article key={name} className={`${styles.card} ${styles.mobileCard}`} style={{ "--rotation": `${rotations[i]}deg` } as React.CSSProperties}><span className={styles.tape} aria-hidden="true" /><span className={styles.stars} aria-label="5 stars">★★★★★</span><blockquote lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>{quote}</blockquote><strong>{name}</strong><small>{t.since} {year}</small></article>)}
        </div>
        <div className={styles.dots} aria-label={locale === "ar" ? "شرائح التقييمات" : "Review slides"}>{t.quotes.map(([name], i) => <button key={name} type="button" aria-label={`${locale === "ar" ? "التقييم" : "Review"} ${i + 1}`} aria-current={active === i ? "true" : undefined} className={active === i ? styles.dotActive : ""} onClick={() => document.getElementById("reviews-track")?.children[i]?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "center" })} />)}</div>
      </div>
    </section>
  );
}
