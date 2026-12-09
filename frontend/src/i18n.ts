import type { SupportedLocale } from "./contracts";
import { enUS } from "./locales/en-US";
import { jaJP } from "./locales/ja-JP";
import type { MessageKey, MessageShape } from "./locales/types";
import { zhCN } from "./locales/zh-CN";

const catalogs: Record<SupportedLocale, MessageShape> = {
  "en-US": enUS,
  "zh-CN": zhCN,
  "ja-JP": jaJP,
};

export function resolveLocale(value: string): SupportedLocale {
  const normalized = value.trim().toLowerCase();
  if (normalized === "zh" || normalized.startsWith("zh-")) return "zh-CN";
  if (normalized === "ja" || normalized.startsWith("ja-")) return "ja-JP";
  return "en-US";
}

export interface Translator {
  locale: SupportedLocale;
  text(key: MessageKey, parameters?: Record<string, string | number>): string;
  number(value: number): string;
  signedNumber(value: number): string;
  dateTime(value: number): string;
}

export function translator(localeValue: string): Translator {
  const locale = resolveLocale(localeValue);
  const messages = catalogs[locale];
  const numberFormatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const signedFormatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 0, signDisplay: "always" });
  const dateFormatter = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale,
    text(key, parameters = {}) {
      return Object.entries(parameters).reduce(
        (value, [name, replacement]) => value.replaceAll(`{${name}}`, String(replacement)),
        messages[key],
      );
    },
    number(value) {
      return numberFormatter.format(value);
    },
    signedNumber(value) {
      return signedFormatter.format(value);
    },
    dateTime(value) {
      return dateFormatter.format(new Date(value));
    },
  };
}
