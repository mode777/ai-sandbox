# Proposal

## Why

Users can remove completed todos, but starting fresh requires deleting every remaining todo one at a time. A "Clear all" action lets users empty the list in a single step.

## What Changes

- Add a "Clear all" button in the footer next to the existing "Clear completed" button.
- Remove every todo when "Clear all" is activated, regardless of completion status or active filter, and persist the empty list while leaving the active filter unchanged.
- Disable "Clear all" only when the underlying todo list is empty, and enable it whenever at least one todo exists.
- Add the matching store helper and unit test without changing existing add, toggle, delete, filter, count, or clear-completed behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `todos`: add requirements for the Clear all control, clearing behavior, persistence, and disabled state.

## Impact

- Application files: `index.html`, `app.js`, `todo-store.js`, `styles.css`, and `tests/todo-store.test.js`.
- No new runtime dependencies, backend, confirmation dialog, storage schema change, or factory/tooling changes.
