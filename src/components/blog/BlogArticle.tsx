"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { PageHero } from "@/components/shared/page-hero";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import { blogData, postSlugs, postHref, type PostSlug } from "./blog-data";
import styles from "./blog-article.module.css";

const labels = {
  en: { home: "Home", blog: "Blog", post: "Blog Post", breadcrumb: "Breadcrumb", time: "1 min read", share: "SHARE", copy: "Copy link", copied: "Link copied", failed: "Copy this link", next: "NEXT POST", back: "Back to blog", categories: "CATEGORIES", recent: "RECENT POSTS", shareOn: "Share on" },
  ar: { home: "الرئيسية", blog: "المدونة", post: "مقال المدونة", breadcrumb: "مسار التنقل", time: "دقيقة قراءة", share: "شارك", copy: "نسخ الرابط", copied: "تم نسخ الرابط", failed: "انسخ هذا الرابط", next: "المقال التالي", back: "العودة للمدونة", categories: "التصنيفات", recent: "أحدث المقالات", shareOn: "شارك عبر" },
} as const;

export function BlogArticle({ slug }: { slug: PostSlug }) {
  const { locale } = useSitePreferences();
  const t = labels[locale];
  const post = blogData[slug];
  const content = post[locale];
  const others = postSlugs.filter((item) => item !== slug);
  const next = postSlugs[(postSlugs.indexOf(slug) + 1) % postSlugs.length];
  const recent = [next, ...others.filter((item) => item !== next)];
  const ref = useScrollReveal(locale);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [url, setUrl] = useState("");

  async function copyLink() {
    const current = window.location.href;
    setUrl(current);
    try {
      await navigator.clipboard.writeText(current);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  function share(network: "X" | "LinkedIn" | "Facebook") {
    const link = encodeURIComponent(window.location.href);
    const endpoints = {
      X: `https://x.com/intent/post?url=${link}`,
      LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`,
      Facebook: `https://www.facebook.com/sharer/sharer.php?u=${link}`,
    };
    window.open(endpoints[network], "_blank", "noopener,noreferrer");
  }

  return (
    <main lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <PageHero locale={locale} content={{
        compactTitle: true,
        title: [{ text: content.title }],
        breadcrumbLabel: t.breadcrumb,
        breadcrumb: [{ label: t.home, href: "/home" }, { label: t.blog, href: "/blog" }, { label: t.post }],
      }} />
      <section ref={ref} className={`${styles.section} ${revealStyles.scope}`} aria-label={t.post}>
        <div className={styles.layout}>
          <article className={styles.main}>
            <div className={styles.cover} data-reveal="photo-main"><Image src={`/images/services/${post.image}.png`} alt={content.title} fill sizes="(max-width: 900px) 92vw, 65vw" /></div>
            <div className={styles.meta} data-reveal="body"><span>{content.tag}</span><time dateTime={post.date}>{content.date}</time><span className={styles.timeText}>· {t.time}</span></div>
            <blockquote className={styles.quote} data-reveal="card">{content.quote}</blockquote>
            <p className={styles.intro} data-reveal="body">{content.intro}</p>
            <div className={styles.share} data-reveal="body">
              <div className={styles.social}><span>{t.share}</span>{([ ["X", "X"], ["LinkedIn", "in"], ["Facebook", "f"] ] as const).map(([network, glyph]) => <button type="button" key={network} aria-label={`${t.shareOn} ${network}`} onClick={() => share(network)}>{glyph}</button>)}</div>
              <button type="button" className={styles.copy} onClick={copyLink}>{t.copy}</button>
              <div className={styles.status} role="status">{copyState === "copied" ? t.copied : copyState === "failed" ? <label>{t.failed}<input readOnly value={url} onFocus={(event) => event.currentTarget.select()} /></label> : null}</div>
            </div>
            <Link href={postHref(next)} className={styles.next} data-reveal="card">
              <span className={styles.thumb}><Image src={`/images/services/${blogData[next].image}.png`} alt="" fill sizes="90px" /></span>
              <span className={styles.nextText}><small>{t.next} {locale === "ar" ? "←" : "→"}</small><strong>{blogData[next][locale].title}</strong></span>
            </Link>
            <Link href="/blog" className={styles.back} data-reveal="body">{t.back}</Link>
          </article>
          <aside className={styles.sidebar}>
            <section className={styles.panel} data-reveal="card">
              <h2>{t.categories}</h2>
              <ul className={styles.categories}>{(["home-workout-for-beginners", "nutrition-for-fitness", "daily-exercise-mental-health"] as const).map((item) => <li key={item}><span>{blogData[item][locale].category}</span><b>1</b></li>)}</ul>
            </section>
            <section className={styles.panel} data-reveal="card" style={{ "--reveal-index": 1 } as React.CSSProperties}>
              <h2>{t.recent}</h2>
              <ul className={styles.recent}>{recent.map((item) => <li key={item}><Link href={postHref(item)}>
                <span className={styles.thumb}><Image src={`/images/services/${blogData[item].image}.png`} alt="" fill sizes="60px" /></span>
                <span><strong>{blogData[item][locale].title}</strong><time dateTime={blogData[item].date}>{blogData[item][locale].date}</time></span>
              </Link></li>)}</ul>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
