"use client";

import Image from "next/image";
import Link from "next/link";
import { blogData, postSlugs, postHref } from "./blog-data";
import type { CSSProperties } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import styles from "./blog-posts.module.css";

export function BlogPosts() {
  const { locale } = useSitePreferences();
  const ref = useScrollReveal(locale);
  return (
    <section ref={ref} className={`${styles.section} ${revealStyles.scope}`} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="blog-posts-title">
      <div className={styles.stage}>
        <header className={styles.header}>
          <p data-reveal="eyebrow"><span aria-hidden="true" />{locale === "ar" ? "من المدونة" : "FROM THE BLOG"}</p>
          <h2 id="blog-posts-title" data-reveal="heading">{locale === "ar" ? "قصص تبقيك" : "Stories to keep"}<br /><span>{locale === "ar" ? "في حركة." : "you moving."}</span></h2>
        </header>
        <div className={styles.grid}>
          {postSlugs.map((slug, index) => {
            const post = blogData[slug];
            const t = post[locale];
            return (
              <Link key={slug} href={postHref(slug)} className={styles.card} data-reveal="card" style={{ "--reveal-index": index } as CSSProperties}>
                <div className={styles.cover}>
                  <Image src={`/images/services/${post.image}.png`} alt="" fill sizes="(max-width: 767px) 90vw, (max-width: 1023px) 30vw, 380px" />
                  <span className={styles.tag}>{t.tag}</span>
                </div>
                <div className={styles.body}>
                  <time dateTime={post.date}>{t.date}</time>
                  <h3>{t.title}</h3>
                  <p>{t.description}</p>
                  <span className={styles.readMore}>{locale === "ar" ? "اقرأ المزيد" : "Read more"}<span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
