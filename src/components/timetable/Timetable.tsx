"use client";

import { useEffect, useRef, useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import { scrollToInlineStart } from "@/hooks/use-horizontal-drag";
import styles from "./timetable.module.css";

const dayNames = {
  en: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
} as const;
const months = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
} as const;
const classes = {
  hiit: ["HIIT Burn", "HIIT حرق"], strength: ["Strength Basics", "أساسيات القوة"],
  boxing: ["Boxing Basics", "أساسيات الملاكمة"], core: ["Core & Mobility", "الجذع والمرونة"],
  cycle: ["Cycle Night", "ليلة الدراجات"], mobility: ["Mobility Flow", "مرونة وإطالة"],
  power: ["Power Lift", "رفع القوة"],
} as const;
type ClassKey = keyof typeof classes;
const times = ["06:00", "07:30", "18:00", "20:30"];
// Illustrative schedule using the existing class names. Friday is deliberately open.
const sample: (ClassKey | null)[][] = [
  ["hiit", "strength", "boxing", "cycle", "mobility", null, "core"],
  ["boxing", "cycle", "mobility", "power", "core", null, null],
  ["core", "power", "core", "hiit", "strength", null, "cycle"],
  ["hiit", "hiit", "strength", "boxing", "cycle", null, null],
];
const copy = {
  en: { thisWeek: "This week", week: "Week", prev: "Previous week", next: "Next week", time: "TIME", today: "TODAY", empty: "No classes are scheduled this week.", emptyDay: "No classes this day", sub: "New sessions appear here as soon as coaches publish them.", sample: "Sample schedule", days: "Select a day" },
  ar: { thisWeek: "هذا الأسبوع", week: "الأسبوع", prev: "الأسبوع السابق", next: "الأسبوع التالي", time: "الوقت", today: "اليوم", empty: "لا توجد حصص مجدولة هذا الأسبوع.", emptyDay: "لا توجد حصص في هذا اليوم", sub: "تظهر الحصص الجديدة هنا بمجرد نشرها من المدربين.", sample: "جدول تجريبي", days: "اختر يومًا" },
} as const;

function addDays(date: Date, days: number) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  result.setDate(result.getDate() + days);
  return result;
}
function weekStart(date: Date) { return addDays(date, -date.getDay()); }
function rangeLabel(start: Date, locale: "en" | "ar") {
  const end = addDays(start, 6);
  const a = months[locale][start.getMonth()];
  const b = months[locale][end.getMonth()];
  if (locale === "ar") {
    if (start.getFullYear() !== end.getFullYear()) return `${start.getDate()} ${a} ${start.getFullYear()} – ${end.getDate()} ${b} ${end.getFullYear()}`;
    return start.getMonth() === end.getMonth() ? `${start.getDate()} – ${end.getDate()} ${b} ${end.getFullYear()}` : `${start.getDate()} ${a} – ${end.getDate()} ${b} ${end.getFullYear()}`;
  }
  if (start.getFullYear() !== end.getFullYear()) return `${a} ${start.getDate()}, ${start.getFullYear()} – ${b} ${end.getDate()}, ${end.getFullYear()}`;
  return start.getMonth() === end.getMonth() ? `${a} ${start.getDate()} – ${end.getDate()}, ${end.getFullYear()}` : `${a} ${start.getDate()} – ${b} ${end.getDate()}, ${end.getFullYear()}`;
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d={direction === "left" ? "M8 2 4 6 8 10" : "M4 2 8 6 4 10"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function CalendarIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" /><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m-3 3h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
}

export function Timetable() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const [today, setToday] = useState(() => new Date(2026, 11, 19, 12));
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState(6);
  const chipsRef = useRef<HTMLDivElement>(null);
  const revealRef = useScrollReveal(locale);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const now = new Date();
      setToday(now);
      setSelected(sample.some((row) => row[now.getDay()]) ? now.getDay() : 6);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const chips = chipsRef.current;
    const target = chips?.children[selected];
    if (!chips || !(target instanceof HTMLElement) || chips.clientWidth === 0) return;
    scrollToInlineStart(chips, target, locale === "ar");
  }, [selected, offset, locale]);

  const start = addDays(weekStart(today), offset * 7);
  const dates = Array.from({ length: 7 }, (_, index) => addDays(start, index));
  const emptyWeek = ((offset % 4) + 4) % 4 === 3;
  const isAr = locale === "ar";
  const className = (key: ClassKey) => classes[key][isAr ? 1 : 0];
  const changeWeek = (step: number) => {
    const next = offset + step;
    setOffset(next);
    setSelected(next === 0 ? (sample.some((row) => row[today.getDay()]) ? today.getDay() : 6) : 0);
  };
  const dayLabel = (index: number) => offset === 0 && index === today.getDay() ? t.today : dayNames[locale][index];
  const empty = (mobile: boolean) => (
    <div className={`${styles.empty} ${mobile ? styles.mobileEmpty : ""}`}>
      <span className={styles.emptyIcon}><CalendarIcon /></span>
      <div><h2>{mobile && !emptyWeek ? t.emptyDay : t.empty}</h2><p>{t.sub}</p></div>
    </div>
  );

  return (
    <section ref={revealRef} className={`${styles.section} ${revealStyles.scope}`} lang={locale} dir={isAr ? "rtl" : "ltr"} aria-label={isAr ? "جدول الحصص" : "Class timetable"}>
      <div className={styles.stage}>
        <nav className={styles.weekNav} aria-label={isAr ? "التنقل بين الأسابيع" : "Week navigation"} data-reveal="eyebrow">
          <button type="button" onClick={() => changeWeek(-1)} aria-label={t.prev}><Chevron direction={isAr ? "right" : "left"} /></button>
          <div className={styles.weekLabel} aria-live="polite">
            <span>{offset === 0 ? t.thisWeek : `${t.week} ${offset > 0 ? "+" : "−"}${Math.abs(offset)}`}</span>
            <strong>{rangeLabel(start, locale)}</strong>
          </div>
          <button type="button" onClick={() => changeWeek(1)} aria-label={t.next}><Chevron direction={isAr ? "left" : "right"} /></button>
        </nav>
        <p className={styles.sampleLabel}>{t.sample}</p>
        <div className={styles.desktop} data-reveal="body">
          {emptyWeek ? <>
            <div className={styles.emptyHead}><span>{t.time}</span>{dates.map((date, index) => <span key={index}>{dayLabel(index)} <b>{date.getDate()}</b></span>)}</div>
            {empty(false)}
          </> : (
            <table className={styles.table}>
              <thead><tr><th scope="col">{t.time}</th>{dates.map((date, index) => <th scope="col" className={offset === 0 && index === today.getDay() ? styles.today : undefined} key={index}>{dayLabel(index)}<b>{date.getDate()}</b></th>)}</tr></thead>
              <tbody>{times.map((time, row) => <tr key={time}><th scope="row" dir="ltr">{time}</th>{dates.map((_, day) => <td key={day}>{sample[row][day] ? <span className={styles.session}>{className(sample[row][day])}</span> : <span className={styles.dash} aria-label={isAr ? "لا توجد حصة" : "No class"}>—</span>}</td>)}</tr>)}</tbody>
            </table>
          )}
        </div>
        <div className={styles.mobile} data-reveal="body">
          <div ref={chipsRef} className={styles.chips} role="group" aria-label={t.days}>
            {dates.map((date, index) => <button key={index} type="button" aria-pressed={selected === index} className={selected === index ? styles.selected : undefined} onClick={() => setSelected(index)}>{dayLabel(index)} <span>{date.getDate()}</span></button>)}
          </div>
          <div key={`${offset}-${selected}`} className={styles.dayView} aria-live="polite">
            {emptyWeek || !sample.some((row) => row[selected]) ? empty(true) : <div className={styles.dayList}>{times.map((time, row) => sample[row][selected] && <div key={time}><span dir="ltr">{time}</span><strong>{className(sample[row][selected])}</strong></div>)}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
