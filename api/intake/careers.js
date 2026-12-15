import { createIntakeHandler } from "../_lib/intake.js";

export const config = { runtime: "edge" };

// Job applications are emailed to the office only. They are not customer
// leads, so nothing is sent to ServiceTitan, and a failed email is reported
// to the applicant instead of being treated as success.
export default createIntakeHandler({
  formType: "careers",
  defaultReturnTo: "/careers.html",
  submitLead: async () => {},
  requireNotification: true,
});
