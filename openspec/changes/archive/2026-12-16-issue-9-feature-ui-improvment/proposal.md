# Proposal

## Why

The current Add and Delete controls use visible text labels, and on narrow screens the Add button stacks below the input. Replacing them with icon buttons that stay inline with the input on all screen widths makes the list controls more compact and keeps the add action adjacent to the text field on mobile.

## What Changes

- Replace the text label on the Add submit button with a dependency-free inline SVG plus icon and an accessible name.
- Keep the Add icon button in the same row as the todo text input at all viewport widths, including at or below 520px where it currently stacks below the input.
- Replace the visible "Delete" text on each todo's delete button with a dependency-free inline SVG trash icon while preserving its existing accessible name.
- Preserve existing add, submit, delete, keyboard focus, hover, disabled, filter, count, and persistence behavior; only the button presentation and narrow-screen form layout change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `todos`: Add control and Delete control requirements change to require icon-only buttons with accessible names, and the Add control must remain inline with the input on narrow screens.

## Impact

- Application files: `index.html`, `app.js`, and `styles.css`.
- No new runtime dependencies, icon library, storage or behavior changes, copy changes for other controls, or factory/tooling changes. `todo-store.js` and `tests/todo-store.test.js` are unchanged.
