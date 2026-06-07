"use server";

import { db } from "@/lib/db";
import { logger } from "@/lib/logger";
import { revalidatePath } from "next/cache";

// CREATE
export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title) {
    logger.warn({ action: "createTask" }, "rejected: missing title");
    return;
  }

  const start = performance.now();
  try {
    const task = await db.task.create({ data: { title, content } });
    logger.info(
      { action: "createTask", taskId: task.id, durationMs: Math.round(performance.now() - start) },
      "task created",
    );
    revalidatePath("/");
  } catch (err) {
    logger.error(
      { action: "createTask", err, durationMs: Math.round(performance.now() - start) },
      "task create failed",
    );
    throw err;
  }
}

// UPDATE
export async function updateTask(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  const start = performance.now();
  try {
    await db.task.update({ where: { id }, data: { title, content } });
    logger.info(
      { action: "updateTask", taskId: id, durationMs: Math.round(performance.now() - start) },
      "task updated",
    );
    revalidatePath("/");
  } catch (err) {
    logger.error(
      { action: "updateTask", taskId: id, err, durationMs: Math.round(performance.now() - start) },
      "task update failed",
    );
    throw err;
  }
}

// TEST: deliberate server-side error to verify Sentry/GlitchTip wiring
export async function triggerTestError() {
  logger.warn({ action: "triggerTestError" }, "deliberate test error about to throw");
  throw new Error("Sentry test error from server action");
}

// DELETE
export async function deleteTask(id: string) {
  const start = performance.now();
  try {
    await db.task.delete({ where: { id } });
    logger.info(
      { action: "deleteTask", taskId: id, durationMs: Math.round(performance.now() - start) },
      "task deleted",
    );
    revalidatePath("/");
  } catch (err) {
    logger.error(
      { action: "deleteTask", taskId: id, err, durationMs: Math.round(performance.now() - start) },
      "task delete failed",
    );
    throw err;
  }
}
