import assert from "node:assert/strict";

import { isFestive } from "../lib/festive";
import { DEFAULT_THEME, THEME_PRESETS, themeTone } from "../lib/theme";

const at = (iso: string) => isFestive(Date.parse(iso));
assert.ok(at("2027-01-01T09:00:00+01:00"));
assert.ok(at("2027-01-31T23:59:59+01:00"), "shows through 31 January, Abuja time");
assert.ok(!at("2027-02-01T00:00:00+01:00"), "off from 1 February, Abuja time");
assert.ok(!at("2026-12-14T23:59:59+01:00"));
assert.ok(!at("2028-01-10T12:00:00+01:00"), "does not come back by itself");

assert.equal(themeTone(DEFAULT_THEME), "light");
for (const preset of THEME_PRESETS.slice(1)) assert.equal(themeTone(preset.colors), "dark", preset.name);

console.log("Festive dates and theme tone verification passed.");
