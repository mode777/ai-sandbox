import test from "node:test";
import assert from "node:assert/strict";

import {
  addTodo,
  clearAllTodos,
  clearCompleted,
  createTodo,
  filterTodos,
  remainingCount,
  removeTodo,
  toggleTodo,
} from "../todo-store.js";

test("createTodo trims text and rejects empty input", () => {
  assert.deepEqual(createTodo("  Write tests  ", "t1"), {
    id: "t1",
    text: "Write tests",
    completed: false,
  });
  assert.throws(() => createTodo("   ", "t2"), /Todo text is required/);
});

test("addTodo appends without mutating the original list", () => {
  const original = [];
  const next = addTodo(original, "First task", "t1");

  assert.equal(original.length, 0);
  assert.equal(next.length, 1);
  assert.equal(next[0].text, "First task");
});

test("toggleTodo flips only the matching todo", () => {
  const todos = [
    { id: "a", text: "Alpha", completed: false },
    { id: "b", text: "Beta", completed: false },
  ];

  const toggled = toggleTodo(todos, "b");

  assert.equal(toggled[0].completed, false);
  assert.equal(toggled[1].completed, true);
  assert.equal(todos[1].completed, false);
});

test("removeTodo deletes the matching todo", () => {
  const todos = [
    { id: "a", text: "Alpha", completed: false },
    { id: "b", text: "Beta", completed: true },
  ];

  assert.deepEqual(removeTodo(todos, "a"), [todos[1]]);
});

test("filterTodos returns all, active, and completed views", () => {
  const todos = [
    { id: "a", text: "Alpha", completed: false },
    { id: "b", text: "Beta", completed: true },
  ];

  assert.deepEqual(filterTodos(todos, "all"), todos);
  assert.deepEqual(filterTodos(todos, "active"), [todos[0]]);
  assert.deepEqual(filterTodos(todos, "completed"), [todos[1]]);
  assert.throws(() => filterTodos(todos, "missing"), /Unknown filter/);
});

test("clearCompleted and remainingCount manage completed items", () => {
  const todos = [
    { id: "a", text: "Alpha", completed: false },
    { id: "b", text: "Beta", completed: true },
    { id: "c", text: "Gamma", completed: true },
  ];

  assert.equal(remainingCount(todos), 1);
  assert.deepEqual(clearCompleted(todos), [todos[0]]);
});

test("clearAllTodos returns an empty list without mutating the original", () => {
  const todos = [
    { id: "a", text: "Alpha", completed: false },
    { id: "b", text: "Beta", completed: true },
  ];

  const cleared = clearAllTodos(todos);

  assert.deepEqual(cleared, []);
  assert.deepEqual(todos, [
    { id: "a", text: "Alpha", completed: false },
    { id: "b", text: "Beta", completed: true },
  ]);
});
