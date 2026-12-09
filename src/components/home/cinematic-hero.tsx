"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { RiyalSymbol } from "@/components/ui/riyal-symbol";
import styles from "./cinematic-hero.module.css";

const stories = {
  en: [
    { word: "MOVE", line: "your way." },
    { word: "BUILD", line: "from the core." },
    { word: "TRAIN", line: "with the crew." },
    { word: "RISE", line: "level by level." },
    { word: "PLANS", line: "first class is free." },
  ],
  ar: [
    { word: "تحرّك", line: "على طريقتك." },
    { word: "ابنِ", line: "من الأساس." },
    { word: "تمرّن", line: "مع الفريق." },
    { word: "ارتقِ", line: "خطوة بخطوة." },
    { word: "باقتك", line: "أول كلاس مجاني." },
  ],
} as const;

const photos = [
  {
    src: "/images/home/hero/story/personal-training3.png",
    en: "Personal training",
    ar: "تدريب شخصي",
  },
  {
    src: "/images/home/hero/story/group-classes3.png",
    en: "Group classes",
    ar: "كلاسات جماعية",
  },
  {
    src: "/images/home/hero/story/nutrition3.png",
    en: "Nutrition",
    ar: "تغذية",
  },
  {
    src: "/images/home/hero/story/recovery3.png",
    en: "Recovery",
    ar: "استشفاء",
  },
] as const;

const classes = {
  en: [
    ["HIIT Burn", "Faisal · 45 min"],
    ["Power Cycling", "Saad · 40 min"],
    ["Boxing Basics", "Majed · 50 min"],
    ["Strength Lab", "Yousef · 60 min"],
    ["Core & Mobility", "Faisal · 30 min"],
  ],
  ar: [
    ["HIIT حرق", "فيصل · 45 د"],
    ["دراجات القوة", "سعد · 40 د"],
    ["أساسيات الملاكمة", "ماجد · 50 د"],
    ["مختبر القوة", "يوسف · 60 د"],
    ["الجذع والمرونة", "فيصل · 30 د"],
  ],
} as const;

const metrics = {
  en: [
    ["-8", "kg body fat"],
    ["+35%", "strength"],
    ["12", "weeks avg."],
  ],
  ar: [
    ["-8", "كجم دهون"],
    ["+35%", "قوة"],
    ["12", "أسبوع"],
  ],
} as const;

const plans = {
  en: [
    ["Basic", "For getting started", "199"],
    ["Pro", "For training most days", "299"],
    ["Elite", "For serious progress", "449"],
  ],
  ar: [
    ["أساسية", "للبداية", "199"],
    ["برو", "للتمرين أغلب الأيام", "299"],
    ["النخبة", "لتقدّم جاد", "449"],
  ],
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

export function CinematicHero() {
  const { locale } = useSitePreferences();
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const story = stories[locale];
  const isFinalScene = scene === story.length - 1;

  useEffect(() => {
    if (
      paused ||
      isFinalScene ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setTimeout(
      () => setScene((current) => (current + 1) % story.length),
      3600,
    );
    return () => window.clearTimeout(timer);
  }, [isFinalScene, paused, scene, story.length]);

  const nextScene = () => {
    setPaused(false);
    setScene((current) => (current === story.length - 1 ? 0 : current + 1));
  };

  return (
    <section
      className={styles.cinematic}
      data-locale={locale}
      aria-label={locale === "ar" ? "قصة النادي" : "The ANAN story"}
    >
      <div className={styles.backdrop} data-scene={scene} aria-hidden="true" />
      <div
        className={styles.stage}
        data-scene={scene}
        key={`${locale}-${scene}`}
      >
        <h1 className={styles.giantWord}>{story[scene].word}</h1>
        <p className={styles.storyLine}>{story[scene].line}</p>

        <Image
          className={styles.athlete}
          src="/images/home/hero/jumping-athlete-cutout6.png"
          alt=""
          width={448}
          height={560}
          priority
          sizes="(max-width: 1439px) 30vw, 520px"
        />

        {scene === 1 && (
          <div className={styles.polaroids}>
            {photos.map((photo, index) => (
              <figure
                className={`${styles.polaroid} ${styles[`polaroid${index + 1}`]}`}
                key={photo.src}
              >
                <Image
                  src={photo.src}
                  alt=""
                  width={800}
                  height={600}
                  sizes="(max-width: 1439px) 20vw, 276px"
                />
                <figcaption>{photo[locale]}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {scene === 2 && (
          <ol className={styles.classTickets}>
            {classes[locale].map(([title, detail], index) => (
              <li
                key={title}
                style={{ "--ticket-index": index } as CSSProperties}
              >
                <span className={styles.ticketDot} aria-hidden="true" />
                <strong>{title}</strong>
                <small dir="auto">{detail}</small>
              </li>
            ))}
          </ol>
        )}

        {scene === 3 && (
          <ul className={styles.metrics}>
            {metrics[locale].map(([value, label], index) => (
              <li
                className={`${styles.metric} ${styles[`metric${index + 1}`]}`}
                key={label}
              >
                <strong dir="auto">{value}</strong>
                <span dir="auto">{label}</span>
              </li>
            ))}
          </ul>
        )}

        {scene === 4 && (
          <div className={styles.plans}>
            {plans[locale].map(([name, description, price], index) => (
              <article
                className={`${styles.planCard} ${styles[`plan${index + 1}`]}`}
                key={name}
              >
                <h2>{name}</h2>
                <p>{description}</p>
                <div className={styles.price}>
                  <span className={styles.priceSymbol}>
                    <RiyalSymbol label={locale === "ar" ? "ريال سعودي" : "Saudi riyals"} />
                  </span>
                  <strong>{price}</strong>
                  <small>{locale === "ar" ? "/ شهريًا" : "/ month"}</small>
                </div>
              </article>
            ))}
            <a href="#plans" className={styles.planJoin}>
              {locale === "ar" ? "اشترك الآن" : "Join now"}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        )}

        <div className={styles.sparkles} aria-hidden="true">
          <Sparkle />
          <Sparkle />
          <Sparkle />
          <Sparkle />
        </div>
      </div>

      <div
        className={styles.storyControls}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setPaused(false);
        }}
      >
        <div
          className={styles.progress}
          role="group"
          aria-label={locale === "ar" ? "مشاهد القصة" : "Story scenes"}
        >
          {story.map((item, index) => (
            <button
              key={item.word}
              type="button"
              className={index === scene ? styles.progressActive : ""}
              onClick={() => {
                setPaused(false);
                setScene(index);
              }}
              aria-label={`${locale === "ar" ? "المشهد" : "Scene"} ${index + 1}`}
              aria-current={index === scene ? "step" : undefined}
            />
          ))}
        </div>
        <div className={styles.nextControl}>
          <span dir="ltr">{String(scene + 1).padStart(2, "0")} / 05</span>
          <span>
            {locale === "ar"
              ? isFinalScene
                ? "إعادة"
                : "التالي"
              : isFinalScene
                ? "Replay"
                : "Next"}
          </span>
          <button
            type="button"
            data-forward={!isFinalScene}
            onClick={nextScene}
            aria-label={
              locale === "ar"
                ? isFinalScene
                  ? "إعادة القصة"
                  : "المشهد التالي"
                : isFinalScene
                  ? "Replay story"
                  : "Next scene"
            }
          >
            {isFinalScene ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 11a8 8 0 1 0 1 4M20 4v7h-7" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
