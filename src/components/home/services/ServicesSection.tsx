"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { requestAuth } from "@/components/navigation/auth-events";
import { RiyalSymbol } from "@/components/ui/riyal-symbol";
import { useEntered } from "@/components/home/shared/use-entered";
import { useHorizontalDrag } from "@/components/home/shared/use-horizontal-drag";
import styles from "./services-section.module.css";

const services = [
  { key: "personal", image: "personal-training.png", price: "199" },
  { key: "group", image: "group-classes.png", price: "149" },
  { key: "nutrition", image: "nutrition-plans.png", price: "129" },
  { key: "assessment", image: "body-assessment.png", price: "79" },
  { key: "recovery", image: "recovery-spa.png", price: "99" },
  { key: "boxing", image: "boxing-mma.png", price: "179" },
] as const;

const serviceCopy = {
  en: {
    eyebrow: "WHAT WE DO",
    heading: ["Everything", "you need."],
    description:
      "Training, nutrition and recovery under one roof. Pick a service and book in a few taps.",
    all: "See all services",
    from: "From",
    unit: "/ session",
    cards: [
      ["Personal training", "1-on-1 plan built around you"],
      ["Group classes", "HIIT, cycling, boxing and more"],
      ["Nutrition plans", "Meals that match your training"],
      ["Body assessment", "InBody scan and a progress check"],
      ["Recovery & spa", "Sauna, steam and stretching"],
      ["Boxing & MMA", "Technique, pads and conditioning"],
    ],
  },
  ar: {
    eyebrow: "وش نقدّم",
    heading: ["كل اللي", "تحتاجه."],
    description:
      "تدريب وتغذية واستشفاء تحت سقف واحد. اختر الخدمة واحجز بخطوات بسيطة.",
    all: "كل الخدمات",
    from: "يبدأ من",
    unit: "/ جلسة",
    cards: [
      ["تدريب شخصي", "خطة فردية مبنية عليك"],
      ["كلاسات جماعية", "HIIT ودراجات وملاكمة وغيرها"],
      ["خطط تغذية", "وجبات تناسب تمرينك"],
      ["قياس الجسم", "فحص InBody ومتابعة تقدمك"],
      ["الاستشفاء والسبا", "ساونا وبخار وإطالة"],
      ["ملاكمة وفنون قتالية", "تكنيك وأكف ولياقة"],
    ],
  },
} as const;

export function ServicesSection() {
  const { locale } = useSitePreferences();
  const t = serviceCopy[locale];
  const { ref, entered } = useEntered();
  const carouselRef = useRef<HTMLDivElement>(null);
  const drag = useHorizontalDrag(locale);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section
      id="services"
      ref={ref}
      className={`${styles.section} ${styles.services} ${entered ? styles.entered : ""}`}
      data-locale={locale}
      aria-labelledby="services-title"
    >
      <div className={styles.container}>
        <header className={styles.serviceHeader}>
          <div className={styles.sectionTitle}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h2 id="services-title">
              {t.heading[0]}
              <br />
              <span>{t.heading[1]}</span>
            </h2>
          </div>
          <p className={styles.intro}>{t.description}</p>
        </header>
        <div className={styles.serviceGrid}>
          {services.map((service, index) => {
            const [title, description] = t.cards[index];
            return (
              <article
                className={styles.serviceCard}
                key={service.key}
                style={{ "--card-index": index } as React.CSSProperties}
              >
                <div className={styles.serviceMedia}>
                  <Image
                    src={`/images/home/services/${service.image}`}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 84vw, (max-width: 1100px) 44vw, 31vw"
                    className={styles.serviceImage}
                  />
                </div>
                <span className={styles.serviceTape} aria-hidden="true" />
                <div className={styles.serviceBody}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className={styles.servicePrice}>
                    <span>{t.from}</span>
                    <div className={styles.servicePriceRow}>
                      <strong><RiyalSymbol label={locale === "ar" ? "ريال سعودي" : "Saudi riyals"} />{service.price}</strong>
                      <button className={styles.serviceArrow} type="button" aria-label={`${locale === "ar" ? "احجز" : "Book"} ${title}`} onClick={() => requestAuth("signup")}><span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className={styles.serviceCarousel}>
          <div
            className={styles.carouselViewport}
            ref={carouselRef}
            dir={locale === "ar" ? "rtl" : "ltr"}
            onPointerDown={drag.onPointerDown}
            onPointerMove={drag.onPointerMove}
            onPointerUp={drag.onPointerUp}
            onPointerCancel={drag.onPointerCancel}
            onLostPointerCapture={drag.onLostPointerCapture}
            onClickCapture={drag.onClickCapture}
            onScroll={(event) => {
              const card = event.currentTarget
                .firstElementChild as HTMLElement | null;
              if (card)
                setActiveSlide(
                  Math.min(
                    services.length - 1,
                    Math.round(
                      Math.abs(event.currentTarget.scrollLeft) /
                        (card.offsetWidth + 14),
                    ),
                  ),
                );
            }}
          >
            {services.map((service, index) => {
              const [title, description] = t.cards[index];
              return (
                <article className={styles.serviceCard} key={service.key}>
                  <div className={styles.serviceMedia}>
                    <Image
                      src={`/images/home/services/${service.image}`}
                      alt=""
                      fill
                      sizes="84vw"
                      className={styles.serviceImage}
                    />
                  </div>
                  <span className={styles.serviceTape} aria-hidden="true" />
                  <div className={styles.serviceBody}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className={styles.servicePrice}>
                      <span>{t.from}</span>
                      <div className={styles.servicePriceRow}>
                        <strong><RiyalSymbol label={locale === "ar" ? "ريال سعودي" : "Saudi riyals"} />{service.price}</strong>
                        <button className={styles.serviceArrow} type="button" aria-label={`${locale === "ar" ? "احجز" : "Book"} ${title}`} onClick={() => requestAuth("signup")}><span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className={styles.carouselFooter}>
            <a href="#classes">
              {t.all}
              <span aria-hidden="true">↗</span>
            </a>
            <div
              className={styles.dots}
              aria-label={locale === "ar" ? "شرائح الخدمات" : "Service slides"}
            >
              {services.map((service, index) => (
                <button
                  className={activeSlide === index ? styles.dotActive : ""}
                  key={service.key}
                  type="button"
                  aria-label={`${locale === "ar" ? "الخدمة" : "Service"} ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  onClick={() =>
                    carouselRef.current?.children[index]?.scrollIntoView({
                      behavior: "smooth",
                      block: "nearest",
                      inline: "center",
                    })
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
