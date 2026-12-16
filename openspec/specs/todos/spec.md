# todos Specification

## Purpose

A small, dependency-free browser todo list that lets a user add tasks, track completion, filter the list, and keep state in browser local storage.

## Requirements

### Requirement: Add a todo

The app SHALL let a user add a todo from non-empty text. Leading and trailing whitespace SHALL be trimmed, empty input SHALL be rejected, and the existing list SHALL NOT be mutated in place.

#### Scenario: Add a valid todo

- **WHEN** the user submits the text "Write tests" with surrounding whitespace
- **THEN** a new incomplete todo with text "Write tests" is added to the list and the input is cleared

#### Scenario: Reject an empty todo

- **WHEN** the user submits only whitespace
- **THEN** no todo is added and the list is unchanged

### Requirement: Toggle completion

The app SHALL let a user mark an incomplete todo as completed and a completed todo as incomplete.

#### Scenario: Mark a todo completed

- **WHEN** the user toggles an incomplete todo
- **THEN** that todo becomes completed and its label is shown with completed styling

#### Scenario: Mark a todo active again

- **WHEN** the user toggles a completed todo
- **THEN** that todo becomes incomplete again

### Requirement: Delete a todo

The app SHALL let a user delete a single todo without affecting other todos.

#### Scenario: Delete one todo

- **WHEN** the user deletes a todo
- **THEN** only that todo is removed and the remaining todos keep their order

### Requirement: Filter todos

The app SHALL provide all, active, and completed filters. The active filter SHALL show only incomplete todos; the completed filter SHALL show only completed todos.

#### Scenario: View active todos

- **WHEN** the completed filter is active and the user chooses the active filter
- **THEN** only incomplete todos are rendered

#### Scenario: View completed todos

- **WHEN** the user chooses the completed filter
- **THEN** only completed todos are rendered

### Requirement: Clear completed todos

The app SHALL let a user clear all completed todos in one action while keeping incomplete todos.

#### Scenario: Clear completed items

- **WHEN** the list has incomplete and completed todos and the user clears completed
- **THEN** all completed todos are removed and incomplete todos remain

### Requirement: Show remaining count

The app SHALL show how many incomplete todos remain, using singular "item" for one and plural "items" otherwise.

#### Scenario: One item left

- **WHEN** exactly one todo is incomplete
- **THEN** the count reads "1 item left"

#### Scenario: Several items left

- **WHEN** zero or more than one todos are incomplete
- **THEN** the count reads "<n> items left"

### Requirement: Persist todos in the browser

The app SHALL save todos in browser local storage and restore valid saved todos after a reload. Invalid or corrupted stored data SHALL fall back to an empty list.

#### Scenario: Reload after adding a todo

- **WHEN** the user adds a todo and reloads the page
- **THEN** the saved todo is restored from local storage

#### Scenario: Ignore corrupted storage

- **WHEN** local storage contains invalid JSON
- **THEN** the app starts with an empty todo list

### Requirement: Clear all control
The app SHALL render a button labeled "Clear all" in the footer next to the existing "Clear completed" button, using native button semantics and the existing footer button styling.

#### Scenario: Render Clear all in the footer
- **WHEN** the page renders
- **THEN** the footer contains a keyboard-focusable button labeled "Clear all" alongside the "Clear completed" button

### Requirement: Clear all todos
Activating the "Clear all" button SHALL remove every todo regardless of completion status or active filter, persist the empty list to browser local storage, leave the active filter unchanged, and update the remaining count and empty state.

#### Scenario: Clear a mixed todo list
- **WHEN** the list contains incomplete and completed todos and the user activates "Clear all"
- **THEN** all todos are removed, the count reads "0 items left", the empty state is visible, and an empty list is saved in browser local storage

#### Scenario: Clear all with a restrictive filter
- **WHEN** the completed filter is active and the list contains incomplete and completed todos and the user activates "Clear all"
- **THEN** every todo is removed, the completed filter remains active, and the empty state is visible

#### Scenario: Reload after clearing all
- **WHEN** the user activates "Clear all" and reloads the page
- **THEN** the restored todo list is empty

### Requirement: Clear all availability
The app SHALL disable the "Clear all" button when the todo list is empty and SHALL enable it whenever at least one todo exists, based on all todos rather than only the filtered visible todos.

#### Scenario: Disable Clear all for an empty list
- **WHEN** the todo list is empty
- **THEN** the "Clear all" button is disabled

#### Scenario: Enable Clear all when filtered items are hidden
- **WHEN** at least one todo exists and the active filter shows no todos
- **THEN** the "Clear all" button is enabled

#### Scenario: Disable Clear all after clearing
- **WHEN** the user activates "Clear all" and the list becomes empty
- **THEN** the "Clear all" button becomes disabled

### Requirement: Add control presentation

The todo form submit control SHALL be an icon-only button that shows a plus icon with no visible text label, exposes the accessible name "Add todo", and remains in the same row as the todo text input at every viewport width, including widths of 520px and narrower.

#### Scenario: Icon-only Add control

- **WHEN** the page renders
- **THEN** the todo form submit button displays a plus icon, has no visible text label, and exposes the accessible name "Add todo"

#### Scenario: Add control inline on narrow screens

- **WHEN** the viewport width is 520px or narrower
- **THEN** the todo text input and the Add icon button are rendered side by side on the same row rather than stacked vertically

#### Scenario: Add control still submits a todo

- **WHEN** the user types "Write tests" into the todo input and activates the Add icon button
- **THEN** a new incomplete todo with text "Write tests" is added and the input is cleared

### Requirement: Delete control presentation

Each todo's delete control SHALL be an icon-only button that shows a delete icon with no visible "Delete" text label while keeping native button semantics and exposing an accessible name that identifies the todo being deleted. The control SHALL remain visible without requiring hover or focus.

#### Scenario: Icon-only Delete control

- **WHEN** the todo list renders a todo with text "Write tests"
- **THEN** its delete button displays a delete icon, has no visible "Delete" text label, and exposes the accessible name `Delete "Write tests"`

#### Scenario: Delete control remains visible

- **WHEN** a todo is rendered and neither hovered nor focused
- **THEN** its delete icon button is visible

#### Scenario: Icon-only Delete control still deletes one todo

- **WHEN** the list contains multiple todos and the user activates the delete icon button for one todo
- **THEN** only that todo is removed and the remaining todos keep their order
