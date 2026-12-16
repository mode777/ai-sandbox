# Tasks

## 1. Add Control and Inline Layout

- [ ] 1.1 In `index.html`, replace the Add submit button's visible "Add" text with a decorative inline SVG plus icon (`aria-hidden="true"`, `focusable="false"`) and set `aria-label="Add todo"` on the button while keeping `type="submit"`; verify the rendered button has no visible text, exposes the accessible name "Add todo", and submits the form.
- [ ] 1.2 In `styles.css`, keep `.todo-form` as a single row at or below 520px (remove the mobile `flex-direction: column` stacking and text-button vertical padding) and size the Add icon button as a fixed square inline-flex control using existing accent/hover tokens; verify the input and Add icon stay side by side on the same row at 520px and 320px widths without overflow.
- [ ] 1.3 Verify adding a todo still works from the icon button by entering "Write tests" and activating the Add icon; confirm a new incomplete todo appears, the input clears, and focus returns to the input.

## 2. Delete Control

- [ ] 2.1 In `app.js`, replace `remove.textContent = "Delete"` with a decorative inline SVG trash icon (`aria-hidden="true"`, `focusable="false"`) while keeping the existing `.delete-button` class, `aria-label` of `Delete "<todo text>"`, and click listener; verify each rendered todo shows an icon-only delete button with no visible "Delete" text and the same accessible name.
- [ ] 2.2 In `styles.css`, update `.delete-button` to center the icon in a square hit area using the existing danger color, hover background, and focus-visible outline, and verify the icon button is visible without hover/focus and deletes only its own todo when activated.
- [ ] 2.3 Verify in the browser that the delete icon appears for multiple todos, activating one removes only that todo and preserves the remaining order, and the list still renders correctly after add/delete cycles.

## 3. Integration Checks

- [ ] 3.1 Run `npm test`, `npm run lint`, and `openspec validate issue-9-feature-ui-improvment --strict`; verify all pass and existing add, toggle, delete, filter, count, persistence, clear-completed, and clear-all behavior is unchanged.
