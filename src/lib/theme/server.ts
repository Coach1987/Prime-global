import { cache } from "react";
import { cookies } from "next/headers";
import { readServerSession } from "@/lib/server/security/page-access";
import { REFRESH_TOKEN_COOKIE } from "@/lib/server/security/session-cookies";
import {
  GUEST_SCOPE,
  THEME_SCOPE_COOKIE,
  parseScope,
  parseTheme,
  themeCookieName,
  themeScopeForUser,
} from "./theme";

/** Session is resolved once per request and shared by the layout and viewport. */
export const readThemeContext = cache(async () => {
  const session = await readServerSession();
  const cookieStore = await cookies();

  // An expired access token with a live refresh token is still that user's
  // browser session, so keep their theme until /api/auth/me renews it.
  const isRefreshable = Boolean(cookieStore.get(REFRESH_TOKEN_COOKIE)?.value);
  const scope = session
    ? themeScopeForUser(session.userId)
    : isRefreshable
      ? parseScope(cookieStore.get(THEME_SCOPE_COOKIE)?.value)
      : GUEST_SCOPE;

  return {
    session,
    scope,
    theme: parseTheme(cookieStore.get(themeCookieName(scope))?.value),
  };
});
