import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contactPaginationSchema, type ContactPagination } from "./contact-pagination.js";
import { contactInternalSchema, contactSchema, type Contact } from "./contact.js";

export type PaginatedContactsResponse = {
  /** @default "list" */
  object?: "list";
  data: Contact[];
  pagination: ContactPagination;
};

const paginatedContactsResponseProperties: s.Shape<PaginatedContactsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => contactInternalSchema)),
  pagination: contactPaginationSchema,
};

export const paginatedContactsResponseInternalSchema: Schema<PaginatedContactsResponse> =
  s.object<PaginatedContactsResponse>(paginatedContactsResponseProperties);

export const paginatedContactsResponseSchema: Schema<PaginatedContactsResponse> = s.lazySchema(() =>
  s.object<PaginatedContactsResponse>({
    ...paginatedContactsResponseProperties,
    data: s.array(s.lazy(() => contactSchema)),
  }),
);
