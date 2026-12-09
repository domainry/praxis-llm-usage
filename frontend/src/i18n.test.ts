import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { resolveLocale, translator } from "./i18n";
import { enUS } from "./locales/en-US";
import { jaJP } from "./locales/ja-JP";
import { zhCN } from "./locales/zh-CN";

describe("Usage internationalization contract", () => {
  it("keeps English, Chinese, and Japanese catalogs in exact key parity", () => {
    assert.deepEqual(Object.keys(zhCN).sort(), Object.keys(enUS).sort());
    assert.deepEqual(Object.keys(jaJP).sort(), Object.keys(enUS).sort());
  });

  it("falls unknown locales back to English without displaying message keys", () => {
    assert.equal(resolveLocale("zh-Hans-CN"), "zh-CN");
    assert.equal(resolveLocale("ja"), "ja-JP");
    assert.equal(resolveLocale("fr-FR"), "en-US");
    assert.equal(translator("fr-FR").text("ownTitle"), "My usage");
  });

  it("formats interpolation and numeric values through the resolved locale", () => {
    assert.equal(translator("en-US").text("pageNumber", { page: 3 }), "Page 3");
    assert.equal(translator("zh-CN").text("pageNumber", { page: 3 }), "第 3 页");
    assert.equal(translator("ja-JP").signedNumber(-12), "-12");
  });
});
