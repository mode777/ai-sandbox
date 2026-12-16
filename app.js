import {
  FILTERS,
  addTodo,
  clearAllTodos,
  clearCompleted,
  filterTodos,
  remainingCount,
  removeTodo,
  toggleTodo,
} from "./todo-store.js";

const STORAGE_KEY = "ai-sandbox-todos-v1";

const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const count = document.querySelector("#todo-count");
const emptyState = document.querySelector("#empty-state");
const clearButton = document.querySelector("#clear-completed");
const clearAllButton = document.querySelector("#clear-all");
const filterButtons = [...document.querySelectorAll("[data-filter]")];

let todos = loadTodos();
let activeFilter = "all";

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (todo) =>
          todo &&
          typeof todo.id === "string" &&
          typeof todo.text === "string" &&
          typeof todo.completed === "boolean",
      )
      .map((todo) => ({ id: todo.id, text: todo.text, completed: todo.completed }));
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  const visible = filterTodos(todos, activeFilter);
  list.replaceChildren();

  for (const todo of visible) {
    const item = document.createElement("li");
    item.className = `todo-item${todo.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Mark "${todo.text}" as ${todo.completed ? "active" : "completed"}`);
    checkbox.addEventListener("change", () => {
      todos = toggleTodo(todos, todo.id);
      saveTodos();
      render();
    });

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>';
    remove.setAttribute("aria-label", `Delete "${todo.text}"`);
    remove.addEventListener("click", () => {
      todos = removeTodo(todos, todo.id);
      saveTodos();
      render();
    });

    item.append(checkbox, text, remove);
    list.append(item);
  }

  const remaining = remainingCount(todos);
  count.textContent = `${remaining} ${remaining === 1 ? "item" : "items"} left`;
  emptyState.hidden = visible.length > 0;
  clearButton.disabled = !todos.some((todo) => todo.completed);
  clearAllButton.disabled = todos.length === 0;

  for (const button of filterButtons) {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  try {
    todos = addTodo(todos, text);
  } catch {
    return;
  }
  input.value = "";
  saveTodos();
  render();
  input.focus();
});

for (const button of filterButtons) {
  const filter = button.dataset.filter;
  if (!FILTERS.includes(filter)) continue;
  button.addEventListener("click", () => {
    activeFilter = filter;
    render();
  });
}

clearButton.addEventListener("click", () => {
  todos = clearCompleted(todos);
  saveTodos();
  render();
});

clearAllButton.addEventListener("click", () => {
  todos = clearAllTodos(todos);
  saveTodos();
  render();
});

render();
