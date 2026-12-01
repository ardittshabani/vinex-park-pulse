/**
 * Chat limits shared by the chat UI and the /api/assistant route. Kept free of zod, so the
 * always-loaded chat provider does not pull the validation library into every page.
 */
export const MAX_HISTORY = 12;
export const MAX_USER_CHARS = 800;
