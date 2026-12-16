# Tasks

## 1. Store Support

- [x] 1.1 Add an exported `clearAllTodos(todos)` helper to `todo-store.js` that returns a new empty array without mutating its input; verify with `npm run lint`.
- [x] 1.2 Add a unit test in `tests/todo-store.test.js` covering `clearAllTodos` returns `[]` and leaves the original list unchanged; verify with `npm test`.

## 2. Footer Control and Styling

- [x] 2.1 Add a `<button type="button" id="clear-all" class="link-button">Clear all</button>` in `index.html` inside `.footer` next to `#clear-completed`; verify the rendered footer shows both labeled buttons.
- [x] 2.2 Add spacing to `.footer` in `styles.css` so the two buttons sit side by side without overlapping while preserving `.link-button:disabled` styling; verify by inspecting the rendered footer.

## 3. Application Wiring

- [x] 3.1 Import `clearAllTodos` in `app.js`, select `#clear-all`, and handle clicks by clearing todos, calling `saveTodos()`, and calling `render()` without changing `activeFilter`; verify in the browser that all todos are removed, the empty list is persisted under the existing key, and the active filter stays selected.
- [x] 3.2 Update `render()` in `app.js` to set the Clear all button's disabled state from `todos.length === 0` rather than the filtered visible list; verify the button is disabled for an empty list, enabled when only filtered-out todos exist, and disabled again after clearing all.

## 4. Integration Checks

- [x] 4.1 Run `npm test`, `npm run lint`, and `openspec validate issue-4-feature-add-a-clear-all-button --strict`; verify all pass and existing add, toggle, delete, filter, count, and clear-completed behavior remains unchanged.
