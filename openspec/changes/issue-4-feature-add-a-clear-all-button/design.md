# Design

## Context

See `proposal.md` for motivation. The app keeps todo state in `app.js` using immutable helpers from `todo-store.js` and persists the array under the existing local-storage key `ai-sandbox-todos-v1`. `index.html` has a footer containing a single `#clear-completed` button styled with `.link-button`, and `render()` already controls its disabled state and shared empty-state rendering. Filtering is client-side via `filterTodos(todos, activeFilter)`.

## Goals / Non-Goals

**Goals:**

- Add a footer "Clear all" control that matches the existing footer button pattern and accessibility behavior.
- Reuse the existing immutable-store and persist/render flow so the empty list is saved and reflected immediately.
- Base the disabled state on the underlying todo list, not the filtered view.

**Non-Goals:**

- Changing storage format, storage key, or adding a backend.
- Adding a confirmation dialog, undo, or new runtime dependency.
- Changing add, toggle, delete, filter, count, empty-state, or clear-completed behavior.
- Resetting or changing the active filter when clearing all todos.

## Decisions

- **Add a pure `clearAllTodos(todos)` helper in `todo-store.js`.** It returns a new empty array and does not mutate its input. Alternative: assign `todos = []` inline in `app.js`, which is fewer lines but inconsistent with the existing helper-based store and less directly unit-tested. Returning a fresh array preserves immutability and keeps the clear behavior testable under Node's test runner.
- **Use a native footer `<button type="button" id="clear-all" class="link-button">` labeled "Clear all".** This matches `#clear-completed`, gives keyboard focus and native disabled semantics, and inherits the existing `.link-button` and `.link-button:disabled` styling. Alternative: a styled link or icon button, which would require extra accessibility and styling work.
- **Append the new button beside `#clear-completed` inside `.footer` and add spacing in CSS.** A small flex `gap` keeps both footer actions visually distinct without introducing a wrapper. Alternative: wrap both buttons in a container, which adds markup without functional benefit.
- **Wire the click handler to `todos = clearAllTodos(todos)`, then `saveTodos()` and `render()`.** This persists `[]` under the existing local-storage key and reuses the normal render path for count, empty state, and button state. `activeFilter` is left untouched. Alternative: reset the filter to `all`; rejected because the requested behavior leaves filter behavior unchanged.
- **Set `clearAllButton.disabled = todos.length === 0` in `render()`.** Using the underlying list rather than `visible.length` ensures the button stays enabled when a filter hides all remaining todos. Alternative: disable from `visible.length`; rejected because it would incorrectly disable the action when only filtered-away todos exist.

## Risks / Trade-offs

- **Accidental irreversible clearing** -> The issue explicitly excludes a confirmation dialog; keep the control as a subdued footer button matching the existing action pattern.
- **Stale disabled state after mutation** -> Every existing todo mutation already calls `render()` after updating state; the clear-all handler follows the same path.
- **Footer layout change** -> Adding a `gap` to `.footer` only affects spacing between footer actions and leaves the existing single-button state visually consistent.
