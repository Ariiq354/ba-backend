import { createRoute } from "@hono/zod-openapi";
import { sahamSelectSchema } from "@/db/schema/saham";
import * as HttpCode from "@/utils/http-status-codes";
import jsonContentRequired, { jsonContent } from "@/utils/json-content";
import { createErrorSchema, IdParamsSchema, notFoundSchema } from "@/utils/schema";
import { createSahamDto } from "./dto/create-saham.dto";
import { listSahamDto, oneSahamDto } from "./dto/list-saham-dto";

const tags = ["Saham"];

export const list = createRoute({
  tags,
  method: "get",
  path: "/saham",
  responses: {
    [HttpCode.OK]: jsonContent(listSahamDto, "List Saham"),
  },
});

export const create = createRoute({
  tags,
  method: "post",
  path: "/saham",
  request: {
    body: jsonContentRequired(createSahamDto, "The Saham to create"),
  },
  responses: {
    [HttpCode.CREATED]: jsonContent(sahamSelectSchema, "The created Saham"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(createSahamDto), "The validation error(s)"),
  },
});

export const getOne = createRoute({
  tags,
  method: "get",
  path: "/saham/{id}",
  request: {
    params: IdParamsSchema,
  },
  responses: {
    [HttpCode.OK]: jsonContent(oneSahamDto, "The requested Saham"),
    [HttpCode.NOT_FOUND]: jsonContent(notFoundSchema, "Saham Not Found"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(IdParamsSchema), "Invalid id error"),
  },
});

export const patch = createRoute({
  tags,
  method: "patch",
  path: "/saham/{id}",
  request: {
    params: IdParamsSchema,
    body: jsonContentRequired(createSahamDto.partial(), "The Saham to create"),
  },
  responses: {
    [HttpCode.OK]: jsonContent(sahamSelectSchema, "The updated Saham"),
    [HttpCode.NOT_FOUND]: jsonContent(notFoundSchema, "Saham Not Found"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(createSahamDto).or(createErrorSchema(IdParamsSchema)), "The validation error(s)"),
  },
});

export const remove = createRoute({
  tags,
  method: "delete",
  path: "/saham/{id}",
  request: {
    params: IdParamsSchema,
  },
  responses: {
    [HttpCode.NO_CONTENT]: { description: "Saham Deleted" },
    [HttpCode.NOT_FOUND]: jsonContent(notFoundSchema, "Saham Not Found"),
    [HttpCode.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(IdParamsSchema), "The validation error(s)"),
  },
});

export type ListRoute = typeof list;
export type CreateRoute = typeof create;
export type GetOneRoute = typeof getOne;
export type PatchRoute = typeof patch;
export type RemoveRoute = typeof remove;
