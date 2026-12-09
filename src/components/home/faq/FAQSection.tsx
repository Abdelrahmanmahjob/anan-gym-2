"use client";

import { useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useEntered } from "@/components/home/shared/use-entered";
import styles from "./faq-section.module.css";

const phone = "966112345678";
const content = {
  en: { eyebrow: "QUESTIONS", title: <>Asked a<br /><span>lot.</span></>, still: "Still wondering?", ask: "Ask us on WhatsApp", questions: [
    ["Is the first class really free?", "Yes. Book any group class with no payment. Bring your ID and you're in."],
    ["Can I freeze my membership?", "Please message us on WhatsApp to confirm the current freezing terms for your membership."],
    ["What are the opening hours?", "The gym is open from 5:00 AM to 1:00 AM."],
    ["Do you have trainers for beginners?", "Yes. Beginner sessions appear in the weekly class schedule. Check the current timetable to find an available session."],
    ["Can I cancel anytime?", "Please message us on WhatsApp to confirm the cancellation terms for your plan."],
    ["Is there parking?", "Please message us on WhatsApp before visiting so we can confirm current parking availability."],
  ] },
  ar: { eyebrow: "أسئلة", title: <>أسئلة<br /><span>تتكرر.</span></>, still: "عندك سؤال ثاني؟", ask: "اسألنا على واتساب", questions: [
    ["هل أول كلاس مجاني فعلًا؟", "إيه. احجز أي كلاس جماعي بدون دفع، وجيب هويتك بس."],
    ["أقدر أجمّد اشتراكي؟", "تواصل معنا على واتساب عشان نأكد لك شروط تجميد الاشتراك الحالية."],
    ["وش أوقات الدوام؟", "النادي مفتوح من 5:00 صباحًا إلى 1:00 صباحًا."],
    ["فيه مدربين للمبتدئين؟", "إيه. تظهر حصص المبتدئين في جدول الكلاسات الأسبوعي. راجع الجدول الحالي لمعرفة المواعيد المتاحة."],
    ["أقدر ألغي بأي وقت؟", "تواصل معنا على واتساب عشان نأكد لك شروط إلغاء باقتك الحالية."],
    ["فيه مواقف؟", "تواصل معنا على واتساب قبل زيارتك عشان نأكد لك توفر المواقف حاليًا."],
  ] },
} as const;

export function FAQSection() {
  const { locale } = useSitePreferences();
  const t = content[locale];
  const [open, setOpen] = useState<number | null>(0);
  const { ref, entered } = useEntered();
  return <section id="faq" ref={ref} className={`${styles.section} ${entered ? styles.entered : ""}`} data-locale={locale} aria-labelledby="faq-title"><div className={styles.container}>
    <header className={styles.heading}><p className={styles.eyebrow}>{t.eyebrow}</p><h2 id="faq-title">{t.title}</h2><div className={styles.support}><span className={styles.questionMark} aria-hidden="true">?</span><p>{t.still}</p><a className={styles.whatsappLink} href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">{t.ask}<span aria-hidden="true">↗</span></a></div></header>
    <div className={styles.list}>{t.questions.map(([question, answer], index) => { const expanded = open === index; const answerId = `faq-answer-${index}`; return <article className={`${styles.item} ${expanded ? styles.open : ""}`} key={question}><h3><button type="button" aria-expanded={expanded} aria-controls={answerId} onClick={() => setOpen(expanded ? null : index)}><span>{question}</span><span className={styles.toggle} aria-hidden="true">{expanded ? "−" : "+"}</span></button></h3><div className={styles.answer} id={answerId} aria-hidden={!expanded}><div><p>{answer}</p></div></div></article>; })}</div>
  </div></section>;
}
