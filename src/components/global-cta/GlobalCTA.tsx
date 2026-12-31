"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSitePreferences } from "@/components/providers/site-preferences";
import Link from "next/link";
import styles from "./global-cta.module.css";

const copy = {
  en: { title: <>Your glow<br /><span>starts now.</span></>, description: "First class free. No joining fee. No long-term contract.", join: "Join now", book: "Book a free trial", badge: <>1ST CLASS<br />FREE</> },
  ar: { title: <>توهّجك يبدأ<br /><span>الحين.</span></>, description: "أول كلاس مجاني. بدون رسوم تسجيل. وبدون عقد طويل.", join: "اشترك الآن", book: "احجز تجربة مجانية", badge: <>أول كلاس<br />مجانًا</> },
} as const;

export function GlobalCTA() {
  const pathname = usePathname();
  const { locale } = useSitePreferences();
  if (pathname === "/login" || pathname === "/join" || pathname === "/forgot-password") return null;
  const t = copy[locale];
  return <section className={styles.section} data-locale={locale} aria-labelledby="global-cta-title"><div className={styles.panel}>
    <div className={styles.copy}><h2 id="global-cta-title">{t.title}</h2><p>{t.description}</p><div className={styles.actions}><Link className="c2-button button--dark" href="/join">{t.join}<span className={styles.arrow} aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></Link><Link className="c2-button button--secondary" href="/join">{t.book}</Link></div></div>
    <div className={styles.art} aria-hidden="true"><Image src="/images/global/final-cta/kettlebell.png" alt="" fill sizes="(max-width: 767px) 30vw, 22vw" className={styles.kettlebell} /><Image src="/images/global/final-cta/boxing-glove.png" alt="" fill sizes="(max-width: 767px) 45vw, 34vw" className={styles.glove} /><div className={styles.burst}>{t.badge}</div></div>
  </div></section>;
}
