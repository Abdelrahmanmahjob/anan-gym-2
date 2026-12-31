"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { EyeIcon } from "@/components/login/LoginSection";
import base from "@/components/login/login-section.module.css";
import styles from "./join-section.module.css";

const copy = {
  en: {
    badge: "MEMBER ACCESS", welcome: "Create account.", intro: "Create a member account to train with Anan Sustainability.",
    back: "Back to home", details: "Your details", name: "Full name", namePlaceholder: "Your name",
    phone: "Phone", phonePlaceholder: "+966 5X XXXX XXXX", email: "Email", password: "Password", confirm: "Confirm password",
    show: "Show password", hide: "Hide password", rules: "Use at least 8 characters with an uppercase letter, a lowercase letter, a number, and a special character.",
    agree: "I agree to the", terms: "Terms & Conditions", and: "and", privacy: "Privacy Policy",
    submit: "Create account", existing: "Already have an account?", signIn: "Sign in",
    nameError: "Enter at least 3 characters for your name.", phoneError: "Enter a valid Saudi mobile number.",
    emailError: "Enter a valid email address.", passwordError: "Your password must meet all the requirements above.",
    confirmError: "Passwords must match.", agreeError: "Please agree to the terms and privacy policy.",
    unavailable: "Account creation is currently unavailable. Please try again later.",
  },
  ar: {
    badge: "دخول الأعضاء", welcome: "أنشئ حسابًا.", intro: "أنشئ حساب عضو للتدرب مع عنان للاستدامة.",
    back: "العودة للرئيسية", details: "بياناتك", name: "الاسم الكامل", namePlaceholder: "اسمك",
    phone: "الجوال", phonePlaceholder: "+966 5X XXXX XXXX", email: "البريد الإلكتروني", password: "كلمة المرور", confirm: "تأكيد كلمة المرور",
    show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور", rules: "استخدم 8 أحرف على الأقل تشمل حرفًا إنجليزيًا كبيرًا وآخر صغيرًا ورقمًا ورمزًا خاصًا.",
    agree: "أوافق على", terms: "الشروط والأحكام", and: "و", privacy: "سياسة الخصوصية",
    submit: "إنشاء حساب", existing: "لديك حساب بالفعل؟", signIn: "تسجيل الدخول",
    nameError: "أدخل اسمًا من 3 أحرف على الأقل.", phoneError: "أدخل رقم جوال سعوديًا صحيحًا.",
    emailError: "أدخل بريدًا إلكترونيًا صحيحًا.", passwordError: "يجب أن تستوفي كلمة المرور المتطلبات المذكورة.",
    confirmError: "يجب أن تتطابق كلمتا المرور.", agreeError: "يرجى الموافقة على الشروط وسياسة الخصوصية.",
    unavailable: "إنشاء الحساب غير متاح حاليًا. حاول مرة أخرى لاحقًا.",
  },
} as const;

type Field = "name" | "phone" | "email" | "password" | "confirm" | "agree";

export function JoinSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const [visible, setVisible] = useState({ password: false, confirm: false });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [unavailable, setUnavailable] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: Field) => String(data.get(key) ?? "");
    const phone = value("phone").replace(/[\s()-]/g, "");
    const password = value("password");
    const next: Partial<Record<Field, string>> = {};
    if (value("name").trim().length < 3) next.name = t.nameError;
    if (!/^(?:\+966|00966|0)5\d{8}$/.test(phone)) next.phone = t.phoneError;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email").trim())) next.email = t.emailError;
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password) || !/[^A-Za-z0-9\s]/.test(password)) next.password = t.passwordError;
    if (!value("confirm") || value("confirm") !== password) next.confirm = t.confirmError;
    if (!data.has("agree")) next.agree = t.agreeError;
    setErrors(next);
    const first = Object.keys(next)[0];
    setUnavailable(!first);
    if (first) {
      const input = form.elements.namedItem(first);
      if (input instanceof HTMLElement) input.focus();
    }
  }

  function clear(field: Field) {
    setErrors(previous => ({ ...previous, [field]: undefined }));
    setUnavailable(false);
  }

  function error(field: Field) {
    return errors[field] && <p id={`join-${field}-error`} className={base.error} role="alert">{errors[field]}</p>;
  }

  return <section className={base.section} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-label={t.details}>
    <div className={base.layout}>
      <aside className={`${base.welcome} ${styles.welcome}`}>
        <div className={base.welcomeContent}>
          <p className={base.badge}><span />{t.badge}</p>
          <h2>{t.welcome}</h2>
          <p className={base.intro}>{t.intro}</p>
          <Link className={base.back} href="/home"><span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span>{t.back}</Link>
        </div>
      </aside>
      <div className={base.panel}>
        <h2>{t.details}</h2>
        <form onSubmit={submit} noValidate>
          <div className={styles.row}>
            {(["name", "phone"] as const).map(field => <div className={base.field} key={field}>
              <label htmlFor={`join-${field}`}>{t[field]}</label>
              <input id={`join-${field}`} name={field} type={field === "phone" ? "tel" : "text"} autoComplete={field === "phone" ? "tel" : "name"}
                dir={field === "phone" ? "ltr" : undefined} placeholder={field === "phone" ? t.phonePlaceholder : t.namePlaceholder}
                aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `join-${field}-error` : undefined} onChange={() => clear(field)} />
              {error(field)}
            </div>)}
          </div>
          <div className={base.field}>
            <label htmlFor="join-email">{t.email}</label>
            <input id="join-email" name="email" type="email" autoComplete="email" dir="ltr" placeholder="you@example.com"
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "join-email-error" : undefined} onChange={() => clear("email")} />
            {error("email")}
          </div>
          <div className={styles.row}>
            {(["password", "confirm"] as const).map(field => <div className={base.field} key={field}>
              <label htmlFor={`join-${field}`}>{t[field]}</label>
              <div className={base.passwordInput}>
                <input id={`join-${field}`} name={field} type={visible[field] ? "text" : "password"} autoComplete="new-password" placeholder="••••••••"
                  aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `join-${field}-error` : "join-password-rules"} onChange={() => clear(field)} />
                <button type="button" aria-label={`${visible[field] ? t.hide : t.show} — ${t[field]}`} aria-pressed={visible[field]}
                  onClick={() => setVisible(previous => ({ ...previous, [field]: !previous[field] }))}><EyeIcon visible={visible[field]} /></button>
              </div>
              {error(field)}
            </div>)}
          </div>
          <p id="join-password-rules" className={styles.rules}>{t.rules}</p>
          <div>
            <div className={styles.agreement}>
              <input id="join-agree" name="agree" type="checkbox" aria-invalid={!!errors.agree} aria-describedby={errors.agree ? "join-agree-error" : undefined} onChange={() => clear("agree")} />
              <span><label htmlFor="join-agree">{t.agree}</label> <Link href="/terms">{t.terms}</Link> {t.and} <Link href="/privacy">{t.privacy}</Link>.</span>
            </div>
            {error("agree")}
          </div>
          <button className={base.submit} type="submit">{t.submit}</button>
          {unavailable && <p className={base.error} role="status">{t.unavailable}</p>}
        </form>
        <p className={base.join}>{t.existing} <Link href="/login">{t.signIn}</Link></p>
      </div>
    </div>
  </section>;
}
