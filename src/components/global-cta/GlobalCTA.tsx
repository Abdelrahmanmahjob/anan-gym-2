"use client";

import Image from "next/image";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { requestAuth } from "@/components/navigation/auth-events";
import { Button } from "@/components/ui/button";
import styles from "./global-cta.module.css";

const copy = {
  en: { title: <>Your glow<br /><span>starts now.</span></>, description: "First class free. No joining fee. No long-term contract.", join: "Join now", book: "Book a free trial", badge: <>1ST CLASS<br />FREE</> },
  ar: { title: <>توهّجك يبدأ<br /><span>الحين.</span></>, description: "أول كلاس مجاني. بدون رسوم تسجيل. وبدون عقد طويل.", join: "اشترك الآن", book: "احجز تجربة مجانية", badge: <>أول كلاس<br />مجانًا</> },
} as const;

export function GlobalCTA() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  return <section className={styles.section} data-locale={locale} aria-labelledby="global-cta-title"><div className={styles.panel}>
    <div className={styles.copy}><h2 id="global-cta-title">{t.title}</h2><p>{t.description}</p><div className={styles.actions}><Button variant="dark" onClick={() => requestAuth("signup")}>{t.join}<span aria-hidden="true">→</span></Button><Button variant="secondary" onClick={() => requestAuth("signup")}>{t.book}</Button></div></div>
    <div className={styles.art} aria-hidden="true"><Image src="/images/global/final-cta/kettlebell.png" alt="" fill sizes="(max-width: 767px) 30vw, 22vw" className={styles.kettlebell} /><Image src="/images/global/final-cta/boxing-glove.png" alt="" fill sizes="(max-width: 767px) 45vw, 34vw" className={styles.glove} /><div className={styles.burst}>{t.badge}</div></div>
  </div></section>;
}
