import { index, int, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { createdUpdated } from "./common";

export const userTable = sqliteTable(
  "user",
  {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    email: text().notNull().unique(),
    emailVerified: int({ mode: "boolean" }).notNull(),
    image: text(),
    ...createdUpdated,
  },
  table => [uniqueIndex("email_idx").on(table.email)],
);

export const session = sqliteTable(
  "session",
  {
    id: int().primaryKey({ autoIncrement: true }),
    userId: int()
      .notNull()
      .references(() => userTable.id, { onDelete: "cascade" }),
    token: text().notNull().unique(),
    expiresAt: int({ mode: "timestamp" }).notNull(),
    ipAddress: text(),
    userAgent: text(),
    ...createdUpdated,
  },
  table => [
    index("userid_idx_session").on(table.userId),
    index("token_idx").on(table.token),
  ],
);

export const account = sqliteTable(
  "account",
  {
    id: int().primaryKey({ autoIncrement: true }),
    userId: int()
      .notNull()
      .references(() => userTable.id, { onDelete: "cascade" }),
    accountId: text().notNull(),
    providerId: text().notNull(),
    accessToken: text(),
    refreshToken: text(),
    accessTokenExpiresAt: int({ mode: "timestamp" }),
    refreshTokenExpiresAt: int({ mode: "timestamp" }),
    scope: text(),
    idToken: text(),
    password: text(),
    ...createdUpdated,
  },
  table => [index("userid_idx").on(table.userId)],
);

export const verification = sqliteTable(
  "verification",
  {
    id: int().primaryKey({ autoIncrement: true }),
    identifier: text().notNull(),
    value: text().notNull(),
    expiresAt: int({ mode: "timestamp" }).notNull(),
    ...createdUpdated,
  },
  table => [index("identifier_idx").on(table.identifier)],
);
