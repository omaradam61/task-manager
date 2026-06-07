import { db } from "@/lib/db";
import { logger } from "@/lib/logger";
import { createTask, updateTask, deleteTask } from "./actions";
import { TestErrorButtons } from "./test-error-buttons";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const start = performance.now();
  let tasks;
  try {
    tasks = await db.task.findMany({ orderBy: { createdAt: "desc" } });
    logger.info(
      { route: "/", taskCount: tasks.length, durationMs: Math.round(performance.now() - start) },
      "page rendered",
    );
  } catch (err) {
    logger.error(
      { route: "/", err, durationMs: Math.round(performance.now() - start) },
      "page render failed",
    );
    throw err;
  }

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Task Manager</h1>

      <TestErrorButtons />

      {/* CREATE FORM */}
      <section className="bg-gray-50 p-4 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold mb-3">Add New Task</h2>
        <form action={createTask} className="flex flex-col gap-3">
          <input
            type="text"
            name="title"
            placeholder="Task Title"
            required
            className="p-2 border border-gray-300 rounded"
          />
          <textarea
            name="content"
            placeholder="Details (Optional)"
            className="p-2 border border-gray-300 rounded"
          />
          <button
            type="submit"
            className="bg-black text-white py-2 rounded font-medium hover:bg-gray-800 transition"
          >
            Create Task
          </button>
        </form>
      </section>

      {/* READ & DISPLAY LIST */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">All Tasks ({tasks.length})</h2>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks created yet.</p>
        ) : (
          <div className="grid gap-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="p-4 border border-gray-200 rounded-xl space-y-3 shadow-sm bg-white"
              >
                {/* UPDATE FORM - Uses .bind() to pass the ID safely to the server action */}
                <form action={updateTask.bind(null, task.id)} className="space-y-2">
                  <input
                    type="text"
                    name="title"
                    defaultValue={task.title}
                    className="w-full text-lg font-medium border-b border-transparent focus:border-gray-300 focus:outline-none"
                  />
                  <textarea
                    name="content"
                    defaultValue={task.content || ""}
                    className="w-full text-sm text-gray-600 border-b border-transparent focus:border-gray-300 focus:outline-none resize-none"
                  />
                  <div className="flex justify-between items-center pt-2">
                    <button
                      type="submit"
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded"
                    >
                      Save Updates
                    </button>
                    
                    {/* DELETE ACTION BUTTON - Uses formAction with .bind() to delete immediately */}
                    <button
                      formAction={deleteTask.bind(null, task.id)}
                      className="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </form>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
