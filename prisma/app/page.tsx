import {connection} from "next/server";
import {
  createTask,
  deleteTask,
  getTasks,
  toggleTask,
} from "./actions/taskAction";

export default async function HomePage() {
  await connection();
  const tasks = await getTasks();

  const badgeColor: Record<string, string> = {
    LOW: "bg-green-100 text-green-800",
    MEDIUM: "bg-yellow-100 text-yellow-800",
    HIGH: "bg-red-100 text-red-800",
  };

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Prisma 8 + PostgreSQL Task Manager</h1>

      {/* Task Add Form */}
      <form action={createTask} className="flex gap-2">
        <input
          type="text"
          name="title"
          placeholder="Write a new Task..."
          required
          className="border p-2 rounded flex-1 text-black bg-white"
        />
        <select
          name="priority"
          defaultValue="MEDIUM"
          className="border p-2 rounded text-black bg-white"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </form>

      {/* Task List */}
      <ul className="space-y-3">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No tasks found.</p>
        ) : (
          tasks.map((task: any) => (
            <li
              key={task.id}
              className="flex items-center justify-between border p-3 rounded shadow-sm"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p
                    className={
                      task.isCompleted
                        ? "line-through text-gray-400"
                        : "font-medium"
                    }
                  >
                    {task.title}
                  </p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded font-semibold ${
                      badgeColor[task.priority] || badgeColor.MEDIUM
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
                {task.user && (
                  <p className="text-xs text-gray-500">By: {task.user.name}</p>
                )}
              </div>

              <div className="flex gap-2">
                <form action={toggleTask.bind(null, task.id, task.isCompleted)}>
                  <button className="text-sm bg-gray-200 text-black px-3 py-1 rounded hover:bg-gray-300">
                    {task.isCompleted ? "Undo" : "Done"}
                  </button>
                </form>

                <form action={deleteTask.bind(null, task.id)}>
                  <button className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                    Delete
                  </button>
                </form>
              </div>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}