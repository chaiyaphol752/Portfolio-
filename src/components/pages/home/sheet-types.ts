/**
 * Project types shown on the scope sheet and as services. They are also the first
 * four enquiry types of the contact form, so "Ask for this scope" can preselect one.
 * Kept outside the client component so server components can iterate over it.
 */
export const sheetTypes = ["website", "redesign", "feature", "automation"] as const;
export type SheetType = (typeof sheetTypes)[number];
