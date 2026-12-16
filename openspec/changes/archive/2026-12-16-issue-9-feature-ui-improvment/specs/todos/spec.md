# Spec Delta

## ADDED Requirements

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
