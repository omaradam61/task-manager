"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

// CREATE
export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title) return { error: "Title is required" };

  await db.task.create({
    data: { title, content },
  });

  revalidatePath("/");
}

// UPDATE
export async function updateTask(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  await db.task.update({
    where: { id },
    data: { title, content },
  });

  revalidatePath("/");
}

// DELETE
export async function deleteTask(id: string) {
  await db.task.delete({
    where: { id },
  });

  revalidatePath("/");
}
