"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import {
  serviceHref,
  type ServiceSlug,
} from "@/components/services/service-data";
import { RiyalSymbol } from "@/components/ui/riyal-symbol";
import { useEntered } from "@/components/home/shared/use-entered";
import {
  scrollToInlineStart,
  useHorizontalDrag,
} from "@/hooks/use-horizontal-drag";
import styles from "./services-section.module.css";

const services = [
  { key: "strength", image: "strength-training.png", price: "199" },
  { key: "cardio", image: "cardio-blast.png", price: "149" },
  { key: "flexibility", image: "flexibility.png", price: "129" },
  { key: "personal", image: "personal-coaching.png", price: "79" },
] as const;

const serviceRoutes: Record<(typeof services)[number]["key"], ServiceSlug> = {
  strength: "strength-training",
  cardio: "cardio-blast",
  flexibility: "flexibility",
  personal: "personal-coaching",
};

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
      ["Strength Training", "Build muscle and increase stamina."],
      ["Cardio Blast", "Heart health and weight loss."],
      ["Flexibility", "Clarity, mobility, and recovery."],
      ["Personal Coaching", "One-to-one trainer support."],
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
      ["تدريب القوة", "بناء العضلات وزيادة التحمل."],
      ["التمارين القلبية", "صحة القلب وفقدان الوزن."],
      ["المرونة", "الوضوح والحركة والاستشفاء."],
      ["التدريب الشخصي", "دعم المدرب فردًا."],
    ],
  },
} as const;

export function ServicesSection() {
  const { locale } = useSitePreferences();
  const t = serviceCopy[locale];
  const { ref, entered } = useEntered();
  const carouselRef = useRef<HTMLDivElement>(null);
  const { dragHandlers, isDragging } = useHorizontalDrag(locale === "ar", {
    allowLinkDrag: true,
  });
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
                <Link
                  className={styles.serviceLink}
                  href={serviceHref(serviceRoutes[service.key])}
                  data-drag-link
                  aria-label={title}
                >
                  <div className={styles.serviceMedia}>
                    <Image
                      src={`/images/services/${service.image}`}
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
                        <strong>
                          <RiyalSymbol
                            label={
                              locale === "ar" ? "ريال سعودي" : "Saudi riyals"
                            }
                          />
                          {service.price}
                        </strong>
                        <span
                          className={styles.serviceArrow}
                          aria-hidden="true"
                        >
                          <span>{locale === "ar" ? "←" : "→"}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
        <div className={styles.serviceCarousel}>
          <div
            className={
              styles.carouselViewport +
              (isDragging ? " " + styles.dragging : "")
            }
            ref={carouselRef}
            dir={locale === "ar" ? "rtl" : "ltr"}
            {...dragHandlers}
            onScroll={(event) => {
              const viewport = event.currentTarget;
              const bounds = viewport.getBoundingClientRect();
              const center = (bounds.left + bounds.right) / 2;
              let nearest = 0;
              let distance = Infinity;
              Array.from(viewport.children).forEach((card, index) => {
                const rect = card.getBoundingClientRect();
                const offset = Math.abs((rect.left + rect.right) / 2 - center);
                if (offset < distance) {
                  distance = offset;
                  nearest = index;
                }
              });
              setActiveSlide(nearest);
            }}
          >
            {services.map((service, index) => {
              const [title, description] = t.cards[index];
              return (
                <article className={styles.serviceCard} key={service.key}>
                  <Link
                    className={styles.serviceLink}
                    href={serviceHref(serviceRoutes[service.key])}
                    data-drag-link
                    aria-label={title}
                  >
                    <div className={styles.serviceMedia}>
                      <Image
                        src={`/images/services/${service.image}`}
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
                          <strong>
                            <RiyalSymbol
                              label={
                                locale === "ar" ? "ريال سعودي" : "Saudi riyals"
                              }
                            />
                            {service.price}
                          </strong>
                          <span
                            className={styles.serviceArrow}
                            aria-hidden="true"
                          >
                            <span>{locale === "ar" ? "←" : "→"}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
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
                  onClick={() => {
                    const viewport = carouselRef.current;
                    const card = viewport?.children[index];
                    if (!viewport || !(card instanceof HTMLElement)) return;
                    const behavior = window.matchMedia(
                      "(prefers-reduced-motion: reduce)",
                    ).matches
                      ? "auto"
                      : "smooth";
                    scrollToInlineStart(
                      viewport,
                      card,
                      locale === "ar",
                      behavior,
                    );
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
