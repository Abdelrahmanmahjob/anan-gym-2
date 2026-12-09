"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { type AuthMode } from "./auth-events";
import styles from "./navbar.module.css";

const copy = {
  en: {
    nav: ["Services", "Offer", "Classes", "Coaches", "Plans", "FAQ"],
    mobileNav: ["Services", "Classes", "Coaches", "Plans", "App", "FAQ"],
    locale: "عربي", login: "Log in", join: "JOIN", menu: "MENU", close: "Close menu",
    account: "Account", themeLight: "Switch to light theme", themeDark: "Switch to dark theme",
    loginTitle: "Welcome back.", loginIntro: "Log in to book classes and keep your streak going.",
    signupTitle: "Join the glow.", signupIntro: "Create your account. Your first class is on us.",
    loginTab: "Log in", signupTab: "Sign up", fullName: "Full name", namePlaceholder: "e.g. Abdullah Saad", signupMobile: "Mobile number",
    mobile: "Mobile number or email", mobilePlaceholder: "05X XXX XXXX or name@email.com", phonePlaceholder: "05X XXX XXXX",
    password: "Password", passwordPlaceholder: "Enter your password", forgot: "Forgot password?",
    submitLogin: "Log in", submitSignup: "Create account", or: "or", google: "Continue with Google",
    agree: "I agree to the Terms and Privacy Policy", dialogClose: "Close",
  },
  ar: {
    nav: ["الخدمات", "العرض", "الكلاسات", "المدربون", "الباقات", "الأسئلة"],
    mobileNav: ["الخدمات", "الكلاسات", "المدربون", "الباقات", "التطبيق", "الأسئلة"],
    locale: "EN", login: "دخول", join: "اشترك", menu: "القائمة", close: "إغلاق القائمة",
    account: "الحساب", themeLight: "التبديل إلى الوضع الفاتح", themeDark: "التبديل إلى الوضع الداكن",
    loginTitle: "أهلاً من جديد.", loginIntro: "سجّل دخولك عشان تحجز الكلاسات وتكمّل سلسلتك.",
    signupTitle: "انضم للتوهّج.", signupIntro: "أنشئ حسابك، وأول كلاس علينا.",
    loginTab: "تسجيل الدخول", signupTab: "حساب جديد", fullName: "الاسم الكامل", namePlaceholder: "مثال: عبدالله سعد", signupMobile: "رقم الجوال",
    mobile: "رقم الجوال أو البريد", mobilePlaceholder: "05X XXX XXXX أو name@email.com", phonePlaceholder: "05X XXX XXXX",
    password: "كلمة المرور", passwordPlaceholder: "اكتب كلمة المرور", forgot: "نسيت كلمة المرور؟",
    submitLogin: "تسجيل الدخول", submitSignup: "إنشاء حساب", or: "أو", google: "المتابعة باستخدام Google",
    agree: "أوافق على الشروط وسياسة الخصوصية", dialogClose: "إغلاق",
  },
} as const;

const navTargets = ["#services", "#offer", "#classes", "#coaches", "#plans", "#faq"];
const mobileTargets = ["#services", "#classes", "#coaches", "#plans", "#app", "#faq"];

function Icon({ kind }: { kind: "sun" | "moon" | "user" | "close" }) {
  if (kind === "sun") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>;
  if (kind === "moon") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z"/></svg>;
  if (kind === "user") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5.3 20c.4-3.4 2.8-5.3 6.7-5.3s6.3 1.9 6.7 5.3"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>;
}

function Brand({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  return <Link className={`${styles.brand} ${compact ? styles.brandCompact : ""}`} href="/" onClick={onClick} aria-label="ANAN Sustainability home">
    <span className={styles.brandMark} aria-hidden="true" />
    <span className={styles.brandWordmark} aria-hidden="true"><span>ANAN</span><small>SUSTAINABILITY</small></span>
  </Link>;
}

export function Navbar() {
  const { locale, theme, setLocale, setTheme } = useSitePreferences();
  const t = copy[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [activeTarget, setActiveTarget] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHashChange = () => setActiveTarget(window.location.hash);
    onHashChange();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const onRequestAuth = (event: Event) => {
      const mode = (event as CustomEvent<AuthMode>).detail;
      if (mode === "login" || mode === "signup") { setMenuOpen(false); setAuthMode(mode); }
    };
    window.addEventListener("anan:open-auth", onRequestAuth);
    return () => window.removeEventListener("anan:open-auth", onRequestAuth);
  }, []);

  useEffect(() => {
    const open = menuOpen || authMode !== null;
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); setAuthMode(null); }
    };
    window.addEventListener("keydown", onKeyDown);
    (menuOpen ? menuRef.current : dialogRef.current)?.focus();
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [menuOpen, authMode]);

  function openAuth(mode: AuthMode) { setMenuOpen(false); setAuthMode(mode); }
  function followLink() { setMenuOpen(false); }
  function submitAuth(event: FormEvent<HTMLFormElement>) { event.preventDefault(); }
  const themeLabel = theme === "dark" ? t.themeLight : t.themeDark;

  return <>
    <header className={styles.header}>
      <Brand />
      <nav className={styles.desktopNav} aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
        {t.nav.map((label, index) => <a key={navTargets[index]} href={navTargets[index]} className={`${styles.navLink} ${activeTarget === navTargets[index] ? styles.navLinkActive : ""}`}>{label}</a>)}
      </nav>
      <div className={styles.desktopControls}>
        <div className={styles.headerActions}>
          <button className={styles.localeButton} type="button" onClick={() => setLocale(locale === "en" ? "ar" : "en")} aria-label={locale === "en" ? "Switch language to Arabic" : "Switch language to English"}>{t.locale}</button>
          <button className={styles.iconButton} type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={themeLabel} title={themeLabel}><Icon kind={theme === "dark" ? "sun" : "moon"} /></button>
          <button className={styles.loginButton} type="button" onClick={() => openAuth("login")}>{t.login}</button>
        </div>
        <button className={styles.joinBurst} type="button" onClick={() => openAuth("signup")}><span>{t.join}</span></button>
      </div>

      <div className={styles.mobileActions}>
        <button className={styles.mobileLocale} type="button" onClick={() => setLocale(locale === "en" ? "ar" : "en")} aria-label={locale === "en" ? "Switch language to Arabic" : "Switch language to English"}>{t.locale}</button>
        <button className={styles.mobileIcon} type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={themeLabel}><Icon kind={theme === "dark" ? "sun" : "moon"} /></button>
        <button className={styles.mobileIcon} type="button" onClick={() => openAuth("login")} aria-label={t.account}><Icon kind="user" /></button>
        <button className={styles.menuButton} type="button" onClick={() => setMenuOpen(true)}>{t.menu}</button>
      </div>
    </header>

    <div className={`${styles.menuOverlay} ${menuOpen ? styles.menuOpen : ""}`} aria-hidden={!menuOpen}>
      <div className={styles.menuPanel} ref={menuRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={locale === "ar" ? "القائمة" : "Navigation menu"}>
        <div className={styles.menuTop}><Brand compact onClick={followLink} /><button className={styles.closeButton} type="button" aria-label={t.close} onClick={() => setMenuOpen(false)}><Icon kind="close" /></button></div>
        <nav className={styles.mobileNav} aria-label={locale === "ar" ? "التنقل" : "Navigation"}>
          {t.mobileNav.map((label, index) => <a key={mobileTargets[index]} href={mobileTargets[index]} onClick={followLink}>{label}</a>)}
        </nav>
        <div className={styles.menuBottom}><Button variant="primary" onClick={() => openAuth("signup")}>{locale === "en" ? "Join" : "اشترك الآن"}</Button><Button variant="secondary" onClick={() => openAuth("login")}>{t.login}</Button></div>
      </div>
    </div>

    {authMode && <div className={styles.authBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setAuthMode(null); }}>
      <section className={styles.authDialog} ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className={styles.authClose} type="button" aria-label={t.dialogClose} onClick={() => setAuthMode(null)}><Icon kind="close" /></button>
        <h2 id="auth-title">{authMode === "login" ? t.loginTitle : t.signupTitle}</h2>
        <p className={styles.authIntro}>{authMode === "login" ? t.loginIntro : t.signupIntro}</p>
        <div className={styles.authTabs} role="tablist">
          <button type="button" role="tab" aria-selected={authMode === "login"} className={authMode === "login" ? styles.tabActive : ""} onClick={() => setAuthMode("login")}>{t.loginTab}</button>
          <button type="button" role="tab" aria-selected={authMode === "signup"} className={authMode === "signup" ? styles.tabActive : ""} onClick={() => setAuthMode("signup")}>{t.signupTab}</button>
        </div>
        <form className={`${styles.authForm} ${authMode === "signup" ? styles.authFormSignup : ""}`} onSubmit={submitAuth}>
          {authMode === "signup" && <label>{t.fullName}<input autoComplete="name" placeholder={t.namePlaceholder} /></label>}
          <label>{authMode === "signup" ? t.signupMobile : t.mobile}<input autoComplete={authMode === "signup" ? "tel" : "username"} placeholder={authMode === "signup" ? t.phonePlaceholder : t.mobilePlaceholder} /></label>
          <label>{t.password}<input type="password" autoComplete={authMode === "login" ? "current-password" : "new-password"} placeholder={t.passwordPlaceholder} /></label>
          {authMode === "login" ? <button className={styles.forgotButton} type="button">{t.forgot}</button> : <label className={styles.agree}><input type="checkbox" />{t.agree}</label>}
          <Button variant="primary" type="submit">{authMode === "login" ? t.submitLogin : t.submitSignup}</Button>
        </form>
        <div className={styles.divider}><span>{t.or}</span></div>
        <button type="button" className={styles.googleButton}><Image src="/brand/google.svg" width={18} height={18} alt="" />{t.google}</button>
      </section>
    </div>}
  </>;
}
