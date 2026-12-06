import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  updateSubAccountRequestUpdateSubAccountWithMonthlyCreditSchema,
  type UpdateSubAccountRequestUpdateSubAccountWithMonthlyCredit,
} from "../update-sub-account-request-update-sub-account-with-monthly-credit.js";
import {
  updateSubAccountRequestUpdateSubAccountSchema,
  type UpdateSubAccountRequestUpdateSubAccount,
} from "../update-sub-account-request-update-sub-account.js";
import {
  updateSubAccountRequestSchema,
  type UpdateSubAccountRequest,
} from "../update-sub-account-request.js";

/**
 * At least one non-null field must be provided, and at least one provided value must differ from
 * the current value. Omitted or null fields are left unchanged.
 */
export type UpdateSubAccountRequestUpdateSubAccountAnyOf =
  | UpdateSubAccountRequest
  | UpdateSubAccountRequestUpdateSubAccount
  | UpdateSubAccountRequestUpdateSubAccountWithMonthlyCredit;

export const updateSubAccountRequestUpdateSubAccountAnyOfSchema: Schema<UpdateSubAccountRequestUpdateSubAccountAnyOf> =
  s.of<UpdateSubAccountRequestUpdateSubAccountAnyOf>(
    s.union([
      s.lazy(() => updateSubAccountRequestSchema),
      s.lazy(() => updateSubAccountRequestUpdateSubAccountSchema),
      s.lazy(() => updateSubAccountRequestUpdateSubAccountWithMonthlyCreditSchema),
    ]),
  );
