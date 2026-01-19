"use client";

import React, { useState } from "react";
import { api } from "~/trpc/react";

function TodoPage() {
  const [newTodo, setNewTodo] = useState("");

  const utils = api.useUtils();
  const { data: todos, isLoading } = api.todo.getAllTodos.useQuery();

  const createTodo = api.todo.create.useMutation({
    onSuccess: () => {
      setNewTodo("");
      void utils.todo.getAllTodos.invalidate();
    },
  });

  const removeTodo = api.todo.remove.useMutation({
    onSuccess: () => {
      void utils.todo.getAllTodos.invalidate();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      createTodo.mutate({ todo: newTodo });
    }
  };

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">📝 Todo List</h1>

      {/* Add Todo Form */}
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={createTodo.isPending}
          className="rounded-lg bg-blue-500 px-6 py-2 text-white transition hover:bg-blue-600 disabled:opacity-50"
        >
          {createTodo.isPending ? "Adding..." : "Add"}
        </button>
      </form>

      {/* Todo List */}
      <div className="space-y-3">
        {isLoading ? (
          <p className="text-gray-500">Loading todos...</p>
        ) : todos?.length === 0 ? (
          <p className="text-gray-500">No todos yet. Add one above!</p>
        ) : (
          todos?.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <span className="text-gray-700">{todo.todo}</span>
              <button
                onClick={() => removeTodo.mutate({ id: todo.id })}
                disabled={removeTodo.isPending}
                className="rounded-md bg-red-500 px-3 py-1 text-sm text-white transition hover:bg-red-600 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Stats */}
      {todos && todos.length > 0 && (
        <p className="mt-6 text-sm text-gray-500">
          Total: {todos.length} todo{todos.length !== 1 && "s"}
        </p>
      )}
    </div>
  );
}

export default TodoPage;