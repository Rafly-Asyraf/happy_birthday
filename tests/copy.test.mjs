import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(__dirname, "..", "config.js");

function loadConfig() {
  const code = fs.readFileSync(configPath, "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.BIRTHDAY_CONFIG;
}

function collectStrings(value, out = []) {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object") {
    Object.values(value).forEach((v) => collectStrings(v, out));
  }
  return out;
}

test("config targets Nisul age 23 with required interactive copy fields", () => {
  const cfg = loadConfig();
  assert.equal(cfg.name, "Nisul");
  assert.equal(cfg.age, 23);
  assert.match(cfg.pageTitle, /23/);
  assert.match(cfg.pageTitle, /Nisul/i);

  assert.equal(Array.isArray(cfg.opening?.knockQuotes), true);
  assert.equal(cfg.opening.knockQuotes.length, 3);

  assert.ok(cfg.catGame?.stageLabels?.mager);
  assert.ok(cfg.catGame?.stageLabels?.penasaran);
  assert.ok(cfg.catGame?.stageLabels?.hepi);
  assert.ok(cfg.catGame?.stageLabels?.pesta);

  for (const zone of ["head", "ear", "nose", "belly"]) {
    assert.ok(Array.isArray(cfg.catGame?.zoneQuotes?.[zone]) && cfg.catGame.zoneQuotes[zone].length >= 2, `Missing zoneQuotes.${zone}`);
  }
  assert.ok(Array.isArray(cfg.catGame?.laserQuotes) && cfg.catGame.laserQuotes.length >= 2);
  assert.ok(typeof cfg.catGame?.scratchHint === "string" && cfg.catGame.scratchHint.length > 0);
  assert.ok(Array.isArray(cfg.catGame?.coupons) && cfg.catGame.coupons.length === 5, "Expected 5 selectable coupons");
  for (const coupon of cfg.catGame.coupons) {
    assert.ok(coupon.label && coupon.title && coupon.desc, "Each coupon must have label, title, and desc");
  }
  assert.equal(cfg.cake?.ageLabel, "23");
});

test("config uses casual w/u tone without formal aku/kamu/saya/anda or leftover i/gw pronouns", () => {
  const cfg = loadConfig();
  const strings = collectStrings(cfg);
  const forbidden = /\b(aku|kamu|saya|anda|i|gw|kucingmu|harimu|ulang tahunmu|menghampirimu|terbaikmu|diucapin)\b/i;

  for (const s of strings) {
    assert.equal(forbidden.test(s), false, `Found non-casual/mismatched pronoun in: "${s}"`);
  }

  const joined = strings.join(" ");
  assert.match(joined, /\bu\b/i, "Expected informal 'u' in config copy");
  assert.match(joined, /\bw\b/i, "Expected informal 'w' in config copy");
});
