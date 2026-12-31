"use client";

import Image from "next/image";
import Link from "next/link";
import { useSitePreferences } from "@/components/providers/site-preferences";
import styles from "./footer.module.css";

const copy = {
  en: { description: "A gym built for how you move.", hours: "Riyadh, open 5 AM to 1 AM.", explore: "Explore", company: "Company", visit: "Visit", services: "Services", classes: "Classes", coaches: "Coaches", plans: "Plans", about: "About Anan", careers: "Careers", contact: "Contact", address: "King Fahd Rd, Riyadh", copyright: "© 2026 Anan Sustainability", terms: "Terms", privacy: "Privacy", top: "Back to top" },
  ar: { description: "نادي مبني على طريقة حركتك.", hours: "الرياض، من 5 ص إلى 1 ص.", explore: "استكشف", company: "الشركة", visit: "زورونا", services: "الخدمات", classes: "الكلاسات", coaches: "المدربون", plans: "الباقات", about: "عن عنان", careers: "الوظائف", contact: "تواصل معنا", address: "طريق الملك فهد، الرياض", copyright: "© 2026 عنان للاستدامة", terms: "الشروط", privacy: "الخصوصية", top: "العودة للأعلى" },
} as const;

const social = [["instagram", "Instagram"], ["x", "X"], ["tiktok", "TikTok"], ["youtube", "YouTube"]] as const;
const payment = [["mada", "mada"], ["visa", "Visa"], ["mastercard", "Mastercard"], ["apple-pay", "Apple Pay"]] as const;
const exploreLinks = [
  { en: "Our Story", ar: "قصتنا", href: "/about" },
  { en: "Our Services", ar: "خدماتنا", href: "/services" },
  { en: "Our Blog", ar: "مدونتنا", href: "/blog" },
  { en: "Meet the Team", ar: "تعرّف على الفريق", href: "/trainers" },
  { en: "Membership Plans", ar: "باقات العضوية", href: "/plans" },
  { en: "Terms & Conditions", ar: "الشروط والأحكام", href: "/terms" },
  { en: "Privacy Policy", ar: "سياسة الخصوصية", href: "/privacy" },
] as const;

export function Footer() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  return <footer className={styles.footer} data-locale={locale}><div className={styles.container}>
    <div className={styles.top}><div className={styles.brand}><a href="#top" aria-label={locale === "ar" ? "عنان للاستدامة" : "Anan Sustainability"}><span className={styles.logoMark} aria-hidden="true" /><span className={styles.wordmark}><strong>{locale === "ar" ? "عنان" : "ANAN"}</strong><small>SUSTAINABILITY</small></span></a><p>{t.description}<br />{t.hours}</p><div className={styles.social} aria-label={locale === "ar" ? "تابعونا" : "Follow us"}>{social.map(([key, label]) => <span className={styles.socialButton} key={key} role="img" aria-label={label}><span className={styles.socialMark} data-network={key} /></span>)}</div></div>
      <div className={styles.column}><h2>{t.explore}</h2>{exploreLinks.map((item) => <Link key={item.en} href={item.href}>{item[locale]}</Link>)}</div>
      <div className={styles.column}><h2>{t.company}</h2><span>{t.about}</span><span>{t.careers}</span><a href="mailto:hello@anansustainability.sa">{t.contact}</a></div>
      <div className={styles.column}><h2>{t.visit}</h2><span>{t.address}</span><a href="tel:+966112345678">+966 11 234 5678</a><a href="mailto:hello@anansustainability.sa">hello@anansustainability.sa</a></div>
    </div><div className={styles.bigWordmark} aria-hidden="true">{locale === "ar" ? "عنان" : "ANAN"}</div><div className={styles.bottom}><small>{t.copyright}</small><nav aria-label={locale === "ar" ? "قانوني" : "Legal"}><span>{t.terms}</span><span>{t.privacy}</span></nav><div className={styles.payments} aria-label={locale === "ar" ? "طرق الدفع" : "Payment methods"}>{payment.map(([key, label]) => <Image key={key} src={`/brand/payments/${key}.svg`} alt={label} width={38} height={24} />)}</div><button className={styles.topButton} type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label={t.top}>↑</button></div>
  </div></footer>;
}
