// The address people write to (Contact, Copyright & Takedown, the footer).
// Set CONTACT_EMAIL in the host's environment; until then pages show the
// placeholder, so a missing address is obvious rather than silently wrong.
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL?.trim() || "CONTACT_EMAIL_HERE";

/** How soon people can expect an answer, said the same everywhere. */
export const RESPONSE_TIME = "within 2 business days (copyright takedowns within 1 business day)";
