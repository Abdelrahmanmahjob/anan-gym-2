"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import styles from "./experience.module.css";

// Set this to the URL of the finished video (for example, a hosted MP4 file).
export const ABOUT_EXPERIENCE_VIDEO_URL = "";

const copy = {
  en: {
    title: "EXPERIENCE THE GYM", subtitle: "Where your fitness journey thrives",
    play: "Open gym experience video", close: "Close video",
    unavailable: "The gym experience video will be available soon.",
  },
  ar: {
    title: "عِش تجربة النادي", subtitle: "حيث تزدهر رحلة لياقتك",
    play: "افتح فيديو تجربة النادي", close: "إغلاق الفيديو",
    unavailable: "فيديو تجربة النادي سيتوفر قريبًا.",
  },
} as const;

export function Experience({ videoUrl = ABOUT_EXPERIENCE_VIDEO_URL }: { videoUrl?: string }) {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const revealRef = useScrollReveal(locale);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <section ref={revealRef} className={styles.section + " " + revealStyles.scope} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="experience-title" data-reveal-sequence="experience">
      <div className={styles.banner}>
        <Image data-reveal="banner-image" className={styles.bannerImage} src="/images/about/experience/banner.png" alt="" fill sizes="(max-width: 767px) 100vw, 90vw" />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.caption}>
          <h2 data-reveal="heading" id="experience-title">{t.title}</h2>
          <p data-reveal="body">{t.subtitle}</p>
        </div>
        <button ref={triggerRef} className={styles.bannerTrigger} type="button" onClick={() => setOpen(true)} aria-label={t.play} aria-haspopup="dialog">
          <span data-reveal="play" className={styles.play} aria-hidden="true">
            <Image className={styles.playDesktop} src="/images/about/experience/play-desktop.svg" width={28} height={28} alt="" />
            <Image className={styles.playMobile} src="/images/about/experience/play-mobile.svg" width={20} height={20} alt="" />
          </span>
        </button>
      </div>
      {open && (
        <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="experience-dialog-title"
          onClose={() => setOpen(false)}
          onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <div className={styles.dialogInner}>
            <header className={styles.dialogHeader}>
              <h2 id="experience-dialog-title">{t.title}</h2>
              <button className={styles.close} type="button" aria-label={t.close} onClick={() => setOpen(false)} autoFocus>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </header>
            {videoUrl ? (
              <video className={styles.video} src={videoUrl} controls autoPlay playsInline preload="metadata" aria-label={t.title} />
            ) : (
              <div className={styles.pending}><p>{t.unavailable}</p></div>
            )}
          </div>
        </dialog>
      )}
    </section>
  );
}
