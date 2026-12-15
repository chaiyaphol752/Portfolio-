import { describe, expect, it } from "vitest";
import { homeContent } from "@/content/home";
import { aboutContent } from "@/content/about";
import { contactContent } from "@/content/contact";
import { privacyContent } from "@/content/privacy";
import { common } from "@/content/common";
import { profile } from "@/config/profile";
import { enquiryTypes } from "@/lib/contact/schema";
import { sheetTypes } from "./sheet-types";

const locales = ["en", "de", "th"] as const;
const THAI_PRONOUNS = /ผม|ฉัน|ดิฉัน|ครับ|ค่ะ/;
/** A price, rate or duration nobody agreed to: "€ 500", "$40/h", "ab 300 Euro", "2 weeks", "3 วัน". */
const INVENTED_TERMS = /[€$฿£]\s?\d|\d\s?(€|eur\b|euro\b|usd\b|thb\b|บาท)|\d+\s?(weeks?|days?|wochen?|tagen?|วัน|สัปดาห์)\b/i;
/** Claims that would need evidence this site does not have. */
const UNBACKED_CLAIMS = /\b\d+\+?\s?(clients|kunden|projects delivered|years of experience|jahre erfahrung)\b|top rated|5[- ]star|money[- ]back|geld[- ]zurück|รับประกันคืนเงิน/i;

const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

describe("client-facing content", () => {
  it("has the same shape in every locale", () => {
    for (const content of [homeContent, aboutContent, contactContent, privacyContent, common]) {
      expect(shape(content.de)).toEqual(shape(content.en));
      expect(shape(content.th)).toEqual(shape(content.en));
    }
  });

  it("keeps Thai copy free of gendered self-reference", () => {
    for (const content of [homeContent, aboutContent, contactContent, privacyContent, common]) {
      expect(JSON.stringify(content.th)).not.toMatch(THAI_PRONOUNS);
    }
  });

  it("addresses German readers formally", () => {
    const text = JSON.stringify([homeContent.de, contactContent.de, privacyContent.de]);
    expect(text).toMatch(/\bSie\b/);
    expect(text).not.toMatch(/\b(du|dich|dir|dein|deine|deinen|deinem)\b/);
  });

  it("states no price, rate, duration or unbacked track record", () => {
    for (const l of locales) {
      const text = JSON.stringify([homeContent[l], contactContent[l], common[l]]);
      expect(text).not.toMatch(INVENTED_TERMS);
      expect(text).not.toMatch(UNBACKED_CLAIMS);
    }
  });
});

describe("home page", () => {
  it("offers a sample scope for every project type, each one a valid enquiry type", () => {
    for (const type of sheetTypes) expect(enquiryTypes).toContain(type);
    for (const l of locales) {
      const { types, steps, check } = homeContent[l].sheet;
      expect(Object.keys(types)).toEqual([...sheetTypes]);
      for (const type of sheetTypes) {
        expect(types[type].youGet).toHaveLength(5);
        expect(types[type].excluded).toHaveLength(2);
      }
      expect(steps).toHaveLength(4);
      expect(check).toHaveLength(3);
    }
  });

  it("describes one service per project type and a five-step process", () => {
    for (const l of locales) {
      expect(Object.keys(homeContent[l].services.items)).toEqual([...sheetTypes]);
      expect(homeContent[l].process.steps).toHaveLength(5);
    }
  });

  it("marks exactly one question as marketplace-specific", () => {
    for (const l of locales) {
      const items = homeContent[l].faq.items;
      expect(items.filter((i) => i.topic === "platforms")).toHaveLength(1);
      expect(items.every((i) => i.topic === "" || i.topic === "platforms")).toBe(true);
    }
  });

  it("names both marketplaces where a client decides how to hire", () => {
    for (const l of locales) {
      const text = JSON.stringify(homeContent[l].platforms);
      expect(text).toContain("Upwork");
      expect(text).toContain("Fastwork");
    }
  });
});

describe("marketplace editions", () => {
  it("carry no contact details in their own copy", () => {
    const phoneDigits = profile.contact.phone.display.replace(/\D/g, "").slice(-8);
    for (const l of locales) {
      const text = JSON.stringify(homeContent[l].via);
      expect(text).not.toContain(profile.contact.email);
      expect(text.replace(/\D/g, "")).not.toContain(phoneDigits);
      expect(text).not.toMatch(/mailto:|tel:|whatsapp|line id|@gmail/i);
    }
  });
});
