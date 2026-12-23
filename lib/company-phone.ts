/** The main company number. Change it here, and in the CMS record "company.phone". */
export const COMPANY_PHONE = "+234 701 522 2241";
/** For tel: links, search-engine data and server defaults: +2347015222241 */
export const COMPANY_PHONE_E164 = COMPANY_PHONE.replace(/\s/g, "");
/** For wa.me links: 2347015222241 */
export const COMPANY_WHATSAPP_DIGITS = COMPANY_PHONE.replace(/\D/g, "");
