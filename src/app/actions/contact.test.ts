import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-vercel-forwarded-for": "203.0.113.7" }) }));
const deliverContact = vi.fn();
vi.mock("@/lib/contact/deliver", () => ({ deliverContact: (...args: unknown[]) => deliverContact(...args) }));

import { submitContact } from "./contact";
import { resetRateLimits } from "@/lib/contact/rate-limit";

function form(overrides: Record<string, string> = {}) {
  const fd = new FormData();
  const fields: Record<string, string> = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    company: "",
    enquiryType: "factory",
    message: "We need a new website for our association, in German and English.",
    language: "en",
    consent: "on",
    website: "",
    ...overrides,
  };
  for (const [key, value] of Object.entries(fields)) fd.set(key, value);
  return fd;
}

describe("submitContact", () => {
  beforeEach(() => {
    resetRateLimits();
    deliverContact.mockReset();
  });

  it("delivers a valid enquiry and reports whether the visitor got a copy", async () => {
    deliverContact.mockResolvedValue({ ok: true, channels: ["email"], acknowledged: true });
    expect(await submitContact({ status: "idle" }, form())).toEqual({ status: "success", acknowledged: true });
    expect(deliverContact).toHaveBeenCalledTimes(1);
    expect(deliverContact.mock.calls[0]?.[0]).toMatchObject({ email: "ada@example.com", enquiryType: "factory" });
  });

  it("returns field errors without delivering", async () => {
    const state = await submitContact({ status: "idle" }, form({ email: "nope" }));
    expect(state).toMatchObject({ status: "invalid", fieldErrors: { email: "email.invalid" } });
    expect(deliverContact).not.toHaveBeenCalled();
  });

  it("gives bots that fill the hidden field a fake success and sends nothing", async () => {
    expect(await submitContact({ status: "idle" }, form({ website: "http://spam.example" }))).toEqual({ status: "success", acknowledged: false });
    expect(deliverContact).not.toHaveBeenCalled();
  });

  it("does not send an identical message twice once it was delivered", async () => {
    deliverContact.mockResolvedValue({ ok: true, channels: ["email"], acknowledged: true });
    await submitContact({ status: "idle" }, form());
    expect(await submitContact({ status: "idle" }, form())).toEqual({ status: "success", acknowledged: false });
    expect(deliverContact).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["the provider rejects it", () => deliverContact.mockResolvedValueOnce({ ok: false, reason: "failed" }), "error"],
    ["no channel is configured", () => deliverContact.mockResolvedValueOnce({ ok: false, reason: "unavailable" }), "unavailable"],
    ["delivery throws", () => deliverContact.mockRejectedValueOnce(new Error("boom")), "error"],
  ] as const)("lets the same message through again after a failed attempt (%s)", async (_label, failOnce, status) => {
    failOnce();
    const first = await submitContact({ status: "idle" }, form());
    expect(first).toEqual({ status });

    deliverContact.mockResolvedValue({ ok: true, channels: ["email"], acknowledged: true });
    const retry = await submitContact(first, form());
    expect(retry).toEqual({ status: "success", acknowledged: true });
    expect(deliverContact).toHaveBeenCalledTimes(2);
  });

  it("rate-limits repeated enquiries from one address", async () => {
    deliverContact.mockResolvedValue({ ok: true, channels: ["email"], acknowledged: false });
    for (let i = 0; i < 3; i++) {
      await submitContact({ status: "idle" }, form({ message: `Message number ${i} about a new website project.` }));
    }
    const blocked = await submitContact({ status: "idle" }, form({ message: "A fourth message about a new website project." }));
    expect(blocked.status).toBe("rate-limited");
    expect(deliverContact).toHaveBeenCalledTimes(3);
  });
});
