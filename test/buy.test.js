const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "..", "hlidac-cen.user.js"), "utf8");
const BUY = eval(source.match(/const BUY = (\/.*\/i);/)[1]);

test("recognises buy buttons of supported shops", () => {
  for (const t of [
    "Vložit do košíku",
    "Do košíku",
    "Do košíku",
    "Přidat do košíku",
    "PŘIDAT DO KOŠÍKU\nDOPRAVA ZDARMA",
    "Do nákupního košíku",
    "Přidat do nákupního košíku",
    "Koupit",
    "Koupit za 160 Kč",
    "Přidat",
    "Vložiť do košíka",
    "Pridať do košíka",
    "Kúpiť",
  ]) assert.ok(BUY.test(t), t);
});

test("ignores other buttons", () => {
  for (const t of ["Košík", "Přejít do košíku", "Přidat téma", "Přidat do porovnání", "Přidat k nákupu", "Koupitelné", "Hlídat cenu"]) {
    assert.ok(!BUY.test(t), t);
  }
});
