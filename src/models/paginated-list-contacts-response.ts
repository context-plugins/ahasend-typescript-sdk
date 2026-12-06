import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contactPaginationSchema, type ContactPagination } from "./contact-pagination.js";
import { listContactInternalSchema, listContactSchema, type ListContact } from "./list-contact.js";

export type PaginatedListContactsResponse = {
  /** @default "list" */
  object?: "list";
  data: ListContact[];
  pagination: ContactPagination;
};

const paginatedListContactsResponseProperties: s.Shape<PaginatedListContactsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => listContactInternalSchema)),
  pagination: contactPaginationSchema,
};

export const paginatedListContactsResponseInternalSchema: Schema<PaginatedListContactsResponse> =
  s.object<PaginatedListContactsResponse>(paginatedListContactsResponseProperties);

export const paginatedListContactsResponseSchema: Schema<PaginatedListContactsResponse> = s.lazySchema(() =>
  s.object<PaginatedListContactsResponse>({
    ...paginatedListContactsResponseProperties,
    data: s.array(s.lazy(() => listContactSchema)),
  }),
);
