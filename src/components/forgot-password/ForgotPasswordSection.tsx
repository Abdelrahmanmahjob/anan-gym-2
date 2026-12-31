"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSitePreferences } from "@/components/providers/site-preferences";
import base from "@/components/login/login-section.module.css";
import styles from "./forgot-password-section.module.css";

const copy = {
  en: {
    badge: "MEMBER ACCESS", title: "Forgot password?", intro: "Enter your email and we will send you a link to choose a new password.",
    home: "Back to home", heading: "Reset your password", description: "Enter the email address for your account and we will send a password reset link.",
    email: "Email", send: "Send reset link", login: "Back to login", invalid: "Enter a valid email address.",
    unavailable: "Reset link delivery is currently unavailable.",
  },
  ar: {
    badge: "دخول الأعضاء", title: "نسيت كلمة المرور؟", intro: "أدخل بريدك الإلكتروني وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.",
    home: "العودة للرئيسية", heading: "إعادة تعيين كلمة المرور", description: "أدخل البريد الإلكتروني لحسابك وسنرسل لك رابط إعادة تعيين كلمة المرور.",
    email: "البريد الإلكتروني", send: "إرسال رابط إعادة التعيين", login: "العودة لتسجيل الدخول", invalid: "أدخل بريدًا إلكترونيًا صحيحًا.",
    unavailable: "إرسال رابط إعادة التعيين غير متاح حاليًا.",
  },
} as const;

export function ForgotPasswordSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const [error, setError] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = emailRef.current?.validity.valid && !!emailRef.current.value.trim();
    setError(!valid);
    setUnavailable(!!valid);
    if (!valid) emailRef.current?.focus();
  }

  return <section className={base.section} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-label={t.heading}>
    <div className={base.layout}>
      <aside className={`${base.welcome} ${styles.welcome}`}>
        <div className={base.welcomeContent}>
          <p className={base.badge}><span />{t.badge}</p>
          <h2>{t.title}</h2>
          <p className={base.intro}>{t.intro}</p>
          <Link className={base.back} href="/home"><span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span>{t.home}</Link>
        </div>
      </aside>
      <div className={base.panel}>
        <h2>{t.heading}</h2>
        <p className={styles.description}>{t.description}</p>
        <form onSubmit={submit} noValidate>
          <div className={base.field}>
            <label htmlFor="reset-email">{t.email}</label>
            <input ref={emailRef} id="reset-email" type="email" autoComplete="email" dir="ltr" required placeholder="you@example.com"
              aria-invalid={error} aria-describedby={error ? "reset-email-error" : undefined}
              onChange={() => { setError(false); setUnavailable(false); }} />
            {error && <p id="reset-email-error" className={base.error} role="alert">{t.invalid}</p>}
          </div>
          <button className={base.submit} type="submit">{t.send}</button>
          {unavailable && <p className={base.error} role="status">{t.unavailable}</p>}
        </form>
        <p className={base.join}><Link href="/login">{t.login}</Link></p>
      </div>
    </div>
  </section>;
}
