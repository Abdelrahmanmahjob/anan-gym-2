"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSitePreferences } from "@/components/providers/site-preferences";
import { useScrollReveal } from "@/components/about/use-scroll-reveal";
import revealStyles from "@/components/about/scroll-reveal.module.css";
import styles from "./contact-section.module.css";

const copy = {
  en: {
    eyebrow: "GET IN TOUCH", title: "We’d love to", accent: "hear from you.", email: "EMAIL", phone: "PHONE", address: "ADDRESS",
    addressValue: "Startup Hub, Diriyah, Riyadh, Saudi Arabia", formTitle: "Send us a message", nameLabel: "Name", emailLabel: "Email", phoneLabel: "Phone number", messageLabel: "Message",
    nameHint: "Your name", emailHint: "you@example.com", phoneHint: "5XXXXXXXX", messageHint: "How can we help?", send: "Send message",
    nameError: "Enter a name with at least 3 letters.", emailError: "Enter a valid email address.", phoneError: "Enter a valid Saudi mobile number (5 followed by 8 digits).", messageError: "Enter a message.",
    ready: "Your email draft is ready. Send it from your email app.", open: "Open email draft",
  },
  ar: {
    eyebrow: "تواصل معنا", title: "يسعدنا أن", accent: "نسمع منك.", email: "البريد الإلكتروني", phone: "الهاتف", address: "العنوان",
    addressValue: "ستارت أب هب، الدرعية، الرياض، السعودية", formTitle: "أرسل لنا رسالة", nameLabel: "الاسم", emailLabel: "البريد الإلكتروني", phoneLabel: "رقم الجوال", messageLabel: "الرسالة",
    nameHint: "اسمك", emailHint: "you@example.com", phoneHint: "5XXXXXXXX", messageHint: "كيف نساعدك؟", send: "إرسال الرسالة",
    nameError: "أدخل اسمًا من 3 أحرف على الأقل.", emailError: "أدخل بريدًا إلكترونيًا صحيحًا.", phoneError: "أدخل رقم جوال سعوديًا صحيحًا يبدأ بـ 5 ويتكون من 9 أرقام.", messageError: "أدخل رسالة.",
    ready: "مسودة البريد جاهزة. أرسلها من تطبيق البريد.", open: "فتح مسودة البريد",
  },
} as const;

type Field = "name" | "email" | "phone" | "message";
type Fields = Record<Field, string>;
const fields: Field[] = ["name", "email", "phone", "message"];
const email = "hello@anangym.sa";

function phoneDigits(value: string) {
  let digits = value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) - (digit <= "٩" ? 0x660 : 0x6f0))).replace(/\D/g, "");
  if (digits.startsWith("00966")) digits = digits.slice(5);
  else if (digits.startsWith("966")) digits = digits.slice(3);
  if (digits.startsWith("0") && digits.length > 1) digits = digits.slice(1);
  return digits.slice(0, 9);
}

function Icon({ kind }: { kind: "email" | "phone" | "address" }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "email" ? <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 8 8 5 8-5" /></> : kind === "phone" ? <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a13 13 0 0 1-7-7l3-2-2-5Z" /> : <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
  </svg>;
}

export function ContactSection() {
  const { locale } = useSitePreferences();
  const t = copy[locale];
  const ref = useScrollReveal(locale);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Fields>({ name: "", email: "", phone: "", message: "" });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [draft, setDraft] = useState("");
  const errors: Partial<Record<Field, string>> = {};
  if ((values.name.match(/\p{L}/gu)?.length ?? 0) < 3) errors.name = t.nameError;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = t.emailError;
  if (!/^5\d{8}$/.test(values.phone)) errors.phone = t.phoneError;
  if (!values.message.trim()) errors.message = t.messageError;

  function update(field: Field, value: string) {
    setValues((previous) => ({ ...previous, [field]: field === "phone" ? phoneDigits(value) : value }));
    setDraft("");
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    const invalid = fields.find((field) => errors[field]);
    if (invalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${invalid}"]`)?.focus();
      return;
    }
    const subject = locale === "ar" ? "رسالة تواصل" : "Contact message";
    const body = `${t.nameLabel}: ${values.name.trim()}\n${t.emailLabel}: ${values.email.trim()}\n${t.phoneLabel}: +966${values.phone}\n\n${values.message.trim()}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(href);
    window.location.href = href;
  }
  const labels = { name: t.nameLabel, email: t.emailLabel, phone: t.phoneLabel, message: t.messageLabel };
  const hints = { name: t.nameHint, email: t.emailHint, phone: t.phoneHint, message: t.messageHint };

  return (
    <section ref={ref} className={`${styles.section} ${revealStyles.scope}`} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="contact-title">
      <div className={styles.layout}>
        <div className={styles.info}>
          <header>
            <p data-reveal="eyebrow" className={styles.eyebrow}><span />{t.eyebrow}</p>
            <h2 id="contact-title" data-reveal="heading">{t.title}<br /><span>{t.accent}</span></h2>
          </header>
          <div className={styles.details}>
            {(["email", "phone", "address"] as const).map((kind, index) => (
              <div className={styles.detail} key={kind} data-reveal="card" style={{ "--reveal-index": index } as React.CSSProperties}>
                <span className={styles.icon}><Icon kind={kind} /></span>
                <div><small>{t[kind]}</small>{kind === "email" ? <a href={`mailto:${email}`} dir="ltr">{email}</a> : kind === "phone" ? <a href="tel:+966112345678" dir="ltr">+966 11 234 5678</a> : <strong>{t.addressValue}</strong>}</div>
              </div>
            ))}
          </div>
        </div>
        <form ref={formRef} className={styles.form} onSubmit={submit} noValidate data-reveal="body">
          <h3>{t.formTitle}</h3>
          <div className={styles.fields}>
            {fields.map((field) => {
              const error = touched[field] ? errors[field] : undefined;
              const common = { id: `contact-${field}`, name: field, value: values[field], placeholder: hints[field], "aria-invalid": Boolean(error), "aria-describedby": error ? `contact-${field}-error` : undefined, onBlur: () => setTouched((previous) => ({ ...previous, [field]: true })) };
              return <div className={`${styles.field} ${field === "phone" || field === "message" ? styles.full : ""}`} key={field}>
                <label htmlFor={common.id}>{labels[field]}</label>
                {field === "message" ? <textarea {...common} rows={5} onChange={(event) => update(field, event.target.value)} /> : field === "phone" ?
                  <div className={styles.phoneInput} dir="ltr"><span>+966</span><input {...common} type="text" inputMode="numeric" autoComplete="tel-national" onChange={(event) => update(field, event.target.value)} /></div> :
                  <input {...common} type={field === "email" ? "email" : "text"} autoComplete={field === "email" ? "email" : "name"} onChange={(event) => update(field, event.target.value)} />}
                {error && <span id={`contact-${field}-error`} className={styles.error} role="alert">{error}</span>}
              </div>;
            })}
          </div>
          <button type="submit" className={styles.submit}>{t.send}<span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></button>
          {draft && <p className={styles.status} role="status">{t.ready} <a href={draft}>{t.open}</a></p>}
        </form>
      </div>
    </section>
  );
}
