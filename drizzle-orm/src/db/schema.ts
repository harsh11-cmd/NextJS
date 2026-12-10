import {integer, pgTable, varchar, timestamp} from "drizzle-orm/pg-core";

export const users = pgTable("users",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({length: 35}).notNull(),
    email: varchar({length: 50}).notNull().unique(),
    createdAt: timestamp().defaultNow(),
});