# Spec Delta

## ADDED Requirements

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
