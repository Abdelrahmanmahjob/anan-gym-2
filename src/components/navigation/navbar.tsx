"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import styles from "./navbar.module.css";

const copy = {
  en: {
    nav: ["Home", "About", "Services", "Classes", "Trainers", "Contact"], timetable: "Timetable",
    locale: "عربي", login: "Log in", join: "JOIN", menu: "MENU", close: "Close menu",
    account: "Account", themeLight: "Switch to light theme", themeDark: "Switch to dark theme",
  },
  ar: {
    nav: ["الرئيسية", "عن النادي", "الخدمات", "الكلاسات", "المدربون", "تواصل معنا"], timetable: "الجدول",
    locale: "EN", login: "دخول", join: "اشترك", menu: "القائمة", close: "إغلاق القائمة",
    account: "الحساب", themeLight: "التبديل إلى الوضع الفاتح", themeDark: "التبديل إلى الوضع الداكن",
  },
} as const;

function Icon({ kind }: { kind: "sun" | "moon" | "user" | "close" }) {
  if (kind === "sun") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>;
  if (kind === "moon") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z"/></svg>;
  if (kind === "user") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5.3 20c.4-3.4 2.8-5.3 6.7-5.3s6.3 1.9 6.7 5.3"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>;
}

function Brand({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  return <Link className={`${styles.brand} ${compact ? styles.brandCompact : ""}`} href="/home" onClick={onClick} aria-label="ANAN Sustainability home">
    <span className={styles.brandMark} aria-hidden="true" />
    <span className={styles.brandWordmark} aria-hidden="true"><span>ANAN</span><small>SUSTAINABILITY</small></span>
  </Link>;
}

const targets = ["/home", "/about", "/services", "/classes", "/trainers", "/contact"];

export function Navbar() {
  const { locale, theme, setLocale, setTheme } = useSitePreferences();
  const t = copy[locale];
  const pathname = usePathname();
  const current = pathname === "/" ? "/home" : pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const [classesOpen, setClassesOpen] = useState(false);
  const [mobileClasses, setMobileClasses] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const scroll = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - last) < 3) return;
      setHidden(y > 110 && y < last);
      last = y;
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMenuOpen(false);
      setClassesOpen(false);
      setMobileClasses(false);
      setHidden(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1320px)");
    const resize = () => {
      if (desktop.matches) {
        setMenuOpen(false);
        setMobileClasses(false);
      }
    };
    desktop.addEventListener("change", resize);
    return () => desktop.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    if (!classesOpen) return;
    const outside = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setClassesOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setClassesOpen(false);
        dropdownButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [classesOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
    };
    window.addEventListener("keydown", escape);
    menuRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);

  const close = () => { setMenuOpen(false); setClassesOpen(false); };
  const active = (path: string) => current === path || (path === "/classes" && current === "/timetable");
  const themeLabel = theme === "dark" ? t.themeLight : t.themeDark;

  return <>
    <header className={styles.header + (hidden && !menuOpen && !classesOpen ? " " + styles.headerHidden : "")}>
      <Brand onClick={close} />
      <nav className={styles.desktopNav} aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
        {t.nav.map((label, i) => {
          const path = targets[i];
          if (path !== "/classes") return <Link key={path} href={path} onClick={close} aria-current={active(path) ? "page" : undefined} className={styles.navLink + (active(path) ? " " + styles.navLinkActive : "")}>{label}</Link>;
          return <div key={path} className={styles.dropdown} ref={dropdownRef}
            onMouseEnter={() => setClassesOpen(true)} onMouseLeave={() => setClassesOpen(false)}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setClassesOpen(false); }}>
            <button ref={dropdownButton} type="button" className={styles.navLink + (active(path) ? " " + styles.navLinkActive : "")}
              aria-expanded={classesOpen} aria-controls="classes-dropdown" onClick={() => setClassesOpen(true)}>
              {label}<span className={styles.chevron} aria-hidden="true" />
            </button>
            <div id="classes-dropdown" className={styles.dropdownPanel + (classesOpen ? " " + styles.dropdownVisible : "")} inert={!classesOpen}>
              <Link href="/classes" onClick={close} aria-current={current === "/classes" ? "page" : undefined}>{label}</Link>
              <Link href="/timetable" onClick={close} aria-current={current === "/timetable" ? "page" : undefined}>{t.timetable}</Link>
            </div>
          </div>;
        })}
      </nav>
      <div className={styles.desktopControls}>
        <div className={styles.headerActions}>
          <button className={styles.localeButton} type="button" onClick={() => setLocale(locale === "en" ? "ar" : "en")}>{t.locale}</button>
          <button className={styles.iconButton} type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={themeLabel}><Icon kind={theme === "dark" ? "sun" : "moon"} /></button>
          <Link className={styles.loginButton} href="/login" onClick={close}>{t.login}</Link>
        </div>
        <Link className={styles.joinBurst} href="/join" onClick={close}><span>{t.join}</span></Link>
      </div>
      <div className={styles.mobileActions}>
        <button className={styles.mobileLocale} type="button" onClick={() => setLocale(locale === "en" ? "ar" : "en")}>{t.locale}</button>
        <button className={styles.mobileIcon} type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={themeLabel}><Icon kind={theme === "dark" ? "sun" : "moon"} /></button>
        <Link className={styles.mobileIcon} href="/login" aria-label={t.login}><Icon kind="user" /></Link>
        <button className={styles.menuButton} type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>{t.menu}</button>
      </div>
    </header>
    <div className={styles.menuOverlay + (menuOpen ? " " + styles.menuOpen : "")} aria-hidden={!menuOpen} inert={!menuOpen}>
      <div className={styles.menuPanel} ref={menuRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={t.menu}>
        <div className={styles.menuTop}><Brand compact onClick={close} /><button className={styles.closeButton} type="button" aria-label={t.close} onClick={close}><Icon kind="close" /></button></div>
        <nav className={styles.mobileNav} aria-label={t.menu}>
          {t.nav.map((label, i) => {
            const path = targets[i];
            if (path !== "/classes") return <Link key={path} href={path} onClick={close} aria-current={active(path) ? "page" : undefined}>{label}</Link>;
            return <div key={path} className={styles.mobileDropdown}>
              <button type="button" aria-expanded={mobileClasses} aria-controls="mobile-classes" onClick={() => setMobileClasses(!mobileClasses)}>{label}<span className={styles.chevron} aria-hidden="true" /></button>
              <div id="mobile-classes" className={styles.mobileSubmenu} hidden={!mobileClasses}>
                <Link href="/classes" onClick={close} aria-current={current === "/classes" ? "page" : undefined}>{label}</Link>
                <Link href="/timetable" onClick={close} aria-current={current === "/timetable" ? "page" : undefined}>{t.timetable}</Link>
              </div>
            </div>;
          })}
        </nav>
        <div className={styles.menuBottom}><Link className="c2-button button--primary" href="/join" onClick={close}>{t.join}</Link><Link className="c2-button button--secondary" href="/login" onClick={close}>{t.login}</Link></div>
      </div>
    </div>
  </>;
}
