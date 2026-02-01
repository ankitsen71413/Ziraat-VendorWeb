import { z } from "zod";



export const financialPaymentSchema = z.object({
sellingViaZiraat: z.enum(["yes", "no"], {
    required_error: "Required Field",
  }),

  upiAvailable: z.enum(["yes", "no"], {
    required_error: "Required Field",
  }),

  creditFacility: z.enum(["yes", "no"], {
    required_error: "Required Field",
  }),
});

