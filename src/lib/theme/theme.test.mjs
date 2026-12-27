import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_THEME,
  GUEST_SCOPE,
  parseScope,
  parseTheme,
  themeCookieName,
  themeScopeForUser,
} from "./theme.ts";

const read = (file) => fs.readFileSync(path.join(process.cwd(), file), "utf8");

test("dark is the default for missing or invalid preferences", () => {
  assert.equal(DEFAULT_THEME, "dark");
  for (const value of [undefined, null, "", "LIGHT", "blue", "dark"]) {
    assert.equal(parseTheme(value), "dark");
  }
  assert.equal(parseTheme("light"), "light");
});

test("each account has its own stable cookie that does not expose the user id", () => {
  const first = "11111111-1111-4111-8111-111111111111";
  const second = "11111111-1111-4111-8111-111111111112";

  assert.equal(themeScopeForUser(first), themeScopeForUser(first));
  assert.notEqual(themeScopeForUser(first), themeScopeForUser(second));
  assert.equal(themeScopeForUser(null), GUEST_SCOPE);

  const name = themeCookieName(themeScopeForUser(first));
  assert.match(name, /^pg_theme_u[0-9a-z]+$/);
  assert.ok(!name.includes("1111"));
  assert.equal(parseScope(themeScopeForUser(first)), themeScopeForUser(first));
});

test("tampered scope cookies fall back to the guest preference", () => {
  for (const value of ["../x", "u1;Path=/", "", undefined, "u".repeat(40)]) {
    assert.equal(parseScope(value), GUEST_SCOPE);
  }
});

test("light tokens are only declared under the light theme, so dark keeps its literals", () => {
  const css = read("src/app/globals.css");
  const config = read("tailwind.config.ts");
  const light = css.slice(css.indexOf('html[data-theme="light"] {'));
  const lightTokens = light.slice(0, light.indexOf("}"));

  for (const [, token] of config.matchAll(/themed(?:Line|Text)?\("([\w-]+)"/g)) {
    assert.ok(lightTokens.includes(`--pg-${token}-rgb:`), `${token} has no light value`);
  }

  const root = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")));
  assert.ok(!/--pg-(surface|scrim|canvas|tint|line|shadow|glow)-/.test(root));
});

test("theme labels exist in English and Arabic", () => {
  const en = JSON.parse(read("messages/en.json")).theme;
  const ar = JSON.parse(read("messages/ar.json")).theme;
  assert.deepEqual(Object.keys(en), Object.keys(ar));
  assert.ok(Object.values(ar).every((value) => value.trim().length > 0));
});
