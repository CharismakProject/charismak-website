// Festive season greeting. It switches itself off at FESTIVE_ENDS; nothing needs to be edited or deployed.
// For another season, change the two dates and the wording in components/festive/festive.tsx.

export const FESTIVE_STARTS = "2026-12-15T00:00:00+01:00";
/** First moment of 1 February 2027, Lagos/Abuja time, so the greeting shows through 31 January. */
export const FESTIVE_ENDS = "2027-02-01T00:00:00+01:00";

export const isFestive = (now: Date | number = Date.now()) => {
  const time = Number(now);
  return time >= Date.parse(FESTIVE_STARTS) && time < Date.parse(FESTIVE_ENDS);
};
