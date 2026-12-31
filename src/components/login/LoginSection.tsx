"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSitePreferences } from "@/components/providers/site-preferences";
import styles from "./login-section.module.css";

const copy = {
  en: {
    badge: "MEMBER ACCESS", welcome: "Welcome back.", intro: "Access your membership, classes, and account with Anan Sustainability.",
    back: "Back to home", signIn: "Sign in", email: "Email", emailPlaceholder: "you@example.com",
    password: "Password", passwordPlaceholder: "Enter your password", show: "Show password", hide: "Hide password",
    remember: "Remember me", forgot: "Forgot password?", newMember: "New member?", create: "Create an account",
    emailError: "Enter a valid email address.", passwordError: "Enter your password.",
    unavailable: "Sign-in is currently unavailable. Please try again later.",
  },
  ar: {
    badge: "دخول الأعضاء", welcome: "مرحبًا بعودتك.", intro: "تصفح عضويتك وحصصك وحسابك في عنان للاستدامة.",
    back: "العودة للرئيسية", signIn: "تسجيل الدخول", email: "البريد الإلكتروني", emailPlaceholder: "you@example.com",
    password: "كلمة المرور", passwordPlaceholder: "أدخل كلمة المرور", show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور",
    remember: "تذكرني", forgot: "نسيت كلمة المرور؟", newMember: "عضو جديد؟", create: "أنشئ حسابًا",
    emailError: "أدخل بريدًا إلكترونيًا صحيحًا.", passwordError: "أدخل كلمة المرور.",
    unavailable: "تسجيل الدخول غير متاح حاليًا. حاول مرة أخرى لاحقًا.",
  },
} as const;

export function EyeIcon({ visible }: { visible: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
    {visible && <path d="m3 3 18 18" />}
  </svg>;
}

export function LoginSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: boolean; password?: boolean }>({});
  const [unavailable, setUnavailable] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = { email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()), password: password.length === 0 };
    setErrors(next);
    setUnavailable(false);
    if (next.email) emailRef.current?.focus();
    else if (next.password) passwordRef.current?.focus();
    else setUnavailable(true);
  }

  return <section className={styles.section} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-label={t.signIn}>
    <div className={styles.layout}>
      <aside className={styles.welcome}>
        <div className={styles.welcomeContent}>
          <p className={styles.badge}><span />{t.badge}</p>
          <h2>{t.welcome}</h2>
          <p className={styles.intro}>{t.intro}</p>
          <Link className={styles.back} href="/home"><span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span>{t.back}</Link>
        </div>
      </aside>
      <div className={styles.panel}>
        <h2>{t.signIn}</h2>
        <form onSubmit={submit} noValidate>
          <div className={styles.field}>
            <label htmlFor="login-email">{t.email}</label>
            <input ref={emailRef} id="login-email" type="email" autoComplete="email" dir="ltr" placeholder={t.emailPlaceholder} value={email}
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "login-email-error" : undefined}
              onChange={event => { setEmail(event.target.value); setErrors(previous => ({ ...previous, email: false })); setUnavailable(false); }} />
            {errors.email && <p id="login-email-error" className={styles.error} role="alert">{t.emailError}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor="login-password">{t.password}</label>
            <div className={styles.passwordInput}>
              <input ref={passwordRef} id="login-password" type={visible ? "text" : "password"} autoComplete="current-password" placeholder={t.passwordPlaceholder}
                value={password} aria-invalid={!!errors.password} aria-describedby={errors.password ? "login-password-error" : undefined}
                onChange={event => { setPassword(event.target.value); setErrors(previous => ({ ...previous, password: false })); setUnavailable(false); }} />
              <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? t.hide : t.show} aria-pressed={visible}><EyeIcon visible={visible} /></button>
            </div>
            {errors.password && <p id="login-password-error" className={styles.error} role="alert">{t.passwordError}</p>}
          </div>
          <div className={styles.options}>
            <label className={styles.remember}><input type="checkbox" defaultChecked />{t.remember}</label>
            <Link href="/forgot-password">{t.forgot}</Link>
          </div>
          <button className={styles.submit} type="submit">{t.signIn}</button>
          {unavailable && <p className={styles.error} role="status">{t.unavailable}</p>}
        </form>
        <p className={styles.join}>{t.newMember} <Link href="/join">{t.create}</Link></p>
      </div>
    </div>
  </section>;
}
