"use client";

import Image from "next/image";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useEntered } from "@/components/home/shared/use-entered";
import styles from "./app-section.module.css";

const copy = {
  en: {
    eyebrow: "THE APP",
    title: ["Keep the", "streak alive."],
    benefits: ["Book classes in two taps", "Track your streak and records", "Scan in with your QR"],
    greeting: "Good evening,",
    name: "Fahad",
    day: "day streak",
    days: ["S", "M", "T", "W", "T", "F", "S"],
    record: "🏆 New record!",
    next: "Next class",
    className: "HIIT · 18:00",
    qr: "QR",
    streak: "day",
  },
  ar: {
    eyebrow: "التطبيق",
    title: ["خلّ السلسلة", "مستمرة."],
    benefits: ["احجز كلاسك بضغطتين", "تابع سلسلتك وأرقامك", "ادخل برمز QR"],
    greeting: "مساء الخير،",
    name: "فهد",
    day: "يوم متتالي",
    days: ["ح", "ن", "ث", "ر", "خ", "ج", "س"],
    record: "🏆 رقم قياسي جديد!",
    next: "الكلاس القادم",
    className: "HIIT · 18:00",
    qr: "QR",
    streak: "يوم",
  },
} as const;

export function AppSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const { ref, entered } = useEntered();
  const stores = ["app-store.svg", "google-play.svg"] as const;

  return (
    <section
      id="app"
      ref={ref}
      className={`${styles.section} ${entered ? styles.entered : ""}`}
      data-locale={locale}
      aria-labelledby="app-title"
    >
      <div className={styles.appPanel}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 id="app-title"><span>{t.title[0]}</span><span>{t.title[1]}</span></h2>
          <ol className={styles.benefits}>
            {t.benefits.map((benefit, index) => (
              <li key={benefit}><span>{index + 1}</span>{benefit}</li>
            ))}
          </ol>
          <div className={styles.storeBadges} aria-label={locale === "ar" ? "متاجر التطبيقات" : "App stores"}>
            {stores.map((file) => (
              <span className={styles.storeBadge} key={file}>
                <Image
                  src={`/brand/store/${file}`}
                  alt={file === "app-store.svg" ? "App Store" : "Google Play"}
                  width={file === "app-store.svg" ? 151 : 164}
                  height={46}
                />
              </span>
            ))}
          </div>
        </div>

        <div className={styles.deviceStage} aria-label={locale === "ar" ? "معاينة تطبيق النادي" : "Gym app preview"}>
          <span className={styles.streakBadge} aria-hidden="true"><span>🔥</span><strong>7</strong><small>{t.streak}</small></span>
          <div className={styles.phone}>
            <div className={styles.speaker} aria-hidden="true" />
            <div className={styles.phoneContent}>
              <p className={styles.greeting}>{t.greeting}</p>
              <strong className={styles.memberName}>{t.name}</strong>
              <div className={styles.streakCard}>
                <span className={styles.flame} aria-hidden="true">🔥</span>
                <span className={styles.record}>{t.record}</span>
                <strong className={styles.streakCount}>12</strong>
                <span className={styles.streakCaption}>{t.day}</span>
                <div className={styles.weekDays}>
                  {t.days.map((day, index) => <span className={index < 6 ? styles.completedDay : ""} key={`${day}-${index}`}>{day}</span>)}
                </div>
              </div>
              <div className={styles.nextClass}>
                <span>{t.next}</span>
                <strong>{t.className}</strong>
              </div>
              <div className={styles.qrButton}>{t.qr}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
