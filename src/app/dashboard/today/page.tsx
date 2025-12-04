"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Task = {
  id: string;
  type: string;
  application_id: string;
  due_at: string;
  status: string;
};

export default function TodayPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    (async () => {
      const { error } = await supabase.auth.signInWithPassword({
        email: "test@example.com",
        password: "testpass123",
      });
      if (error) console.warn("auto sign-in failed", error);
      fetchTasks();
    })();
  }, []);

  const fetchTasks = async () => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const { data, error } = await supabase
      .from("tasks")
      .select("id,type,application_id,due_at,status")
      .gte("due_at", start.toISOString())
      .lte("due_at", end.toISOString())
      .neq("status", "completed");

    if (error) console.error("fetch error", error);
    else setTasks(data as Task[]);
  };

  const markComplete = async (id: string) => {
    await supabase.from("tasks").update({ status: "completed" }).eq("id", id);
    fetchTasks();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Tasks Due Today</h1>
      {tasks.length === 0 && <p className="text-gray-600">None today 🎉</p>}
      <ul className="space-y-3">
        {tasks.map((t) => (
          <li
            key={t.id}
            className="border rounded p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold capitalize">{t.type}</p>
              <p className="text-sm text-gray-600">App: {t.application_id}</p>
              <p className="text-sm text-gray-500">
                Due: {new Date(t.due_at).toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => markComplete(t.id)}
              className="ml-4 cursor-pointer px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Mark Complete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}