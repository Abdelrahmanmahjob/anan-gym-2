"use client";

import { useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { requestAuth } from "@/components/navigation/auth-events";
import { Button } from "@/components/ui/button";
import { useEntered } from "@/components/home/shared/use-entered";
import styles from "./classes-section.module.css";

type Coach = "Omar" | "Saad" | "Majed" | "Faisal" | "Yousef";
type Level = "Intermediate" | "Beginner" | "All levels" | "Advanced";
type Session = {
  time: string;
  name: keyof typeof classNames;
  coach: Coach;
  level: Level;
  spots: number | "full";
  duration?: number;
};

const classNames: Record<string, [string, string]> = {
  "HIIT Burn": ["HIIT Burn", "HIIT حرق"],
  "Strength Basics": ["Strength Basics", "أساسيات القوة"],
  Boxing: ["Boxing", "ملاكمة"],
  "Boxing Basics": ["Boxing Basics", "أساسيات الملاكمة"],
  "Core & Mobility": ["Core & Mobility", "الجذع والمرونة"],
  "Cycle Night": ["Cycle Night", "ليلة الدراجات"],
  "Mobility Flow": ["Mobility Flow", "مرونة وإطالة"],
  "Power Lift": ["Power Lift", "رفع القوة"],
  "Core Crush": ["Core Crush", "تمارين البطن"],
};

const weeklySchedule: Session[][] = [
  [
    { time: "06:00", name: "HIIT Burn", coach: "Faisal", level: "All levels", spots: 4, duration: 45 },
    { time: "07:30", name: "Boxing Basics", coach: "Majed", level: "All levels", spots: 8, duration: 50 },
    { time: "18:00", name: "Core & Mobility", coach: "Faisal", level: "All levels", spots: 2, duration: 30 },
    { time: "20:30", name: "HIIT Burn", coach: "Faisal", level: "All levels", spots: "full", duration: 45 },
  ],
  [
    { time: "06:00", name: "Strength Basics", coach: "Saad", level: "Beginner", spots: 8 },
    { time: "07:30", name: "Cycle Night", coach: "Faisal", level: "All levels", spots: 2 },
    { time: "18:00", name: "Power Lift", coach: "Saad", level: "Advanced", spots: "full" },
    { time: "20:30", name: "HIIT Burn", coach: "Omar", level: "Intermediate", spots: 4 },
  ],
  [
    { time: "06:00", name: "Boxing", coach: "Majed", level: "All levels", spots: 2 },
    { time: "07:30", name: "Mobility Flow", coach: "Yousef", level: "Beginner", spots: "full" },
    { time: "18:00", name: "Core Crush", coach: "Omar", level: "Intermediate", spots: 4 },
    { time: "20:30", name: "Strength Basics", coach: "Saad", level: "Beginner", spots: 8 },
  ],
  [
    { time: "06:00", name: "Cycle Night", coach: "Faisal", level: "All levels", spots: "full" },
    { time: "07:30", name: "Power Lift", coach: "Saad", level: "Advanced", spots: 4 },
    { time: "18:00", name: "HIIT Burn", coach: "Omar", level: "Intermediate", spots: 8 },
    { time: "20:30", name: "Boxing", coach: "Majed", level: "All levels", spots: 2 },
  ],
  [
    { time: "06:00", name: "Mobility Flow", coach: "Yousef", level: "Beginner", spots: 4 },
    { time: "07:30", name: "Core Crush", coach: "Omar", level: "Intermediate", spots: 8 },
    { time: "18:00", name: "Strength Basics", coach: "Saad", level: "Beginner", spots: 2 },
    { time: "20:30", name: "Cycle Night", coach: "Faisal", level: "All levels", spots: "full" },
  ],
  [
    { time: "06:00", name: "Power Lift", coach: "Saad", level: "Advanced", spots: 8 },
    { time: "07:30", name: "HIIT Burn", coach: "Omar", level: "Intermediate", spots: 2 },
    { time: "18:00", name: "Boxing", coach: "Majed", level: "All levels", spots: "full" },
    { time: "20:30", name: "Mobility Flow", coach: "Yousef", level: "Beginner", spots: 4 },
  ],
  [
    { time: "06:00", name: "Core Crush", coach: "Omar", level: "Intermediate", spots: 2 },
    { time: "07:30", name: "Strength Basics", coach: "Saad", level: "Beginner", spots: "full" },
    { time: "18:00", name: "Cycle Night", coach: "Faisal", level: "All levels", spots: 4 },
    { time: "20:30", name: "Power Lift", coach: "Saad", level: "Advanced", spots: 8 },
  ],
];

const days = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
} as const;

const coachNames: Record<Coach, [string, string]> = {
  Omar: ["Omar", "عمر"],
  Saad: ["Saad", "سعد"],
  Majed: ["Majed", "ماجد"],
  Faisal: ["Faisal", "فيصل"],
  Yousef: ["Yousef", "يوسف"],
};

const classCopy = {
  en: {
    eyebrow: "THIS WEEK",
    title: ["Pick a class.", "Show up."],
    book: "Book",
    waitlist: "Waitlist",
    full: "Full",
    spots: (n: number) => `${n} spots left`,
    details: (name: Coach, duration?: number) =>
      `${coachNames[name][0]}${duration ? ` · ${duration} min` : ""}`,
  },
  ar: {
    eyebrow: "هذا الأسبوع",
    title: ["اختر كلاسك.", "وتعال."],
    book: "احجز",
    waitlist: "انتظار",
    full: "مكتمل",
    spots: (n: number) => `${n} أماكن متبقية`,
    details: (name: Coach, duration?: number) =>
      `${coachNames[name][1]}${duration ? ` · ${duration} دقيقة` : ""}`,
  },
} as const;

export function ClassesSection() {
  const { locale } = useSitePreferences();
  const t = classCopy[locale];
  const [activeDay, setActiveDay] = useState(0);
  const { ref, entered } = useEntered();

  return (
    <section
      id="classes"
      ref={ref}
      className={`${styles.section} ${styles.classes} ${entered ? styles.entered : ""}`}
      data-locale={locale}
      aria-labelledby="classes-title"
    >
      <div className={styles.container}>
        <header className={styles.classesHeader}>
          <div className={styles.classesHeading}>
            <div className={styles.sectionTitle}>
              <p className={styles.eyebrow}>{t.eyebrow}</p>
              <h2 id="classes-title">
                {t.title[0]}
                <br />
                <span>{t.title[1]}</span>
              </h2>
            </div>
            <svg className={styles.classesArrow} viewBox="0 0 140 80" fill="none" aria-hidden="true">
              <path d="M5 73C27 32 58 11 102 14c13 1 23 4 33 10m0 0L116 5m19 19-22 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div
            className={styles.dayTabs}
            role="tablist"
            aria-label={locale === "ar" ? "أيام الكلاسات" : "Class days"}
          >
            {days[locale].map((day, index) => (
              <button
                key={day}
                type="button"
                role="tab"
                id={`class-day-${index}`}
                aria-selected={activeDay === index}
                aria-controls="class-schedule"
                onClick={() => setActiveDay(index)}
                className={activeDay === index ? styles.dayActive : ""}
              >
                {day}
              </button>
            ))}
          </div>
        </header>
        <div
          id="class-schedule"
          className={styles.scheduleList}
          role="tabpanel"
          aria-labelledby={`class-day-${activeDay}`}
          key={activeDay}
        >
          {weeklySchedule[activeDay].map((session, index) => (
            <article
              className={styles.scheduleRow}
              key={`${session.time}-${session.name}`}
              style={{ "--row-index": index } as React.CSSProperties}
            >
              <time className={styles.sessionTime} dateTime={session.time}>
                {session.time}
              </time>
              <div className={styles.sessionDescription}>
                <h3>{classNames[session.name][locale === "ar" ? 1 : 0]}</h3>
                <p>{t.details(session.coach, session.duration)}</p>
              </div>
              <div
                className={`${styles.sessionAvailability} ${session.spots === "full" ? styles.full : session.spots === 2 ? styles.lowSpots : ""}`}
              >
                {session.spots === "full" ? t.full : t.spots(session.spots)}
              </div>
              <Button
                variant={session.spots === "full" ? "secondary" : "primary"}
                className={styles.bookingButton}
                onClick={() => requestAuth("signup")}
              >
                <span className="c2-button__label">
                  {session.spots === "full" ? t.waitlist : t.book}
                </span>
                {session.spots !== "full" && (
                  <span className={styles.buttonArrow} aria-hidden="true">
                    {locale === "ar" ? "←" : "→"}
                  </span>
                )}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
