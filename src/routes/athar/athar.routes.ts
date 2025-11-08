import { createRoute } from "@hono/zod-openapi";
import { atharSelectSchema } from "@/db/schema/athar";
import * as HttpCode from "@/utils/http-status-codes";
import jsonContentRequired, { jsonContent } from "@/utils/json-content";
import { createErrorSchema, IdParamsSchema, notFoundSchema } from "@/utils/schema";
import { createAtharDto } from "./dto/create-athar.dto";
import { listAtharDto, oneAtharDto } from "./dto/list-athar-dto";

const tags = ["Athar"];

export const list = createRoute({
  tags,
  method: "get",
  path: "/athar",
  responses: {
    [HttpCode.OK]: jsonContent(listAtharDto, "List Athar"),
  },
});

export const create = createRoute({
  tags,
  method: "post",
  path: "/athar",
  request: {
    body: jsonContentRequired(createAtharDto, "The Athar to create"),
  },
  responses: {
    [HttpCode.CREATED]: jsonContent(atharSelectSchema, "The created Athar"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(createAtharDto), "The validation error(s)"),
  },
});

export const getOne = createRoute({
  tags,
  method: "get",
  path: "/athar/{id}",
  request: {
    params: IdParamsSchema,
  },
  responses: {
    [HttpCode.OK]: jsonContent(oneAtharDto, "The requested Athar"),
    [HttpCode.NOT_FOUND]: jsonContent(notFoundSchema, "Athar Not Found"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(IdParamsSchema), "Invalid id error"),
  },
});

export const patch = createRoute({
  tags,
  method: "patch",
  path: "/athar/{id}",
  request: {
    params: IdParamsSchema,
    body: jsonContentRequired(createAtharDto.partial(), "The Athar to create"),
  },
  responses: {
    [HttpCode.OK]: jsonContent(atharSelectSchema, "The updated Athar"),
    [HttpCode.NOT_FOUND]: jsonContent(notFoundSchema, "Athar Not Found"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(createAtharDto).or(createErrorSchema(IdParamsSchema)), "The validation error(s)"),
  },
});

export const remove = createRoute({
  tags,
  method: "delete",
  path: "/athar/{id}",
  request: {
    params: IdParamsSchema,
  },
  responses: {
    [HttpCode.NO_CONTENT]: { description: "Athar Deleted" },
    [HttpCode.NOT_FOUND]: jsonContent(notFoundSchema, "Athar Not Found"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(IdParamsSchema), "The validation error(s)"),
  },
});

export type ListRoute = typeof list;
export type CreateRoute = typeof create;
export type GetOneRoute = typeof getOne;
export type PatchRoute = typeof patch;
export type RemoveRoute = typeof remove;
