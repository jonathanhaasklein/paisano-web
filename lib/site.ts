// Set NEXT_PUBLIC_SITE_URL once a real domain exists (see CLAUDE.md / task #8).
// Falls back to localhost so dev/build never breaks before that's decided.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const SITE_NAME = "Paisano Web";
export const SITE_DESCRIPTION = "Portafolio y blog.";
