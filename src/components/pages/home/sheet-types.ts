/**
 * Project types shown in the 3D tour, on the scope sheet and as services. They are also
 * the first four enquiry types of the contact form, so every call to action can preselect
 * one. Kept outside the client components so server components can iterate over it.
 */
export const sheetTypes = ["factory", "university", "platform", "corporate"] as const;
export type SheetType = (typeof sheetTypes)[number];
