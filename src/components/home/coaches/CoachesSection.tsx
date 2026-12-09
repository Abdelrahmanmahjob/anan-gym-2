"use client";

import Image from "next/image";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { requestAuth } from "@/components/navigation/auth-events";
import { useEntered } from "@/components/home/shared/use-entered";
import styles from "./coaches-section.module.css";

const coaches = [
  {
    id: "faisal",
    image: "faisal-al-harbi.png",
    years: 9,
    name: ["Faisal Al-Harbi", "فيصل الحربي"],
    specialty: ["Strength", "القوة"],
  },
  {
    id: "saad",
    image: "saad-al-otaibi.png",
    years: 7,
    name: ["Saad Al-Otaibi", "سعد العتيبي"],
    specialty: ["HIIT & cycling", "HIIT ودراجات"],
  },
  {
    id: "majed",
    image: "majed-al-shehri.png",
    years: 11,
    name: ["Majed Al-Shehri", "ماجد الشهري"],
    specialty: ["Boxing", "الملاكمة"],
  },
  {
    id: "yousef",
    image: "yousef-al-dosari.png",
    years: 5,
    name: ["Yousef Al-Dosari", "يوسف الدوسري"],
    specialty: ["Mobility", "المرونة"],
  },
] as const;

const copy = {
  en: {
    eyebrow: "THE CREW",
    title: ["Coaches who", "get it."],
    years: (n: number) => `${n} yrs`,
    book: "Book a session",
    imageAlt: (name: string) => `Portrait of ${name}`,
  },
  ar: {
    eyebrow: "الفريق",
    title: ["مدربون", "يفهمونك."],
    years: (n: number) => n === 11 ? "11 سنة" : `${n} سنوات`,
    book: "احجز جلسة",
    imageAlt: (name: string) => `صورة ${name}`,
  },
} as const;

export function CoachesSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const { ref, entered } = useEntered();

  return (
    <section
      id="coaches"
      ref={ref}
      className={`${styles.section} ${entered ? styles.entered : ""}`}
      data-locale={locale}
      aria-labelledby="coaches-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 id="coaches-title">
            <span>{t.title[0]}</span>
            <span>{t.title[1]}</span>
          </h2>
        </header>
        <div className={styles.coachGrid}>
          {coaches.map((coach, index) => {
            const name = coach.name[locale === "ar" ? 1 : 0];
            return (
              <article
                className={styles.coachCard}
                key={coach.id}
                style={{ "--card-index": index } as React.CSSProperties}
              >
                <div className={styles.photo}>
                  <Image
                    src={`/images/home/coaches/${coach.image}`}
                    alt={t.imageAlt(name)}
                    fill
                    sizes="(max-width: 767px) 42vw, (max-width: 1100px) 24vw, 20vw"
                    className={styles.coachImage}
                  />
                </div>
                <span className={styles.experience}>{t.years(coach.years)}</span>
                <div className={styles.coachInfo}>
                  <h3>{name}</h3>
                  <p>{coach.specialty[locale === "ar" ? 1 : 0]}</p>
                  <button
                    type="button"
                    className={styles.bookLink}
                    onClick={() => requestAuth("signup")}
                  >
                    {t.book}<span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span>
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
