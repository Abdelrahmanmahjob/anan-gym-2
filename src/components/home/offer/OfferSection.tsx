"use client";

import { useEffect, useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { requestAuth } from "@/components/navigation/auth-events";
import { Button } from "@/components/ui/button";
import { useEntered } from "@/components/home/shared/use-entered";
import styles from "./offer-section.module.css";

const offerCopy = {
  en: {
    eyebrow: "LIMITED OFFER",
    title: "Your first 3 months.",
    body: "Join before the timer runs out and keep the price for the whole season.",
    labels: ["Days", "Hours", "Min", "Sec"],
    claim: "Claim the offer",
    deal: ["1ST", "CLASS", "FREE"],
    off: "OFF",
  },
  ar: {
    eyebrow: "عرض محدود",
    title: "على أول 3 شهور.",
    body: "اشترك قبل ما يخلص الوقت وثبّت السعر طول الموسم.",
    labels: ["يوم", "ساعة", "دقيقة", "ثانية"],
    claim: "احصل على العرض",
    deal: ["أول", "كلاس", "مجاني"],
    off: "خصم",
  },
} as const;

export function OfferSection() {
  const { locale } = useSitePreferences();
  const t = offerCopy[locale];
  const [secondsLeft, setSecondsLeft] = useState(
    2 * 86400 + 14 * 3600 + 36 * 60 + 45,
  );
  const { ref, entered } = useEntered();
  useEffect(() => {
    const interval = window.setInterval(
      () => setSecondsLeft((value) => (value > 0 ? value - 1 : 0)),
      1000,
    );
    return () => window.clearInterval(interval);
  }, []);

  const values = [
    Math.floor(secondsLeft / 86400),
    Math.floor((secondsLeft % 86400) / 3600),
    Math.floor((secondsLeft % 3600) / 60),
    secondsLeft % 60,
  ];

  return (
    <section
      id="offer"
      ref={ref}
      className={`${styles.offerSection} ${entered ? styles.entered : ""}`}
      data-locale={locale}
      aria-labelledby="offer-title"
    >
      <div className={styles.container}>
        <div className={styles.offerTicket}>
          <div className={styles.offerDeal}>
            <strong>30%</strong>
            <span>{t.off}</span>
          </div>
          <div className={styles.offerBody}>
            <div className={styles.offerCopy}>
              <p className={styles.eyebrow}>{t.eyebrow}</p>
              <h2 id="offer-title">{t.title}</h2>
              <p className={styles.offerDescription}>{t.body}</p>
              <div className={styles.countdown} aria-live="off">
                {values.map((value, index) => (
                  <div className={styles.countdownUnit} key={t.labels[index]}>
                    <strong>{String(value).padStart(2, "0")}</strong>
                    <span>{t.labels[index]}</span>
                  </div>
                ))}
              </div>
              <Button
                className={styles.claimButton}
                onClick={() => requestAuth("signup")}
              >
                <span className="c2-button__label">{t.claim}</span>
                <span className={styles.buttonArrow} aria-hidden="true">
                  {locale === "ar" ? "←" : "→"}
                </span>
              </Button>
            </div>
          </div>
          <div className={styles.classSticker} aria-label={t.deal.join(" ")}>
            {t.deal.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
