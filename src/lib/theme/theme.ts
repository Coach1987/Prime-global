/**
 * Theme preference primitives shared by the server and the browser.
 *
 * Preferences live in cookies (like NEXT_LOCALE does for language) so the
 * server can render the right theme in the first byte of HTML: no flash and
 * no hydration mismatch. Each account gets its own cookie, keyed by a one-way
 * hash of the user id, so people sharing a browser keep separate choices.
 */
export const THEMES = ["dark", "light"] as const;
export type Theme = (typeof THEMES)[number];

export const DEFAULT_THEME: Theme = "dark";
export const GUEST_SCOPE = "guest";

/** Remembers whose theme applies while an expired session is being refreshed. */
export const THEME_SCOPE_COOKIE = "pg_theme_scope";
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const THEME_CHROME_COLOR: Record<Theme, string> = {
  dark: "#0A0E14",
  light: "#FFFFFF",
};

const SCOPE_PATTERN = /^(guest|u[0-9a-z]{1,16})$/;

export function parseTheme(value: string | null | undefined): Theme {
  return value === "light" ? "light" : DEFAULT_THEME;
}

export function parseScope(value: string | null | undefined): string {
  return value && SCOPE_PATTERN.test(value) ? value : GUEST_SCOPE;
}

export function themeCookieName(scope: string) {
  return `pg_theme_${scope}`;
}

/** 53-bit non-cryptographic hash (cyrb53): keeps raw user ids out of cookies. */
export function themeScopeForUser(userId: string | null | undefined): string {
  if (!userId) return GUEST_SCOPE;

  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let index = 0; index < userId.length; index += 1) {
    const code = userId.charCodeAt(index);
    h1 = Math.imul(h1 ^ code, 2654435761);
    h2 = Math.imul(h2 ^ code, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);

  return `u${(4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)}`;
}
