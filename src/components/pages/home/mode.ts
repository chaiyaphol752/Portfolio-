import { platformName, profile, type PlatformId } from "@/config/profile";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";

/**
 * "site" is the normal home page. A platform id renders the same sections as a
 * marketplace edition: no contact details, no links into pages that carry them,
 * and the platform as the only way to continue.
 */
export type HomeMode = "site" | PlatformId;

export const isPlatform = (mode: HomeMode): mode is PlatformId => mode !== "site";

export const platformLabel = (mode: PlatformId) => platformName[mode];

/** Public profile URL of the platform, when one is configured. */
export const platformProfile = (mode: PlatformId): string | undefined => profile.platforms[mode];

/** Path of the page a section is rendered on (used for "test this page" links). */
export const pagePath = (locale: Locale, mode: HomeMode) => (isPlatform(mode) ? localizedPath(locale, `via/${mode}`) : localizedPath(locale));
