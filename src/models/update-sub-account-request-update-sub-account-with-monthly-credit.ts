import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSubAccountRequestUpdateSubAccountWithMonthlyCredit = {
  monthlyCredit: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubAccountRequestUpdateSubAccountWithMonthlyCreditSchema: Schema<UpdateSubAccountRequestUpdateSubAccountWithMonthlyCredit> =
  s.object<UpdateSubAccountRequestUpdateSubAccountWithMonthlyCredit>(
    {
      monthlyCredit: s.int(),
      _keysMap: {
        monthlyCredit: "monthly_credit",
      },
    },
    { additionalProperties: s.json() },
  );
