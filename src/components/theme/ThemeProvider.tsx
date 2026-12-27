"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  GUEST_SCOPE,
  THEME_CHROME_COLOR,
  THEME_COOKIE_MAX_AGE,
  THEME_SCOPE_COOKIE,
  parseTheme,
  themeCookieName,
  themeScopeForUser,
  type Theme,
} from "@/lib/theme/theme";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (next: Theme) => void;
  /** Switches to the signed-in account's own preference (null = signed out). */
  syncThemeAccount: (userId: string | null) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readCookie(name: string) {
  const entry = document.cookie.split("; ").find((part) => part.startsWith(`${name}=`));
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null;
}

function writeCookie(name: string, value: string, maxAge = THEME_COOKIE_MAX_AGE) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

function paintTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_CHROME_COLOR[theme]);
}

export function ThemeProvider({
  initialTheme,
  initialScope,
  children,
}: {
  initialTheme: Theme;
  initialScope: string;
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const scopeRef = useRef(initialScope);

  const applyStoredTheme = useCallback(() => {
    const stored = parseTheme(readCookie(themeCookieName(scopeRef.current)));
    paintTheme(stored);
    setThemeState(stored);
  }, []);

  // The server re-resolves the account on router.refresh() (sign-in/out).
  useEffect(() => {
    scopeRef.current = initialScope;
    applyStoredTheme();
  }, [initialScope, applyStoredTheme]);

  // Pick up a change made in another tab when this one is shown again.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") applyStoredTheme();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onVisible);
    };
  }, [applyStoredTheme]);

  const syncThemeAccount = useCallback(
    (userId: string | null) => {
      const scope = themeScopeForUser(userId);
      writeCookie(THEME_SCOPE_COOKIE, scope, scope === GUEST_SCOPE ? 0 : THEME_COOKIE_MAX_AGE);
      if (scope === scopeRef.current) return;
      scopeRef.current = scope;
      applyStoredTheme();
    },
    [applyStoredTheme]
  );

  const setTheme = useCallback((next: Theme) => {
    writeCookie(themeCookieName(scopeRef.current), next);

    const commit = () => {
      flushSync(() => setThemeState(next));
      paintTheme(next);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof document.startViewTransition !== "function") {
      commit();
      return;
    }

    // One GPU cross-fade of the whole page instead of a CSS transition on
    // every element. Element transitions pause so they don't run on top.
    const root = document.documentElement;
    root.dataset.themeSwitching = "";
    document.startViewTransition(commit).finished.finally(() => {
      delete root.dataset.themeSwitching;
    });
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, syncThemeAccount }),
    [theme, setTheme, syncThemeAccount]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
