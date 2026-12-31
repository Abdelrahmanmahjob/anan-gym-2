import { useId } from "react";
import Link from "next/link";
import type { Locale } from "@/components/providers/site-preferences";
import styles from "./page-hero.module.css";

export type HeroTitleSegment = {
  text: string;
  accent?: boolean;
};

export type HeroBreadcrumbItem = {
  label: string;
  href?: string;
};

export type PageHeroContent = {
  title: HeroTitleSegment[];
  breadcrumb: HeroBreadcrumbItem[];
  breadcrumbLabel: string;
  /** Compact typography for the two-line Blog Post title. */
  compactTitle?: boolean;
};

export type NotFoundHeroContent = {
  badge: string;
  title: HeroTitleSegment[];
  body: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export type PageHeroProps =
  | { kind?: "default"; locale: Locale; content: PageHeroContent }
  | { kind: "notFound"; locale: Locale; content: NotFoundHeroContent };

export function PageHero(props: PageHeroProps) {
  const titleId = useId();
  const { locale } = props;

  if (props.kind === "notFound") {
    const { content } = props;
    return (
      <section className={styles.hero + " " + styles.notFound} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby={titleId}>
        <div className={styles.decorations} aria-hidden="true">
          <div className={styles.ribbons} />
          <div className={styles.errorYellow} />
          <div className={styles.errorViolet} />
        </div>
        <div className={styles.errorContent}>
          <div className={styles.errorNumber} role="img" aria-label="404" dir="ltr">
            <span aria-hidden="true">4</span><span className={styles.zeroRing} aria-hidden="true" /><span aria-hidden="true">4</span>
          </div>
          <div className={styles.errorBadge}><span aria-hidden="true" />{content.badge}</div>
          <h1 id={titleId} className={styles.errorTitle}>
            {content.title.map((segment, index) => <span key={index} className={segment.accent ? styles.accent : undefined}>{segment.text}</span>)}
          </h1>
          <p className={styles.errorBody}>{content.body}</p>
          <div className={styles.errorActions}>
            <Link className={styles.errorPrimary} href={content.primaryCta.href}>
              <span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span>{content.primaryCta.label}
            </Link>
            <Link className={styles.errorSecondary} href={content.secondaryCta.href}>{content.secondaryCta.label}</Link>
          </div>
        </div>
      </section>
    );
  }

  const { content } = props;

  return (
    <section
      className={styles.hero}
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      aria-labelledby={titleId}
    >
      <div className={styles.decorations} aria-hidden="true">
        <div className={styles.ribbons} />
        <div className={styles.pinkRing} />
        <div className={styles.yellowRing} />
      </div>
      <div className={styles.content}>
        <nav className={styles.breadcrumb} aria-label={content.breadcrumbLabel}>
          <ol>
            {content.breadcrumb.map((item, index) => {
              const current = index === content.breadcrumb.length - 1;
              return (
                <li key={index} aria-current={current ? "page" : undefined}>
                  {index > 0 && <span className={styles.separator} aria-hidden="true">/</span>}
                  {item.href && !current
                    ? <Link href={item.href}>{item.label}</Link>
                    : <span>{item.label}</span>}
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 id={titleId} className={styles.title + (content.compactTitle ? " " + styles.compactTitle : "")}>
          {content.title.map((segment, index) => (
            <span key={index} className={segment.accent ? styles.accent : undefined}>{segment.text}</span>
          ))}
        </h1>
      </div>
    </section>
  );
}
