export const FILTERS = ["all", "active", "completed"];

export function createTodo(text, id = crypto.randomUUID()) {
  const trimmed = String(text ?? "").trim();
  if (!trimmed) {
    throw new Error("Todo text is required");
  }
  return { id, text: trimmed, completed: false };
}

export function addTodo(todos, text, id) {
  return [...todos, createTodo(text, id)];
}

export function toggleTodo(todos, id) {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
}

export function removeTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

export function filterTodos(todos, filter = "all") {
  if (!FILTERS.includes(filter)) {
    throw new Error(`Unknown filter: ${filter}`);
  }
  if (filter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (filter === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return [...todos];
}

export function clearCompleted(todos) {
  return todos.filter((todo) => !todo.completed);
}

export function clearAllTodos(todos) {
  return [];
}

export function remainingCount(todos) {
  return todos.filter((todo) => !todo.completed).length;
}
