"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "en" | "ar";
export type Theme = "light" | "dark";

type Preferences = {
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
};

const PreferencesContext = createContext<Preferences | null>(null);

const storageKeys = {
  locale: "anan-c2-locale",
  theme: "anan-c2-theme",
} as const;

const preferenceEvent = "anan-preferences-change";

function subscribeToPreferenceChange(onChange: () => void) {
  window.addEventListener(preferenceEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(preferenceEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readLocale(): Locale {
  return window.localStorage.getItem(storageKeys.locale) === "ar" ? "ar" : "en";
}

function readTheme(): Theme {
  return window.localStorage.getItem(storageKeys.theme) === "dark" ? "dark" : "light";
}

function savePreference(key: string, value: string) {
  window.localStorage.setItem(key, value);
  window.dispatchEvent(new Event(preferenceEvent));
}

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribeToPreferenceChange, readLocale, (): Locale => "en");
  const theme = useSyncExternalStore(subscribeToPreferenceChange, readTheme, (): Theme => "light");

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const setLocale = useCallback((nextLocale: Locale) => savePreference(storageKeys.locale, nextLocale), []);
  const setTheme = useCallback((nextTheme: Theme) => savePreference(storageKeys.theme, nextTheme), []);
  const value = useMemo(() => ({ locale, theme, setLocale, setTheme }), [locale, theme, setLocale, setTheme]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function useSitePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error("useSitePreferences must be used inside SitePreferencesProvider");
  return value;
}
