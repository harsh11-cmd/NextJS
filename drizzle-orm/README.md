# Next.js + PostgreSQL + Drizzle ORM Starter

A full-stack CRUD starter project built with **Next.js (App Router)**, **TypeScript**, **PostgreSQL**, and **Drizzle ORM** using the `node-postgres` (`pg`) driver.

---

## 🛠️ Tech Stack

* **Framework:** Next.js 16 (App Router + Server Actions)
* **Language:** TypeScript
* **Database:** PostgreSQL
* **ORM:** Drizzle ORM (`drizzle-orm/node-postgres`)
* **Schema & Migrations CLI:** Drizzle Kit (`drizzle-kit`)
* **Styling:** Tailwind CSS

---

## 📁 Project Structure

```text
drizzle-orm/
├── drizzle/                  # Auto-generated SQL migrations & snapshots (created via drizzle-kit generate)
├── src/
│   ├── app/
│   │   ├── globals.css       # Global Tailwind styles
│   │   ├── layout.tsx        # Root application layout
│   │   └── page.tsx          # Main UI with Server Component (SELECT) & Server Action (INSERT)
│   └── db/
│       ├── index.ts          # PostgreSQL connection pool & Drizzle client instance
│       └── schema.ts         # Database table definitions (TypeScript schema)
├── .env                      # Environment variables (DATABASE_URL)
├── drizzle.config.ts         # Drizzle Kit configuration (dialect, schema path, output folder)
├── next.config.ts            # Next.js configuration
├── package.json              # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

---

## 🚀 Fresh Setup & Installation Guide

### 1. Create a New Next.js Project

```bash
npx create-next-app@latest my-drizzle-app
cd drizzle-orm
```

*(Recommended selections: TypeScript = Yes, ESLint = Yes, Tailwind CSS = Yes, `src/` directory = Yes, App Router = Yes)*

### 2. Install Drizzle ORM & PostgreSQL Dependencies

```bash
npm install drizzle-orm pg dotenv
npm install -D drizzle-kit @types/pg
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/drizzle_db"
```

### 4. Database Connection (`src/db/index.ts`)

```typescript
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
});

export const db = drizzle({ client: pool });
```

### 5. Database Schema (`src/db/schema.ts`)

```typescript
import { integer, pgTable, varchar, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 35 }).notNull(),
  email: varchar({ length: 50 }).notNull().unique(),
  createdAt: timestamp().defaultNow(),
});
```

### 6. Drizzle Kit Configuration (`drizzle.config.ts`)

```typescript
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

---

## 💻 Essential Commands & Their Uses

### Drizzle Kit Commands (Database & Migrations)

| Command | Purpose & When to Use |
| :--- | :--- |
| `npx drizzle-kit push` | **Fast Prototyping:** Pushes changes from `src/db/schema.ts` directly to your PostgreSQL database without creating migration files. Best for local development. |
| `npx drizzle-kit generate` | **Generate Migrations:** Compares your current `schema.ts` with previous snapshots and generates versioned `.sql` migration files inside the `./drizzle` folder. |
| `npx drizzle-kit migrate` | **Apply Migrations:** Executes the pending `.sql` migration files generated in `./drizzle` against your database. Best for staging and production workflows. |
| `npx drizzle-kit studio` | **Visual Database GUI:** Launches Drizzle Studio in your browser (`https://local.drizzle.studio`) to view, add, edit, and delete table rows visually. |
| `npx drizzle-kit pull` | **Introspect Database:** Pulls an existing PostgreSQL database structure and automatically generates a `schema.ts` file from it. |
| `npx drizzle-kit check` | **Verify Migrations:** Checks the consistency of your generated migration history to catch conflicts before deploying. |
| `npx drizzle-kit drop` | **Delete Migration:** Safely removes a generated migration file and its snapshot entry. |

### Next.js Application Commands

| Command | Purpose & When to Use |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack at `http://localhost:3000`. |
| `npm run build` | Compiles and builds the optimized production bundle of your Next.js app. |
| `npm run start` | Runs the compiled production build locally (must run `npm run build` first). |
| `npm run lint` | Runs ESLint to catch syntax, TypeScript, or Next.js best-practice issues. |

---

## 🔄 Basic CRUD Query Reference

```typescript
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';

// CREATE (Insert)
await db.insert(users).values({ name: 'Harsh', email: 'harsh@example.com' });

// READ (Select all)
const allUsers = await db.select().from(users);

// READ (Select with filter)
const singleUser = await db.select().from(users).where(eq(users.id, 1));

// UPDATE
await db.update(users).set({ name: 'Harsh Patel' }).where(eq(users.id, 1));

// DELETE
await db.delete(users).where(eq(users.id, 1));
```

---

## ⚠️ Common Troubleshooting Notes

* **Driver Mismatch (`Can't resolve 'postgres'`):** Ensure `src/db/index.ts` imports from `drizzle-orm/node-postgres` when using the `pg` package. Use `drizzle-orm/postgres-js` only if you installed the `postgres` package.
* **Auto-Increment Primary Keys:** PostgreSQL uses `.generatedAlwaysAsIdentity()` (or `serial()`) rather than `.autoincrement()`.
* **Nullability Syntax:** Use camelCase `.notNull()` in Drizzle schema definitions.