import {db} from "@/db";
import {revalidatePath} from "next/cache";
import {users} from "@/db/schema";

export default async function Home(){
  const allUsers = await db.select().from(users);

  async function createUser(formData: FormData){
    'use server'
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    await db.insert(users).values({
      name,
      email
    });
    revalidatePath("/");
  }

  return (
    <main className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Drizzle + Next.js</h1>

      <form action={createUser} className="flex flex-col gap-3 mb-8">
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          className="border p-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">
          Add User
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-2">Users's List:</h2>
      <ul className="space-y-2">
        {allUsers.map((user) => (
          <li key={user.id} className="border p-2 rounded">
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </main>
  );
}