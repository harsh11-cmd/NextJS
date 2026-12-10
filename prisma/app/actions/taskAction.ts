"use server"
import {db} from "@/prisma/db";
import { revalidatePath } from "next/cache";

export async function createTask(formData: FormData){
    const title = formData.get("title") as string;
    const priority = (formData.get("priority") as "LOW" | "MEDIUM" | "HIGH") || "MEDIUM";

    let user = await db.orm.public.User
    .where({email: "prince@example.com"})
    .first();

    if(!user){
        user = await db.orm.public.User
        .create({
            name: "Prince",
            email: "prince@example.com",
        });
    }
    if(!user) return;

    await db.orm.public.Task.create({
        title,
        priority,
        userId: user.id,
    });

    revalidatePath("/");
};

export async function getTasks(){
    return await db.orm.public.Task
    .include("user")
    .all();

}
export async function toggleTask(id: number, isCompleted: boolean){
    await db.orm.public.Task
    .where({id})
    .update({
        isCompleted: !isCompleted
    })

    revalidatePath("/");
}

export async function deleteTask(id: number){
    await db.orm.public.Task
    .where({id})
    .delete();

    revalidatePath("/");
}