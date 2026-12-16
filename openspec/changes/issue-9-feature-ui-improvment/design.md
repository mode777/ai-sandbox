# Design

## Context

See `proposal.md` for motivation and `specs/todos/spec.md` for requirements. The todo form in `index.html` is a flex row containing `#todo-input` and a text "Add" submit button. On narrow screens, the `@media (max-width: 520px)` block in `styles.css` sets `.todo-form { flex-direction: column; }` and gives the submit button vertical padding. In `app.js`, `render()` creates each todo's delete button with `textContent = "Delete"`, class `.delete-button`, and an `aria-label` of ``Delete "<todo text>"``; form submission and deletion are handled by existing listeners that must remain unchanged. The app is dependency-free and icons must not introduce a library or external asset request.

## Goals / Non-Goals

**Goals:**

- Replace the Add and Delete text labels with dependency-free inline SVG icons.
- Keep the Add icon button in the same flex row as the todo input at all widths, including at or below 520px.
- Preserve accessible names, native button semantics, focus-visible styling, hover styling, and touch target usability.

**Non-Goals:**

- Changing form submission, todo deletion, storage, filtering, count, empty state, or clear controls.
- Adding an icon library, font, external SVG file request, or build step.
- Making Delete hover-only or adding confirmation/undo.

## Decisions

- **Use decorative inline SVG icons with `aria-hidden="true"` and `focusable="false"`.** The Add button gets a plus icon directly in `index.html`; the Delete button gets a trash icon built by a small helper in `app.js` using static inline SVG markup (or DOM SVG creation). The button itself carries the accessible name (`aria-label="Add todo"` for Add; existing ``Delete "<todo text>"`` for Delete), so screen readers announce an action rather than icon content. Alternative: an external icon font or SVG sprite; rejected to keep the app zero-dependency and avoid an extra asset request. Alternative: putting a `<title>` inside the SVG; rejected because the button already needs a label and duplicate naming would be noisy.
- **Keep the Add form as a non-wrapping flex row and remove the mobile `flex-direction: column` rule.** The input already has `flex: 1; min-width: 0`, so it shrinks to leave room for a fixed-size icon button beside it. At ≤520px, drop the column stacking and the text-button vertical padding, and style the Add button with fixed square dimensions (about 44px) so it stays a usable touch target without stretching full width. Alternative: place the icon inside the input with absolute positioning; rejected because the accepted clarification means inline beside the input, and inset icons add padding/overlap complexity.
- **Style the Add button with the existing accent and hover tokens and the Delete button with existing danger tokens.** Reuse `.todo-form button` and `.delete-button` selectors, adding `display: inline-flex`, centering, icon sizing, and removing horizontal text padding from the delete control in favor of a square hit area. Remove `remove.textContent = "Delete"` and set `aria-label` as before. Alternative: new color classes or icon-specific themes; rejected to preserve the existing look and dark-mode tokens.

## Risks / Trade-offs

- **Icon ambiguity for sighted users** -> Use a conventional plus for Add and trash icon for Delete, keep tooltip-like accessible names, and preserve existing hover/focus affordances.
- **Narrow-screen overflow** -> Fixed icon button size plus input `min-width: 0` keeps the row within the viewport; verify at ≤320px and ≤520px widths.
- **Accessibility regression from removing visible text** -> Keep explicit `aria-label` on both buttons and mark SVGs `aria-hidden="true"`; verify keyboard focus remains on native buttons with existing focus-visible outline.
