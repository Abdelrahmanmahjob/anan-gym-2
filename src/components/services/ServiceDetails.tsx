"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { PageHero } from "@/components/shared/page-hero";
import { RiyalSymbol } from "@/components/ui/riyal-symbol";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import { useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import { serviceData, serviceHref, serviceSlugs, type ServiceSlug } from "./service-data";
import styles from "./service-details.module.css";

const labels = {
  en: { home: "Home", services: "Services", breadcrumb: "Breadcrumb", levels: "ALL LEVELS", packages: "View packages  →", packageLabel: "SERVICE PACKAGES", packageEnd: "packages.", intro: "These packages are separate from gym membership plans.", single: "Single session", bundle: "8-session pack", series: "Session series", session: "/ session", eight: "/ 8 sessions", buy: "Buy now", enquire: "Enquire", quote: "Enquire for pricing", more: "MORE SERVICES", explore: "Explore ", accent: "more.", details: "View details  →", riyal: "Saudi riyals" },
  ar: { home: "الرئيسية", services: "الخدمات", breadcrumb: "مسار التنقل", levels: "كل المستويات", packages: "عرض الباقات ←", packageLabel: "باقات الخدمة", packageEnd: "القوة.", intro: "هذه الباقات منفصلة عن خطط العضوية في النادي.", single: "جلسة واحدة", bundle: "باقة 8 جلسات", series: "سلسلة جلسات", session: "/ الجلسة", eight: "/ 8 جلسات", buy: "اشترِ الآن", enquire: "استفسر", quote: "استفسر عن السعر", more: "خدمات أخرى", explore: "اكتشف ", accent: "المزيد.", details: "عرض التفاصيل ←", riyal: "ريال سعودي" },
} as const;

export function ServiceDetails({ slug }: { slug: ServiceSlug }) {
  const { locale } = useSitePreferences();
  const t = labels[locale];
  const service = serviceData[slug][locale];
  const overviewRef = useScrollReveal(locale);
  const packagesRef = useScrollReveal(locale);
  const moreRef = useScrollReveal(locale);
  const { dragHandlers, isDragging } = useHorizontalDrag(locale === "ar", { allowLinkDrag: true });
  const others = [...serviceSlugs.filter((item) => item !== slug), slug];
  const isStrength = slug === "strength-training";
  const packageTitle = locale === "ar" ? `باقات ${service.first} ` : `${service.name} `;
  const packageAccent = locale === "ar" ? service.accent : t.packageEnd;
  const sectionClass = `${styles.section} ${revealStyles.scope}`;

  return (
    <main lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <PageHero locale={locale} content={{
        title: [{ text: service.first + (service.accent === "." ? "" : " ") }, { text: service.accent, accent: true }],
        breadcrumbLabel: t.breadcrumb,
        breadcrumb: [{ label: t.home, href: "/home" }, { label: t.services, href: "/services" }, { label: service.name }],
      }} />
      <section ref={overviewRef} className={`${sectionClass} ${styles.overview}`} aria-labelledby="service-overview-title" data-reveal-sequence="collage">
        <div className={styles.overviewPhoto} data-reveal="photo-main">
          <Image src={`/images/services/${slug}.png`} alt="" fill sizes="(max-width: 767px) 90vw, 44vw" />
        </div>
        <div className={styles.overviewBody}>
          <span className={styles.chip} data-reveal="badge">{t.levels}</span>
          <h2 id="service-overview-title" data-reveal="heading">{service.first}{service.accent === "." ? "" : " "}<span>{service.accent}</span></h2>
          <p className={styles.short} data-reveal="body">{service.short}</p>
          <p data-reveal="body">{service.long}</p>
          <a className={styles.outline} href="#service-packages" data-reveal="badge">{t.packages}</a>
        </div>
      </section>
      <section ref={packagesRef} id="service-packages" className={`${sectionClass} ${styles.packages}`} aria-labelledby="packages-title">
        <div className={styles.stage}>
          <header className={styles.header}>
            <p className={styles.eyebrow} data-reveal="eyebrow"><span />{t.packageLabel}</p>
            <h2 id="packages-title" data-reveal="heading">{packageTitle}<span>{packageAccent}</span></h2>
            <p className={styles.intro} data-reveal="body">{t.intro}</p>
          </header>
          <div className={styles.packageGrid}>
            {[0, 1].map((index) => (
              <article key={index} className={`${styles.packageCard} ${index ? styles.featured : ""}`} data-reveal="card" style={{ "--reveal-index": index } as CSSProperties}>
                <h3>{index ? (isStrength ? t.bundle : t.series) : t.single}</h3>
                <div className={styles.price}>
                  {isStrength ? <><RiyalSymbol label={t.riyal} /><strong>{index ? "560" : "80"}</strong><small>{index ? t.eight : t.session}</small></> : <strong className={styles.quote}>{t.quote}</strong>}
                </div>
                <p>{index ? service.pack : service.session}</p>
                <div className={styles.actions}>
                  <Link href="/join" className={index ? styles.primary : styles.outline}>{t.buy}</Link>
                  <Link href="/contact" className={styles.outline}>{t.enquire}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section ref={moreRef} className={`${sectionClass} ${styles.more}`} aria-labelledby="more-services-title">
        <div className={styles.stage}>
          <header className={styles.header}>
            <p className={styles.eyebrow} data-reveal="eyebrow"><span />{t.more}</p>
            <h2 id="more-services-title" data-reveal="heading">{t.explore}<span>{t.accent}</span></h2>
          </header>
          <div {...dragHandlers} className={styles.moreGrid} data-dragging={isDragging || undefined}>
            {others.map((item, index) => {
              const info = serviceData[item][locale];
              return (
                <article className={styles.moreCard} key={item} style={{ "--reveal-index": index } as CSSProperties} data-reveal="card">
                  <div className={styles.morePhoto}><Image src={`/images/services/${item}.png`} alt="" fill sizes="(max-width: 767px) 246px, 400px" /></div>
                  <div className={styles.moreBody}>
                    <div className={styles.top}><b dir="ltr">0{index + 1}</b><span className={styles.icon}><Image src={`/images/services/icon-${serviceData[item].icon}.svg`} width={22} height={22} alt="" /></span></div>
                    <h3><Link href={serviceHref(item)} data-drag-link>{info.name}</Link></h3>
                    <p>{info.short}</p><span className={styles.cta} aria-hidden="true">{t.details}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
