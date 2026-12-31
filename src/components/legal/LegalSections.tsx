"use client";

import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import styles from "./legal-sections.module.css";
import { legalContent, type LegalPage } from "./legal-content";

export function LegalSections({ type }: { type: LegalPage }) {
  const sections = legalContent[type];
  const { locale } = useSitePreferences();
  const ref = useScrollReveal(locale);
  return (
    <section ref={ref} className={`${styles.section} ${revealStyles.scope}`} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-label={type === "terms" ? (locale === "ar" ? "الشروط والأحكام" : "Terms and conditions") : (locale === "ar" ? "سياسة الخصوصية" : "Privacy policy")}>
      <div className={styles.layout}>
        <nav className={styles.index} aria-label={locale === "ar" ? "في هذه الصفحة" : "On this page"} data-reveal="eyebrow">
          <p>{locale === "ar" ? "في هذه الصفحة" : "ON THIS PAGE"}</p>
          <ol>{sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}><span dir="ltr">0{index + 1}</span>{section[locale].title}</a></li>)}</ol>
          <small>{locale === "ar" ? "آخر تحديث · 2026" : "Last updated · 2026"}</small>
        </nav>
        <div className={styles.cards}>
          {sections.map((section, index) => (
            <article key={section.id} id={section.id} className={styles.card} data-reveal="card" style={{ "--reveal-index": index } as React.CSSProperties}>
              <span className={styles.number} dir="ltr" aria-hidden="true">0{index + 1}</span>
              <div><h2>{section[locale].title}</h2><p>{section[locale].body}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
