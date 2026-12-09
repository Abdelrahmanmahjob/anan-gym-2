"use client";

import Image from "next/image";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { CinematicHero } from "./cinematic-hero";
import styles from "./hero.module.css";

const copy = {
  en: {
    firstLine: "FEEL THE",
    secondLine: "ENERGY",
    script: "after every move.",
    description:
      "Classes, coaches and a plan that fits your week. Your first class is on us.",
    join: "Join now",
    trial: "Book a free trial",
    sticker: ["1ST", "CLASS", "FREE"],
    nextClass: "Next class",
    stats: [
      ["5AM–1AM", "EVERY DAY"],
      ["40+", "WEEKLY CLASSES"],
      ["1,200+", "MEMBERS"],
    ],
  },
  ar: {
    firstLine: "اشعر",
    secondLine: "بالطاقة",
    script: "بعد كل حركة.",
    description: "كلاسات ومدربون وباقة تناسب أسبوعك. وأول كلاس علينا.",
    join: "اشترك الآن",
    trial: "احجز تجربة مجانية",
    sticker: ["أول", "كلاس", "مجانًا"],
    nextClass: "الكلاس القادم",
    stats: [
      ["5ص–1ص", "كل يوم"],
      ["+40", "كلاس أسبوعيًا"],
      ["+1,200", "عضو"],
    ],
  },
} as const;

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 0c1.8 8.4 4.2 12.2 16 16-11.8 3.8-14.2 7.6-16 16C14.2 23.6 11.8 19.8 0 16 11.8 12.2 14.2 8.4 16 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Hero() {
  const { locale } = useSitePreferences();
  const t = copy[locale];

  return (
    <>
      <CinematicHero />
      <section
        className={`${styles.hero} ${styles.mobileHero}`}
        data-locale={locale}
        aria-labelledby="home-hero-title"
      >
        <div
          className={`${styles.glow} ${styles.glowOne}`}
          aria-hidden="true"
        />
        <div
          className={`${styles.glow} ${styles.glowTwo}`}
          aria-hidden="true"
        />
        <div
          className={`${styles.glow} ${styles.glowThree}`}
          aria-hidden="true"
        />

        <Image
          className={styles.athlete}
          src="/images/home/hero/jumping-athlete-cutout6.png"
          width={500}
          height={625}
          alt=""
          priority
          sizes="(max-width: 767px) 77vw, 500px"
        />
        <Image
          className={styles.hand}
          src="/images/home/hero/hand-dumbbell-cutout2.png"
          width={300}
          height={300}
          alt=""
          priority
          sizes="(max-width: 767px) 39vw, 300px"
        />

        <div className={styles.copy}>
          <h1 id="home-hero-title" className={styles.title}>
            <span className={styles.titleFirst}>{t.firstLine}</span>
            <span className={styles.titleSecond}>{t.secondLine}</span>
          </h1>
          <p className={styles.script}>{t.script}</p>
          <p className={styles.description}>{t.description}</p>
          <div className={styles.actions}>
            <a
              className={`${styles.cta} ${styles.ctaPrimary} c2-button button--primary`}
              href="#plans"
              dir="auto"
            >
              <span className="c2-button__label">{t.join}</span>
              <svg viewBox="0 0 16 12" aria-hidden="true">
                <path
                  d="M1 6h13M9 1l5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
              </svg>
            </a>
            <a
              className={`${styles.cta} ${styles.ctaSecondary} c2-button button--secondary`}
              href="#classes"
              dir="auto"
            >
              <span className="c2-button__label">{t.trial}</span>
            </a>
          </div>
        </div>

        <div className={styles.sticker} aria-hidden="true">
          {t.sticker.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div className={styles.nextClass}>
          <span className={styles.liveDot} aria-hidden="true" />
          <span>
            <small>{t.nextClass}</small>
            <strong dir="ltr">HIIT · 18:00</strong>
          </span>
        </div>
        <Sparkle className={`${styles.sparkle} ${styles.sparkleOne}`} />
        <Sparkle className={`${styles.sparkle} ${styles.sparkleTwo}`} />
        <Sparkle className={`${styles.sparkle} ${styles.sparkleThree}`} />

        <ul
          className={styles.stats}
          aria-label={locale === "ar" ? "معلومات عن النادي" : "Gym facts"}
        >
          {t.stats.map(([value, label]) => (
            <li className={styles.stat} key={label}>
              <strong dir="auto">{value}</strong>
              <span dir="auto">{label}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
